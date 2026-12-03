import type { ProcessIdentity, ProcessObservation, ProcessObserver } from "../identity/process-identity.js";

export type StopSignal = "SIGTERM" | "SIGKILL";

export interface SignalAttempt {
  readonly identity: ProcessIdentity;
  readonly signal: StopSignal;
  readonly sent: boolean;
  readonly reason?: string;
}
export interface ProcessBoundary extends ProcessObserver {
  signal(identity: ProcessIdentity, signal: StopSignal): SignalAttempt;
}

export interface OwnershipAuthority {
  isTrusted(identity: ProcessIdentity): boolean;
}

export interface SignalSender {
  send(pid: number, signal: StopSignal): void;
}

export class NodeSignalSender implements SignalSender {
  public send(pid: number, signal: StopSignal): void {
    process.kill(pid, signal);
  }
}

export interface StopResult {
  readonly outcome: "termination-verified" | "unknown";
  readonly supervisorDriven: boolean;
  readonly signalAttempts: readonly SignalAttempt[];
  readonly gracefulObservations: readonly ProcessObservation[];
  readonly finalObservations: readonly ProcessObservation[];
  readonly reason?: string;
}

export class SafeProcessBoundary implements ProcessBoundary {
  public constructor(
    private readonly observer: ProcessObserver,
    private readonly authority: OwnershipAuthority,
    private readonly sender: SignalSender = new NodeSignalSender(),
  ) {}

  public observe(identity: ProcessIdentity): ProcessObservation {
    return this.observer.observe(identity);
  }

  public signal(identity: ProcessIdentity, signal: StopSignal): SignalAttempt {
    if (!this.authority.isTrusted(identity)) {
      return { identity, signal, sent: false, reason: "UNREGISTERED_OR_MISMATCHED_OWNERSHIP" };
    }
    const current = this.observe(identity);
    if (current.state !== "running") {
      return { identity, signal, sent: false, reason: current.reason ?? `NOT_${current.state.toUpperCase()}` };
    }
    try {
      this.sender.send(identity.pid, signal);
      return { identity, signal, sent: true };
    } catch (error) {
      return {
        identity,
        signal,
        sent: false,
        reason: error instanceof Error ? error.name : "SIGNAL_FAILED",
      };
    }
  }
}

export interface SupervisorOptions {
  readonly gracefulWaitMs: number;
  readonly pollMs: number;
  readonly overallTimeoutMs: number;
  readonly now?: () => number;
  readonly sleep?: (ms: number) => Promise<void>;
}

const defaultOptions: SupervisorOptions = {
  gracefulWaitMs: 600,
  pollMs: 25,
  overallTimeoutMs: 5_000,
};

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function validOptions(options: SupervisorOptions): boolean {
  return Number.isFinite(options.gracefulWaitMs)
    && options.gracefulWaitMs >= 0
    && Number.isFinite(options.pollMs)
    && options.pollMs > 0
    && Number.isFinite(options.overallTimeoutMs)
    && options.overallTimeoutMs > 0;
}

function identitySetKey(identities: readonly ProcessIdentity[]): string {
  return [...identities]
    .map((identity) => [
      identity.executionAttemptId,
      identity.supervisorGeneration,
      identity.fixtureRunId,
      identity.fixtureToken,
      identity.fixtureArgument,
      identity.fixtureMode,
      identity.pid,
      identity.processGroupId,
      identity.observedStartIdentity,
      identity.anonymizedHostIdentity,
    ].join("\u001f"))
    .sort()
    .join("\u001e");
}

export class ProcessSupervisor {
  private stopPromise: Promise<StopResult> | undefined;
  private intendedIdentitySet: string | undefined;

  public constructor(
    private readonly boundary: ProcessBoundary,
    private readonly options: SupervisorOptions = defaultOptions,
  ) {}

  public observe(identities: readonly ProcessIdentity[]): readonly ProcessObservation[] {
    return identities.map((identity) => this.boundary.observe(identity));
  }

  public requestStop(identities: readonly ProcessIdentity[]): Promise<StopResult> {
    const requestedSet = identitySetKey(identities);
    if (this.intendedIdentitySet !== undefined && this.intendedIdentitySet !== requestedSet) {
      return Promise.resolve({
        outcome: "unknown",
        supervisorDriven: false,
        signalAttempts: [],
        gracefulObservations: [],
        finalObservations: [],
        reason: "CONFLICTING_STOP_REQUEST",
      });
    }
    this.intendedIdentitySet = requestedSet;
    if (this.stopPromise) {
      return this.stopPromise;
    }
    this.stopPromise = this.stopInternal(identities);
    return this.stopPromise;
  }

  private async stopInternal(identities: readonly ProcessIdentity[]): Promise<StopResult> {
    if (!validOptions(this.options) || identities.length === 0) {
      return { outcome: "unknown", supervisorDriven: false, signalAttempts: [], gracefulObservations: [], finalObservations: [], reason: "INVALID_STOP_BOUNDS_OR_EMPTY_SET" };
    }
    const signalAttempts: SignalAttempt[] = [];
    let supervisorDriven = false;
    const now = this.options.now ?? Date.now;
    const deadline = now() + this.options.overallTimeoutMs;
    for (const identity of [...identities].reverse()) {
      const attempt = this.boundary.signal(identity, "SIGTERM");
      signalAttempts.push(attempt);
      supervisorDriven ||= attempt.sent;
    }
    const graceful = await this.waitForTerminal(identities, this.options.gracefulWaitMs, deadline);
    if (graceful.every((observation) => observation.state === "exited")) {
      return { outcome: "termination-verified", supervisorDriven, signalAttempts, gracefulObservations: graceful, finalObservations: graceful };
    }
    if (graceful.some((observation) => observation.state === "unknown") || now() >= deadline) {
      return { outcome: "unknown", supervisorDriven, signalAttempts, gracefulObservations: graceful, finalObservations: graceful, reason: "GRACEFUL_TERMINATION_UNCERTAIN_OR_TIMED_OUT" };
    }
    for (const identity of [...identities].reverse()) {
      const attempt = this.boundary.signal(identity, "SIGKILL");
      signalAttempts.push(attempt);
      supervisorDriven ||= attempt.sent;
    }
    const forced = await this.waitForTerminal(identities, this.options.gracefulWaitMs, deadline);
    return {
      outcome: forced.every((observation) => observation.state === "exited") ? "termination-verified" : "unknown",
      supervisorDriven,
      signalAttempts,
      gracefulObservations: graceful,
      finalObservations: forced,
      ...(forced.every((observation) => observation.state === "exited") ? {} : { reason: "FORCED_TERMINATION_UNVERIFIED" }),
    };
  }

  private async waitForTerminal(identities: readonly ProcessIdentity[], timeoutMs: number, overallDeadline: number): Promise<readonly ProcessObservation[]> {
    const now = this.options.now ?? Date.now;
    const wait = this.options.sleep ?? sleep;
    const deadline = Math.min(now() + timeoutMs, overallDeadline);
    let observations = this.observe(identities);
    while (now() <= deadline && observations.some((observation) => observation.state !== "exited")) {
      await wait(Math.min(this.options.pollMs, Math.max(1, deadline - now())));
      observations = this.observe(identities);
    }
    return observations;
  }
}

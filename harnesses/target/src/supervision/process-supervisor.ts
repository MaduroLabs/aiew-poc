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

export interface StopResult {
  readonly outcome: "termination-verified" | "unknown";
  readonly supervisorDriven: boolean;
  readonly signalAttempts: readonly SignalAttempt[];
  readonly finalObservations: readonly ProcessObservation[];
}

export class SafeProcessBoundary implements ProcessBoundary {
  public constructor(private readonly observer: ProcessObserver) {}

  public observe(identity: ProcessIdentity): ProcessObservation {
    return this.observer.observe(identity);
  }

  public signal(identity: ProcessIdentity, signal: StopSignal): SignalAttempt {
    const current = this.observe(identity);
    if (current.state !== "running") {
      return { identity, signal, sent: false, reason: current.reason ?? `NOT_${current.state.toUpperCase()}` };
    }
    try {
      process.kill(identity.pid, signal);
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
  readonly now?: () => number;
  readonly sleep?: (ms: number) => Promise<void>;
}

const defaultOptions: SupervisorOptions = {
  gracefulWaitMs: 600,
  pollMs: 25,
};

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function validOptions(options: SupervisorOptions): boolean {
  return Number.isFinite(options.gracefulWaitMs)
    && options.gracefulWaitMs >= 0
    && Number.isFinite(options.pollMs)
    && options.pollMs > 0;
}

export class ProcessSupervisor {
  private stopPromise: Promise<StopResult> | undefined;

  public constructor(
    private readonly boundary: ProcessBoundary,
    private readonly options: SupervisorOptions = defaultOptions,
  ) {}

  public observe(identities: readonly ProcessIdentity[]): readonly ProcessObservation[] {
    return identities.map((identity) => this.boundary.observe(identity));
  }

  public requestStop(identities: readonly ProcessIdentity[]): Promise<StopResult> {
    if (this.stopPromise) {
      return this.stopPromise;
    }
    this.stopPromise = this.stopInternal(identities);
    return this.stopPromise;
  }

  private async stopInternal(identities: readonly ProcessIdentity[]): Promise<StopResult> {
    if (!validOptions(this.options) || identities.length === 0) {
      return { outcome: "unknown", supervisorDriven: false, signalAttempts: [], finalObservations: [] };
    }
    const signalAttempts: SignalAttempt[] = [];
    let supervisorDriven = false;
    for (const identity of [...identities].reverse()) {
      const attempt = this.boundary.signal(identity, "SIGTERM");
      signalAttempts.push(attempt);
      supervisorDriven ||= attempt.sent;
    }
    const graceful = await this.waitForTerminal(identities, this.options.gracefulWaitMs);
    if (graceful.every((observation) => observation.state === "exited")) {
      return { outcome: "termination-verified", supervisorDriven, signalAttempts, finalObservations: graceful };
    }
    if (graceful.some((observation) => observation.state === "unknown")) {
      return { outcome: "unknown", supervisorDriven, signalAttempts, finalObservations: graceful };
    }
    for (const identity of [...identities].reverse()) {
      const attempt = this.boundary.signal(identity, "SIGKILL");
      signalAttempts.push(attempt);
      supervisorDriven ||= attempt.sent;
    }
    const forced = await this.waitForTerminal(identities, this.options.gracefulWaitMs);
    return {
      outcome: forced.every((observation) => observation.state === "exited") ? "termination-verified" : "unknown",
      supervisorDriven,
      signalAttempts,
      finalObservations: forced,
    };
  }

  private async waitForTerminal(identities: readonly ProcessIdentity[], timeoutMs: number): Promise<readonly ProcessObservation[]> {
    const now = this.options.now ?? Date.now;
    const wait = this.options.sleep ?? sleep;
    const deadline = now() + timeoutMs;
    let observations = this.observe(identities);
    while (now() <= deadline && observations.some((observation) => observation.state !== "exited")) {
      await wait(this.options.pollMs);
      observations = this.observe(identities);
    }
    return observations;
  }
}

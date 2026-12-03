import type { ChildProcess } from "node:child_process";

import {
  anonymizedHostIdentity,
  captureProcessIdentity,
  enumerateProcessSnapshotsForPids,
  exactFixtureCommand,
  type IdentityMetadata,
  type ProcessIdentity,
  type ProcessEnumeration,
  type ProcessObserver,
  type ProcessSnapshot,
} from "../identity/process-identity.js";

export interface FixtureRegistration extends IdentityMetadata {
  readonly registrationId: string;
  readonly experimentId: string;
  readonly fixtureArgument: string;
  readonly fixtureMode: string;
  readonly expectedHostIdentity: string;
}

export interface FixtureOwnership extends FixtureRegistration {
  readonly handle?: ChildProcess;
  readonly pid?: number;
  readonly identity?: ProcessIdentity;
}

export type RegisteredPidClassification =
  | "confirmed-absent-or-exited"
  | "present-matching"
  | "present-mismatched-or-uncertain"
  | "observation-unavailable";

export interface RegisteredPidObservation {
  readonly registrationId: string;
  readonly pid: number;
  readonly classification: RegisteredPidClassification;
  readonly snapshot?: ProcessSnapshot;
}

export type EnumerationResult =
  | {
    readonly state: "observed-empty";
    readonly processes: readonly ProcessSnapshot[];
    readonly registeredPids: readonly RegisteredPidObservation[];
  }
  | {
    readonly state: "observed-present";
    readonly processes: readonly ProcessSnapshot[];
    readonly registeredPids: readonly RegisteredPidObservation[];
  }
  | {
    readonly state: "unavailable";
    readonly reason: string;
    readonly registeredPids: readonly RegisteredPidObservation[];
  };

function nonEmpty(value: string): boolean {
  return value.trim().length > 0;
}

function validPid(pid: number | undefined): pid is number {
  return typeof pid === "number" && Number.isSafeInteger(pid) && pid > 0;
}

function sameIdentity(left: ProcessIdentity, right: ProcessIdentity): boolean {
  return left.executionAttemptId === right.executionAttemptId
    && left.supervisorGeneration === right.supervisorGeneration
    && left.fixtureRunId === right.fixtureRunId
    && left.fixtureToken === right.fixtureToken
    && left.fixtureArgument === right.fixtureArgument
    && left.fixtureMode === right.fixtureMode
    && left.pid === right.pid
    && left.processGroupId === right.processGroupId
    && left.observedStartIdentity === right.observedStartIdentity
    && left.anonymizedHostIdentity === right.anonymizedHostIdentity;
}

export function validRegistration(registration: FixtureRegistration): boolean {
  return [
    registration.registrationId,
    registration.experimentId,
    registration.executionAttemptId,
    registration.supervisorGeneration,
    registration.fixtureRunId,
    registration.fixtureToken,
    registration.fixtureArgument,
    registration.fixtureMode,
    registration.expectedHostIdentity,
  ].every(nonEmpty)
    && registration.expectedHostIdentity === anonymizedHostIdentity
    && registration.fixtureRunId === registration.fixtureToken;
}

export class FixtureOwnershipRegistry {
  private readonly records = new Map<string, FixtureOwnership>();

  public constructor(private readonly enumerateProcesses?: () => ProcessEnumeration) {}

  public register(registration: FixtureRegistration): FixtureOwnership {
    if (!validRegistration(registration) || this.records.has(registration.registrationId)) {
      throw new Error("INVALID_OR_DUPLICATE_FIXTURE_REGISTRATION");
    }
    const record: FixtureOwnership = { ...registration };
    this.records.set(registration.registrationId, record);
    return record;
  }

  public attachHandle(registrationId: string, handle: ChildProcess): FixtureOwnership {
    const current = this.require(registrationId);
    const pid = handle.pid;
    if (!validPid(pid)) {
      throw new Error("SPAWNED_PID_UNAVAILABLE");
    }
    const updated: FixtureOwnership = { ...current, handle, pid };
    this.records.set(registrationId, updated);
    return updated;
  }

  public attachPid(registrationId: string, pid: number): FixtureOwnership {
    const current = this.require(registrationId);
    if (!validPid(pid)) {
      throw new Error("INVALID_FIXTURE_PID");
    }
    const updated: FixtureOwnership = { ...current, pid };
    this.records.set(registrationId, updated);
    return updated;
  }

  public attachIdentity(registrationId: string, identity: ProcessIdentity): FixtureOwnership {
    const current = this.require(registrationId);
    if (!this.matchesRegistration(current, identity)) {
      throw new Error("FIXTURE_IDENTITY_NOT_AUTHORIZED");
    }
    const updated: FixtureOwnership = { ...current, identity };
    this.records.set(registrationId, updated);
    return updated;
  }

  public identityFor(registrationId: string, observer: ProcessObserver): ProcessIdentity | undefined {
    const current = this.require(registrationId);
    if (!current.pid) {
      return undefined;
    }
    const identity = captureProcessIdentity(current.pid, current);
    if (!identity || !this.matchesRegistration(current, identity)) {
      return undefined;
    }
    const observation = observer.observe(identity);
    if (observation.state === "unknown") {
      return undefined;
    }
    this.attachIdentity(registrationId, identity);
    return identity;
  }

  public get(registrationId: string): FixtureOwnership | undefined {
    return this.records.get(registrationId);
  }

  public all(): readonly FixtureOwnership[] {
    return [...this.records.values()];
  }

  public activeIdentities(): readonly ProcessIdentity[] {
    return this.all().flatMap((record) => record.identity === undefined ? [] : [record.identity]);
  }

  public isTrusted(identity: ProcessIdentity): boolean {
    return this.all().some((record) => record.identity !== undefined && sameIdentity(record.identity, identity));
  }

  public enumerate(): EnumerationResult {
    // A registered fixture without an observed PID may have been launched but
    // failed before readiness or identity capture. Treat that state as
    // unavailable rather than observed-empty so cleanup cannot certify that a
    // fixture was absent merely because its PID was not captured.
    if (this.all().some((record) => record.pid === undefined)) {
      return {
        state: "unavailable",
        reason: "REGISTERED_FIXTURE_PID_UNAVAILABLE",
        registeredPids: [],
      };
    }
    const result = this.enumerateProcesses?.()
      ?? enumerateProcessSnapshotsForPids(this.all().flatMap((record) => record.pid === undefined ? [] : [record.pid]));
    if (result.state === "unavailable") {
      return {
        ...result,
        registeredPids: this.all().flatMap((record) => record.pid === undefined ? [] : [{
          registrationId: record.registrationId,
          pid: record.pid,
          classification: "observation-unavailable" as const,
        }]),
      };
    }
    if ((result.state === "observed-empty" && result.snapshots.length > 0)
      || (result.state === "observed-present" && result.snapshots.length === 0)) {
      return {
        state: "unavailable",
        reason: "INCONSISTENT_PROCESS_ENUMERATION",
        registeredPids: this.all().flatMap((record) => record.pid === undefined ? [] : [{
          registrationId: record.registrationId,
          pid: record.pid,
          classification: "observation-unavailable" as const,
        }]),
      };
    }

    const snapshotsByPid = new Map<number, ProcessSnapshot[]>();
    for (const snapshot of result.snapshots) {
      const snapshots = snapshotsByPid.get(snapshot.pid) ?? [];
      snapshots.push(snapshot);
      snapshotsByPid.set(snapshot.pid, snapshots);
    }
    const registeredPids: RegisteredPidObservation[] = [];
    for (const record of this.all()) {
      const pid = record.pid;
      if (pid === undefined) {
        continue;
      }
      const snapshots = snapshotsByPid.get(pid) ?? [];
      const snapshot = snapshots.length === 1 ? snapshots[0] : undefined;
      const matching = snapshot !== undefined && this.matchesSnapshotOwnership(record, snapshot);
      const independentlyExited = matching && snapshot.state.startsWith("Z");
      const classification: RegisteredPidClassification = snapshots.length === 0
        ? "confirmed-absent-or-exited"
        : snapshots.length !== 1
          ? "present-mismatched-or-uncertain"
          : independentlyExited
            ? "confirmed-absent-or-exited"
            : matching
              ? "present-matching"
              : "present-mismatched-or-uncertain";
      registeredPids.push({
        registrationId: record.registrationId,
        pid,
        classification,
        ...(snapshot === undefined ? {} : { snapshot }),
      });
    }
    const processes = registeredPids.flatMap((observation) => observation.classification === "present-matching" && observation.snapshot
      ? [observation.snapshot]
      : observation.classification === "present-mismatched-or-uncertain" && observation.snapshot
        ? [observation.snapshot]
        : []);
    const hasPresent = registeredPids.some((observation) => observation.classification === "present-matching" || observation.classification === "present-mismatched-or-uncertain");
    return hasPresent
      ? { state: "observed-present", processes, registeredPids }
      : { state: "observed-empty", processes, registeredPids };
  }

  public matchSnapshot(snapshot: ProcessSnapshot): FixtureOwnership | undefined {
    return this.all().find((record) => this.matchesSnapshotOwnership(record, snapshot));
  }

  private require(registrationId: string): FixtureOwnership {
    const current = this.records.get(registrationId);
    if (!current) {
      throw new Error("FIXTURE_REGISTRATION_NOT_FOUND");
    }
    return current;
  }

  private matchesRegistration(record: FixtureOwnership, identity: ProcessIdentity): boolean {
    return identity.executionAttemptId === record.executionAttemptId
      && identity.supervisorGeneration === record.supervisorGeneration
      && identity.fixtureRunId === record.fixtureRunId
      && identity.fixtureToken === record.fixtureToken
      && identity.fixtureArgument === record.fixtureArgument
      && identity.fixtureMode === record.fixtureMode
      && identity.anonymizedHostIdentity === record.expectedHostIdentity
      && validPid(identity.pid)
      && (record.pid === undefined || identity.pid === record.pid);
  }

  private matchesSnapshotOwnership(record: FixtureOwnership, snapshot: ProcessSnapshot): boolean {
    return record.pid === snapshot.pid
      && exactFixtureCommand(snapshot.command, record)
      && (record.identity === undefined
        || (record.identity.pid === snapshot.pid
          && record.identity.processGroupId === snapshot.processGroupId
          && record.identity.observedStartIdentity === snapshot.observedStartIdentity));
  }
}

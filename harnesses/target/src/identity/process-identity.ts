import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import os from "node:os";

export interface ProcessIdentity {
  readonly executionAttemptId: string;
  readonly supervisorGeneration: string;
  readonly fixtureRunId: string;
  readonly fixtureToken: string;
  readonly pid: number;
  readonly processGroupId: number;
  readonly observedStartIdentity: string;
  readonly anonymizedHostIdentity: string;
}
export interface ProcessObservation {
  readonly state: "running" | "exited" | "unknown";
  readonly identity: ProcessIdentity;
  readonly parentPid?: number;
  readonly processGroupId?: number;
  readonly observedStartIdentity?: string;
  readonly reason?: string;
}

export interface ProcessSnapshot {
  readonly pid: number;
  readonly parentPid: number;
  readonly processGroupId: number;
  readonly observedStartIdentity: string;
  readonly state: string;
  readonly command: string;
}

export interface ProcessObserver {
  observe(identity: ProcessIdentity): ProcessObservation;
}

const hostDigest = createHash("sha256").update(os.hostname()).digest("hex").slice(0, 12);
export const anonymizedHostIdentity = `host-${hostDigest}`;

function parseSnapshot(line: string): ProcessSnapshot | undefined {
  const match = line.trim().match(/^(\d+)\s+(\d+)\s+(\d+)\s+(.{24})\s+(\S+)\s+(.*)$/);
  if (!match) {
    return undefined;
  }
  const pidText = match[1];
  const parentPidText = match[2];
  const processGroupIdText = match[3];
  const startIdentity = match[4];
  const state = match[5];
  const command = match[6];
  if (!pidText || !parentPidText || !processGroupIdText || !startIdentity || !state || command === undefined) {
    return undefined;
  }
  const pid = Number(pidText);
  const parentPid = Number(parentPidText);
  const processGroupId = Number(processGroupIdText);
  if (![pid, parentPid, processGroupId].every((value) => Number.isSafeInteger(value) && value > 0)) {
    return undefined;
  }
  return {
    pid,
    parentPid,
    processGroupId,
    observedStartIdentity: startIdentity.trim(),
    state,
    command,
  };
}

interface PsResult {
  readonly output?: string;
  readonly unavailable: boolean;
}

function ps(args: readonly string[]): PsResult {
  try {
    return { output: execFileSync("/bin/ps", [...args], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }), unavailable: false };
  } catch (error) {
    const status = typeof error === "object" && error !== null && "status" in error && typeof error.status === "number" ? error.status : undefined;
    return status === 1 ? { output: "", unavailable: false } : { unavailable: true };
  }
}

interface SnapshotRead {
  readonly kind: "present" | "absent" | "unavailable";
  readonly snapshot?: ProcessSnapshot;
}

function readSnapshotResult(pid: number): SnapshotRead {
  if (!Number.isSafeInteger(pid) || pid <= 0) {
    return { kind: "unavailable" };
  }
  const result = ps(["-p", String(pid), "-o", "pid=,ppid=,pgid=,lstart=,stat=,command="]);
  if (result.unavailable || result.output === undefined) {
    return { kind: "unavailable" };
  }
  const line = result.output.split("\n").map((value) => value.trimEnd()).find((value) => value.trim().length > 0);
  if (line === undefined) {
    return { kind: "absent" };
  }
  const snapshot = parseSnapshot(line);
  return snapshot === undefined ? { kind: "unavailable" } : { kind: "present", snapshot };
}

export function readProcessSnapshot(pid: number): ProcessSnapshot | undefined {
  return readSnapshotResult(pid).snapshot;
}

export function listFixtureSnapshots(fixtureToken: string): readonly ProcessSnapshot[] {
  if (!fixtureToken) {
    return [];
  }
  const result = ps(["-axo", "pid=,ppid=,pgid=,lstart=,stat=,command="]);
  if (!result.output) {
    return [];
  }
  return result.output
    .split("\n")
    .map((line) => parseSnapshot(line))
    .filter((snapshot): snapshot is ProcessSnapshot => snapshot !== undefined && snapshot.command.includes(fixtureToken));
}

export interface IdentityMetadata {
  readonly executionAttemptId: string;
  readonly supervisorGeneration: string;
  readonly fixtureRunId: string;
  readonly fixtureToken: string;
}

export function captureProcessIdentity(pid: number, metadata: IdentityMetadata): ProcessIdentity | undefined {
  const snapshot = readProcessSnapshot(pid);
  if (!snapshot || !snapshot.command.includes(metadata.fixtureToken) || !snapshot.observedStartIdentity) {
    return undefined;
  }
  return {
    ...metadata,
    pid: snapshot.pid,
    processGroupId: snapshot.processGroupId,
    observedStartIdentity: snapshot.observedStartIdentity,
    anonymizedHostIdentity,
  };
}

export class PsProcessObserver implements ProcessObserver {
  public observe(identity: ProcessIdentity): ProcessObservation {
    const read = readSnapshotResult(identity.pid);
    if (read.kind === "unavailable") {
      return { state: "unknown", identity, reason: "PROCESS_OBSERVATION_UNAVAILABLE" };
    }
    if (read.kind === "absent" || !read.snapshot) {
      return { state: "exited", identity, reason: "NO_PROCESS_ROW" };
    }
    const snapshot = read.snapshot;
    const identityMatches = snapshot.pid === identity.pid
      && snapshot.processGroupId === identity.processGroupId
      && snapshot.observedStartIdentity === identity.observedStartIdentity;
    if (identityMatches && snapshot.state.startsWith("Z")) {
      return { state: "exited", identity, reason: "PROCESS_ZOMBIE" };
    }
    const matches = identityMatches && snapshot.command.includes(identity.fixtureToken);
    if (!matches) {
      return {
        state: "unknown",
        identity,
        parentPid: snapshot.parentPid,
        processGroupId: snapshot.processGroupId,
        observedStartIdentity: snapshot.observedStartIdentity,
        reason: "IDENTITY_MISMATCH",
      };
    }
    return {
      state: "running",
      identity,
      parentPid: snapshot.parentPid,
      processGroupId: snapshot.processGroupId,
      observedStartIdentity: snapshot.observedStartIdentity,
    };
  }
}

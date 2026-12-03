import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import os from "node:os";

export interface ProcessIdentity {
  readonly executionAttemptId: string;
  readonly supervisorGeneration: string;
  readonly fixtureRunId: string;
  readonly fixtureToken: string;
  readonly fixtureArgument: string;
  readonly fixtureMode: string;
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

export type ProcessEnumeration =
  | { readonly state: "observed-empty"; readonly snapshots: readonly ProcessSnapshot[] }
  | { readonly state: "observed-present"; readonly snapshots: readonly ProcessSnapshot[] }
  | { readonly state: "unavailable"; readonly reason: string };

const hostDigest = createHash("sha256").update(os.hostname()).digest("hex").slice(0, 12);
export const anonymizedHostIdentity = `host-${hostDigest}`;

export interface LinuxProcStat {
  readonly parentPid: number;
  readonly processGroupId: number;
  readonly state: string;
  readonly startTime: string;
}

/**
 * Parse Linux /proc/<pid>/stat without splitting the comm field on spaces or
 * parentheses. The starttime field is field 22, which is an immutable process
 * start identity for the lifetime of a PID (unlike ps etimes).
 */
export function parseLinuxProcStat(contents: string): LinuxProcStat | undefined {
  const closingParen = contents.lastIndexOf(")");
  if (closingParen <= 0 || !/^\d+\s+\(/.test(contents.slice(0, closingParen + 1))) {
    return undefined;
  }
  const fields = contents.slice(closingParen + 1).trim().split(/\s+/);
  if (fields.length < 20) {
    return undefined;
  }
  const state = fields[0];
  const parentPidText = fields[1];
  const processGroupIdText = fields[2];
  const startTime = fields[19];
  if (!state || !parentPidText || !processGroupIdText || !startTime || !/^[0-9]+$/.test(startTime)) {
    return undefined;
  }
  const parentPid = Number(parentPidText);
  const processGroupId = Number(processGroupIdText);
  if (!Number.isSafeInteger(parentPid) || parentPid < 0
    || !Number.isSafeInteger(processGroupId) || processGroupId <= 0) {
    return undefined;
  }
  return { parentPid, processGroupId, state, startTime };
}

function readLinuxProcStat(pid: number): LinuxProcStat | undefined {
  try {
    return parseLinuxProcStat(readFileSync(`/proc/${pid}/stat`, "utf8"));
  } catch {
    return undefined;
  }
}

function parseSnapshot(line: string): ProcessSnapshot | undefined {
  const match = process.platform === "darwin"
    ? line.trim().match(/^(\d+)\s+(\d+)\s+(\d+)\s+(.{24})\s+(\S+)\s+(.*)$/)
    : process.platform === "linux"
      ? line.trim().match(/^(\d+)\s+(.*)$/)
      : undefined;
  if (!match) {
    return undefined;
  }
  const pidText = match[1];
  if (!pidText) {
    return undefined;
  }
  const pid = Number(pidText);
  if (!Number.isSafeInteger(pid) || pid <= 0) {
    return undefined;
  }

  const linuxStat = process.platform === "linux" ? readLinuxProcStat(pid) : undefined;
  const parentPidText = process.platform === "darwin" ? match[2] : undefined;
  const processGroupIdText = process.platform === "darwin" ? match[3] : undefined;
  const startIdentity = process.platform === "darwin"
    ? `lstart:${match[4] ?? ""}`
    : `proc-starttime:${linuxStat?.startTime ?? ""}`;
  const state = process.platform === "darwin" ? match[5] : undefined;
  if (process.platform === "darwin") {
    const command = match[6];
    if (!parentPidText || !processGroupIdText || !startIdentity || !state || command === undefined) {
      return undefined;
    }
    const parentPid = Number(parentPidText);
    const processGroupId = Number(processGroupIdText);
    if (!Number.isSafeInteger(parentPid) || parentPid < 0
      || !Number.isSafeInteger(processGroupId) || processGroupId <= 0) {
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

  const linuxRow = match[2]?.match(/^(\d+)\s+(\d+)\s+(\S+)\s+(.*)$/);
  if (!linuxRow || !linuxStat) {
    return undefined;
  }
  const psParentPid = Number(linuxRow[1]);
  const psProcessGroupId = Number(linuxRow[2]);
  const linuxState = linuxRow[3];
  const linuxCommand = linuxRow[4];
  if (!Number.isSafeInteger(psParentPid) || psParentPid < 0
    || !Number.isSafeInteger(psProcessGroupId) || psProcessGroupId <= 0
    || !linuxState || linuxCommand === undefined) {
    return undefined;
  }
  return {
    pid,
    parentPid: linuxStat.parentPid,
    processGroupId: linuxStat.processGroupId,
    observedStartIdentity: `proc-starttime:${linuxStat.startTime}`,
    state: linuxStat.state,
    command: linuxCommand,
  };
}

function tokenizeCommand(command: string): readonly string[] | undefined {
  const tokens: string[] = [];
  let current = "";
  let quote: "'" | '"' | undefined;
  let escaped = false;
  for (const character of command.trim()) {
    if (escaped) {
      current += character;
      escaped = false;
    } else if (character === "\\" && quote !== "'") {
      escaped = true;
    } else if (quote !== undefined) {
      if (character === quote) {
        quote = undefined;
      } else {
        current += character;
      }
    } else if (character === "'" || character === '"') {
      quote = character;
    } else if (/\s/.test(character)) {
      if (current.length > 0) {
        tokens.push(current);
        current = "";
      }
    } else {
      current += character;
    }
  }
  if (escaped || quote !== undefined) {
    return undefined;
  }
  if (current.length > 0) {
    tokens.push(current);
  }
  return tokens;
}

function flagValue(tokens: readonly string[], flag: string, start: number): string | undefined {
  const index = tokens.indexOf(flag, start);
  return index >= 0 ? tokens[index + 1] : undefined;
}

export function exactFixtureCommand(command: string, metadata: IdentityMetadata): boolean {
  const tokens = tokenizeCommand(command);
  if (!tokens || !metadata.fixtureArgument || !metadata.fixtureMode || !metadata.fixtureRunId || metadata.fixtureToken !== metadata.fixtureRunId) {
    return false;
  }
  const fixtureIndex = tokens.indexOf(metadata.fixtureArgument);
  if (fixtureIndex < 0) {
    return false;
  }
  return flagValue(tokens, "--mode", fixtureIndex + 1) === metadata.fixtureMode
    && flagValue(tokens, "--run-id", fixtureIndex + 1) === metadata.fixtureRunId;
}

interface PsResult {
  readonly output?: string;
  readonly unavailable: boolean;
}

function ps(args: readonly string[]): PsResult {
  try {
    return { output: execFileSync("/bin/ps", [...args], { encoding: "utf8", timeout: 500, maxBuffer: 1_000_000, stdio: ["ignore", "pipe", "ignore"] }), unavailable: false };
  } catch (error) {
    const status = typeof error === "object" && error !== null && "status" in error && typeof error.status === "number" ? error.status : undefined;
    return status === 1 ? { output: "", unavailable: false } : { unavailable: true };
  }
}

function processTableArgs(): readonly string[] {
  return process.platform === "darwin"
    ? ["-axo", "pid=,ppid=,pgid=,lstart=,stat=,command="]
    : ["-eo", "pid=,ppid=,pgid=,stat=,args="];
}

export interface SnapshotRead {
  readonly kind: "present" | "absent" | "unavailable";
  readonly snapshot?: ProcessSnapshot;
}

export function readSnapshotResult(pid: number): SnapshotRead {
  if (!Number.isSafeInteger(pid) || pid <= 0) {
    return { kind: "unavailable" };
  }
  const result = ps(process.platform === "darwin"
    ? ["-p", String(pid), "-o", "pid=,ppid=,pgid=,lstart=,stat=,command="]
    : ["-p", String(pid), "-o", "pid=,ppid=,pgid=,stat=,args="]);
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

export function enumerateProcessSnapshots(): ProcessEnumeration {
  const result = ps(processTableArgs());
  if (result.unavailable || result.output === undefined) {
    return { state: "unavailable", reason: "PROCESS_ENUMERATION_UNAVAILABLE" };
  }
  const lines = result.output.split("\n").map((line) => line.trimEnd()).filter((line) => line.trim().length > 0);
  const snapshots: ProcessSnapshot[] = [];
  for (const line of lines) {
    const snapshot = parseSnapshot(line);
    if (!snapshot) {
      return { state: "unavailable", reason: "MALFORMED_PROCESS_ROW" };
    }
    snapshots.push(snapshot);
  }
  return snapshots.length === 0
    ? { state: "observed-empty", snapshots }
    : { state: "observed-present", snapshots };
}

export function enumerateProcessSnapshotsForPids(pids: readonly number[]): ProcessEnumeration {
  const snapshots: ProcessSnapshot[] = [];
  for (const pid of pids) {
    const result = readSnapshotResult(pid);
    if (result.kind === "unavailable") {
      return { state: "unavailable", reason: "PROCESS_OBSERVATION_UNAVAILABLE" };
    }
    if (result.kind === "present" && result.snapshot) {
      snapshots.push(result.snapshot);
    }
  }
  return snapshots.length === 0
    ? { state: "observed-empty", snapshots }
    : { state: "observed-present", snapshots };
}

export interface IdentityMetadata {
  readonly executionAttemptId: string;
  readonly supervisorGeneration: string;
  readonly fixtureRunId: string;
  readonly fixtureToken: string;
  readonly fixtureArgument: string;
  readonly fixtureMode: string;
  readonly anonymizedHostIdentity: string;
}

export function captureProcessIdentity(pid: number, metadata: IdentityMetadata): ProcessIdentity | undefined {
  const snapshot = readProcessSnapshot(pid);
  if (!snapshot || !snapshot.observedStartIdentity || !exactFixtureCommand(snapshot.command, metadata) || metadata.anonymizedHostIdentity !== anonymizedHostIdentity) {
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
    if (identity.anonymizedHostIdentity !== anonymizedHostIdentity) {
      return { state: "unknown", identity, reason: "HOST_IDENTITY_MISMATCH" };
    }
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
    const matches = identityMatches && exactFixtureCommand(snapshot.command, identity);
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

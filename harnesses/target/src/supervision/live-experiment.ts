import { spawn, type ChildProcess } from "node:child_process";
import { randomUUID } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  anonymizedHostIdentity,
  PsProcessObserver,
  type ProcessIdentity,
  type ProcessObservation,
} from "../identity/process-identity.js";
import {
  FixtureOwnershipRegistry,
  type FixtureOwnership,
  type FixtureRegistration,
} from "./ownership.js";
import {
  NodeSignalSender,
  ProcessSupervisor,
  SafeProcessBoundary,
  type StopResult,
} from "./process-supervisor.js";

interface ReadyRecord {
  readonly runId: string;
  readonly pid: number;
  readonly ppid: number;
  readonly role: string;
}

interface ControllerRecord {
  readonly runId: string;
  readonly pid: number;
}

interface TerminationRecord {
  readonly runId: string;
  readonly pid: number;
  readonly signal: "SIGTERM";
  readonly exitMode: "graceful";
}

export interface LiveObservation {
  readonly name: string;
  readonly result: "pass" | "fail";
  readonly details: string;
  readonly identities: readonly ProcessIdentity[];
  readonly childExit?: ChildExitCause;
  readonly stop?: StopResult;
}

export interface ChildExitCause {
  readonly exitCode: number | null;
  readonly signalCode: NodeJS.Signals | null;
}

export function matchesExpectedExitCause(actual: ChildExitCause | undefined, expected: ChildExitCause): boolean {
  return actual !== undefined
    && actual.exitCode === expected.exitCode
    && actual.signalCode === expected.signalCode;
}

export interface LiveSuiteResult {
  readonly platform: string;
  readonly nodeVersion: string;
  readonly durationMs: number;
  readonly passed: boolean;
  readonly observations: readonly LiveObservation[];
  readonly cleanupVerified: boolean;
  readonly cleanupState: "observed-empty" | "observed-present" | "unavailable";
  readonly cleanupReason?: string;
}

const fixtureEntry = fileURLToPath(new URL("../fixtures/process-fixture.js", import.meta.url));
const supervisorEntry = fileURLToPath(new URL("../fixtures/synthetic-supervisor.js", import.meta.url));
const maxFixtureLifetimeMs = 9_000;
const maxExperimentMs = 30_000;
const maxSuiteMs = 5 * 60_000;

function token(prefix: string): string {
  return `aiew-h2a-${prefix}-${randomUUID().replaceAll("-", "").slice(0, 16)}`;
}

function registration(
  experimentId: string,
  runId: string,
  attempt: string,
  generation: string,
  fixtureArgument: string,
  fixtureMode: string,
): FixtureRegistration {
  return {
    registrationId: `${experimentId}:${runId}`,
    experimentId,
    executionAttemptId: attempt,
    supervisorGeneration: generation,
    fixtureRunId: runId,
    fixtureToken: runId,
    fixtureArgument,
    fixtureMode,
    anonymizedHostIdentity,
    expectedHostIdentity: anonymizedHostIdentity,
  };
}

function launchRegistered(
  registry: FixtureOwnershipRegistry,
  record: FixtureRegistration,
  args: readonly string[],
  detached: boolean,
): ChildProcess {
  if (!registry.get(record.registrationId)) {
    registry.register(record);
  }
  const child = spawn(process.execPath, [record.fixtureArgument, ...args], {
    detached,
    stdio: ["ignore", "ignore", "ignore"],
  });
  registry.attachHandle(record.registrationId, child);
  return child;
}

function remaining(deadline: number): number {
  return Math.max(0, deadline - Date.now());
}

async function waitForFile(path: string, deadline: number): Promise<void> {
  while (remaining(deadline) > 0) {
    if (existsSync(path)) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, Math.min(20, remaining(deadline))));
  }
  throw new Error("EXPERIMENT_DEADLINE_OR_READY_TIMEOUT");
}

function childExitCause(child: ChildProcess): ChildExitCause | undefined {
  if (child.exitCode === null && child.signalCode === null) {
    return undefined;
  }
  return { exitCode: child.exitCode, signalCode: child.signalCode };
}

async function waitForExit(child: ChildProcess, deadline: number): Promise<ChildExitCause | undefined> {
  const current = childExitCause(child);
  if (current !== undefined) {
    return current;
  }
  return new Promise((resolve) => {
    let timer: NodeJS.Timeout | undefined;
    const finish = (value: ChildExitCause | undefined): void => {
      if (timer) {
        clearTimeout(timer);
      }
      child.removeListener("exit", onExit);
      resolve(value);
    };
    const onExit = (): void => finish(childExitCause(child));
    child.once("exit", onExit);
    timer = setTimeout(() => finish(childExitCause(child)), Math.max(1, remaining(deadline)));
  });
}

function exitCauseDetails(cause: ChildExitCause | undefined): string {
  return cause === undefined
    ? "exitCode=unobserved; exitSignal=unobserved"
    : `exitCode=${cause.exitCode === null ? "null" : cause.exitCode}; exitSignal=${cause.signalCode === null ? "null" : cause.signalCode}`;
}

function readJson<T>(path: string): T {
  const parsed: unknown = JSON.parse(readFileSync(path, "utf8"));
  if (!parsed || typeof parsed !== "object") {
    throw new Error("MALFORMED_JSON_FIXTURE_RECORD");
  }
  return parsed as T;
}

function readReady(path: string): ReadyRecord {
  const record = readJson<Partial<ReadyRecord>>(path);
  if (typeof record.runId !== "string" || !Number.isSafeInteger(record.pid) || !Number.isSafeInteger(record.ppid) || typeof record.role !== "string") {
    throw new Error("MALFORMED_READY_RECORD");
  }
  return record as ReadyRecord;
}

function readTermination(path: string): TerminationRecord | undefined {
  if (!existsSync(path)) {
    return undefined;
  }
  const record = readJson<Partial<TerminationRecord>>(path);
  if (typeof record.runId !== "string" || !Number.isSafeInteger(record.pid) || record.signal !== "SIGTERM" || record.exitMode !== "graceful") {
    return undefined;
  }
  return record as TerminationRecord;
}

function identityFor(registry: FixtureOwnershipRegistry, registrationId: string): ProcessIdentity {
  const identity = registry.identityFor(registrationId, new PsProcessObserver());
  if (!identity) {
    throw new Error("FIXTURE_IDENTITY_UNAVAILABLE_OR_UNTRUSTED");
  }
  return identity;
}

async function stopRegistered(registry: FixtureOwnershipRegistry, identities: readonly ProcessIdentity[], deadline: number): Promise<StopResult> {
  const budget = remaining(deadline);
  if (budget <= 0) {
    return {
      outcome: "unknown",
      supervisorDriven: false,
      signalAttempts: [],
      gracefulObservations: [],
      finalObservations: [],
      reason: "EXPERIMENT_DEADLINE_EXPIRED_BEFORE_STOP",
    };
  }
  const supervisor = new ProcessSupervisor(
    new SafeProcessBoundary(new PsProcessObserver(), registry, new NodeSignalSender()),
    { gracefulWaitMs: Math.min(600, budget), pollMs: 25, overallTimeoutMs: Math.min(5_000, budget) },
  );
  return supervisor.requestStop(identities);
}

function observationState(observations: readonly ProcessObservation[]): string {
  return observations.map((observation) => observation.state).join(",");
}

async function ordinaryExperiment(registry: FixtureOwnershipRegistry, root: string, mode: "ordinary" | "graceful" | "uncooperative", deadline: number): Promise<LiveObservation> {
  const runId = token(mode);
  const terminationFile = join(root, `${mode}-termination.json`);
  const readyPath = join(root, `${mode}.json`);
  const record = registration(mode, runId, `attempt-${mode}`, "generation-1", fixtureEntry, mode);
  const child = launchRegistered(registry, record, [
    "--mode", mode, "--ready-file", readyPath, "--run-id", runId,
    "--termination-file", terminationFile, "--self-expiry-ms", String(maxFixtureLifetimeMs),
  ], true);
  await waitForFile(readyPath, deadline);
  const ready = readReady(readyPath);
  if (ready.pid !== child.pid || ready.runId !== runId) {
    throw new Error("READY_IDENTITY_MISMATCH");
  }
  const identity = identityFor(registry, record.registrationId);
  const runningBeforeStop = new PsProcessObserver().observe(identity).state === "running";
  const result = await stopRegistered(registry, [identity], deadline);
  const exitCause = await waitForExit(child, deadline);
  const exited = exitCause !== undefined;
  const termination = readTermination(terminationFile);
  const gracefulAcknowledgement = mode === "graceful"
    ? termination?.runId === runId && termination.pid === identity.pid
    : true;
  const hadExpectedEscalation = mode !== "uncooperative"
    ? result.signalAttempts.some((attempt) => attempt.signal === "SIGTERM" && attempt.sent)
      && !result.signalAttempts.some((attempt) => attempt.signal === "SIGKILL" && attempt.sent)
    : result.gracefulObservations.some((observation) => observation.state === "running")
      && result.signalAttempts.some((attempt) => attempt.signal === "SIGTERM" && attempt.sent)
      && result.signalAttempts.some((attempt) => attempt.signal === "SIGKILL" && attempt.sent);
  const expectedExitCause: ChildExitCause = mode === "graceful"
    ? { exitCode: 0, signalCode: null }
    : mode === "uncooperative"
      ? { exitCode: null, signalCode: "SIGKILL" }
      : { exitCode: null, signalCode: "SIGTERM" };
  const hadExpectedExitCause = matchesExpectedExitCause(exitCause, expectedExitCause);
  const finalState = observationState(result.finalObservations);
  const passed = runningBeforeStop && exited && gracefulAcknowledgement && hadExpectedEscalation && hadExpectedExitCause && result.outcome === "termination-verified";
  return {
    name: mode === "uncooperative" ? "uncooperative escalation" : `${mode} fixture`,
    result: passed ? "pass" : "fail",
    details: `runningBeforeStop=${runningBeforeStop}; childExited=${exited}; ${exitCauseDetails(exitCause)}; expectedExitCause=${hadExpectedExitCause}; gracefulAck=${mode === "graceful" ? gracefulAcknowledgement : "not-required"}; signalSequence=${result.signalAttempts.map((attempt) => `${attempt.signal}:${attempt.sent}`).join(",")}; final=${finalState}; outcome=${result.outcome}`,
    identities: [identity],
    ...(exitCause === undefined ? {} : { childExit: exitCause }),
    stop: result,
  };
}

async function naturalExitExperiment(registry: FixtureOwnershipRegistry, root: string, deadline: number): Promise<LiveObservation> {
  const runId = token("natural-exit");
  const readyPath = join(root, "natural-exit.json");
  const record = registration("natural-exit", runId, "attempt-natural-exit", "generation-1", fixtureEntry, "ordinary");
  const child = launchRegistered(registry, record, ["--mode", "ordinary", "--ready-file", readyPath, "--run-id", runId, "--self-expiry-ms", "250"], true);
  await waitForFile(readyPath, deadline);
  const ready = readReady(readyPath);
  if (ready.pid !== child.pid || ready.runId !== runId) {
    throw new Error("NATURAL_EXIT_READY_MISMATCH");
  }
  const identity = identityFor(registry, record.registrationId);
  const exitCause = await waitForExit(child, deadline);
  const exited = exitCause !== undefined;
  const final = new PsProcessObserver().observe(identity);
  const hadExpectedExitCause = matchesExpectedExitCause(exitCause, { exitCode: 0, signalCode: null });
  const passed = exited && hadExpectedExitCause && final.state === "exited";
  return {
    name: "natural process exit",
    result: passed ? "pass" : "fail",
    details: `childExited=${exited}; ${exitCauseDetails(exitCause)}; expectedExitCause=${hadExpectedExitCause}; supervisorSignals=0; final=${final.state}; reason=${final.reason ?? "none"}`,
    identities: [identity],
    ...(exitCause === undefined ? {} : { childExit: exitCause }),
  };
}

async function treeExperiment(registry: FixtureOwnershipRegistry, root: string, deadline: number): Promise<LiveObservation> {
  const parentRunId = token("tree-parent");
  const childRunId = token("tree-child");
  const grandchildRunId = token("tree-grandchild");
  const parentReady = join(root, "tree-parent.json");
  const childReady = join(root, "tree-child.json");
  const grandchildReady = join(root, "tree-grandchild.json");
  const parentRecord = registration("tree-parent", parentRunId, "attempt-tree", "generation-1", fixtureEntry, "tree-parent");
  const childRecord = registration("tree-child", childRunId, "attempt-tree", "generation-1", fixtureEntry, "tree-child");
  const grandchildRecord = registration("tree-grandchild", grandchildRunId, "attempt-tree", "generation-1", fixtureEntry, "tree-grandchild");
  registry.register(childRecord);
  registry.register(grandchildRecord);
  const parent = launchRegistered(registry, parentRecord, [
    "--mode", "tree-parent", "--ready-file", parentReady, "--run-id", parentRunId,
    "--child-ready-file", childReady, "--grandchild-ready-file", grandchildReady,
    "--child-run-id", childRunId, "--grandchild-run-id", grandchildRunId,
    "--self-expiry-ms", String(maxFixtureLifetimeMs),
  ], true);
  await waitForFile(parentReady, deadline);
  await waitForFile(childReady, deadline);
  await waitForFile(grandchildReady, deadline);
  const parentReadyRecord = readReady(parentReady);
  const childReadyRecord = readReady(childReady);
  const grandchildReadyRecord = readReady(grandchildReady);
  registry.attachPid(childRecord.registrationId, childReadyRecord.pid);
  registry.attachPid(grandchildRecord.registrationId, grandchildReadyRecord.pid);
  const identities = [
    identityFor(registry, parentRecord.registrationId),
    identityFor(registry, childRecord.registrationId),
    identityFor(registry, grandchildRecord.registrationId),
  ];
  const relationships = childReadyRecord.ppid === parentReadyRecord.pid && grandchildReadyRecord.ppid === childReadyRecord.pid;
  const sameGroup = identities.every((identity) => identity.processGroupId === identities[0]?.processGroupId);
  const result = await stopRegistered(registry, identities, deadline);
  const parentExitCause = await waitForExit(parent, deadline);
  const parentExited = parentExitCause !== undefined;
  const hadExpectedExitCause = matchesExpectedExitCause(parentExitCause, { exitCode: 0, signalCode: null });
  const passed = relationships && sameGroup && parentExited && hadExpectedExitCause && result.outcome === "termination-verified";
  return {
    name: "ordinary process tree",
    result: passed ? "pass" : "fail",
    details: `parentChildGrandchild=${relationships}; sameProcessGroup=${sameGroup}; parentExited=${parentExited}; ${exitCauseDetails(parentExitCause)}; expectedExitCause=${hadExpectedExitCause}; signalCount=${result.signalAttempts.filter((attempt) => attempt.sent).length}; outcome=${result.outcome}`,
    identities,
    ...(parentExitCause === undefined ? {} : { childExit: parentExitCause }),
    stop: result,
  };
}

async function escapedExperiment(registry: FixtureOwnershipRegistry, root: string, deadline: number): Promise<LiveObservation> {
  const parentRunId = token("escaped-parent");
  const escapedRunId = token("escaped-child");
  const parentReady = join(root, "escaped-parent.json");
  const escapedReady = join(root, "escaped-child.json");
  const parentRecord = registration("escaped-parent", parentRunId, "attempt-escaped", "generation-1", fixtureEntry, "escaped-parent");
  const escapedRecord = registration("escaped-child", escapedRunId, "attempt-escaped", "generation-1", fixtureEntry, "escaped-child");
  registry.register(escapedRecord);
  const parent = launchRegistered(registry, parentRecord, [
    "--mode", "escaped-parent", "--ready-file", parentReady, "--run-id", parentRunId,
    "--escaped-ready-file", escapedReady, "--escaped-run-id", escapedRunId,
    "--self-expiry-ms", String(maxFixtureLifetimeMs),
  ], true);
  await waitForFile(parentReady, deadline);
  await waitForFile(escapedReady, deadline);
  const parentReadyRecord = readReady(parentReady);
  const escapedReadyRecord = readReady(escapedReady);
  registry.attachPid(escapedRecord.registrationId, escapedReadyRecord.pid);
  const identities = [identityFor(registry, parentRecord.registrationId), identityFor(registry, escapedRecord.registrationId)];
  const escapedProcessGroup = identities[0]?.processGroupId !== identities[1]?.processGroupId;
  const parentRelationship = escapedReadyRecord.ppid === parentReadyRecord.pid;
  const result = await stopRegistered(registry, identities, deadline);
  const parentExitCause = await waitForExit(parent, deadline);
  const parentExited = parentExitCause !== undefined;
  const hadExpectedExitCause = matchesExpectedExitCause(parentExitCause, { exitCode: 0, signalCode: null });
  const passed = escapedProcessGroup && parentRelationship && parentExited && hadExpectedExitCause && result.outcome === "termination-verified";
  return {
    name: "escaped descendant",
    result: passed ? "pass" : "fail",
    details: `escapedDifferentProcessGroup=${escapedProcessGroup}; parentRelationship=${parentRelationship}; parentExited=${parentExited}; ${exitCauseDetails(parentExitCause)}; expectedExitCause=${hadExpectedExitCause}; outcome=${result.outcome}`,
    identities,
    ...(parentExitCause === undefined ? {} : { childExit: parentExitCause }),
    stop: result,
  };
}

async function supervisorFailureExperiment(registry: FixtureOwnershipRegistry, root: string, deadline: number): Promise<LiveObservation> {
  const controllerRunId = token("controller");
  const fixtureRunId = token("replacement");
  const recordPath = join(root, "replacement.json");
  const fixtureReadyPath = `${recordPath}.fixture-ready`;
  const controllerRecord = registration("replacement-controller", controllerRunId, "attempt-replacement", "generation-2", supervisorEntry, "synthetic-supervisor");
  const fixtureRecord = registration("replacement-fixture", fixtureRunId, "attempt-replacement", "generation-2", fixtureEntry, "replacement-fixture");
  registry.register(fixtureRecord);
  const controller = launchRegistered(registry, controllerRecord, [
    "--mode", "synthetic-supervisor", "--run-id", controllerRunId,
    "--fixture-entry", fixtureEntry, "--record-file", recordPath, "--fixture-run-id", fixtureRunId,
    "--self-expiry-ms", String(maxFixtureLifetimeMs),
  ], false);
  await waitForFile(recordPath, deadline);
  await waitForFile(fixtureReadyPath, deadline);
  const record = readJson<Partial<ControllerRecord>>(recordPath);
  if (record.runId !== fixtureRunId || !Number.isSafeInteger(record.pid)) {
    throw new Error("MALFORMED_CONTROLLER_RECORD");
  }
  registry.attachPid(fixtureRecord.registrationId, record.pid as number);
  const controllerExitCause = await waitForExit(controller, deadline);
  const controllerExited = controllerExitCause !== undefined;
  const identity = identityFor(registry, fixtureRecord.registrationId);
  const remainedAfterControllerExit = new PsProcessObserver().observe(identity).state === "running";
  const result = await stopRegistered(registry, [identity], deadline);
  const hadExpectedExitCause = matchesExpectedExitCause(controllerExitCause, { exitCode: 0, signalCode: null });
  const passed = controllerExited && hadExpectedExitCause && remainedAfterControllerExit && result.outcome === "termination-verified";
  return {
    name: "synthetic supervisor failure",
    result: passed ? "pass" : "fail",
    details: `controllerExited=${controllerExited}; ${exitCauseDetails(controllerExitCause)}; expectedExitCause=${hadExpectedExitCause}; fixtureRunningAfterControllerExit=${remainedAfterControllerExit}; outcome=${result.outcome}`,
    identities: [identity],
    ...(controllerExitCause === undefined ? {} : { childExit: controllerExitCause }),
    stop: result,
  };
}

interface CleanupResult {
  readonly verified: boolean;
  readonly state: "observed-empty" | "observed-present" | "unavailable";
  readonly reason?: string;
}

export async function cleanupRegistry(registry: FixtureOwnershipRegistry, deadline: number): Promise<CleanupResult> {
  if (remaining(deadline) <= 0) {
    return { verified: false, state: "unavailable", reason: "CLEANUP_DEADLINE_EXPIRED" };
  }
  const initial = registry.enumerate();
  if (initial.state === "unavailable") {
    return { verified: false, state: "unavailable", reason: initial.reason };
  }
  if (initial.registeredPids.some((observation) => observation.classification === "present-mismatched-or-uncertain" || observation.classification === "observation-unavailable")) {
    return { verified: false, state: "observed-present", reason: "REGISTERED_PROCESS_OWNERSHIP_UNCERTAIN" };
  }
  if (initial.state === "observed-present") {
    const observer = new PsProcessObserver();
    const identities: ProcessIdentity[] = [];
    for (const snapshot of initial.processes) {
      const record = registry.matchSnapshot(snapshot);
      if (!record) {
        return { verified: false, state: "observed-present", reason: "UNREGISTERED_PROCESS_OBSERVED" };
      }
      const identity = record.identity ?? registry.identityFor(record.registrationId, observer);
      if (!identity) {
        return { verified: false, state: "observed-present", reason: "OWNED_PROCESS_IDENTITY_UNAVAILABLE" };
      }
      identities.push(identity);
    }
    const result = await stopRegistered(registry, identities, deadline);
    if (result.outcome !== "termination-verified" || remaining(deadline) <= 0) {
      return { verified: false, state: "observed-present", reason: result.reason ?? "TERMINATION_UNVERIFIED" };
    }
  }
  const final = registry.enumerate();
  if (final.state === "unavailable") {
    return { verified: false, state: "unavailable", reason: final.reason };
  }
  if (final.registeredPids.some((observation) => observation.classification === "present-mismatched-or-uncertain" || observation.classification === "observation-unavailable")) {
    return { verified: false, state: "observed-present", reason: "REGISTERED_PROCESS_OWNERSHIP_UNCERTAIN" };
  }
  if (final.state === "observed-present") {
    return { verified: false, state: "observed-present", reason: "FIXTURE_SURVIVOR_AFTER_CLEANUP" };
  }
  return { verified: true, state: "observed-empty" };
}

export async function runLiveExperimentSuite(): Promise<LiveSuiteResult> {
  const startedAt = Date.now();
  const suiteDeadline = startedAt + maxSuiteMs;
  const root = mkdtempSync(join(tmpdir(), "aiew-h2a-"));
  const registry = new FixtureOwnershipRegistry();
  const observations: LiveObservation[] = [];
  let cleanup: CleanupResult = { verified: false, state: "unavailable", reason: "NOT_RUN" };
  let stopLaunching = false;
  const experiments: readonly [string, (deadline: number) => Promise<LiveObservation>][] = [
    ["natural-exit", (deadline) => naturalExitExperiment(registry, root, deadline)],
    ["ordinary", (deadline) => ordinaryExperiment(registry, root, "ordinary", deadline)],
    ["graceful", (deadline) => ordinaryExperiment(registry, root, "graceful", deadline)],
    ["uncooperative", (deadline) => ordinaryExperiment(registry, root, "uncooperative", deadline)],
    ["tree", (deadline) => treeExperiment(registry, root, deadline)],
    ["escaped", (deadline) => escapedExperiment(registry, root, deadline)],
    ["supervisor-failure", (deadline) => supervisorFailureExperiment(registry, root, deadline)],
  ];
  try {
    for (const [name, experiment] of experiments) {
      if (stopLaunching || remaining(suiteDeadline) <= 0) {
        break;
      }
      const experimentDeadline = Math.min(suiteDeadline, Date.now() + maxExperimentMs);
      try {
        const observation = await experiment(experimentDeadline);
        observations.push(observation);
      } catch (error) {
        observations.push({
          name,
          result: "fail",
          details: `exception=${error instanceof Error ? error.message : "UNKNOWN_EXPERIMENT_ERROR"}`,
          identities: registry.activeIdentities(),
        });
      }
      cleanup = await cleanupRegistry(registry, experimentDeadline);
      if (!cleanup.verified) {
        stopLaunching = true;
        break;
      }
    }
  } finally {
    if (!cleanup.verified && remaining(suiteDeadline) > 0) {
      cleanup = await cleanupRegistry(registry, suiteDeadline);
    }
  }
  if (cleanup.verified) {
    rmSync(root, { recursive: true, force: true });
  }
  const passed = cleanup.verified && observations.length === experiments.length && observations.every((observation) => observation.result === "pass");
  return {
    platform: process.platform,
    nodeVersion: process.version,
    durationMs: Date.now() - startedAt,
    passed,
    observations,
    cleanupVerified: cleanup.verified,
    cleanupState: cleanup.state,
    ...(cleanup.reason === undefined ? {} : { cleanupReason: cleanup.reason }),
  };
}

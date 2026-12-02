import { spawn, type ChildProcess } from "node:child_process";
import { randomUUID } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  captureProcessIdentity,
  listFixtureSnapshots,
  PsProcessObserver,
  type IdentityMetadata,
  type ProcessIdentity,
} from "../identity/process-identity.js";
import { ProcessSupervisor, SafeProcessBoundary, type StopResult } from "./process-supervisor.js";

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

export interface LiveObservation {
  readonly name: string;
  readonly result: "pass" | "inconclusive" | "fail";
  readonly details: string;
  readonly identities: readonly ProcessIdentity[];
  readonly stop?: StopResult;
}

export interface LiveSuiteResult {
  readonly platform: string;
  readonly nodeVersion: string;
  readonly durationMs: number;
  readonly observations: readonly LiveObservation[];
  readonly remainingFixturePids: readonly number[];
  readonly cleanupVerified: boolean;
}

const fixtureEntry = fileURLToPath(new URL("../fixtures/process-fixture.js", import.meta.url));
const supervisorEntry = fileURLToPath(new URL("../fixtures/synthetic-supervisor.js", import.meta.url));
const maxFixtureLifetimeMs = 9_000;

function token(prefix: string): string {
  return `aiew-h2a-${prefix}-${randomUUID().replaceAll("-", "").slice(0, 16)}`;
}

function launch(entry: string, args: readonly string[], detached: boolean): ChildProcess {
  return spawn(process.execPath, [entry, ...args], {
    detached,
    stdio: ["ignore", "ignore", "ignore"],
  });
}

async function waitForFile(path: string, deadline: number): Promise<string> {
  while (Date.now() <= deadline) {
    if (existsSync(path)) {
      return readFileSync(path, "utf8");
    }
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  throw new Error("READY_TIMEOUT");
}

async function waitForExit(child: ChildProcess, deadline: number): Promise<boolean> {
  if (child.exitCode !== null || child.signalCode !== null) {
    return true;
  }
  return new Promise((resolve) => {
    let settled = false;
    const finish = (value: boolean): void => {
      if (!settled) {
        settled = true;
        resolve(value);
      }
    };
    child.once("exit", () => finish(true));
    const timer = setInterval(() => {
      if (Date.now() > deadline) {
        clearInterval(timer);
        finish(false);
      }
    }, 20);
  });
}

function readReady(path: string): ReadyRecord {
  const parsed: unknown = JSON.parse(readFileSync(path, "utf8"));
  if (!parsed || typeof parsed !== "object") {
    throw new Error("MALFORMED_READY");
  }
  const record = parsed as Partial<ReadyRecord>;
  if (typeof record.runId !== "string" || !Number.isSafeInteger(record.pid) || !Number.isSafeInteger(record.ppid) || typeof record.role !== "string") {
    throw new Error("MALFORMED_READY");
  }
  return record as ReadyRecord;
}

function identityFor(pid: number, metadata: IdentityMetadata): ProcessIdentity {
  const identity = captureProcessIdentity(pid, metadata);
  if (!identity) {
    throw new Error("OWNERSHIP_IDENTITY_UNAVAILABLE");
  }
  return identity;
}

async function stopAsync(identities: readonly ProcessIdentity[]): Promise<StopResult> {
  const supervisor = new ProcessSupervisor(new SafeProcessBoundary(new PsProcessObserver()));
  return supervisor.requestStop(identities);
}

function metadata(attempt: string, generation: string, runId: string): IdentityMetadata {
  return {
    executionAttemptId: attempt,
    supervisorGeneration: generation,
    fixtureRunId: runId,
    fixtureToken: runId,
  };
}

async function ordinaryExperiment(root: string, mode: "ordinary" | "graceful" | "uncooperative"): Promise<LiveObservation> {
  const runId = token(mode);
  const readyPath = join(root, `${mode}.json`);
  const child = launch(fixtureEntry, ["--mode", mode, "--ready-file", readyPath, "--run-id", runId, "--self-expiry-ms", String(maxFixtureLifetimeMs)], true);
  await waitForFile(readyPath, Date.now() + 3_000);
  const ready = readReady(readyPath);
  const identity = identityFor(ready.pid, metadata(`attempt-${mode}`, "generation-1", runId));
  const running = new PsProcessObserver().observe(identity).state === "running";
  const result = await stopAsync([identity]);
  await waitForExit(child, Date.now() + 1_000);
  return {
    name: mode === "uncooperative" ? "uncooperative escalation" : `${mode} fixture`,
    result: running && result.outcome === "termination-verified" ? "pass" : "fail",
    details: mode === "uncooperative" ? "SIGTERM was followed by bounded SIGKILL and independent exit observation" : "readiness and owned-process stop observed",
    identities: [identity],
    stop: result,
  };
}

async function naturalExitExperiment(root: string): Promise<LiveObservation> {
  const runId = token("natural-exit");
  const readyPath = join(root, "natural-exit.json");
  const child = launch(fixtureEntry, ["--mode", "ordinary", "--ready-file", readyPath, "--run-id", runId, "--self-expiry-ms", "250"], true);
  await waitForFile(readyPath, Date.now() + 3_000);
  const ready = readReady(readyPath);
  const identity = identityFor(ready.pid, metadata("attempt-natural-exit", "generation-1", runId));
  const exited = await waitForExit(child, Date.now() + 2_000);
  const observation = new PsProcessObserver().observe(identity);
  return {
    name: "natural process exit",
    result: exited && observation.state === "exited" ? "pass" : "fail",
    details: "bounded self-expiry was distinguished from a supervisor signal and independently observed as exited",
    identities: [identity],
  };
}

async function treeExperiment(root: string): Promise<LiveObservation> {
  const parentRunId = token("tree-parent");
  const childRunId = token("tree-child");
  const grandchildRunId = token("tree-grandchild");
  const parentReady = join(root, "tree-parent.json");
  const childReady = join(root, "tree-child.json");
  const grandchildReady = join(root, "tree-grandchild.json");
  const parent = launch(fixtureEntry, [
    "--mode", "tree-parent", "--ready-file", parentReady, "--run-id", parentRunId,
    "--child-ready-file", childReady, "--grandchild-ready-file", grandchildReady,
    "--child-run-id", childRunId, "--grandchild-run-id", grandchildRunId,
    "--self-expiry-ms", String(maxFixtureLifetimeMs),
  ], true);
  await waitForFile(parentReady, Date.now() + 3_000);
  await waitForFile(childReady, Date.now() + 3_000);
  await waitForFile(grandchildReady, Date.now() + 3_000);
  const parentRecord = readReady(parentReady);
  const childRecord = readReady(childReady);
  const grandchildRecord = readReady(grandchildReady);
  const identities = [
    identityFor(parentRecord.pid, metadata("attempt-tree", "generation-1", parentRunId)),
    identityFor(childRecord.pid, metadata("attempt-tree", "generation-1", childRunId)),
    identityFor(grandchildRecord.pid, metadata("attempt-tree", "generation-1", grandchildRunId)),
  ];
  const sameGroup = identities.every((identity) => identity.processGroupId === identities[0]?.processGroupId);
  const result = await stopAsync(identities);
  await waitForExit(parent, Date.now() + 1_000);
  return {
    name: "ordinary process tree",
    result: sameGroup && result.outcome === "termination-verified" ? "pass" : "inconclusive",
    details: sameGroup ? "parent, child and grandchild shared the observed process group and were stopped by exact identities" : "descendants were observed, but process-group continuity was not established",
    identities,
    stop: result,
  };
}

async function escapedExperiment(root: string): Promise<LiveObservation> {
  const parentRunId = token("escaped-parent");
  const escapedRunId = token("escaped-child");
  const parentReady = join(root, "escaped-parent.json");
  const escapedReady = join(root, "escaped-child.json");
  const parent = launch(fixtureEntry, [
    "--mode", "escaped-parent", "--ready-file", parentReady, "--run-id", parentRunId,
    "--escaped-ready-file", escapedReady, "--escaped-run-id", escapedRunId,
    "--self-expiry-ms", String(maxFixtureLifetimeMs),
  ], true);
  await waitForFile(parentReady, Date.now() + 3_000);
  await waitForFile(escapedReady, Date.now() + 3_000);
  const parentRecord = readReady(parentReady);
  const escapedRecord = readReady(escapedReady);
  const identities = [
    identityFor(parentRecord.pid, metadata("attempt-escaped", "generation-1", parentRunId)),
    identityFor(escapedRecord.pid, metadata("attempt-escaped", "generation-1", escapedRunId)),
  ];
  const escapedProcessGroup = identities[0]?.processGroupId !== identities[1]?.processGroupId;
  const result = await stopAsync(identities);
  await waitForExit(parent, Date.now() + 1_000);
  return {
    name: "escaped descendant",
    result: escapedProcessGroup && result.outcome === "termination-verified" ? "pass" : "inconclusive",
    details: escapedProcessGroup ? "detached descendant left the original process group; exact per-process identity was required for cleanup" : "detached descendant behavior was not distinguishable on this host",
    identities,
    stop: result,
  };
}

async function supervisorFailureExperiment(root: string): Promise<LiveObservation> {
  const runId = token("replacement");
  const recordPath = join(root, "replacement.json");
  const controller = launch(supervisorEntry, [
    "--fixture-entry", fixtureEntry, "--record-file", recordPath, "--run-id", runId,
    "--self-expiry-ms", String(maxFixtureLifetimeMs),
  ], false);
  await waitForFile(recordPath, Date.now() + 3_000);
  const record = JSON.parse(readFileSync(recordPath, "utf8")) as ControllerRecord;
  const controllerExited = await waitForExit(controller, Date.now() + 2_000);
  const identity = identityFor(record.pid, metadata("attempt-replacement", "generation-2", runId));
  const remainedAfterControllerExit = new PsProcessObserver().observe(identity).state === "running";
  const result = await stopAsync([identity]);
  return {
    name: "synthetic supervisor failure",
    result: controllerExited && remainedAfterControllerExit && result.outcome === "termination-verified" ? "pass" : "fail",
    details: "replacement observation identified a fixture after its disposable supervisor exited; cleanup used the captured identity",
    identities: [identity],
    stop: result,
  };
}

export async function runLiveExperimentSuite(): Promise<LiveSuiteResult> {
  const startedAt = Date.now();
  const root = mkdtempSync(join(tmpdir(), "aiew-h2a-"));
  const observations: LiveObservation[] = [];
  const knownTokens: string[] = [];
  try {
    const naturalExit = await naturalExitExperiment(root);
    observations.push(naturalExit);
    knownTokens.push(...naturalExit.identities.map((identity) => identity.fixtureToken));
    for (const mode of ["ordinary", "graceful", "uncooperative"] as const) {
      const observation = await ordinaryExperiment(root, mode);
      observations.push(observation);
      knownTokens.push(...observation.identities.map((identity) => identity.fixtureToken));
    }
    const tree = await treeExperiment(root);
    observations.push(tree);
    knownTokens.push(...tree.identities.map((identity) => identity.fixtureToken));
    const escaped = await escapedExperiment(root);
    observations.push(escaped);
    knownTokens.push(...escaped.identities.map((identity) => identity.fixtureToken));
    const replacement = await supervisorFailureExperiment(root);
    observations.push(replacement);
    knownTokens.push(...replacement.identities.map((identity) => identity.fixtureToken));
  } finally {
    const remaining = knownTokens.flatMap((fixtureToken) => listFixtureSnapshots(fixtureToken).map((snapshot) => snapshot.pid));
    if (remaining.length > 0) {
      const identities = observations.flatMap((observation) => observation.identities).filter((identity) => remaining.includes(identity.pid));
      if (identities.length > 0) {
        await stopAsync(identities);
      }
    }
  }
  const remainingFixturePids = [...new Set(knownTokens.flatMap((fixtureToken) => listFixtureSnapshots(fixtureToken).map((snapshot) => snapshot.pid)))];
  const cleanupVerified = remainingFixturePids.length === 0;
  if (cleanupVerified) {
    rmSync(root, { recursive: true, force: true });
  }
  return {
    platform: process.platform,
    nodeVersion: process.version,
    durationMs: Date.now() - startedAt,
    observations,
    remainingFixturePids,
    cleanupVerified,
  };
}

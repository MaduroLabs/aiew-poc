import assert from "node:assert/strict";
import { once } from "node:events";
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { test } from "node:test";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  anonymizedHostIdentity,
  captureProcessIdentity,
  exactFixtureCommand,
  parseLinuxProcStat,
  PsProcessObserver,
  readSnapshotResult,
  type ProcessIdentity,
  type ProcessEnumeration,
  type ProcessObservation,
  type ProcessObserver,
} from "../src/identity/process-identity.js";
import { FixtureOwnershipRegistry } from "../src/supervision/ownership.js";
import { cleanupRegistry, matchesExpectedExitCause } from "../src/supervision/live-experiment.js";
import {
  ProcessSupervisor,
  SafeProcessBoundary,
  type SignalAttempt,
  type SignalSender,
  type StopSignal,
} from "../src/supervision/process-supervisor.js";

const baseIdentity: ProcessIdentity = {
  executionAttemptId: "attempt-test",
  supervisorGeneration: "generation-test",
  fixtureRunId: "fixture-token-test",
  fixtureToken: "fixture-token-test",
  fixtureArgument: "/fixture/process-fixture.js",
  fixtureMode: "ordinary",
  pid: 41234,
  processGroupId: 41234,
  observedStartIdentity: "start-test",
  anonymizedHostIdentity,
};

function key(identity: ProcessIdentity): string {
  return `${identity.pid}:${identity.processGroupId}:${identity.observedStartIdentity}:${identity.fixtureToken}`;
}

function registryFor(identity: ProcessIdentity = baseIdentity, enumerateProcesses: () => ProcessEnumeration = () => ({ state: "observed-empty", snapshots: [] })) : FixtureOwnershipRegistry {
  const registry = new FixtureOwnershipRegistry(enumerateProcesses);
  registry.register({
    registrationId: "experiment:fixture-token-test",
    experimentId: "experiment",
    executionAttemptId: identity.executionAttemptId,
    supervisorGeneration: identity.supervisorGeneration,
    fixtureRunId: identity.fixtureRunId,
    fixtureToken: identity.fixtureToken,
    fixtureArgument: identity.fixtureArgument,
    fixtureMode: identity.fixtureMode,
    anonymizedHostIdentity,
    expectedHostIdentity: anonymizedHostIdentity,
  });
  registry.attachPid("experiment:fixture-token-test", identity.pid);
  registry.attachIdentity("experiment:fixture-token-test", identity);
  return registry;
}

class FakeObserver implements ProcessObserver {
  public states = new Map<string, "running" | "exited" | "unknown">([[key(baseIdentity), "running"]]);
  public reason = "INJECTED_UNKNOWN";

  public observe(identity: ProcessIdentity): ProcessObservation {
    const state = this.states.get(key(identity)) ?? "unknown";
    return state === "unknown"
      ? { state, identity, reason: this.reason }
      : { state, identity };
  }
}

class FakeSender implements SignalSender {
  public readonly attempts: readonly SignalAttempt[] = [];
  public readonly mutableAttempts: SignalAttempt[] = [];
  public killMakesExit = true;
  public termMakesExit = true;
  public constructor(private readonly observer: FakeObserver) {}

  public send(pid: number, signal: StopSignal): void {
    const identity = baseIdentity.pid === pid ? baseIdentity : undefined;
    if (!identity) {
      throw new Error("UNEXPECTED_PID");
    }
    this.mutableAttempts.push({ identity, signal, sent: true });
    if (signal === "SIGTERM" && this.termMakesExit) {
      this.observer.states.set(key(identity), "exited");
    }
    if (signal === "SIGKILL" && this.killMakesExit) {
      this.observer.states.set(key(identity), "exited");
    }
  }
}

function boundaryFixture(termMakesExit = true): { observer: FakeObserver; sender: FakeSender; boundary: SafeProcessBoundary; registry: FixtureOwnershipRegistry } {
  const observer = new FakeObserver();
  const sender = new FakeSender(observer);
  sender.termMakesExit = termMakesExit;
  const registry = registryFor();
  return { observer, sender, boundary: new SafeProcessBoundary(observer, registry, sender), registry };
}

test("authorized SafeProcessBoundary revalidates and signals through the injected sender", () => {
  const { boundary, sender } = boundaryFixture();
  const result = boundary.signal(baseIdentity, "SIGTERM");
  assert.equal(result.sent, true);
  assert.deepEqual(sender.mutableAttempts.map((attempt) => attempt.signal), ["SIGTERM"]);
});

test("missing observation evidence fails closed before signaling", () => {
  const observer: ProcessObserver = { observe: (identity) => ({ state: "unknown", identity, reason: "PROCESS_ENUMERATION_UNAVAILABLE" }) };
  const registry = registryFor();
  const sender: SignalSender = { send: () => { throw new Error("SIGNAL_MUST_NOT_RUN"); } };
  const boundary = new SafeProcessBoundary(observer, registry, sender);
  assert.equal(boundary.signal(baseIdentity, "SIGKILL").sent, false);
});

test("unregistered, malformed and mismatched-host identities cannot signal", () => {
  const { boundary, sender } = boundaryFixture();
  assert.equal(boundary.signal({ ...baseIdentity, observedStartIdentity: "other-start" }, "SIGTERM").sent, false);
  assert.equal(boundary.signal({ ...baseIdentity, fixtureToken: "misleading-token", fixtureRunId: "misleading-token" }, "SIGTERM").sent, false);
  assert.equal(boundary.signal({ ...baseIdentity, anonymizedHostIdentity: "host-other" }, "SIGTERM").sent, false);
  assert.equal(sender.mutableAttempts.length, 0);
});

test("empty or malformed registration fields are rejected", () => {
  const registry = new FixtureOwnershipRegistry();
  assert.throws(() => registry.register({
    registrationId: "",
    experimentId: "experiment",
    executionAttemptId: "attempt",
    supervisorGeneration: "generation",
    fixtureRunId: "run",
    fixtureToken: "run",
    fixtureArgument: "/fixture.js",
    fixtureMode: "ordinary",
    anonymizedHostIdentity,
    expectedHostIdentity: anonymizedHostIdentity,
  }));
  assert.throws(() => registry.register({
    registrationId: "experiment:run",
    experimentId: "experiment",
    executionAttemptId: "attempt",
    supervisorGeneration: "generation",
    fixtureRunId: "run",
    fixtureToken: "different-token",
    fixtureArgument: "/fixture.js",
    fixtureMode: "ordinary",
    anonymizedHostIdentity,
    expectedHostIdentity: anonymizedHostIdentity,
  }));
});

test("exact fixture arguments distinguish a parent token from a descendant token", () => {
  const parent = {
    ...baseIdentity,
    fixtureRunId: "parent-run",
    fixtureToken: "parent-run",
    fixtureMode: "tree-parent",
  };
  const child = { ...parent, fixtureRunId: "child-run", fixtureToken: "child-run", fixtureMode: "tree-child" };
  const command = "/node /fixture/process-fixture.js --mode tree-parent --run-id parent-run --child-run-id child-run";
  assert.equal(exactFixtureCommand(command, parent), true);
  assert.equal(exactFixtureCommand(command, child), false);
  assert.equal(exactFixtureCommand(command.replace("parent-run", "parent-run-misleading"), parent), false);
});

test("pre-registered ownership survives readiness timeout and identity-capture exception", () => {
  const registry = new FixtureOwnershipRegistry();
  registry.register({
    registrationId: "timeout:run-timeout",
    experimentId: "timeout",
    executionAttemptId: "attempt",
    supervisorGeneration: "generation",
    fixtureRunId: "run-timeout",
    fixtureToken: "run-timeout",
    fixtureArgument: "/fixture/process-fixture.js",
    fixtureMode: "ordinary",
    anonymizedHostIdentity,
    expectedHostIdentity: anonymizedHostIdentity,
  });
  assert.equal(registry.get("timeout:run-timeout")?.pid, undefined);
  assert.equal(registry.all().length, 1);
  assert.deepEqual(registry.enumerate(), {
    state: "unavailable",
    reason: "REGISTERED_FIXTURE_PID_UNAVAILABLE",
    registeredPids: [],
  });
});

test("unavailable and malformed process enumeration remain explicit", () => {
  const unavailable = new FixtureOwnershipRegistry(() => ({ state: "unavailable", reason: "INJECTED_UNAVAILABLE" }));
  assert.deepEqual(unavailable.enumerate(), { state: "unavailable", reason: "INJECTED_UNAVAILABLE", registeredPids: [] });
  const malformed = new FixtureOwnershipRegistry(() => ({ state: "unavailable", reason: "MALFORMED_PROCESS_ROW" }));
  assert.deepEqual(malformed.enumerate(), { state: "unavailable", reason: "MALFORMED_PROCESS_ROW", registeredPids: [] });
  const empty = new FixtureOwnershipRegistry(() => ({ state: "observed-empty", snapshots: [] }));
  assert.deepEqual(empty.enumerate(), { state: "observed-empty", processes: [], registeredPids: [] });
});

test("registered PID command mismatch remains present and blocks cleanup before signaling", async () => {
  const mismatchedSnapshot = {
    pid: baseIdentity.pid,
    parentPid: 1,
    processGroupId: baseIdentity.processGroupId,
    observedStartIdentity: baseIdentity.observedStartIdentity,
    state: "S",
    command: "/node /fixture/process-fixture.js --mode ordinary --run-id another-run",
  };
  const registry = registryFor(baseIdentity, () => ({ state: "observed-present", snapshots: [mismatchedSnapshot] }));
  const enumeration = registry.enumerate();
  assert.deepEqual(enumeration, {
    state: "observed-present",
    processes: [mismatchedSnapshot],
    registeredPids: [{
      registrationId: "experiment:fixture-token-test",
      pid: baseIdentity.pid,
      classification: "present-mismatched-or-uncertain",
      snapshot: mismatchedSnapshot,
    }],
  });
  assert.deepEqual(await cleanupRegistry(registry, Date.now() + 100), {
    verified: false,
    state: "observed-present",
    reason: "REGISTERED_PROCESS_OWNERSHIP_UNCERTAIN",
  });
});

test("failed process-table enumeration is observation-unavailable for every registered PID", async () => {
  const registry = registryFor(baseIdentity, () => ({ state: "unavailable", reason: "PROCESS_TABLE_FAILED" }));
  assert.deepEqual(registry.enumerate(), {
    state: "unavailable",
    reason: "PROCESS_TABLE_FAILED",
    registeredPids: [{
      registrationId: "experiment:fixture-token-test",
      pid: baseIdentity.pid,
      classification: "observation-unavailable",
    }],
  });
  assert.deepEqual(await cleanupRegistry(registry, Date.now() + 100), {
    verified: false,
    state: "unavailable",
    reason: "PROCESS_TABLE_FAILED",
  });
});

test("Linux proc stat parsing uses field 22 and fails closed on malformed rows", () => {
  const fields: string[] = Array.from({ length: 20 }, (_, index) => index === 0 ? "S" : index === 1 ? "42" : index === 2 ? "41234" : index === 19 ? "987654" : "0");
  assert.deepEqual(parseLinuxProcStat(`123 (fixture with ) punctuation) ${fields.join(" ")}`), {
    parentPid: 42,
    processGroupId: 41234,
    state: "S",
    startTime: "987654",
  });
  assert.equal(parseLinuxProcStat("123 (fixture) S 42 41234"), undefined);
  const malformedFields = [...fields];
  malformedFields[19] = "not-a-start";
  assert.equal(parseLinuxProcStat(`123 (fixture) ${malformedFields.join(" ")}`), undefined);
});

test("incorrect direct-child exit causes are rejected", () => {
  assert.equal(matchesExpectedExitCause({ exitCode: 0, signalCode: null }, { exitCode: null, signalCode: "SIGKILL" }), false);
  assert.equal(matchesExpectedExitCause({ exitCode: null, signalCode: "SIGTERM" }, { exitCode: null, signalCode: "SIGKILL" }), false);
  assert.equal(matchesExpectedExitCause({ exitCode: null, signalCode: "SIGKILL" }, { exitCode: null, signalCode: "SIGKILL" }), true);
});

test("Linux fixture start identity remains stable across an elapsed-time boundary and denies mismatch", { skip: process.platform !== "linux" }, async () => {
  const root = mkdtempSync(join(tmpdir(), "aiew-h2a-linux-"));
  const fixtureArgument = fileURLToPath(new URL("../src/fixtures/process-fixture.js", import.meta.url));
  const runId = "linux-start-identity-regression";
  const child = spawn(process.execPath, [
    fixtureArgument,
    "--mode", "ordinary",
    "--ready-file", join(root, "ready.json"),
    "--run-id", runId,
    "--self-expiry-ms", "5000",
  ], { stdio: "ignore" });
  try {
    const metadata = {
      executionAttemptId: "attempt-linux-start-identity",
      supervisorGeneration: "generation-linux-start-identity",
      fixtureRunId: runId,
      fixtureToken: runId,
      fixtureArgument,
      fixtureMode: "ordinary",
      anonymizedHostIdentity,
    };
    let identity: ProcessIdentity | undefined;
    const deadline = Date.now() + 2_000;
    while (Date.now() < deadline && identity === undefined) {
      if (child.pid !== undefined) {
        identity = captureProcessIdentity(child.pid, metadata);
      }
      if (identity === undefined) {
        await new Promise((resolve) => setTimeout(resolve, 20));
      }
    }
    assert.ok(identity);
    const initial = readSnapshotResult(identity.pid);
    assert.equal(initial.kind, "present");
    await new Promise((resolve) => setTimeout(resolve, 1_100));
    assert.equal(new PsProcessObserver().observe(identity).state, "running");
    assert.equal(new PsProcessObserver().observe({ ...identity, observedStartIdentity: "proc-starttime:0" }).state, "unknown");
  } finally {
    if (child.exitCode === null && child.signalCode === null) {
      const exited = once(child, "exit");
      child.kill("SIGKILL");
      await exited;
    }
    rmSync(root, { recursive: true, force: true });
  }
});

test("cleanup refuses unavailable enumeration and unbound active ownership", async () => {
  const unavailable = new FixtureOwnershipRegistry(() => ({ state: "unavailable", reason: "INJECTED_UNAVAILABLE" }));
  assert.deepEqual(await cleanupRegistry(unavailable, Date.now() + 100), {
    verified: false,
    state: "unavailable",
    reason: "INJECTED_UNAVAILABLE",
  });
  const active = new FixtureOwnershipRegistry(() => ({
    state: "observed-present",
    snapshots: [{
      pid: baseIdentity.pid,
      parentPid: 1,
      processGroupId: baseIdentity.processGroupId,
      observedStartIdentity: baseIdentity.observedStartIdentity,
      state: "S",
      command: "/node /fixture/process-fixture.js --mode ordinary --run-id fixture-token-test",
    }],
  }));
  active.register({
    registrationId: "active:fixture-token-test",
    experimentId: "active",
    executionAttemptId: baseIdentity.executionAttemptId,
    supervisorGeneration: baseIdentity.supervisorGeneration,
    fixtureRunId: baseIdentity.fixtureRunId,
    fixtureToken: baseIdentity.fixtureToken,
    fixtureArgument: baseIdentity.fixtureArgument,
    fixtureMode: baseIdentity.fixtureMode,
    anonymizedHostIdentity,
    expectedHostIdentity: anonymizedHostIdentity,
  });
  active.attachPid("active:fixture-token-test", baseIdentity.pid);
  assert.deepEqual(await cleanupRegistry(active, Date.now() + 100), {
    verified: false,
    state: "observed-present",
    reason: "OWNED_PROCESS_IDENTITY_UNAVAILABLE",
  });
});

test("a process exiting before the stop request is independently observed", async () => {
  const { boundary, observer } = boundaryFixture();
  observer.states.set(key(baseIdentity), "exited");
  const supervisor = new ProcessSupervisor(boundary, { gracefulWaitMs: 1, pollMs: 1, overallTimeoutMs: 20 });
  const result = await supervisor.requestStop([baseIdentity]);
  assert.equal(result.outcome, "termination-verified");
  assert.equal(result.supervisorDriven, false);
  assert.equal(result.finalObservations[0]?.state, "exited");
});

test("graceful SIGTERM is the only accepted signal when the fixture exits", async () => {
  const { boundary, sender } = boundaryFixture();
  const supervisor = new ProcessSupervisor(boundary, { gracefulWaitMs: 2, pollMs: 1, overallTimeoutMs: 20 });
  const result = await supervisor.requestStop([baseIdentity]);
  assert.equal(result.outcome, "termination-verified");
  assert.deepEqual(sender.mutableAttempts.map((attempt) => attempt.signal), ["SIGTERM"]);
});

test("uncooperative survival requires actual SIGKILL escalation", async () => {
  const { boundary, sender } = boundaryFixture(false);
  const supervisor = new ProcessSupervisor(boundary, { gracefulWaitMs: 2, pollMs: 1, overallTimeoutMs: 30 });
  const result = await supervisor.requestStop([baseIdentity]);
  assert.equal(result.outcome, "termination-verified");
  assert.equal(result.gracefulObservations[0]?.state, "running");
  assert.deepEqual(sender.mutableAttempts.map((attempt) => attempt.signal), ["SIGTERM", "SIGKILL"]);
});

test("failed SIGKILL escalation cannot report a verified stop", async () => {
  const { boundary, sender } = boundaryFixture(false);
  sender.killMakesExit = false;
  const supervisor = new ProcessSupervisor(boundary, { gracefulWaitMs: 2, pollMs: 1, overallTimeoutMs: 10 });
  const result = await supervisor.requestStop([baseIdentity]);
  assert.equal(result.outcome, "unknown");
  assert.deepEqual(sender.mutableAttempts.map((attempt) => attempt.signal), ["SIGTERM", "SIGKILL"]);
});

test("duplicate stop is idempotent but a conflicting identity set is rejected", async () => {
  const { boundary } = boundaryFixture();
  const supervisor = new ProcessSupervisor(boundary, { gracefulWaitMs: 1, pollMs: 1, overallTimeoutMs: 20 });
  const first = supervisor.requestStop([baseIdentity]);
  const duplicate = supervisor.requestStop([{ ...baseIdentity }]);
  const conflicting = await supervisor.requestStop([{ ...baseIdentity, pid: 41235 }]);
  assert.equal(first, duplicate);
  assert.equal(conflicting.outcome, "unknown");
  assert.equal(conflicting.reason, "CONFLICTING_STOP_REQUEST");
  assert.equal((await first).outcome, "termination-verified");
});

test("stop polling is bounded by the injected deadline", async () => {
  const { boundary } = boundaryFixture(false);
  let now = 0;
  const supervisor = new ProcessSupervisor(boundary, {
    gracefulWaitMs: 4,
    pollMs: 2,
    overallTimeoutMs: 5,
    now: () => now,
    sleep: async (ms) => { now += ms; },
  });
  const result = await supervisor.requestStop([baseIdentity]);
  assert.equal(result.outcome, "unknown");
  assert.ok(now <= 6);
});

import assert from "node:assert/strict";
import { test } from "node:test";

import type { ProcessIdentity, ProcessObservation, ProcessObserver } from "../src/identity/process-identity.js";
import { ProcessSupervisor, SafeProcessBoundary, type ProcessBoundary, type SignalAttempt, type StopSignal } from "../src/supervision/process-supervisor.js";

const baseIdentity: ProcessIdentity = {
  executionAttemptId: "attempt-test",
  supervisorGeneration: "generation-test",
  fixtureRunId: "fixture-test",
  fixtureToken: "fixture-token-test",
  pid: 41234,
  processGroupId: 41234,
  observedStartIdentity: "start-test",
  anonymizedHostIdentity: "host-test",
};

function key(identity: ProcessIdentity): string {
  return `${identity.pid}:${identity.processGroupId}:${identity.observedStartIdentity}:${identity.fixtureToken}`;
}

class FakeBoundary implements ProcessBoundary {
  public readonly signals: SignalAttempt[] = [];
  public running = new Set([key(baseIdentity)]);
  public mismatch = false;
  public uncertain = false;

  public observe(identity: ProcessIdentity): ProcessObservation {
    if (this.uncertain) {
      return { state: "unknown", identity, reason: "INJECTED_UNCERTAINTY" };
    }
    if (this.mismatch) {
      return { state: "unknown", identity, reason: "IDENTITY_MISMATCH" };
    }
    return {
      state: this.running.has(key(identity)) ? "running" : "exited",
      identity,
    };
  }

  public signal(identity: ProcessIdentity, signal: StopSignal): SignalAttempt {
    const observation = this.observe(identity);
    if (observation.state !== "running") {
      const attempt = { identity, signal, sent: false, reason: observation.reason ?? "NOT_RUNNING" };
      this.signals.push(attempt);
      return attempt;
    }
    const attempt = { identity, signal, sent: true };
    this.signals.push(attempt);
    if (signal === "SIGTERM") {
      this.running.delete(key(identity));
    }
    if (signal === "SIGKILL") {
      this.running.delete(key(identity));
    }
    return attempt;
  }
}

test("identity mismatch is rejected before signaling", () => {
  const boundary = new FakeBoundary();
  boundary.mismatch = true;
  const result = boundary.signal(baseIdentity, "SIGTERM");
  assert.equal(result.sent, false);
  assert.equal(boundary.signals.length, 1);
});
test("missing ownership evidence is fail closed", () => {
  const observer: ProcessObserver = { observe: (identity) => ({ state: "unknown", identity, reason: "IDENTITY_UNAVAILABLE" }) };
  const boundary = new SafeProcessBoundary(observer);
  assert.equal(boundary.signal(baseIdentity, "SIGKILL").sent, false);
});

test("a simulated PID-reuse start identity is rejected before signaling", () => {
  const boundary = new FakeBoundary();
  const reused = { ...baseIdentity, observedStartIdentity: "different-start" };
  const result = boundary.signal(reused, "SIGTERM");
  assert.equal(result.sent, false);
});

test("a process-group identity mismatch is rejected before signaling", () => {
  const boundary = new FakeBoundary();
  const moved = { ...baseIdentity, processGroupId: baseIdentity.processGroupId + 1 };
  const result = boundary.signal(moved, "SIGTERM");
  assert.equal(result.sent, false);
});

test("a process exiting between observation and stop is independently verified", async () => {
  const boundary = new FakeBoundary();
  boundary.running.clear();
  const supervisor = new ProcessSupervisor(boundary, { gracefulWaitMs: 1, pollMs: 1 });
  const result = await supervisor.requestStop([baseIdentity]);
  assert.equal(result.outcome, "termination-verified");
  assert.equal(result.supervisorDriven, false);
  assert.equal(result.finalObservations[0]?.state, "exited");
});

test("uncertain termination does not become successful stop", async () => {
  const boundary = new FakeBoundary();
  boundary.uncertain = true;
  const supervisor = new ProcessSupervisor(boundary, { gracefulWaitMs: 1, pollMs: 1 });
  const result = await supervisor.requestStop([baseIdentity]);
  assert.equal(result.outcome, "unknown");
  assert.equal(result.finalObservations[0]?.state, "unknown");
  assert.equal(boundary.signals.length, 1);
});

test("duplicate stop requests share one bounded action", async () => {
  const boundary = new FakeBoundary();
  const supervisor = new ProcessSupervisor(boundary, { gracefulWaitMs: 1, pollMs: 1 });
  const first = supervisor.requestStop([baseIdentity]);
  const second = supervisor.requestStop([baseIdentity]);
  assert.equal(first, second);
  const result = await first;
  assert.equal(result.outcome, "termination-verified");
  assert.equal(boundary.signals.length, 1);
});

test("safe boundary rejects an exited or unknown identity without a broad signal", () => {
  const boundary = new FakeBoundary();
  boundary.running.clear();
  assert.equal(boundary.signal(baseIdentity, "SIGTERM").sent, false);
  boundary.mismatch = true;
  assert.equal(boundary.signal(baseIdentity, "SIGKILL").sent, false);
});

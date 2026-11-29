import assert from "node:assert/strict";
import { test } from "node:test";

import {
  MockRuntimeRouter,
  OperationJournal,
  ProposalLedger,
  admitGrant,
  admitRoute,
  delegateGrant,
  explorationRef,
  grantAllows,
  managedTaskId,
  reserveChildBudget,
  revokeGrant,
  taskRevisionRef,
  type AdmissionPolicy,
  type ExecutionGrant,
  type GrantRequest,
  type ResourceScope,
  type SyntheticPrincipal,
} from "../src/index.js";

const NOW = 1_700_000_000_000;
const owner: SyntheticPrincipal = { id: "principal-owner", kind: "owner", verified: true };
const agent: SyntheticPrincipal = { id: "principal-agent", kind: "agent", verified: true };
const task = taskRevisionRef("task-a", 3, "project-a");
const exploration = explorationRef("conversation-a", "project-a");
const scope: ResourceScope = {
  repositoryIds: ["repo-a"],
  allowedPaths: ["src"],
  behaviorScopeRef: "behavior:read-write-src",
  targetBinding: "env-local-a",
};
const policy: AdmissionPolicy = {
  policyVersion: "policy-h1a-1",
  subscriptionFirst: true,
  allowedProviderRoute: "codex-subscription",
  meteredFallbackAllowed: false,
};

function request(overrides: Partial<GrantRequest> = {}): GrantRequest {
  const base = {
    grantId: "grant-a",
    issuer: owner,
    subject: task,
    allowedOperations: ["read", "write", "test"] as const,
    resourceScope: scope,
    targetBinding: "env-local-a",
    expiresAt: NOW + 1_000,
    policyVersion: "policy-h1a-1",
    budget: { maxOperations: 3, maxAttempts: 2, expiresAt: NOW + 900 },
  } satisfies GrantRequest;
  return { ...base, ...overrides };
}

function validGrant(overrides: Partial<GrantRequest> = {}): ExecutionGrant {
  const admission = admitGrant(request(overrides), NOW);
  assert.equal(admission.admitted, true);
  if (!admission.admitted) {
    throw new Error("fixture grant was not admitted");
  }
  return admission.grant;
}

test("1. exploration is admitted without a managed Task ID", () => {
  assert.equal(managedTaskId(exploration), undefined);
  const grant = validGrant({ subject: exploration, allowedOperations: ["read"], resourceScope: { ...scope, allowedPaths: ["."] } });
  assert.equal(grantAllows(grant, {
    subject: exploration,
    targetBinding: "env-local-a",
    repositoryId: "repo-a",
    path: "README.md",
    operation: "read",
  }, NOW), true);
});

test("2. exploration is denied unauthorized write operations", () => {
  const grant = validGrant({ subject: exploration, allowedOperations: ["read"], resourceScope: { ...scope, allowedPaths: ["."] } });
  assert.equal(grantAllows(grant, {
    subject: exploration,
    targetBinding: "env-local-a",
    repositoryId: "repo-a",
    path: "README.md",
    operation: "write",
  }, NOW), false);
});

test("3. an agent cannot confirm its own proposed task", () => {
  const ledger = new ProposalLedger();
  const proposal = ledger.propose("proposal-a", task, agent);
  const result = ledger.confirm({ proposalId: proposal.proposalId, expectedRevision: 3, decidedBy: agent, decision: "confirm" });
  assert.deepEqual(result, { outcome: "denied", code: "NOT_OWNER" });
});

test("4. Owner confirmation succeeds for the expected revision", () => {
  const ledger = new ProposalLedger();
  const proposal = ledger.propose("proposal-b", task, agent);
  const result = ledger.confirm({ proposalId: proposal.proposalId, expectedRevision: 3, decidedBy: owner, decision: "confirm" });
  assert.equal(result.outcome, "confirmed");
  if (result.outcome === "confirmed") {
    assert.equal(result.proposal.confirmationCount, 1);
  }
});

test("5. duplicate confirmation does not create duplicate state", () => {
  const ledger = new ProposalLedger();
  const proposal = ledger.propose("proposal-c", task, agent);
  ledger.confirm({ proposalId: proposal.proposalId, expectedRevision: 3, decidedBy: owner, decision: "confirm" });
  const duplicate = ledger.confirm({ proposalId: proposal.proposalId, expectedRevision: 3, decidedBy: owner, decision: "confirm" });
  assert.equal(duplicate.outcome, "duplicate");
  if (duplicate.outcome === "duplicate") {
    assert.equal(duplicate.proposal.confirmationCount, 1);
  }
});

test("6. stale revision confirmation is rejected", () => {
  const ledger = new ProposalLedger();
  const proposal = ledger.propose("proposal-d", task, agent);
  const result = ledger.confirm({ proposalId: proposal.proposalId, expectedRevision: 2, decidedBy: owner, decision: "confirm" });
  assert.deepEqual(result, { outcome: "denied", code: "STALE_REVISION" });
});

test("7. task confirmation does not imply an execution grant", () => {
  const ledger = new ProposalLedger();
  const proposal = ledger.propose("proposal-e", task, agent);
  const result = ledger.confirm({ proposalId: proposal.proposalId, expectedRevision: 3, decidedBy: owner, decision: "confirm" });
  assert.equal(result.outcome, "confirmed");
  assert.equal("grant" in result, false);
});

test("8. an exact valid grant admits an allowed operation", () => {
  const grant = validGrant();
  assert.equal(grantAllows(grant, {
    subject: task,
    targetBinding: "env-local-a",
    repositoryId: "repo-a",
    path: "src/index.ts",
    operation: "write",
  }, NOW), true);
});

test("9. an operation outside repository scope is denied", () => {
  const grant = validGrant();
  assert.equal(grantAllows(grant, {
    subject: task,
    targetBinding: "env-local-a",
    repositoryId: "repo-b",
    path: "src/index.ts",
    operation: "read",
  }, NOW), false);
});

test("10. an operation on the wrong execution environment is denied", () => {
  const grant = validGrant();
  assert.equal(grantAllows(grant, {
    subject: task,
    targetBinding: "env-ssh-a",
    repositoryId: "repo-a",
    path: "src/index.ts",
    operation: "read",
  }, NOW), false);
});

test("11. missing or expired grants are denied", () => {
  const missing = admitGrant({ ...request(), issuer: { ...owner, verified: false } }, NOW);
  assert.deepEqual(missing, { admitted: false, code: "MISSING_AUTHORITY" });
  const expired = validGrant();
  assert.equal(grantAllows(expired, {
    subject: task,
    targetBinding: "env-local-a",
    repositoryId: "repo-a",
    path: "src/index.ts",
    operation: "read",
  }, NOW + 1_000), false);
});

test("12. revoked grants are denied", () => {
  const grant = revokeGrant(validGrant(), NOW + 10);
  assert.equal(grantAllows(grant, {
    subject: task,
    targetBinding: "env-local-a",
    repositoryId: "repo-a",
    path: "src/index.ts",
    operation: "read",
  }, NOW + 11), false);
});

test("13. delegation cannot widen parent authority", () => {
  const parent = validGrant({ allowedOperations: ["read"], resourceScope: { ...scope, allowedPaths: ["src"] } });
  const child = request({
    grantId: "child-a",
    issuer: agent,
    parentGrantId: parent.grantId,
    allowedOperations: ["write"],
    resourceScope: { ...scope, allowedPaths: ["."] },
  });
  const result = delegateGrant(parent, child, NOW);
  assert.deepEqual(result, { admitted: false, code: "PARENT_CONTAINMENT_FAILED" });
});

test("14. delegation cannot extend parent expiry", () => {
  const parent = validGrant({ expiresAt: NOW + 500, budget: { maxOperations: 3, maxAttempts: 2, expiresAt: NOW + 400 } });
  const child = request({
    grantId: "child-b",
    issuer: agent,
    parentGrantId: parent.grantId,
    expiresAt: NOW + 600,
    budget: { maxOperations: 1, maxAttempts: 1, expiresAt: NOW + 300 },
  });
  const result = delegateGrant(parent, child, NOW);
  assert.deepEqual(result, { admitted: false, code: "PARENT_CONTAINMENT_FAILED" });
});

test("15. child budget cannot exceed parent reservation", () => {
  assert.equal(reserveChildBudget(
    { maxOperations: 2, maxAttempts: 1, expiresAt: NOW + 100 },
    { maxOperations: 3, maxAttempts: 1, expiresAt: NOW + 90 },
  ), false);
});

test("16. unknown provider eligibility blocks admission", () => {
  assert.deepEqual(admitRoute(policy, {
    route: "codex-subscription",
    eligibility: "unknown",
    reservation: { maxOperations: 1, maxAttempts: 1, expiresAt: NOW + 100 },
  }, NOW), { admitted: false, code: "UNKNOWN_ELIGIBILITY" });
});

test("17. unauthorized metered API fallback is denied", () => {
  assert.deepEqual(admitRoute(policy, {
    route: "metered-api",
    eligibility: "eligible",
    reservation: { maxOperations: 1, maxAttempts: 1, expiresAt: NOW + 100 },
  }, NOW), { admitted: false, code: "METERED_FALLBACK_DENIED" });
});

test("18. duplicate operation with identical payload is handled safely", () => {
  const journal = new OperationJournal();
  const first = journal.recordIntent({ operationId: "op-a", idempotencyKey: "idem-a", action: "write", payload: "same" });
  const second = journal.recordIntent({ operationId: "op-a", idempotencyKey: "idem-a", action: "write", payload: "same" });
  assert.equal(first.outcome, "created");
  assert.equal(second.outcome, "duplicate");
  assert.deepEqual(second.intent, first.intent);
});

test("19. duplicate operation with different payload is rejected", () => {
  const journal = new OperationJournal();
  journal.recordIntent({ operationId: "op-b", idempotencyKey: "idem-b", action: "write", payload: "first" });
  assert.deepEqual(journal.recordIntent({ operationId: "op-b", idempotencyKey: "idem-b", action: "write", payload: "second" }), {
    outcome: "rejected",
    code: "PAYLOAD_MISMATCH",
  });
});

test("20. a receipt does not establish actual effect", () => {
  const journal = new OperationJournal();
  journal.recordIntent({ operationId: "op-c", idempotencyKey: "idem-c", action: "write", payload: "payload" });
  assert.equal(journal.recordReceipt({ operationId: "op-c", idempotencyKey: "idem-c", accepted: true, receivedAt: NOW }), true);
  assert.equal(journal.get("idem-c")?.effect, undefined);
  assert.equal(journal.canRetry("idem-c"), false);
});

test("21. unknown external effect blocks blind retry", () => {
  const journal = new OperationJournal();
  journal.recordIntent({ operationId: "op-d", idempotencyKey: "idem-d", action: "write", payload: "payload" });
  journal.observeEffect({ operationId: "op-d", state: "unknown", observedAt: NOW });
  assert.equal(journal.canRetry("idem-d"), false);
  assert.equal(journal.get("idem-d")?.effect?.state, "unknown");
});

test("22. a mock runtime request without approval is denied", () => {
  const router = new MockRuntimeRouter();
  router.registerRequest("request-without-approval");
  assert.deepEqual(router.settleApproval("request-without-approval", 1, "approve", NOW), {
    accepted: false,
    code: "NO_APPROVAL",
  });
});

test("23. a stale connection epoch cannot settle a replacement request", () => {
  const router = new MockRuntimeRouter();
  const request = router.submitApproval("request-epoch", NOW + 100);
  router.replaceConnection();
  assert.deepEqual(router.settleApproval(request.requestId, request.connectionEpoch, "approve", NOW), {
    accepted: false,
    code: "STALE_EPOCH",
  });
});

test("24. expired or revoked approval cannot settle a request", () => {
  const expiredRouter = new MockRuntimeRouter();
  const expired = expiredRouter.submitApproval("request-expired", NOW + 1);
  assert.deepEqual(expiredRouter.settleApproval(expired.requestId, expired.connectionEpoch, "approve", NOW + 1), {
    accepted: false,
    code: "EXPIRED",
  });
  const revokedRouter = new MockRuntimeRouter();
  const revoked = revokedRouter.submitApproval("request-revoked", NOW + 100);
  revokedRouter.revoke(revoked.requestId);
  assert.deepEqual(revokedRouter.settleApproval(revoked.requestId, revoked.connectionEpoch, "approve", NOW), {
    accepted: false,
    code: "REVOKED",
  });
});

test("25. an unknown runtime request fails closed", () => {
  const router = new MockRuntimeRouter();
  assert.deepEqual(router.settleApproval("unknown-request", 1, "approve", NOW), {
    accepted: false,
    code: "UNKNOWN_REQUEST",
  });
});

test("26. unrelated synthetic control remains processable during pending approval", () => {
  const router = new MockRuntimeRouter();
  const pending = router.submitApproval("request-pending", NOW + 100);
  assert.equal(router.processControl("interrupt-while-pending"), true);
  assert.deepEqual(router.getProcessedControls(), ["interrupt-while-pending"]);
  assert.deepEqual(router.settleApproval(pending.requestId, pending.connectionEpoch, "reject", NOW), {
    accepted: true,
    request: { ...pending, status: "rejected" },
  });
});

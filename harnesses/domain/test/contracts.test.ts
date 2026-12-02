import assert from "node:assert/strict";
import { test } from "node:test";

import {
  GrantRegistry,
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
  type ExecutionSubject,
  type GrantRequest,
  type PendingApproval,
  type ResourceScope,
  type SyntheticPrincipal,
} from "../src/index.js";

const NOW = 1_700_000_000_000;
const owner: SyntheticPrincipal = { id: "principal-owner", kind: "owner", verified: true };
const otherOwner: SyntheticPrincipal = { id: "principal-owner-2", kind: "owner", verified: true };
const agent: SyntheticPrincipal = { id: "principal-agent", kind: "agent", verified: true };
const otherAgent: SyntheticPrincipal = { id: "principal-agent-2", kind: "agent", verified: true };
const task = taskRevisionRef("task-a", 3, "project-a");
const otherProjectTask = taskRevisionRef("task-a", 3, "project-b");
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
  meteredFallback: "deny",
};

function request(overrides: Partial<GrantRequest> = {}): GrantRequest {
  const base: GrantRequest = {
    grantId: "grant-a",
    issuer: owner,
    holder: owner,
    subject: task,
    allowedOperations: ["read", "write", "test"],
    resourceScope: scope,
    targetBinding: "env-local-a",
    expiresAt: NOW + 1_000,
    policyVersion: policy.policyVersion,
    budget: { maxOperations: 3, maxAttempts: 3, expiresAt: NOW + 900 },
  };
  return { ...base, ...overrides };
}

function childRequest(parentGrantId: string, grantId: string, overrides: Partial<GrantRequest> = {}): GrantRequest {
  return request({
    grantId,
    issuer: owner,
    holder: agent,
    parentGrantId,
    allowedOperations: ["read"],
    resourceScope: { ...scope, allowedPaths: ["src"] },
    expiresAt: NOW + 800,
    budget: { maxOperations: 1, maxAttempts: 1, expiresAt: NOW + 700 },
    ...overrides,
  });
}

function rootRegistry(overrides: Partial<GrantRequest> = {}): { registry: GrantRegistry; grant: ExecutionGrant } {
  const registry = new GrantRegistry(policy.policyVersion);
  const admission = registry.issueRoot(request(overrides), NOW);
  assert.equal(admission.admitted, true);
  if (!admission.admitted) {
    throw new Error("root fixture was not admitted");
  }
  return { registry, grant: admission.grant };
}

function operation(subject: ExecutionSubject = task, operation: "read" | "write" | "test" = "read") {
  return {
    subject,
    targetBinding: "env-local-a",
    repositoryId: "repo-a",
    path: "src/index.ts",
    operation,
  } as const;
}

function submitted(router: MockRuntimeRouter, requestId: string, expiresAt: number): PendingApproval {
  const result = router.submitApproval(requestId, expiresAt);
  assert.equal(result.accepted, true);
  if (!result.accepted) {
    throw new Error("approval fixture was not accepted");
  }
  return result.request;
}

test("1. exploration is admitted without a managed Task ID", () => {
  assert.equal(managedTaskId(exploration), undefined);
  const admission = admitGrant(request({
    subject: exploration,
    allowedOperations: ["read"],
    resourceScope: { ...scope, allowedPaths: ["."] },
  }), NOW);
  assert.equal(admission.admitted, true);
});

test("2. exploration write grants are rejected at grant admission", () => {
  assert.deepEqual(admitGrant(request({
    subject: exploration,
    allowedOperations: ["read", "write"],
    resourceScope: { ...scope, allowedPaths: ["."] },
  }), NOW), { admitted: false, code: "EXPLORATION_READ_ONLY" });
});

test("3. exploration operation admission remains read-only", () => {
  const { registry, grant } = rootRegistry({
    subject: exploration,
    allowedOperations: ["read"],
    resourceScope: { ...scope, allowedPaths: ["."] },
  });
  assert.equal(grantAllows(registry, grant.grantId, owner, operation(exploration, "read"), NOW).admitted, true);
  assert.deepEqual(grantAllows(registry, grant.grantId, owner, operation(exploration, "write"), NOW), {
    admitted: false,
    code: "OPERATION_NOT_AUTHORIZED",
  });
});

test("4. project identity is part of the execution subject", () => {
  const { registry, grant } = rootRegistry();
  assert.deepEqual(grantAllows(registry, grant.grantId, owner, operation(otherProjectTask), NOW), {
    admitted: false,
    code: "OPERATION_NOT_AUTHORIZED",
  });
});

test("5. an agent cannot issue a root grant with an arbitrary parent ID", () => {
  assert.deepEqual(admitGrant(request({ issuer: agent, parentGrantId: "made-up-parent" }), NOW), {
    admitted: false,
    code: "ROOT_PARENT_FORBIDDEN",
  });
  assert.deepEqual(admitGrant(request({ issuer: agent }), NOW), {
    admitted: false,
    code: "MISSING_AUTHORITY",
  });
});

test("6. an agent cannot confirm its own proposed task", () => {
  const ledger = new ProposalLedger();
  const proposal = ledger.propose("proposal-a", task, agent);
  assert.deepEqual(ledger.confirm({
    proposalId: proposal.proposalId,
    decisionId: "decision-a",
    expectedRevision: 3,
    decidedBy: agent,
    decision: "confirm",
  }), { outcome: "denied", code: "NOT_OWNER" });
});

test("7. Owner confirmation succeeds for the expected revision", () => {
  const ledger = new ProposalLedger();
  const proposal = ledger.propose("proposal-b", task, agent);
  const result = ledger.confirm({
    proposalId: proposal.proposalId,
    decisionId: "decision-b",
    expectedRevision: 3,
    decidedBy: owner,
    decision: "confirm",
  });
  assert.equal(result.outcome, "confirmed");
  if (result.outcome === "confirmed") {
    assert.equal(result.proposal.confirmationCount, 1);
  }
});

test("8. duplicate confirmation does not create duplicate state", () => {
  const ledger = new ProposalLedger();
  const proposal = ledger.propose("proposal-c", task, agent);
  const input = {
    proposalId: proposal.proposalId,
    decisionId: "decision-c",
    expectedRevision: 3,
    decidedBy: owner,
    decision: "confirm" as const,
  };
  ledger.confirm(input);
  const duplicate = ledger.confirm(input);
  assert.equal(duplicate.outcome, "duplicate");
  if (duplicate.outcome === "duplicate") {
    assert.equal(duplicate.proposal.confirmationCount, 1);
  }
});

test("9. stale revision confirmation is rejected before duplicate handling", () => {
  const ledger = new ProposalLedger();
  const proposal = ledger.propose("proposal-d", task, agent);
  assert.deepEqual(ledger.confirm({
    proposalId: proposal.proposalId,
    decisionId: "decision-d",
    expectedRevision: 2,
    decidedBy: owner,
    decision: "confirm",
  }), { outcome: "denied", code: "STALE_REVISION" });
});

test("10. unauthorized duplicate confirmation is rejected", () => {
  const ledger = new ProposalLedger();
  const proposal = ledger.propose("proposal-e", task, agent);
  ledger.confirm({ proposalId: proposal.proposalId, decisionId: "decision-e", expectedRevision: 3, decidedBy: owner, decision: "confirm" });
  assert.deepEqual(ledger.confirm({ proposalId: proposal.proposalId, decisionId: "decision-e", expectedRevision: 3, decidedBy: otherOwner, decision: "confirm" }), {
    outcome: "denied",
    code: "UNAUTHORIZED_DUPLICATE",
  });
});

test("11. stale duplicate confirmation is rejected", () => {
  const ledger = new ProposalLedger();
  const proposal = ledger.propose("proposal-f", task, agent);
  ledger.confirm({ proposalId: proposal.proposalId, decisionId: "decision-f", expectedRevision: 3, decidedBy: owner, decision: "confirm" });
  assert.deepEqual(ledger.confirm({ proposalId: proposal.proposalId, decisionId: "decision-f", expectedRevision: 2, decidedBy: owner, decision: "confirm" }), {
    outcome: "denied",
    code: "STALE_REVISION",
  });
});

test("12. terminal proposal decisions cannot be overwritten", () => {
  const confirmed = new ProposalLedger();
  const confirmedProposal = confirmed.propose("proposal-g", task, agent);
  confirmed.confirm({ proposalId: confirmedProposal.proposalId, decisionId: "decision-g", expectedRevision: 3, decidedBy: owner, decision: "confirm" });
  assert.deepEqual(confirmed.confirm({ proposalId: confirmedProposal.proposalId, decisionId: "decision-g-2", expectedRevision: 3, decidedBy: owner, decision: "reject" }), {
    outcome: "denied",
    code: "TERMINAL_DECISION_CONFLICT",
  });

  const rejected = new ProposalLedger();
  const rejectedProposal = rejected.propose("proposal-h", task, agent);
  rejected.confirm({ proposalId: rejectedProposal.proposalId, decisionId: "decision-h", expectedRevision: 3, decidedBy: owner, decision: "reject" });
  assert.deepEqual(rejected.confirm({ proposalId: rejectedProposal.proposalId, decisionId: "decision-h-2", expectedRevision: 3, decidedBy: owner, decision: "confirm" }), {
    outcome: "denied",
    code: "TERMINAL_DECISION_CONFLICT",
  });
});

test("13. task confirmation does not imply an execution grant", () => {
  const ledger = new ProposalLedger();
  const proposal = ledger.propose("proposal-i", task, agent);
  const result = ledger.confirm({ proposalId: proposal.proposalId, decisionId: "decision-i", expectedRevision: 3, decidedBy: owner, decision: "confirm" });
  assert.equal(result.outcome, "confirmed");
  assert.equal("grant" in result, false);
});

test("14. an exact valid grant admits an allowed operation", () => {
  const { registry, grant } = rootRegistry();
  assert.equal(grantAllows(registry, grant.grantId, owner, operation(task, "write"), NOW).admitted, true);
});

test("15. an operation outside repository scope is denied", () => {
  const { registry, grant } = rootRegistry();
  assert.deepEqual(grantAllows(registry, grant.grantId, owner, { ...operation(), repositoryId: "repo-b" }, NOW), {
    admitted: false,
    code: "OPERATION_NOT_AUTHORIZED",
  });
});

test("16. an operation on the wrong execution environment is denied", () => {
  const { registry, grant } = rootRegistry();
  assert.deepEqual(grantAllows(registry, grant.grantId, owner, { ...operation(), targetBinding: "env-ssh-a" }, NOW), {
    admitted: false,
    code: "OPERATION_NOT_AUTHORIZED",
  });
});

test("17. missing or expired grants are denied", () => {
  const { registry } = rootRegistry({ expiresAt: NOW + 100, budget: { maxOperations: 2, maxAttempts: 2, expiresAt: NOW + 90 } });
  assert.deepEqual(grantAllows(registry, "missing-grant", owner, operation(), NOW), { admitted: false, code: "PARENT_NOT_FOUND" });
  assert.deepEqual(grantAllows(registry, "grant-a", owner, operation(), NOW + 100), { admitted: false, code: "PARENT_EXPIRED" });
});

test("18. revoked grants are denied", () => {
  const { registry, grant } = rootRegistry();
  assert.equal(registry.revoke(grant.grantId, NOW + 10), true);
  assert.deepEqual(grantAllows(registry, grant.grantId, owner, operation(), NOW + 11), { admitted: false, code: "PARENT_REVOKED" });
});

test("19. delegation requires an existing current parent", () => {
  const registry = new GrantRegistry(policy.policyVersion);
  assert.deepEqual(delegateGrant(registry, childRequest("nonexistent-parent", "child-missing"), owner, NOW), {
    admitted: false,
    code: "PARENT_NOT_FOUND",
  });
});

test("20. revoked parents cannot issue delegated grants", () => {
  const { registry, grant } = rootRegistry();
  registry.revoke(grant.grantId, NOW + 1);
  assert.deepEqual(delegateGrant(registry, childRequest(grant.grantId, "child-revoked"), owner, NOW + 2), {
    admitted: false,
    code: "PARENT_REVOKED",
  });
});

test("21. ancestor revocation invalidates an already-issued child", () => {
  const { registry, grant: parent } = rootRegistry();
  const child = delegateGrant(registry, childRequest(parent.grantId, "child-ancestor"), owner, NOW);
  assert.equal(child.admitted, true);
  if (!child.admitted) {
    throw new Error("child fixture was not admitted");
  }
  registry.revoke(parent.grantId, NOW + 1);
  assert.deepEqual(grantAllows(registry, child.grant.grantId, agent, operation(), NOW + 2), { admitted: false, code: "PARENT_REVOKED" });
});

test("22. stale policy invalidates current grant chains", () => {
  const { registry, grant } = rootRegistry();
  registry.setPolicyVersion("policy-h1a-2");
  assert.deepEqual(grantAllows(registry, grant.grantId, owner, operation(), NOW), { admitted: false, code: "PARENT_POLICY_STALE" });
});

test("23. expired reservations block operation and delegation admission", () => {
  const { registry, grant } = rootRegistry({ expiresAt: NOW + 100, budget: { maxOperations: 2, maxAttempts: 2, expiresAt: NOW + 10 } });
  assert.deepEqual(grantAllows(registry, grant.grantId, owner, operation(), NOW + 10), { admitted: false, code: "PARENT_EXPIRED" });
  assert.deepEqual(delegateGrant(registry, childRequest(grant.grantId, "child-expired"), owner, NOW + 10), { admitted: false, code: "PARENT_EXPIRED" });
});

test("24. delegation cannot widen parent authority", () => {
  const { registry, grant: parent } = rootRegistry({ allowedOperations: ["read"], resourceScope: { ...scope, allowedPaths: ["src"] } });
  assert.deepEqual(delegateGrant(registry, childRequest(parent.grantId, "child-wide", {
    allowedOperations: ["write"],
    resourceScope: { ...scope, allowedPaths: ["."] },
  }), owner, NOW), { admitted: false, code: "PARENT_CONTAINMENT_FAILED" });
});

test("25. delegation cannot extend parent expiry", () => {
  const { registry, grant: parent } = rootRegistry({ expiresAt: NOW + 500, budget: { maxOperations: 3, maxAttempts: 3, expiresAt: NOW + 400 } });
  assert.deepEqual(delegateGrant(registry, childRequest(parent.grantId, "child-late", {
    expiresAt: NOW + 600,
    budget: { maxOperations: 1, maxAttempts: 1, expiresAt: NOW + 300 },
  }), owner, NOW), {
    admitted: false,
    code: "PARENT_CONTAINMENT_FAILED",
  });
});

test("26. multiple children cannot collectively exceed a parent reservation", () => {
  const { registry, grant: parent } = rootRegistry({ budget: { maxOperations: 3, maxAttempts: 3, expiresAt: NOW + 900 } });
  assert.equal(delegateGrant(registry, childRequest(parent.grantId, "child-budget-1", { budget: { maxOperations: 2, maxAttempts: 2, expiresAt: NOW + 700 } }), owner, NOW).admitted, true);
  assert.deepEqual(delegateGrant(registry, childRequest(parent.grantId, "child-budget-2", { budget: { maxOperations: 2, maxAttempts: 2, expiresAt: NOW + 700 } }), owner, NOW), {
    admitted: false,
    code: "PARENT_BUDGET_EXHAUSTED",
  });
});

test("27. child budget cannot exceed parent reservation", () => {
  assert.equal(reserveChildBudget(
    { maxOperations: 2, maxAttempts: 1, expiresAt: NOW + 100 },
    { maxOperations: 3, maxAttempts: 1, expiresAt: NOW + 90 },
  ), false);
  assert.equal(reserveChildBudget(
    { maxOperations: 2, maxAttempts: 1, expiresAt: NOW + 100 },
    { maxOperations: -1, maxAttempts: 1, expiresAt: NOW + 90 },
  ), false);
});

test("28. eligible subscription admission succeeds", () => {
  assert.deepEqual(admitRoute(policy, {
    route: "codex-subscription",
    eligibility: "eligible",
    reservation: { maxOperations: 1, maxAttempts: 1, expiresAt: NOW + 100 },
  }, NOW), {
    admitted: true,
    route: "codex-subscription",
    reservation: { maxOperations: 1, maxAttempts: 1, expiresAt: NOW + 100 },
  });
});

test("29. unknown and unavailable subscription eligibility block admission", () => {
  const reservation = { maxOperations: 1, maxAttempts: 1, expiresAt: NOW + 100 };
  assert.deepEqual(admitRoute(policy, { route: "codex-subscription", eligibility: "unknown", reservation }, NOW), { admitted: false, code: "UNKNOWN_ELIGIBILITY" });
  assert.deepEqual(admitRoute(policy, { route: "codex-subscription", eligibility: "unavailable", reservation }, NOW), { admitted: false, code: "UNAVAILABLE_ROUTE" });
});

test("30. invalid, non-finite and expired reservations are rejected", () => {
  const base = { route: "codex-subscription" as const, eligibility: "eligible" as const };
  assert.deepEqual(admitRoute(policy, { ...base, reservation: { maxOperations: 0, maxAttempts: 1, expiresAt: NOW + 100 } }, NOW), { admitted: false, code: "INVALID_RESERVATION" });
  assert.deepEqual(admitRoute(policy, { ...base, reservation: { maxOperations: Number.NaN, maxAttempts: 1, expiresAt: NOW + 100 } }, NOW), { admitted: false, code: "INVALID_RESERVATION" });
  assert.deepEqual(admitRoute(policy, { ...base, reservation: { maxOperations: 1, maxAttempts: 1, expiresAt: Number.POSITIVE_INFINITY } }, NOW), { admitted: false, code: "INVALID_RESERVATION" });
  assert.deepEqual(admitRoute(policy, { ...base, reservation: { maxOperations: 1, maxAttempts: 1, expiresAt: NOW } }, NOW), { admitted: false, code: "INVALID_RESERVATION" });
});

test("31. unauthorized metered API fallback is denied", () => {
  assert.deepEqual(admitRoute(policy, {
    route: "metered-api",
    eligibility: "eligible",
    reservation: { maxOperations: 1, maxAttempts: 1, expiresAt: NOW + 100 },
  }, NOW), { admitted: false, code: "METERED_FALLBACK_DENIED" });
});

test("32. duplicate operation with identical payload is handled safely", () => {
  const journal = new OperationJournal();
  const first = journal.recordIntent({ operationId: "op-a", idempotencyKey: "idem-a", action: "write", payload: "same" });
  const second = journal.recordIntent({ operationId: "op-a", idempotencyKey: "idem-a", action: "write", payload: "same" });
  assert.equal(first.outcome, "created");
  assert.equal(second.outcome, "duplicate");
  assert.deepEqual(second.intent, first.intent);
});

test("33. action and payload changes are rejected for the same operation", () => {
  const journal = new OperationJournal();
  journal.recordIntent({ operationId: "op-b", idempotencyKey: "idem-b", action: "write", payload: "same" });
  assert.deepEqual(journal.recordIntent({ operationId: "op-b", idempotencyKey: "idem-b", action: "read", payload: "same" }), {
    outcome: "rejected",
    code: "PAYLOAD_MISMATCH",
  });
  assert.deepEqual(journal.recordIntent({ operationId: "op-b", idempotencyKey: "idem-b", action: "write", payload: "different" }), {
    outcome: "rejected",
    code: "PAYLOAD_MISMATCH",
  });
});

test("34. an operation ID cannot be reused across idempotency keys", () => {
  const journal = new OperationJournal();
  journal.recordIntent({ operationId: "op-c", idempotencyKey: "idem-c", action: "write", payload: "payload" });
  assert.deepEqual(journal.recordIntent({ operationId: "op-c", idempotencyKey: "idem-c-2", action: "write", payload: "payload" }), {
    outcome: "rejected",
    code: "OPERATION_ID_CONFLICT",
  });
});

test("35. a receipt does not establish actual effect", () => {
  const journal = new OperationJournal();
  journal.recordIntent({ operationId: "op-d", idempotencyKey: "idem-d", action: "write", payload: "payload" });
  assert.equal(journal.recordReceipt({ operationId: "op-d", idempotencyKey: "idem-d", accepted: true, receivedAt: NOW }), true);
  assert.deepEqual(journal.get("idem-d")?.effectHistory, []);
  assert.equal(journal.canRetry("idem-d"), false);
});

test("36. unknown external effect blocks blind retry", () => {
  const journal = new OperationJournal();
  journal.recordIntent({ operationId: "op-e", idempotencyKey: "idem-e", action: "write", payload: "payload" });
  assert.equal(journal.observeEffect({ observationId: "observation-e-1", operationId: "op-e", state: "unknown", observedAt: NOW, reconciled: false }), true);
  assert.equal(journal.canRetry("idem-e"), false);
  assert.equal(journal.get("idem-e")?.effectHistory[0]?.state, "unknown");
});

test("37. reconciled effect observations append without erasing history", () => {
  const journal = new OperationJournal();
  journal.recordIntent({ operationId: "op-f", idempotencyKey: "idem-f", action: "write", payload: "payload" });
  journal.observeEffect({ observationId: "observation-f-1", operationId: "op-f", state: "unknown", observedAt: NOW, reconciled: false });
  assert.equal(journal.observeEffect({ observationId: "observation-f-2", operationId: "op-f", state: "applied", observedAt: NOW + 1, reconciled: true }), true);
  assert.deepEqual(journal.get("idem-f")?.effectHistory.map((effect) => effect.observationId), ["observation-f-1", "observation-f-2"]);
  assert.equal(journal.canRetry("idem-f"), false);
});

test("38. a mock runtime request without approval is denied", () => {
  const router = new MockRuntimeRouter();
  router.registerRequest("request-without-approval");
  assert.deepEqual(router.settleApproval("request-without-approval", 1, "approve", NOW), { accepted: false, code: "NO_APPROVAL" });
});

test("39. a stale connection epoch cannot settle a replacement request", () => {
  const router = new MockRuntimeRouter();
  const pending = submitted(router, "request-epoch", NOW + 100);
  router.replaceConnection();
  assert.deepEqual(router.settleApproval(pending.requestId, pending.connectionEpoch, "approve", NOW), { accepted: false, code: "STALE_EPOCH" });
  assert.deepEqual(router.submitApproval(pending.requestId, pending.expiresAt), { accepted: false, code: "REQUEST_CONFLICT" });
});

test("40. duplicate submission cannot replace request authority", () => {
  const router = new MockRuntimeRouter();
  const pending = submitted(router, "request-duplicate", NOW + 100);
  const duplicate = router.submitApproval(pending.requestId, pending.expiresAt);
  assert.equal(duplicate.accepted, true);
  if (duplicate.accepted) {
    assert.equal(duplicate.duplicate, true);
    assert.equal(duplicate.request.connectionEpoch, pending.connectionEpoch);
    assert.equal(duplicate.request.settlementCount, 0);
  }
  assert.deepEqual(router.submitApproval(pending.requestId, pending.expiresAt + 1), { accepted: false, code: "REQUEST_CONFLICT" });
});

test("41. a revoked request cannot be replaced or settled", () => {
  const router = new MockRuntimeRouter();
  const pending = submitted(router, "request-revoked-replacement", NOW + 100);
  assert.equal(router.revoke(pending.requestId), true);
  assert.deepEqual(router.submitApproval(pending.requestId, pending.expiresAt), { accepted: false, code: "REQUEST_CONFLICT" });
  assert.deepEqual(router.settleApproval(pending.requestId, pending.connectionEpoch, "approve", NOW), { accepted: false, code: "REVOKED" });
});

test("42. identical authorized settlement replay is idempotent and terminal", () => {
  const router = new MockRuntimeRouter();
  const pending = submitted(router, "request-idempotent", NOW + 100);
  const first = router.settleApproval(pending.requestId, pending.connectionEpoch, "approve", NOW);
  assert.equal(first.accepted, true);
  const replay = router.settleApproval(pending.requestId, pending.connectionEpoch, "approve", NOW);
  assert.equal(replay.accepted, true);
  if (replay.accepted) {
    assert.equal(replay.duplicate, true);
    assert.equal(replay.request.settlementCount, 1);
  }
});

test("43. approve-then-reject is a conflicting terminal replay", () => {
  const router = new MockRuntimeRouter();
  const pending = submitted(router, "request-approve-reject", NOW + 100);
  router.settleApproval(pending.requestId, pending.connectionEpoch, "approve", NOW);
  assert.deepEqual(router.settleApproval(pending.requestId, pending.connectionEpoch, "reject", NOW), { accepted: false, code: "TERMINAL_CONFLICT" });
});

test("44. reject-then-approve is a conflicting terminal replay", () => {
  const router = new MockRuntimeRouter();
  const pending = submitted(router, "request-reject-approve", NOW + 100);
  router.settleApproval(pending.requestId, pending.connectionEpoch, "reject", NOW);
  assert.deepEqual(router.settleApproval(pending.requestId, pending.connectionEpoch, "approve", NOW), { accepted: false, code: "TERMINAL_CONFLICT" });
});

test("45. expired and revoked approvals cannot settle", () => {
  const expiredRouter = new MockRuntimeRouter();
  const expired = submitted(expiredRouter, "request-expired", NOW + 1);
  assert.deepEqual(expiredRouter.settleApproval(expired.requestId, expired.connectionEpoch, "approve", NOW + 1), { accepted: false, code: "EXPIRED" });

  const revokedRouter = new MockRuntimeRouter();
  const revoked = submitted(revokedRouter, "request-revoked", NOW + 100);
  revokedRouter.revoke(revoked.requestId);
  assert.deepEqual(revokedRouter.settleApproval(revoked.requestId, revoked.connectionEpoch, "approve", NOW), { accepted: false, code: "REVOKED" });
});

test("46. unknown runtime requests fail closed", () => {
  const router = new MockRuntimeRouter();
  assert.deepEqual(router.settleApproval("unknown-request", 1, "approve", NOW), { accepted: false, code: "UNKNOWN_REQUEST" });
});

test("47. unrelated synthetic control remains processable during pending approval", () => {
  const router = new MockRuntimeRouter();
  const pending = submitted(router, "request-pending", NOW + 100);
  assert.equal(router.processControl("interrupt-while-pending"), true);
  assert.deepEqual(router.getProcessedControls(), ["interrupt-while-pending"]);
  const settled = router.settleApproval(pending.requestId, pending.connectionEpoch, "reject", NOW);
  assert.equal(settled.accepted, true);
  if (settled.accepted) {
    assert.equal(settled.request.status, "rejected");
  }
});

test("48. malformed synthetic runtime requests fail closed", () => {
  const router = new MockRuntimeRouter();
  assert.deepEqual(router.submitApproval("", NOW + 100), { accepted: false, code: "INVALID_REQUEST" });
  assert.deepEqual(router.submitApproval("invalid-expiry", Number.NaN), { accepted: false, code: "INVALID_REQUEST" });
});

test("49. three-level delegation allocates nested budget from the immediate parent", () => {
  const { registry, grant: root } = rootRegistry({
    budget: { maxOperations: 4, maxAttempts: 4, expiresAt: NOW + 900 },
  });
  const child = delegateGrant(registry, childRequest(root.grantId, "child-three-level", {
    budget: { maxOperations: 3, maxAttempts: 3, expiresAt: NOW + 800 },
  }), owner, NOW);
  assert.equal(child.admitted, true);
  if (!child.admitted) {
    throw new Error("three-level child fixture was not admitted");
  }
  const grandchild = delegateGrant(registry, childRequest(child.grant.grantId, "grandchild-three-level", {
    issuer: agent,
    holder: agent,
    budget: { maxOperations: 2, maxAttempts: 2, expiresAt: NOW + 700 },
  }), agent, NOW);
  assert.equal(grandchild.admitted, true);
});

test("50. sibling reservations aggregate only at their immediate parent", () => {
  const { registry, grant: root } = rootRegistry({
    budget: { maxOperations: 5, maxAttempts: 5, expiresAt: NOW + 900 },
  });
  assert.equal(delegateGrant(registry, childRequest(root.grantId, "sibling-one", {
    budget: { maxOperations: 3, maxAttempts: 3, expiresAt: NOW + 700 },
  }), owner, NOW).admitted, true);
  assert.equal(delegateGrant(registry, childRequest(root.grantId, "sibling-two", {
    budget: { maxOperations: 2, maxAttempts: 2, expiresAt: NOW + 700 },
  }), owner, NOW).admitted, true);
  assert.deepEqual(delegateGrant(registry, childRequest(root.grantId, "sibling-three", {
    budget: { maxOperations: 1, maxAttempts: 1, expiresAt: NOW + 700 },
  }), owner, NOW), { admitted: false, code: "PARENT_BUDGET_EXHAUSTED" });
});

test("51. parent consumption cannot consume outstanding child reservation", () => {
  const { registry, grant: root } = rootRegistry({
    budget: { maxOperations: 3, maxAttempts: 3, expiresAt: NOW + 900 },
  });
  const child = delegateGrant(registry, childRequest(root.grantId, "child-consumption", {
    budget: { maxOperations: 2, maxAttempts: 2, expiresAt: NOW + 700 },
  }), owner, NOW);
  assert.equal(child.admitted, true);
  assert.equal(grantAllows(registry, root.grantId, owner, operation(), NOW).admitted, true);
  assert.deepEqual(grantAllows(registry, root.grantId, owner, operation(), NOW), { admitted: false, code: "BUDGET_EXHAUSTED" });
  if (child.admitted) {
    assert.equal(grantAllows(registry, child.grant.grantId, agent, operation(), NOW).admitted, true);
    assert.equal(grantAllows(registry, child.grant.grantId, agent, operation(), NOW).admitted, true);
    assert.deepEqual(grantAllows(registry, child.grant.grantId, agent, operation(), NOW), { admitted: false, code: "BUDGET_EXHAUSTED" });
  }
});

test("52. child exhaustion does not permit operations beyond the parent allocation", () => {
  const { registry, grant: root } = rootRegistry({
    budget: { maxOperations: 2, maxAttempts: 2, expiresAt: NOW + 900 },
  });
  const child = delegateGrant(registry, childRequest(root.grantId, "child-exhaustion", {
    budget: { maxOperations: 2, maxAttempts: 2, expiresAt: NOW + 700 },
  }), owner, NOW);
  assert.equal(child.admitted, true);
  if (child.admitted) {
    assert.equal(grantAllows(registry, child.grant.grantId, agent, operation(), NOW).admitted, true);
    assert.equal(grantAllows(registry, child.grant.grantId, agent, operation(), NOW).admitted, true);
    assert.deepEqual(grantAllows(registry, child.grant.grantId, agent, operation(), NOW), { admitted: false, code: "BUDGET_EXHAUSTED" });
  }
});

test("53. grant possession does not authorize an unrelated holder", () => {
  const { registry, grant } = rootRegistry({ holder: agent });
  assert.deepEqual(grantAllows(registry, grant.grantId, owner, operation(), NOW), { admitted: false, code: "UNAUTHORIZED_CALLER" });
  assert.equal(grantAllows(registry, grant.grantId, agent, operation(), NOW).admitted, true);
  assert.deepEqual(delegateGrant(registry, childRequest(grant.grantId, "child-unrelated-caller", {
    issuer: agent,
  }), otherAgent, NOW), { admitted: false, code: "UNAUTHORIZED_CALLER" });
});

test("54. an authorized holder can delegate a bounded child grant", () => {
  const { registry, grant: root } = rootRegistry({ holder: agent });
  const child = delegateGrant(registry, childRequest(root.grantId, "child-authorized-caller", {
    issuer: agent,
    holder: otherAgent,
  }), agent, NOW);
  assert.equal(child.admitted, true);
  if (child.admitted) {
    assert.equal(grantAllows(registry, child.grant.grantId, otherAgent, operation(), NOW).admitted, true);
  }
});

test("55. proposal subjects and proposers are snapshotted on insertion and retrieval", () => {
  const ledger = new ProposalLedger();
  const mutableSubject = { kind: "task-revision" as const, taskId: task.taskId, revision: task.revision, projectId: task.projectId };
  const mutableProposer = { ...agent };
  ledger.propose("proposal-snapshot", mutableSubject, mutableProposer);
  mutableSubject.projectId = "project-mutated";
  mutableProposer.id = "principal-mutated";
  const stored = ledger.get("proposal-snapshot");
  assert.equal(stored?.subject.projectId, "project-a");
  assert.equal(stored?.proposedBy.id, "principal-agent");
  if (stored) {
    (stored.subject as { projectId: string }).projectId = "retrieval-mutated";
  }
  assert.equal(ledger.get("proposal-snapshot")?.subject.projectId, "project-a");
});

test("56. confirmation actors are snapshotted on insertion and retrieval", () => {
  const ledger = new ProposalLedger();
  const proposal = ledger.propose("proposal-actor-snapshot", task, agent);
  const mutableOwner = { ...owner };
  ledger.confirm({ proposalId: proposal.proposalId, decisionId: "decision-actor-snapshot", expectedRevision: 3, decidedBy: mutableOwner, decision: "confirm" });
  mutableOwner.id = "principal-mutated";
  mutableOwner.verified = false;
  assert.equal(ledger.get(proposal.proposalId)?.confirmedBy?.id, "principal-owner");
  assert.equal(ledger.get(proposal.proposalId)?.confirmedBy?.verified, true);
});

test("57. effect observations are snapshotted on insertion and retrieval", () => {
  const journal = new OperationJournal();
  journal.recordIntent({ operationId: "op-snapshot", idempotencyKey: "idem-snapshot", action: "write", payload: "payload" });
  const observation = {
    observationId: "observation-snapshot",
    operationId: "op-snapshot",
    state: "unknown" as "unknown" | "applied" | "rejected",
    observedAt: NOW,
    reconciled: false,
  };
  journal.observeEffect(observation);
  observation.state = "applied";
  observation.reconciled = true;
  assert.equal(journal.get("idem-snapshot")?.effectHistory[0]?.state, "unknown");
  assert.equal(journal.get("idem-snapshot")?.effectHistory[0]?.reconciled, false);
});

test("58. grant snapshots preserve caller inputs and revokedAt", () => {
  const mutableSubject = { kind: "task-revision" as const, taskId: task.taskId, revision: task.revision, projectId: task.projectId };
  const mutableIssuer = { ...owner };
  const mutableHolder = { ...owner };
  const mutableScope = { ...scope, repositoryIds: [...scope.repositoryIds], allowedPaths: [...scope.allowedPaths] };
  const mutableBudget = { maxOperations: 3, maxAttempts: 3, expiresAt: NOW + 900 };
  const { registry, grant } = rootRegistry({
    subject: mutableSubject,
    issuer: mutableIssuer,
    holder: mutableHolder,
    resourceScope: mutableScope,
    budget: mutableBudget,
  });
  mutableSubject.projectId = "project-mutated";
  mutableIssuer.id = "issuer-mutated";
  mutableHolder.id = "holder-mutated";
  mutableScope.allowedPaths[0] = "mutated";
  mutableBudget.maxOperations = 1;
  assert.equal(registry.get(grant.grantId)?.subject.projectId, "project-a");
  assert.equal(registry.get(grant.grantId)?.issuer.id, "principal-owner");
  assert.equal(registry.get(grant.grantId)?.holder.id, "principal-owner");
  assert.deepEqual(registry.get(grant.grantId)?.resourceScope.allowedPaths, ["src"]);
  assert.equal(registry.revoke(grant.grantId, NOW + 1), true);
  assert.equal(registry.get(grant.grantId)?.revokedAt, NOW + 1);
  const revoked = registry.get(grant.grantId);
  assert.ok(revoked);
  if (revoked) {
    assert.equal((revokeGrant(revoked, NOW + 2)).revokedAt, NOW + 2);
  }
});

test("59. provider admission requires exact eligible status", () => {
  assert.deepEqual(admitRoute(policy, {
    route: "codex-subscription",
    eligibility: "eligible-but-unknown" as never,
    reservation: { maxOperations: 1, maxAttempts: 1, expiresAt: NOW + 100 },
  }, NOW), { admitted: false, code: "UNSUPPORTED_ELIGIBILITY" });
});

test("60. malformed runtime settlement timestamps and decisions fail closed", () => {
  const router = new MockRuntimeRouter();
  const pending = submitted(router, "request-malformed-settlement", NOW + 100);
  assert.deepEqual(router.settleApproval(pending.requestId, pending.connectionEpoch, "approve", Number.NaN), { accepted: false, code: "INVALID_REQUEST" });
  assert.deepEqual(router.settleApproval(pending.requestId, pending.connectionEpoch, "maybe" as never, NOW), { accepted: false, code: "INVALID_REQUEST" });
  assert.equal(router.settleApproval(pending.requestId, pending.connectionEpoch, "approve", NOW).accepted, true);
});

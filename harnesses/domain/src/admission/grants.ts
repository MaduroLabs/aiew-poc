import { scopeAllows, scopeContains } from "../contracts/scope.js";
import { sameSubject, type ExecutionSubject } from "../contracts/subjects.js";
import type { BudgetReservation, Operation, ResourceScope, SyntheticPrincipal } from "../contracts/types.js";
import { validReservation } from "./routes.js";

export interface ExecutionGrant {
  readonly grantId: string;
  readonly issuer: SyntheticPrincipal;
  readonly holder: SyntheticPrincipal;
  readonly subject: ExecutionSubject;
  readonly allowedOperations: readonly Operation[];
  readonly resourceScope: ResourceScope;
  readonly targetBinding: string;
  readonly parentGrantId?: string;
  readonly expiresAt: number;
  readonly revokedAt?: number;
  readonly policyVersion: string;
  readonly budget: BudgetReservation;
}

export interface GrantRequest {
  readonly grantId: string;
  readonly issuer: SyntheticPrincipal;
  readonly holder: SyntheticPrincipal;
  readonly subject: ExecutionSubject;
  readonly allowedOperations: readonly Operation[];
  readonly resourceScope: ResourceScope;
  readonly targetBinding: string;
  readonly parentGrantId?: string;
  readonly expiresAt: number;
  readonly policyVersion: string;
  readonly budget: BudgetReservation;
}

export type GrantAdmission =
  | { readonly admitted: true; readonly grant: ExecutionGrant }
  | { readonly admitted: false; readonly code: GrantDenialCode };

export type GrantDenialCode =
  | "MISSING_AUTHORITY"
  | "UNAUTHORIZED_CALLER"
  | "ROOT_PARENT_FORBIDDEN"
  | "INVALID_GRANT_ID"
  | "INVALID_SUBJECT"
  | "INVALID_EXPIRY"
  | "INVALID_BUDGET"
  | "EMPTY_OPERATION_SCOPE"
  | "INVALID_OPERATION_SCOPE"
  | "EXPLORATION_READ_ONLY"
  | "TARGET_SCOPE_MISMATCH"
  | "POLICY_MISMATCH"
  | "PARENT_REQUIRED"
  | "PARENT_NOT_FOUND"
  | "PARENT_REVOKED"
  | "PARENT_EXPIRED"
  | "PARENT_POLICY_STALE"
  | "PARENT_SUBJECT_MISMATCH"
  | "PARENT_CONTAINMENT_FAILED"
  | "PARENT_BUDGET_EXHAUSTED"
  | "GRANT_ID_CONFLICT"
  | "GRANT_NOT_FOUND"
  | "OPERATION_NOT_AUTHORIZED"
  | "BUDGET_EXHAUSTED";

export interface OperationRequest {
  readonly subject: ExecutionSubject;
  readonly targetBinding: string;
  readonly repositoryId: string;
  readonly path: string;
  readonly operation: Operation;
}

export type OperationAdmission =
  | { readonly admitted: true; readonly grant: ExecutionGrant }
  | { readonly admitted: false; readonly code: GrantDenialCode };

interface Usage {
  operations: number;
  attempts: number;
}

function validPrincipal(principal: SyntheticPrincipal): boolean {
  return Boolean(principal)
    && Boolean(principal.id)
    && (principal.kind === "owner" || principal.kind === "agent")
    && principal.verified === true;
}

function samePrincipal(left: SyntheticPrincipal, right: SyntheticPrincipal): boolean {
  return left.id === right.id && left.kind === right.kind;
}

function validSubject(subject: ExecutionSubject): boolean {
  if (!subject || !subject.projectId) {
    return false;
  }
  if (subject.kind === "exploration") {
    return Boolean(subject.conversationId);
  }
  return subject.kind === "task-revision"
    && Boolean(subject.taskId)
    && Number.isSafeInteger(subject.revision)
    && subject.revision > 0;
}

function validScope(scope: ResourceScope): boolean {
  return Boolean(scope)
    && Array.isArray(scope.repositoryIds)
    && Array.isArray(scope.allowedPaths)
    && typeof scope.behaviorScopeRef === "string"
    && typeof scope.targetBinding === "string";
}

function validOperation(operation: Operation): boolean {
  return operation === "read" || operation === "write" || operation === "test";
}

function validateRequest(
  request: GrantRequest,
  now: number,
  policyVersion: string,
  role: "root" | "delegated",
): GrantAdmission | undefined {
  if (!request.grantId) {
    return { admitted: false, code: "INVALID_GRANT_ID" };
  }
  if (!validPrincipal(request.issuer)
    || !validPrincipal(request.holder)
    || (role === "root" && request.issuer.kind !== "owner")) {
    return { admitted: false, code: "MISSING_AUTHORITY" };
  }
  if (!validSubject(request.subject)) {
    return { admitted: false, code: "INVALID_SUBJECT" };
  }
  if (!validScope(request.resourceScope) || !request.targetBinding || !request.policyVersion) {
    return { admitted: false, code: "TARGET_SCOPE_MISMATCH" };
  }
  if (request.policyVersion !== policyVersion) {
    return { admitted: false, code: "POLICY_MISMATCH" };
  }
  if (!Number.isFinite(now) || !Number.isFinite(request.expiresAt) || request.expiresAt <= now) {
    return { admitted: false, code: "INVALID_EXPIRY" };
  }
  if (!validReservation(request.budget, now) || request.budget.expiresAt > request.expiresAt) {
    return { admitted: false, code: "INVALID_BUDGET" };
  }
  if (!Array.isArray(request.allowedOperations) || request.allowedOperations.length === 0) {
    return { admitted: false, code: "EMPTY_OPERATION_SCOPE" };
  }
  if (request.allowedOperations.some((operation) => !validOperation(operation))) {
    return { admitted: false, code: "INVALID_OPERATION_SCOPE" };
  }
  if (request.subject.kind === "exploration" && request.allowedOperations.some((operation) => operation !== "read")) {
    return { admitted: false, code: "EXPLORATION_READ_ONLY" };
  }
  if (request.resourceScope.targetBinding !== request.targetBinding) {
    return { admitted: false, code: "TARGET_SCOPE_MISMATCH" };
  }
  return undefined;
}

function cloneSubject(subject: ExecutionSubject): ExecutionSubject {
  return { ...subject };
}

function cloneScope(scope: ResourceScope): ResourceScope {
  return {
    ...scope,
    repositoryIds: [...scope.repositoryIds],
    allowedPaths: [...scope.allowedPaths],
  };
}

function toGrant(request: GrantRequest | ExecutionGrant): ExecutionGrant {
  const grant: ExecutionGrant = {
    grantId: request.grantId,
    issuer: { ...request.issuer },
    holder: { ...request.holder },
    subject: cloneSubject(request.subject),
    allowedOperations: [...request.allowedOperations],
    resourceScope: cloneScope(request.resourceScope),
    targetBinding: request.targetBinding,
    expiresAt: request.expiresAt,
    policyVersion: request.policyVersion,
    budget: { ...request.budget },
  };
  const withParent = request.parentGrantId === undefined
    ? grant
    : { ...grant, parentGrantId: request.parentGrantId };
  return "revokedAt" in request && request.revokedAt !== undefined
    ? { ...withParent, revokedAt: request.revokedAt }
    : withParent;
}

function budgetContained(parent: BudgetReservation, child: BudgetReservation): boolean {
  return child.maxOperations <= parent.maxOperations
    && child.maxAttempts <= parent.maxAttempts
    && child.expiresAt <= parent.expiresAt;
}

/** Root issuance only. A caller-supplied parent ID is never accepted here. */
export function admitGrant(request: GrantRequest, now: number, policyVersion = request.policyVersion): GrantAdmission {
  if (request.parentGrantId !== undefined) {
    return { admitted: false, code: "ROOT_PARENT_FORBIDDEN" };
  }
  const invalid = validateRequest(request, now, policyVersion, "root");
  if (invalid) {
    return invalid;
  }
  return { admitted: true, grant: toGrant(request) };
}

export class GrantRegistry {
  private readonly grants = new Map<string, ExecutionGrant>();
  /** Outstanding reservations made directly by each grant for its children. */
  private readonly childReservations = new Map<string, Usage>();
  /** Consumed budget, including operations performed by descendants. */
  private readonly usage = new Map<string, Usage>();

  public constructor(private policyVersion: string) {}

  public setPolicyVersion(policyVersion: string): void {
    this.policyVersion = policyVersion;
  }

  public issueRoot(request: GrantRequest, now: number): GrantAdmission {
    if (this.grants.has(request.grantId)) {
      return { admitted: false, code: "GRANT_ID_CONFLICT" };
    }
    const admission = admitGrant(request, now, this.policyVersion);
    if (admission.admitted) {
      const stored = toGrant(admission.grant);
      this.grants.set(stored.grantId, stored);
      this.usage.set(stored.grantId, { operations: 0, attempts: 0 });
      return { admitted: true, grant: toGrant(stored) };
    }
    return admission;
  }

  public delegate(childRequest: GrantRequest, caller: SyntheticPrincipal, now: number): GrantAdmission {
    if (!validPrincipal(caller)) {
      return { admitted: false, code: "MISSING_AUTHORITY" };
    }
    const parentGrantId = childRequest.parentGrantId;
    if (!parentGrantId) {
      return { admitted: false, code: "PARENT_REQUIRED" };
    }
    if (this.grants.has(childRequest.grantId)) {
      return { admitted: false, code: "GRANT_ID_CONFLICT" };
    }
    const parent = this.grants.get(parentGrantId);
    if (!parent) {
      return { admitted: false, code: "PARENT_NOT_FOUND" };
    }
    if (!samePrincipal(caller, parent.holder)) {
      return { admitted: false, code: "UNAUTHORIZED_CALLER" };
    }
    if (!samePrincipal(childRequest.issuer, caller)) {
      return { admitted: false, code: "UNAUTHORIZED_CALLER" };
    }
    const chain = this.currentChain(parent.grantId, now);
    if (!chain.admitted) {
      return chain;
    }
    if (!sameSubject(parent.subject, childRequest.subject)) {
      return { admitted: false, code: "PARENT_SUBJECT_MISMATCH" };
    }
    const invalid = validateRequest(childRequest, now, this.policyVersion, "delegated");
    if (invalid) {
      return invalid;
    }
    const child = toGrant(childRequest);
    const contained = scopeContains(
      parent.resourceScope,
      child.resourceScope,
      child.allowedOperations,
      parent.allowedOperations,
    );
    if (child.expiresAt > parent.expiresAt || !contained || !budgetContained(parent.budget, child.budget)) {
      return { admitted: false, code: "PARENT_CONTAINMENT_FAILED" };
    }

    // A nested child allocates from its immediate parent's already allocated budget.
    // Ancestors retain their existing reservation for the whole intermediate grant.
    const reserved = this.childReservations.get(parent.grantId) ?? { operations: 0, attempts: 0 };
    const used = this.usage.get(parent.grantId) ?? { operations: 0, attempts: 0 };
    if (reserved.operations + used.operations + child.budget.maxOperations > parent.budget.maxOperations
      || reserved.attempts + used.attempts + child.budget.maxAttempts > parent.budget.maxAttempts
      || child.budget.expiresAt > parent.budget.expiresAt) {
      return { admitted: false, code: "PARENT_BUDGET_EXHAUSTED" };
    }
    this.childReservations.set(parent.grantId, {
      operations: reserved.operations + child.budget.maxOperations,
      attempts: reserved.attempts + child.budget.maxAttempts,
    });
    this.grants.set(child.grantId, child);
    this.usage.set(child.grantId, { operations: 0, attempts: 0 });
    return { admitted: true, grant: toGrant(child) };
  }

  public revoke(grantId: string, at: number): boolean {
    const grant = this.grants.get(grantId);
    if (!grant || grant.revokedAt !== undefined || !Number.isFinite(at)) {
      return false;
    }
    this.grants.set(grantId, toGrant({ ...grant, revokedAt: at }));
    return true;
  }

  public admitOperation(
    grantId: string,
    caller: SyntheticPrincipal,
    request: OperationRequest,
    now: number,
  ): OperationAdmission {
    if (!validPrincipal(caller)) {
      return { admitted: false, code: "MISSING_AUTHORITY" };
    }
    const chain = this.currentChain(grantId, now);
    if (!chain.admitted) {
      return chain;
    }
    const grant = chain.chain[0];
    if (!grant) {
      return { admitted: false, code: "GRANT_NOT_FOUND" };
    }
    if (!samePrincipal(caller, grant.holder)) {
      return { admitted: false, code: "UNAUTHORIZED_CALLER" };
    }
    if (!sameSubject(grant.subject, request.subject)
      || grant.targetBinding !== request.targetBinding
      || !scopeAllows(grant.resourceScope, grant.allowedOperations, request.repositoryId, request.path, request.operation)) {
      return { admitted: false, code: "OPERATION_NOT_AUTHORIZED" };
    }
    for (let index = 0; index < chain.chain.length; index += 1) {
      const ancestor = chain.chain[index];
      if (!ancestor) {
        return { admitted: false, code: "PARENT_CONTAINMENT_FAILED" };
      }
      const used = this.usage.get(ancestor.grantId) ?? { operations: 0, attempts: 0 };
      const reserved = this.childReservations.get(ancestor.grantId) ?? { operations: 0, attempts: 0 };
      const nextReservedOperations = index > 0 ? reserved.operations - 1 : reserved.operations;
      const nextReservedAttempts = index > 0 ? reserved.attempts - 1 : reserved.attempts;
      if (used.operations + 1 + nextReservedOperations > ancestor.budget.maxOperations
        || used.attempts + 1 + nextReservedAttempts > ancestor.budget.maxAttempts
        || (index > 0 && (reserved.operations < 1 || reserved.attempts < 1))) {
        return { admitted: false, code: "BUDGET_EXHAUSTED" };
      }
    }
    for (let index = 0; index < chain.chain.length; index += 1) {
      const ancestor = chain.chain[index];
      if (!ancestor) {
        return { admitted: false, code: "PARENT_CONTAINMENT_FAILED" };
      }
      const used = this.usage.get(ancestor.grantId) ?? { operations: 0, attempts: 0 };
      this.usage.set(ancestor.grantId, {
        operations: used.operations + 1,
        attempts: used.attempts + 1,
      });
      if (index > 0) {
        const reserved = this.childReservations.get(ancestor.grantId) ?? { operations: 0, attempts: 0 };
        this.childReservations.set(ancestor.grantId, {
          operations: reserved.operations - 1,
          attempts: reserved.attempts - 1,
        });
      }
    }
    return { admitted: true, grant: toGrant(grant) };
  }

  public get(grantId: string): ExecutionGrant | undefined {
    const grant = this.grants.get(grantId);
    return grant ? toGrant(grant) : undefined;
  }

  private currentChain(grantId: string, now: number):
    | { readonly admitted: true; readonly chain: readonly ExecutionGrant[] }
    | { readonly admitted: false; readonly code: GrantDenialCode } {
    const chain: ExecutionGrant[] = [];
    const visited = new Set<string>();
    let currentId: string | undefined = grantId;
    while (currentId) {
      if (visited.has(currentId)) {
        return { admitted: false, code: "PARENT_CONTAINMENT_FAILED" };
      }
      visited.add(currentId);
      const current = this.grants.get(currentId);
      if (!current) {
        return { admitted: false, code: "PARENT_NOT_FOUND" };
      }
      if (current.revokedAt !== undefined) {
        return { admitted: false, code: "PARENT_REVOKED" };
      }
      if (!Number.isFinite(now) || current.expiresAt <= now || current.budget.expiresAt <= now) {
        return { admitted: false, code: "PARENT_EXPIRED" };
      }
      if (current.policyVersion !== this.policyVersion) {
        return { admitted: false, code: "PARENT_POLICY_STALE" };
      }
      if (!validPrincipal(current.issuer) || !validPrincipal(current.holder) || !validSubject(current.subject)) {
        return { admitted: false, code: "MISSING_AUTHORITY" };
      }
      chain.push(current);
      currentId = current.parentGrantId;
    }
    const root = chain[chain.length - 1];
    if (!root || root.parentGrantId !== undefined || root.issuer.kind !== "owner") {
      return { admitted: false, code: "MISSING_AUTHORITY" };
    }
    for (let index = 0; index < chain.length - 1; index += 1) {
      const child = chain[index];
      const parent = chain[index + 1];
      if (!child || !parent) {
        return { admitted: false, code: "PARENT_CONTAINMENT_FAILED" };
      }
      if (!samePrincipal(child.issuer, parent.holder)
        || !sameSubject(child.subject, parent.subject)
        || child.targetBinding !== parent.targetBinding
        || child.expiresAt > parent.expiresAt
        || !budgetContained(parent.budget, child.budget)
        || !scopeContains(parent.resourceScope, child.resourceScope, child.allowedOperations, parent.allowedOperations)) {
        return { admitted: false, code: "PARENT_CONTAINMENT_FAILED" };
      }
    }
    return { admitted: true, chain };
  }
}

export function delegateGrant(
  registry: GrantRegistry,
  childRequest: GrantRequest,
  caller: SyntheticPrincipal,
  now: number,
): GrantAdmission {
  return registry.delegate(childRequest, caller, now);
}

export function revokeGrant(grant: ExecutionGrant, at: number): ExecutionGrant {
  return { ...toGrant(grant), revokedAt: at };
}

export function grantAllows(
  registry: GrantRegistry,
  grantId: string,
  caller: SyntheticPrincipal,
  request: OperationRequest,
  now: number,
): OperationAdmission {
  return registry.admitOperation(grantId, caller, request, now);
}

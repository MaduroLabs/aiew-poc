import { scopeAllows, scopeContains } from "../contracts/scope.js";
import type { ExecutionSubject } from "../contracts/subjects.js";
import type { BudgetReservation, Operation, ResourceScope, SyntheticPrincipal } from "../contracts/types.js";

export interface ExecutionGrant {
  readonly grantId: string;
  readonly issuer: SyntheticPrincipal;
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
  | "INVALID_EXPIRY"
  | "INVALID_BUDGET"
  | "EMPTY_OPERATION_SCOPE"
  | "TARGET_SCOPE_MISMATCH"
  | "PARENT_REQUIRED"
  | "PARENT_CONTAINMENT_FAILED";

export interface OperationRequest {
  readonly subject: ExecutionSubject;
  readonly targetBinding: string;
  readonly repositoryId: string;
  readonly path: string;
  readonly operation: Operation;
}

export function admitGrant(request: GrantRequest, now: number): GrantAdmission {
  if (!request.issuer.verified || (request.issuer.kind !== "owner" && !request.parentGrantId)) {
    return { admitted: false, code: request.issuer.verified ? "PARENT_REQUIRED" : "MISSING_AUTHORITY" };
  }
  if (!Number.isSafeInteger(request.expiresAt) || request.expiresAt <= now) {
    return { admitted: false, code: "INVALID_EXPIRY" };
  }
  if (!Number.isSafeInteger(request.budget.maxOperations) || request.budget.maxOperations < 1
    || !Number.isSafeInteger(request.budget.maxAttempts) || request.budget.maxAttempts < 1
    || request.budget.expiresAt > request.expiresAt || request.budget.expiresAt <= now) {
    return { admitted: false, code: "INVALID_BUDGET" };
  }
  if (request.allowedOperations.length === 0) {
    return { admitted: false, code: "EMPTY_OPERATION_SCOPE" };
  }
  if (request.resourceScope.targetBinding !== request.targetBinding) {
    return { admitted: false, code: "TARGET_SCOPE_MISMATCH" };
  }
  return {
    admitted: true,
    grant: { ...request },
  };
}

export function delegateGrant(parent: ExecutionGrant, childRequest: GrantRequest, now: number): GrantAdmission {
  if (childRequest.parentGrantId !== parent.grantId) {
    return { admitted: false, code: "PARENT_REQUIRED" };
  }
  const childAdmission = admitGrant(childRequest, now);
  if (!childAdmission.admitted) {
    return childAdmission;
  }
  const child = childAdmission.grant;
  const contained = scopeContains(
    parent.resourceScope,
    child.resourceScope,
    child.allowedOperations,
    parent.allowedOperations,
  );
  const budgetContained = child.budget.maxOperations <= parent.budget.maxOperations
    && child.budget.maxAttempts <= parent.budget.maxAttempts
    && child.budget.expiresAt <= parent.budget.expiresAt;
  if (child.expiresAt > parent.expiresAt || !contained || !budgetContained) {
    return { admitted: false, code: "PARENT_CONTAINMENT_FAILED" };
  }
  return childAdmission;
}

export function revokeGrant(grant: ExecutionGrant, at: number): ExecutionGrant {
  return { ...grant, revokedAt: at };
}

export function grantAllows(grant: ExecutionGrant, request: OperationRequest, now: number): boolean {
  if (grant.revokedAt !== undefined || grant.expiresAt <= now) {
    return false;
  }
  if (grant.subject.kind !== request.subject.kind) {
    return false;
  }
  if (grant.subject.kind === "exploration" && request.subject.kind === "exploration") {
    if (grant.subject.conversationId !== request.subject.conversationId || grant.subject.projectId !== request.subject.projectId) {
      return false;
    }
  }
  if (grant.subject.kind === "task-revision" && request.subject.kind === "task-revision") {
    if (grant.subject.taskId !== request.subject.taskId || grant.subject.revision !== request.subject.revision) {
      return false;
    }
  }
  return grant.targetBinding === request.targetBinding
    && scopeAllows(grant.resourceScope, grant.allowedOperations, request.repositoryId, request.path, request.operation);
}

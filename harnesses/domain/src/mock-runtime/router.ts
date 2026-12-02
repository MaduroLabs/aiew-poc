export interface ApprovalRequest {
  readonly requestId: string;
  readonly connectionEpoch: number;
  readonly expiresAt: number;
}

export interface PendingApproval extends ApprovalRequest {
  readonly status: "pending" | "approved" | "rejected";
  readonly revoked: boolean;
  readonly settlementCount: number;
  readonly settlementFingerprint?: string;
}

export type SubmissionResult =
  | { readonly accepted: true; readonly duplicate: boolean; readonly request: PendingApproval }
  | { readonly accepted: false; readonly code: "INVALID_REQUEST" | "REQUEST_CONFLICT" };

export type RouterResult =
  | { readonly accepted: true; readonly duplicate: boolean; readonly request: PendingApproval }
  | { readonly accepted: false; readonly code: "INVALID_REQUEST" | "UNKNOWN_REQUEST" | "STALE_EPOCH" | "EXPIRED" | "REVOKED" | "NO_APPROVAL" | "TERMINAL_CONFLICT" };

function cloneRequest(request: PendingApproval): PendingApproval {
  return request.settlementFingerprint === undefined
    ? { ...request }
    : { ...request, settlementFingerprint: request.settlementFingerprint };
}

export class MockRuntimeRouter {
  private currentEpoch = 1;
  private readonly pending = new Map<string, PendingApproval>();
  private readonly knownRequests = new Set<string>();
  private readonly processedControls: string[] = [];

  public registerRequest(requestId: string): void {
    if (requestId) {
      this.knownRequests.add(requestId);
    }
  }

  public submitApproval(requestId: string, expiresAt: number): SubmissionResult {
    if (!requestId || !Number.isFinite(expiresAt)) {
      return { accepted: false, code: "INVALID_REQUEST" };
    }
    const existing = this.pending.get(requestId);
    if (existing) {
      if (existing.revoked) {
        return { accepted: false, code: "REQUEST_CONFLICT" };
      }
      if (existing.connectionEpoch === this.currentEpoch && existing.expiresAt === expiresAt) {
        return { accepted: true, duplicate: true, request: cloneRequest(existing) };
      }
      return { accepted: false, code: "REQUEST_CONFLICT" };
    }
    this.knownRequests.add(requestId);
    const request: PendingApproval = {
      requestId,
      connectionEpoch: this.currentEpoch,
      expiresAt,
      status: "pending",
      revoked: false,
      settlementCount: 0,
    };
    this.pending.set(requestId, request);
    return { accepted: true, duplicate: false, request: cloneRequest(request) };
  }

  public replaceConnection(): number {
    this.currentEpoch += 1;
    return this.currentEpoch;
  }

  public revoke(requestId: string): boolean {
    const request = this.pending.get(requestId);
    if (!request || request.status !== "pending") {
      return false;
    }
    this.pending.set(requestId, { ...request, revoked: true });
    return true;
  }

  public processControl(controlId: string): boolean {
    if (!controlId) {
      return false;
    }
    this.processedControls.push(controlId);
    return true;
  }

  public settleApproval(
    requestId: string,
    connectionEpoch: number,
    decision: "approve" | "reject",
    now: number,
  ): RouterResult {
    if (!Number.isFinite(now) || (decision !== "approve" && decision !== "reject")) {
      return { accepted: false, code: "INVALID_REQUEST" };
    }
    const request = this.pending.get(requestId);
    if (!request) {
      return { accepted: false, code: this.knownRequests.has(requestId) ? "NO_APPROVAL" : "UNKNOWN_REQUEST" };
    }
    if (request.connectionEpoch !== connectionEpoch || connectionEpoch !== this.currentEpoch) {
      return { accepted: false, code: "STALE_EPOCH" };
    }
    const fingerprint = `${requestId}|${connectionEpoch}|${decision}`;
    if (request.status !== "pending") {
      if (request.settlementFingerprint === fingerprint) {
        return { accepted: true, duplicate: true, request: cloneRequest(request) };
      }
      return { accepted: false, code: "TERMINAL_CONFLICT" };
    }
    if (request.expiresAt <= now) {
      return { accepted: false, code: "EXPIRED" };
    }
    if (request.revoked) {
      return { accepted: false, code: "REVOKED" };
    }
    const next: PendingApproval = {
      ...request,
      status: decision === "approve" ? "approved" : "rejected",
      settlementCount: request.settlementCount + 1,
      settlementFingerprint: fingerprint,
    };
    this.pending.set(requestId, next);
    return { accepted: true, duplicate: false, request: cloneRequest(next) };
  }

  public getProcessedControls(): readonly string[] {
    return [...this.processedControls];
  }
}

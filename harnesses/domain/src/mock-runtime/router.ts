export interface ApprovalRequest {
  readonly requestId: string;
  readonly connectionEpoch: number;
  readonly expiresAt: number;
}

export interface PendingApproval extends ApprovalRequest {
  readonly status: "pending" | "approved" | "rejected";
  readonly revoked: boolean;
}

export type RouterResult =
  | { readonly accepted: true; readonly request: PendingApproval }
  | { readonly accepted: false; readonly code: "UNKNOWN_REQUEST" | "STALE_EPOCH" | "EXPIRED" | "REVOKED" | "NO_APPROVAL" };

export class MockRuntimeRouter {
  private currentEpoch = 1;
  private readonly pending = new Map<string, PendingApproval>();
  private readonly knownRequests = new Set<string>();
  private readonly processedControls: string[] = [];

  registerRequest(requestId: string): void {
    if (requestId) {
      this.knownRequests.add(requestId);
    }
  }

  submitApproval(requestId: string, expiresAt: number): PendingApproval {
    this.knownRequests.add(requestId);
    const request: PendingApproval = {
      requestId,
      connectionEpoch: this.currentEpoch,
      expiresAt,
      status: "pending",
      revoked: false,
    };
    this.pending.set(requestId, request);
    return request;
  }

  replaceConnection(): number {
    this.currentEpoch += 1;
    return this.currentEpoch;
  }

  revoke(requestId: string): void {
    const request = this.pending.get(requestId);
    if (request) {
      this.pending.set(requestId, { ...request, revoked: true });
    }
  }

  processControl(controlId: string): boolean {
    if (!controlId) {
      return false;
    }
    this.processedControls.push(controlId);
    return true;
  }

  settleApproval(requestId: string, connectionEpoch: number, decision: "approve" | "reject", now: number): RouterResult {
    const request = this.pending.get(requestId);
    if (!request) {
      return { accepted: false, code: this.knownRequests.has(requestId) ? "NO_APPROVAL" : "UNKNOWN_REQUEST" };
    }
    if (request.connectionEpoch !== connectionEpoch || connectionEpoch !== this.currentEpoch) {
      return { accepted: false, code: "STALE_EPOCH" };
    }
    if (request.expiresAt <= now) {
      return { accepted: false, code: "EXPIRED" };
    }
    if (request.revoked) {
      return { accepted: false, code: "REVOKED" };
    }
    const next: PendingApproval = { ...request, status: decision === "approve" ? "approved" : "rejected" };
    this.pending.set(requestId, next);
    return { accepted: true, request: next };
  }

  getProcessedControls(): readonly string[] {
    return this.processedControls;
  }
}

import type { SyntheticPrincipal } from "../contracts/types.js";
import type { TaskRevisionRef } from "../contracts/subjects.js";

export interface ProposedTaskRevision {
  readonly proposalId: string;
  readonly subject: TaskRevisionRef;
  readonly proposedBy: SyntheticPrincipal;
  readonly expectedRevision: number;
  readonly status: "proposed" | "confirmed" | "rejected";
  readonly confirmedBy?: SyntheticPrincipal;
  readonly confirmationCount: number;
}

export interface ConfirmationInput {
  readonly proposalId: string;
  readonly expectedRevision: number;
  readonly decidedBy: SyntheticPrincipal;
  readonly decision: "confirm" | "reject";
}

export type ConfirmationResult =
  | { readonly outcome: "confirmed" | "rejected" | "duplicate"; readonly proposal: ProposedTaskRevision }
  | { readonly outcome: "denied"; readonly code: "NOT_OWNER" | "STALE_REVISION" | "UNKNOWN_PROPOSAL" | "ALREADY_REJECTED" };

export class ProposalLedger {
  private readonly proposals = new Map<string, ProposedTaskRevision>();

  propose(proposalId: string, subject: TaskRevisionRef, proposedBy: SyntheticPrincipal): ProposedTaskRevision {
    if (!proposalId || this.proposals.has(proposalId)) {
      throw new Error("PROPOSAL_ID_CONFLICT");
    }
    const proposal: ProposedTaskRevision = {
      proposalId,
      subject,
      proposedBy,
      expectedRevision: subject.revision,
      status: "proposed",
      confirmationCount: 0,
    };
    this.proposals.set(proposalId, proposal);
    return proposal;
  }

  confirm(input: ConfirmationInput): ConfirmationResult {
    const proposal = this.proposals.get(input.proposalId);
    if (!proposal) {
      return { outcome: "denied", code: "UNKNOWN_PROPOSAL" };
    }
    if (proposal.status === "confirmed" && input.decision === "confirm") {
      return { outcome: "duplicate", proposal };
    }
    if (proposal.status === "rejected") {
      return { outcome: "denied", code: "ALREADY_REJECTED" };
    }
    if (input.expectedRevision !== proposal.expectedRevision) {
      return { outcome: "denied", code: "STALE_REVISION" };
    }
    if (input.decidedBy.kind !== "owner" || !input.decidedBy.verified) {
      return { outcome: "denied", code: "NOT_OWNER" };
    }

    const nextStatus: "confirmed" | "rejected" = input.decision === "confirm" ? "confirmed" : "rejected";
    const next: ProposedTaskRevision = {
      ...proposal,
      status: nextStatus,
      confirmedBy: input.decidedBy,
      confirmationCount: proposal.confirmationCount + 1,
    };
    this.proposals.set(input.proposalId, next);
    return { outcome: nextStatus, proposal: next };
  }

  get(proposalId: string): ProposedTaskRevision | undefined {
    return this.proposals.get(proposalId);
  }
}

import type { SyntheticPrincipal } from "../contracts/types.js";
import type { TaskRevisionRef } from "../contracts/subjects.js";

function cloneProposal(proposal: ProposedTaskRevision): ProposedTaskRevision {
  const clone: ProposedTaskRevision = {
    proposalId: proposal.proposalId,
    subject: { ...proposal.subject },
    proposedBy: { ...proposal.proposedBy },
    expectedRevision: proposal.expectedRevision,
    status: proposal.status,
    confirmationCount: proposal.confirmationCount,
  };
  return {
    ...clone,
    ...(proposal.confirmedBy === undefined ? {} : { confirmedBy: { ...proposal.confirmedBy } }),
    ...(proposal.decisionId === undefined ? {} : { decisionId: proposal.decisionId }),
    ...(proposal.decisionFingerprint === undefined ? {} : { decisionFingerprint: proposal.decisionFingerprint }),
  };
}

export interface ProposedTaskRevision {
  readonly proposalId: string;
  readonly subject: TaskRevisionRef;
  readonly proposedBy: SyntheticPrincipal;
  readonly expectedRevision: number;
  readonly status: "proposed" | "confirmed" | "rejected";
  readonly confirmedBy?: SyntheticPrincipal;
  readonly confirmationCount: number;
  readonly decisionId?: string;
  readonly decisionFingerprint?: string;
}

export interface ConfirmationInput {
  readonly proposalId: string;
  readonly decisionId: string;
  readonly expectedRevision: number;
  readonly decidedBy: SyntheticPrincipal;
  readonly decision: "confirm" | "reject";
}

export type ConfirmationResult =
  | { readonly outcome: "confirmed" | "rejected" | "duplicate"; readonly proposal: ProposedTaskRevision }
  | { readonly outcome: "denied"; readonly code: "NOT_OWNER" | "STALE_REVISION" | "UNKNOWN_PROPOSAL" | "INVALID_DECISION" | "UNAUTHORIZED_DUPLICATE" | "TERMINAL_DECISION_CONFLICT" };

export class ProposalLedger {
  private readonly proposals = new Map<string, ProposedTaskRevision>();

  propose(proposalId: string, subject: TaskRevisionRef, proposedBy: SyntheticPrincipal): ProposedTaskRevision {
    if (!proposalId || this.proposals.has(proposalId)) {
      throw new Error("PROPOSAL_ID_CONFLICT");
    }
    const proposal: ProposedTaskRevision = {
      proposalId,
      subject: { ...subject },
      proposedBy: { ...proposedBy },
      expectedRevision: subject.revision,
      status: "proposed",
      confirmationCount: 0,
    };
    this.proposals.set(proposalId, proposal);
    return cloneProposal(proposal);
  }

  confirm(input: ConfirmationInput): ConfirmationResult {
    const proposal = this.proposals.get(input.proposalId);
    if (!proposal) {
      return { outcome: "denied", code: "UNKNOWN_PROPOSAL" };
    }
    if (input.expectedRevision !== proposal.expectedRevision) {
      return { outcome: "denied", code: "STALE_REVISION" };
    }
    if (input.decidedBy.kind !== "owner" || !input.decidedBy.id || !input.decidedBy.verified) {
      return { outcome: "denied", code: "NOT_OWNER" };
    }
    if (!input.decisionId) {
      return { outcome: "denied", code: "INVALID_DECISION" };
    }

    const nextStatus: "confirmed" | "rejected" = input.decision === "confirm" ? "confirmed" : "rejected";
    const decisionFingerprint = JSON.stringify({
      decision: input.decision,
      decisionId: input.decisionId,
      expectedRevision: input.expectedRevision,
      proposalId: input.proposalId,
    });
    if (proposal.status !== "proposed") {
      const sameAuthorizedDecision = proposal.confirmedBy?.id === input.decidedBy.id
        && proposal.decisionId === input.decisionId
        && proposal.decisionFingerprint === decisionFingerprint
        && proposal.status === nextStatus;
      if (sameAuthorizedDecision) {
        return { outcome: "duplicate", proposal: cloneProposal(proposal) };
      }
      if (proposal.confirmedBy?.id !== input.decidedBy.id) {
        return { outcome: "denied", code: "UNAUTHORIZED_DUPLICATE" };
      }
      return { outcome: "denied", code: "TERMINAL_DECISION_CONFLICT" };
    }
    const next: ProposedTaskRevision = {
      ...proposal,
      status: nextStatus,
      confirmedBy: { ...input.decidedBy },
      confirmationCount: proposal.confirmationCount + 1,
      decisionId: input.decisionId,
      decisionFingerprint,
    };
    this.proposals.set(input.proposalId, next);
    return { outcome: nextStatus, proposal: cloneProposal(next) };
  }

  get(proposalId: string): ProposedTaskRevision | undefined {
    const proposal = this.proposals.get(proposalId);
    return proposal ? cloneProposal(proposal) : undefined;
  }
}

import { createHash } from "node:crypto";

export interface OperationIntent {
  readonly operationId: string;
  readonly idempotencyKey: string;
  readonly payloadDigest: string;
  readonly action: string;
}

export interface OperationReceipt {
  readonly operationId: string;
  readonly idempotencyKey: string;
  readonly accepted: boolean;
  readonly receivedAt: number;
}

export interface EffectObservation {
  readonly operationId: string;
  readonly state: "applied" | "rejected" | "unknown";
  readonly observedAt: number;
}

type JournalEntry = {
  readonly intent: OperationIntent;
  readonly receipt?: OperationReceipt;
  readonly effect?: EffectObservation;
};

export type IntentResult =
  | { readonly outcome: "created" | "duplicate"; readonly intent: OperationIntent }
  | { readonly outcome: "rejected"; readonly code: "PAYLOAD_MISMATCH" };

export class OperationJournal {
  private readonly entries = new Map<string, JournalEntry>();

  recordIntent(input: Omit<OperationIntent, "payloadDigest"> & { readonly payload: string }): IntentResult {
    const payloadDigest = digest(input.payload);
    const intent: OperationIntent = {
      operationId: input.operationId,
      idempotencyKey: input.idempotencyKey,
      payloadDigest,
      action: input.action,
    };
    const existing = this.entries.get(input.idempotencyKey);
    if (!existing) {
      this.entries.set(input.idempotencyKey, { intent });
      return { outcome: "created", intent };
    }
    if (existing.intent.payloadDigest !== payloadDigest) {
      return { outcome: "rejected", code: "PAYLOAD_MISMATCH" };
    }
    return { outcome: "duplicate", intent: existing.intent };
  }

  recordReceipt(receipt: OperationReceipt): boolean {
    const entry = this.entries.get(receipt.idempotencyKey);
    if (!entry || entry.intent.operationId !== receipt.operationId || entry.receipt) {
      return false;
    }
    this.entries.set(receipt.idempotencyKey, { ...entry, receipt });
    return true;
  }

  observeEffect(observation: EffectObservation): boolean {
    const entry = [...this.entries.entries()].find(([, value]) => value.intent.operationId === observation.operationId);
    if (!entry || entry[1].effect) {
      return false;
    }
    this.entries.set(entry[0], { ...entry[1], effect: observation });
    return true;
  }

  canRetry(idempotencyKey: string): boolean {
    const entry = this.entries.get(idempotencyKey);
    return entry === undefined;
  }

  get(idempotencyKey: string): JournalEntry | undefined {
    return this.entries.get(idempotencyKey);
  }
}

export function digest(payload: string): string {
  return createHash("sha256").update(payload, "utf8").digest("hex");
}

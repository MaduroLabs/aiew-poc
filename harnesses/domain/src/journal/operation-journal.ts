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
  readonly observationId: string;
  readonly operationId: string;
  readonly state: "applied" | "rejected" | "unknown";
  readonly observedAt: number;
  readonly reconciled: boolean;
}

export interface JournalEntry {
  readonly intent: OperationIntent;
  readonly receipt?: OperationReceipt;
  readonly effectHistory: readonly EffectObservation[];
}

export type IntentResult =
  | { readonly outcome: "created" | "duplicate"; readonly intent: OperationIntent }
  | { readonly outcome: "rejected"; readonly code: "PAYLOAD_MISMATCH" | "OPERATION_ID_CONFLICT" };

function cloneIntent(intent: OperationIntent): OperationIntent {
  return { ...intent };
}

function cloneEntry(entry: JournalEntry): JournalEntry {
  return {
    intent: cloneIntent(entry.intent),
    ...(entry.receipt === undefined ? {} : { receipt: { ...entry.receipt } }),
    effectHistory: entry.effectHistory.map((effect) => ({ ...effect })),
  };
}

export class OperationJournal {
  private readonly entries = new Map<string, JournalEntry>();
  private readonly operationIds = new Map<string, string>();

  public recordIntent(input: Omit<OperationIntent, "payloadDigest"> & { readonly payload: string }): IntentResult {
    if (!input.operationId || !input.idempotencyKey || !input.action) {
      return { outcome: "rejected", code: "PAYLOAD_MISMATCH" };
    }
    const boundKey = this.operationIds.get(input.operationId);
    if (boundKey && boundKey !== input.idempotencyKey) {
      return { outcome: "rejected", code: "OPERATION_ID_CONFLICT" };
    }
    const payloadDigest = operationPayloadDigest(input);
    const intent: OperationIntent = {
      operationId: input.operationId,
      idempotencyKey: input.idempotencyKey,
      payloadDigest,
      action: input.action,
    };
    const existing = this.entries.get(input.idempotencyKey);
    if (!existing) {
      this.operationIds.set(input.operationId, input.idempotencyKey);
      this.entries.set(input.idempotencyKey, { intent, effectHistory: [] });
      return { outcome: "created", intent: cloneIntent(intent) };
    }
    if (existing.intent.operationId !== input.operationId) {
      return { outcome: "rejected", code: "OPERATION_ID_CONFLICT" };
    }
    if (existing.intent.payloadDigest !== payloadDigest) {
      return { outcome: "rejected", code: "PAYLOAD_MISMATCH" };
    }
    return { outcome: "duplicate", intent: cloneIntent(existing.intent) };
  }

  public recordReceipt(receipt: OperationReceipt): boolean {
    if (!receipt.operationId || !receipt.idempotencyKey || !Number.isFinite(receipt.receivedAt)) {
      return false;
    }
    const entry = this.entries.get(receipt.idempotencyKey);
    if (!entry || entry.intent.operationId !== receipt.operationId || entry.receipt) {
      return false;
    }
    this.entries.set(receipt.idempotencyKey, { ...entry, receipt: { ...receipt } });
    return true;
  }

  public observeEffect(observation: EffectObservation): boolean {
    if (!observation.observationId || !observation.operationId || !Number.isFinite(observation.observedAt)
      || (observation.state !== "applied" && observation.state !== "rejected" && observation.state !== "unknown")
      || typeof observation.reconciled !== "boolean") {
      return false;
    }
    const entry = [...this.entries.entries()].find(([, value]) => value.intent.operationId === observation.operationId);
    if (!entry || entry[1].effectHistory.some((existing) => existing.observationId === observation.observationId)) {
      return false;
    }
    this.entries.set(entry[0], {
      ...entry[1],
      effectHistory: [...entry[1].effectHistory, { ...observation }],
    });
    return true;
  }

  public canRetry(idempotencyKey: string): boolean {
    return !this.entries.has(idempotencyKey);
  }

  public get(idempotencyKey: string): JournalEntry | undefined {
    const entry = this.entries.get(idempotencyKey);
    return entry ? cloneEntry(entry) : undefined;
  }
}

export function operationPayloadDigest(input: {
  readonly operationId: string;
  readonly idempotencyKey: string;
  readonly action: string;
  readonly payload: string;
}): string {
  const canonicalPayload = JSON.stringify({
    action: input.action,
    idempotencyKey: input.idempotencyKey,
    operationId: input.operationId,
    payload: input.payload,
  });
  return createHash("sha256").update(canonicalPayload, "utf8").digest("hex");
}

export function digest(payload: string): string {
  return createHash("sha256").update(payload, "utf8").digest("hex");
}

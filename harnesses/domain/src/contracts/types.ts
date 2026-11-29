export type PrincipalKind = "owner" | "agent";

export interface SyntheticPrincipal {
  readonly id: string;
  readonly kind: PrincipalKind;
  readonly verified: boolean;
}

export interface LogicalAgent {
  readonly id: string;
  readonly role: "orchestrator" | "architect" | "codex" | "reviewer";
}

export interface AgentInstance {
  readonly id: string;
  readonly logicalAgentId: string;
  readonly runtimeSessionId: string;
}

export interface Project {
  readonly id: string;
}

export interface Repository {
  readonly id: string;
  readonly projectId: string;
}

export interface ExecutionEnvironment {
  readonly id: string;
  readonly projectId: string;
  readonly kind: "local" | "ssh";
  readonly repositoryIds: readonly string[];
}

export type Operation = "read" | "write" | "test";

export interface ResourceScope {
  readonly repositoryIds: readonly string[];
  readonly allowedPaths: readonly string[];
  readonly behaviorScopeRef: string;
  readonly targetBinding: string;
}

export interface BudgetReservation {
  readonly maxOperations: number;
  readonly maxAttempts: number;
  readonly expiresAt: number;
}

export type ProviderRoute = "codex-subscription" | "metered-api";
export type Eligibility = "eligible" | "unavailable" | "unknown";

export interface AdmissionPolicy {
  readonly policyVersion: string;
  readonly subscriptionFirst: true;
  readonly allowedProviderRoute: "codex-subscription";
  readonly meteredFallbackAllowed: false;
}

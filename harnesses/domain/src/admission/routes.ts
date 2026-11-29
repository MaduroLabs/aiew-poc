import type { AdmissionPolicy, BudgetReservation, Eligibility, ProviderRoute } from "../contracts/types.js";

export interface RouteRequest {
  readonly route: ProviderRoute;
  readonly eligibility: Eligibility;
  readonly reservation: BudgetReservation;
}

export type RouteAdmission =
  | { readonly admitted: true; readonly route: "codex-subscription"; readonly reservation: BudgetReservation }
  | { readonly admitted: false; readonly code: "UNKNOWN_ELIGIBILITY" | "UNAVAILABLE_ROUTE" | "METERED_FALLBACK_DENIED" | "INVALID_RESERVATION" };

export function admitRoute(policy: AdmissionPolicy, request: RouteRequest, now: number): RouteAdmission {
  if (request.eligibility === "unknown") {
    return { admitted: false, code: "UNKNOWN_ELIGIBILITY" };
  }
  if (request.eligibility === "unavailable") {
    return { admitted: false, code: "UNAVAILABLE_ROUTE" };
  }
  if (request.route === "metered-api" || !policy.meteredFallbackAllowed) {
    return { admitted: false, code: "METERED_FALLBACK_DENIED" };
  }
  if (request.reservation.expiresAt <= now || request.reservation.maxOperations < 1 || request.reservation.maxAttempts < 1) {
    return { admitted: false, code: "INVALID_RESERVATION" };
  }
  if (request.route !== policy.allowedProviderRoute || !policy.subscriptionFirst) {
    return { admitted: false, code: "METERED_FALLBACK_DENIED" };
  }
  return { admitted: true, route: "codex-subscription", reservation: request.reservation };
}

export function reserveChildBudget(parent: BudgetReservation, child: BudgetReservation): boolean {
  return child.maxOperations <= parent.maxOperations
    && child.maxAttempts <= parent.maxAttempts
    && child.expiresAt <= parent.expiresAt;
}

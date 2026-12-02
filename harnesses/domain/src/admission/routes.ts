import type { AdmissionPolicy, BudgetReservation, Eligibility, ProviderRoute } from "../contracts/types.js";

export interface RouteRequest {
  readonly route: ProviderRoute;
  readonly eligibility: Eligibility;
  readonly reservation: BudgetReservation;
}

export type RouteAdmission =
  | { readonly admitted: true; readonly route: "codex-subscription"; readonly reservation: BudgetReservation }
  | { readonly admitted: false; readonly code: "UNKNOWN_ELIGIBILITY" | "UNAVAILABLE_ROUTE" | "UNSUPPORTED_ELIGIBILITY" | "METERED_FALLBACK_DENIED" | "INVALID_RESERVATION" };

export function admitRoute(policy: AdmissionPolicy, request: RouteRequest, now: number): RouteAdmission {
  if (request.route === "metered-api") {
    return { admitted: false, code: "METERED_FALLBACK_DENIED" };
  }
  return admitSubscription(policy, request, now);
}

export function admitSubscription(policy: AdmissionPolicy, request: RouteRequest, now: number): RouteAdmission {
  if (request.route !== "codex-subscription") {
    return { admitted: false, code: "METERED_FALLBACK_DENIED" };
  }
  if (request.eligibility === "unknown") {
    return { admitted: false, code: "UNKNOWN_ELIGIBILITY" };
  }
  if (request.eligibility === "unavailable") {
    return { admitted: false, code: "UNAVAILABLE_ROUTE" };
  }
  if (request.eligibility !== "eligible") {
    return { admitted: false, code: "UNSUPPORTED_ELIGIBILITY" };
  }
  if (!validReservation(request.reservation, now)) {
    return { admitted: false, code: "INVALID_RESERVATION" };
  }
  if (request.route !== policy.allowedProviderRoute || !policy.subscriptionFirst || policy.meteredFallback !== "deny") {
    return { admitted: false, code: "METERED_FALLBACK_DENIED" };
  }
  return { admitted: true, route: "codex-subscription", reservation: request.reservation };
}

export function validReservation(reservation: BudgetReservation, now: number): boolean {
  return validBudgetShape(reservation)
    && Number.isFinite(now)
    && reservation.expiresAt > now;
}

export function reserveChildBudget(parent: BudgetReservation, child: BudgetReservation): boolean {
  return validBudgetShape(parent)
    && validBudgetShape(child)
    && child.maxOperations <= parent.maxOperations
    && child.maxAttempts <= parent.maxAttempts
    && child.expiresAt <= parent.expiresAt;
}

function validBudgetShape(reservation: BudgetReservation): boolean {
  return Number.isSafeInteger(reservation.maxOperations)
    && reservation.maxOperations > 0
    && Number.isSafeInteger(reservation.maxAttempts)
    && reservation.maxAttempts > 0
    && Number.isFinite(reservation.expiresAt);
}

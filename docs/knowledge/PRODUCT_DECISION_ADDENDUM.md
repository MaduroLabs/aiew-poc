# AIEW — Owner-approved Product Decision Addendum

Version: 1.0 · Date: 2026-11-29 · Status: Approved by Project Owner

## P0-D049 — Zero Incremental Cost First

The Owner accepted the proposed Zero Incremental Cost First MVP constraint after the R7 review (conversation confirmation: “ôk”). This is a post-P0 decision, appended to the original 48 decisions without modifying their IDs or the historical Project Knowledge v1.0 and PRD v1.0 files.

### Binding constraint

- Target incremental recurring cash cost: 0 VND/month above the Owner's existing subscription and infrastructure baseline. This is a design target, not a verified cost guarantee or a provider-enforced spending cap.
- The MVP must not require a paid API key, a ChatGPT plan upgrade, a Slack paid upgrade, a new VPS, or additional paid services as mandatory dependencies. Prefer supported subscription-based inference, free/open-source components and existing authorized infrastructure.
- No automatic metered API fallback, credit purchase, top-up, paid provisioning or subscription upgrade. Any new expenditure requires separate explicit Owner approval; this decision does not authorize spending. Paid inference is optional evolution, not a prerequisite for MVP acceptance.
- On quota exhaustion or unavailable eligible inference, persist the task/checkpoint, truthfully report the blocker, wait for verified availability, and revalidate current authority and runtime state before continuation. No assumed reset timing, uncontrolled retries, or circumvention of provider restrictions.
- If no eligible zero-incremental-cost path can satisfy a mandatory outcome, report the feasibility blocker and alternatives for Owner decision. Do not silently relax security, local/SSH requirements, acceptance criteria or product scope.

### Interpretation and validation

Existing subscription fees, infrastructure charges and electricity are not asserted to be free. Compare actual baseline expenses with incremental costs, including credits, compute, storage, backup, network and electricity where applicable. Verify actual plan entitlement, permitted usage, SIWC eligibility if used, quota visibility, existing host availability/rights and workload fit. ChatGPT Plus does not automatically confer paid API entitlement. Subscription-first is a preference, not a selected provider or architecture.

Positive validation: demonstrate an eligible supported inference route and end-to-end MVP workload without new paid dependencies, with actual route/account and usage observations. Negative validation: exhaust or simulate unavailable allowance, verify durable checkpoint and no paid call, purchase, or unauthorized fallback; verify safe continuation when entitlement and authority are restored. Use controlled fixtures; no paid calls or procurement are authorized by this addendum. All technical validation remains Pending; AC-01–20 remain Not Tested.

### Traceability and precedence

Refines P0-D015, D020, D044–047; FR-06, FR-08–10, FR-16.2–5; NFR-08 and NFR-10; R7 §§5, 8.2–8.5 and 19. Applies to G1, A1, V1 and I1. Preserve the original 48 decisions, all existing stable research IDs, and all mandatory PRD outcomes. G1 must evaluate candidates A/B/C and reuse alternatives against this cost constraint, distinguish conditional feasibility from demonstrated capability, and identify a minimum subscription-first validation set. No architecture, database, runtime, provider, license or deployment choice is approved here.

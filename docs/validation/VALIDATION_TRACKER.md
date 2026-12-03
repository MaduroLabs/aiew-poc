# AIEW V1 Validation Tracker

Baseline: `docs/knowledge/11_V1_POC_EXECUTION_PLAN.md` v1.0 and `SOURCE_MANIFEST.md` v1.6<br>
H0a date: 2026-11-29<br>
Technical status rule: documentary evidence, inventory, CLI help, or a mock does not pass a technical VAL or AC.

## Milestone status

| Stage | Status | Current evidence |
|---|---|---|
| H0a | Conditional / publication-cleared | Source bytes and local inventory verified; approved generic references contain no prohibited sensitive values |
| H1a | Complete — synthetic sub-assertions only | 60/60 deterministic tests pass after PR review corrections round 2; aggregate VAL statuses remain Pending |
| H2a | Conditional — supervisor-only evidence complete; universal descendant ownership remains unverified | Authorized local macOS fixture suite and current hosted Linux suite passed with cleanup; Darwin ran 18 tests plus one Linux-only skip and Linux ran all 19; process-group termination is not claimed as universal fencing |
| H2b | Not started | No fencing experiment authorized |
| H3a | Not started | No confinement experiment authorized |
| H0b/H4a | Not started | No live eligible route authorized |
| H4b | Not started | No App Server runtime started |
| H1b | Not started | No persistence fixture implemented |
| H3b | Not started | No Git broker or transfer experiment authorized |
| H5 | Not started | No Slack app or workspace mutation authorized |
| H6 | Not started | No recovery experiment authorized |
| H7 | Not started | No integrated acceptance experiment authorized |

## Consolidated validation registry

All 52 consolidated VAL records are preserved with the V1 plan's stable IDs and `Pending` status. Applicability notes are inherited verbatim where they qualify a conditional or deferred mechanism.

| VAL | Concern | Harness | Status |
|---|---|---|---|
| VAL-001 | Authenticated Slack ingress | H5 | Pending |
| VAL-002 | Project/thread/role routing | H1, H5 | Pending |
| VAL-003 | Human authorization and policy | H1, H5 | Pending |
| VAL-004 | Progress, observability and backpressure | H5, H7 | Pending |
| VAL-005 | Durable delivery and operation journal | H1, H5, H6 | Pending |
| VAL-006 | Logical agent identity and instances | H1, H7 | Pending |
| VAL-007 | Model and billing route admission | H1 | Pending |
| VAL-008 | Skill/configuration inheritance | H1 | Pending |
| VAL-009 | Task and workflow lifecycle | H1, H7 | Pending |
| VAL-010 | Project registry and bounded scope | H1, H7 | Pending |
| VAL-011 | Governed delegation and handoff | H1, H7 | Pending |
| VAL-012 | Hierarchical resource and budget governance | H1 | Pending |
| VAL-013 | Structured runtime session/control | H4, H6 | Pending |
| VAL-014 | Runtime approval liveness and settlement | H4, H6 | Pending |
| VAL-015 | Local/SSH execution placement | H4, H6 | Pending |
| VAL-016 | Target registry and safe switch | H1, H6 | Pending |
| VAL-017 | Stop, pause and process ownership | H2, H4, H6 | Pending |
| VAL-018 | Recovery, actual fencing and reconciliation | H2, H6 | Pending |
| VAL-019 | Isolation and concurrent effect enforcement | H2, H3, H4, H6 | Pending |
| VAL-020 | Git workflow and human merge | H3, H6, H7 | Pending |
| VAL-021 | Engineering evidence and independent review | H7 | Pending |
| VAL-022 | Versioned knowledge authority | H1, H6 | Pending |
| VAL-023 | Context assembly and continuity | H1, H4, H6, H7 | Pending |
| VAL-024 | Disclosure, trust and data policy | H1, H3, H7 | Pending |
| VAL-025 | Credential and provider eligibility | H0, H4 | Pending |
| VAL-026 | Durable persistence, restore and portability | H1, H6 | Pending |
| VAL-027 | Conditional native Workboard adoption | Conditional A/B W1/W2 only if reopened | Pending; W3 proposed, native mechanism not retained |
| VAL-028 | Conditional public extensions and tool boundary | H3, H4 | Pending; C direct tool/helper controls mandatory; B conditional |
| VAL-029 | Zero incremental cost and operational fit | H0, H7 | Pending |
| VAL-030 | Versioned compatibility, deployment and license | H0, H4 | Pending |
| VAL-031 | Optional Slack advanced UX | Optional UX deferred | Pending; ordinary Slack outcomes H5/H7 |
| VAL-032 | Source manifest and integrity | H0, H1, H6 | Pending |
| VAL-033 | Assisted onboarding | H1, H7 | Pending |
| VAL-034 | Artifacts and evidence transport | H3, H5, H7 | Pending |
| VAL-036 | Optional scheduled/pipeline automation | Optional automation deferred | Pending; no schedule engine |
| VAL-101 | Native Plus local | H4 | Pending |
| VAL-102 | Native Plus SSH | H4 | Pending |
| VAL-103 | Architect eligible route | H7 | Pending |
| VAL-104 | Reviewer independent eligible route | H7 | Pending |
| VAL-105 | Four roles shared allowance | H7 | Pending |
| VAL-106 | Account/model/route eligibility | H0, H4 | Pending |
| VAL-107 | Unattended restrictions | H0, H4 | Pending |
| VAL-108 | SIWC if retained | H0 | Pending; S2 only if retained; H0 eligibility |
| VAL-109 | Allowance exhausted | H1, H6 | Pending |
| VAL-110 | Durable checkpoint on inference loss | H1, H6 | Pending |
| VAL-111 | Verified availability continuation | H6 | Pending |
| VAL-112 | No metered request | H1, H6 | Pending |
| VAL-113 | No procurement or upgrades | H1, H6 | Pending |
| VAL-114 | Existing host rights/availability | H0 | Pending |
| VAL-115 | Slack Free workflow | H5 | Pending |
| VAL-116 | Representative zero-incremental workload | H7 | Pending |
| VAL-120 | Integrated acceptance harness | H7 | Pending |

## Acceptance criteria

All 20 acceptance criteria retain the PRD's exact stable IDs and `Not Tested` status. They require repeatable scenario evidence; documentary or inventory evidence cannot pass them.

| AC | Acceptance criterion | Status |
|---|---|---|
| AC-01 | Start conversation from Slack Desktop or Mobile. | Not Tested |
| AC-02 | Resolve correct project and context. | Not Tested |
| AC-03 | Brainstorm and convert conversation into managed task. | Not Tested |
| AC-04 | Agent researches and prepares implementation proposal. | Not Tested |
| AC-05 | Select repository and execution environment. | Not Tested |
| AC-06 | Execute Codex at local workspace. | Not Tested |
| AC-07 | Execute Codex at remote workspace via SSH. | Not Tested |
| AC-08 | Receive structured progress events on Slack. | Not Tested |
| AC-09 | Send additional instructions to processing agent or next turn. | Not Tested |
| AC-10 | Approve or reject implementation from Slack. | Not Tested |
| AC-11 | Interrupt, cancel and continue logical task safely. | Not Tested |
| AC-12 | Prevent out-of-scope/unauthorized actions. | Not Tested |
| AC-13 | Validate and receive evidence-based report. | Not Tested |
| AC-14 | Create PR and receive PR URL. | Not Tested |
| AC-15 | Perform independent code review. | Not Tested |
| AC-16 | Recover task after orchestrator restart. | Not Tested |
| AC-17 | Preserve approved decisions after session replacement. | Not Tested |
| AC-18 | Isolate context across at least two projects. | Not Tested |
| AC-19 | Handle offline environment without losing task state. | Not Tested |
| AC-20 | Save results and update durable project knowledge. | Not Tested |

## H0a note

H0a inventory is documentary evidence for the checkpoint only. It does not pass VAL-025, VAL-029, VAL-030, VAL-101–108, VAL-114, or any other technical record. No technical status changed.

## H1a assertion note

H1a exercises only the deterministic synthetic sub-assertions listed in `H1A_DOMAIN_CONTRACTS_REPORT.md`. VAL-003, VAL-005, VAL-007, VAL-009, VAL-010, VAL-011, VAL-012, and VAL-014 remain aggregate `Pending`; no technical VAL is marked Pass. AC-01–20 remain `Not Tested`.

## H2a assertion note

H2a exercises supervisor-only assertion evidence for VAL-017, VAL-018 and VAL-019, plus GAP-017, GAP-018, GAP-019 and AD-006, AD-007, AD-014 and AD-022. The evidence includes 19 deterministic fail-closed tests (18 pass and one Linux-only test skipped on Darwin; all 19 pass on hosted Linux), pre-registered fixture ownership, explicit per-PID process classifications, unavailable cleanup for missing/uncertain registered PIDs, cleanup checkpoints, direct-child exit-cause evidence, and separate bounded macOS and Linux fixture suites with natural exit, graceful stop, forced escalation, ordinary descendants, a detached descendant, synthetic supervisor failure and cleanup verification. Aggregate VAL-017/018/019 remain `Pending`; all other VAL records are unchanged and `Pending`; AC-01–20 remain `Not Tested`. H2a does not establish resource fencing, OS confinement, durable recovery, SSH behavior or live Codex compatibility.

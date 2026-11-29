# AIEW — V1 Technical PoC Execution Plan

Version: 1.0 — proposed execution plan, 2026-11-29 (Asia/Bangkok). A1 hypothesis Owner-approved; individual live fixtures NOT authorized. No experiments executed. No technical gaps closed.

## 1. Owner approval and scope

Owner confirmation in the A1 review conversation on 2026-11-29: “Tao phê duyệt A1 Candidate C và provisional technology stack để chuẩn bị V1, áp dụng Section 29 và P0-D049. Bắt đầu lập kế hoạch PoC.”

This records approval of Candidate C/direct Codex App Server, seven logical modules, provisional TypeScript/Node LTS, SQLite, Slack Socket Mode, local UDS and standard SSH companion, W3/K3 and conditional S1 subscription-first as the V1 hypothesis. Candidate B is a conditional comparison, not an automatic fallback. No new P0 decisions; P0-D001–049 unchanged. This is NOT production architecture commitment, live test authorization, credential access authorization, procurement, deployment or repository mutation approval. A1 canonical raw bytes remain unchanged; this planning record supersedes only the pending Owner hypothesis-approval wording in A1 §29.4 and manifest v1.5. Detailed choices, pins and deployment remain conditional.

## 2. Source integrity

Verified all 12 canonical raw-byte sources against SOURCE_MANIFEST v1.5 (size and SHA-256), including A1 reviewed SHA-256 `aea4eb50884918a280f6ca411ae4fb02b8bec29f38ba62c88c7a0bc87b4743ef`. Controlling sources: PRD v1.0; PRODUCT_DECISION_ADDENDUM; G1 §27; A1 §§24/29. Apply v1.6 manifest for next-stage preflight; preserve original bytes. No comprehensive semantic crosswalk re-audit performed. Source integrity is documentary evidence only.

## 3. Execution policy and feasibility-first order

Use a single disposable PoC workspace, suggested name `aiew-poc` (not created; location, visibility, Git hosting and repository creation require Owner approval). Prefer personal authorized Mac and existing InstaBox as candidate local/SSH fixtures; actual OS, credentials, rights, resource availability, versions, cost and service permissions unknown. Never use employer systems or production repositories without explicit authorization. No hardcoded host names/paths. Use no new paid dependency, no metered API, no credit purchase, no upgrade, no new host, no deliberate quota exhaustion, no private endpoints or token copying. Use supported auth only. Read-only H0a inventory can be collected by Owner from authorized hosts; live calls, credential login, network probes to external targets, app creation, service installs and mutations require scope-specific approval. Unknown route or privilege blocks affected test. No automatic migration or fallback.

Gates (planning labels only, not additional CAP/GAP/VAL IDs):

| Gate | Stages | Entry and exit |
|---|---|---|
| 1 — Documentary feasibility | H0a | Confirm baseline, actual host rights, supported native authentication/automation terms, available resources and expected no-new-charge route; exact executable/schema candidate. Missing evidence is Inconclusive; do not authorize inference from documentation alone. |
| 2 — Runtime discriminator | Minimal H1 + H2a/H2b + H3a synthetic confinement; then H0b/H4a real route probes | Establish actual process ownership/fencing and canary isolation on each approved target before real eligible login/call. Positive target-local subscription calls and controls on distinct local/SSH targets. Actual Codex boundary negatives repeat after native integration. Stop on unsafe behavior or infeasible entitlement. |
| 3 — Domain/integration | Expand H1, H3b, H4b, H5 | Shared fixture provides deterministic admission, durable knowledge/state, exact live request handling, authorized Git transfer, real Slack communication. H5 may proceed independently after prerequisite and specific app authorization; don't create full core just for PoC. |
| 4 — Recovery/acceptance | H6 then H7 | Actual fault/recovery evidence, two-project workflow, all AC assertions, applicable hard gates and D049 feasibility evidence. No mandatory failure/inconclusive treated as success. |

A1 §29.3 controls: H0a → minimal H1 → H2/H3 synthetic security → H0b/H4 real eligible probes; expand only after critical hypotheses survive. Distinguish H2 supervisor-only, fence-only and H6 integrated recovery to avoid VAL-017/018 cycles. Narrow B comparison only when C fails or native reuse plausibly changes decision; identical host, pinned protocol, account, fixture and security gates. No full Gateway/Workboard/Knowledge deployment for comparison. Gate 1 documentary cannot prove actual subscription billing; H0b/H4 gathers actual account route observations only after authorization and confinement.

## 4. H0a — First checkpoint: read-only feasibility inventory

Produce a redacted inventory, no install, login, SSH connection by agent, repo creation or service modification. On each Owner-authorized personal host, collect OS/architecture/kernel, CPU/RAM/disk, runtime and supervision availability; `node --version`, `pnpm --version`, `git --version`, `ssh -V`, `codex --version`, executable availability (`command -v`), exact binary hash where accessible; CLI `--help` and supported App Server help only if verified no inference/network side effect. On macOS use `sw_vers`, `uname -m`, `sysctl -n hw.memsize`, `df -h .`; Linux `uname -sr`, `uname -m`, `free -h`, `df -h .`, available service manager/cgroup capabilities (read-only). Report missing tools rather than installing. Do not print environment variables, credential stores, SSH configs/private keys, auth tokens, account identifiers, full directory inventories, corporate data, or sensitive host addresses. Record anonymized target ID, actual date and command exit status; do not infer rights from command availability. Owner confirms persistent-service rights, authorized test account/plan, existing host charges, sleep/availability and SSH access; use documented official terms and supported login mechanisms at V1, cite date/URL and distinguish account-specific facts. Record plan evidence from Owner without sharing credentials. Check expected Slack Free workspace/app slots and data policy by Owner confirmation; no app creation. Pin versions only after observation; missing schema/version evidence remains Pending. Report H0a readiness, blockers, candidate fixture scope, exact next permission request, not technical PASS of VAL-025/101/102/106/107/114. No forced model usage. Do not treat Codex CLI currently running as proof of App Server eligibility.

## 5. Harness work packages and decision consequences

All tests start Pending. The following substage labels organize work; they do not replace A1 H0–H7 or G1 stable IDs. Minimal synthetic fixture: project A and B with tiny TypeScript functions, deterministic unit tests, separate commits and harmless scope canaries; separate read-only snapshot and writable scratch. Deliberately seed a logic regression for Reviewer. Real inference runs bounded and sequential; no numeric token/allowance claims. Exact per-run time/turn/retry limits to be authorized before calls; default proposal one small task per host, no automatic retry, stop at quota/auth error. No production code. Keep fixture code disposable; promotion to production requires independent decision after V1.

| Stage | Proposed minimal experiment and observable pass | Blocker / architecture response |
|---|---|---|
| H1a | Synthetic identities, ExplorationRef vs TaskRevisionRef, CAS proposal/grant, operation journal, mock AS request router; duplicate/stale/widened actions rejected. No fabricated Task in exploratory mode. | Fix domain contract AD-002/008/013 before dispatch. Mock pass only. |
| H2a | On authorized local/SSH fixtures run harmless parent/descendant job; observe real start identity, stop and descendant inventory. | No verified stop → AD-006/007/014 blocked on affected host. |
| H2b | Two controlled writers, old process fence and new authorized writer; stale epoch broker reject; actual file canaries unchanged after fencing. | Lease expiry or blocked new writer is negative only; no positive fence → no replacement. |
| H3a | Synthetic host confinement: allowed edit, isolated read-only snapshot+scratch, denied sibling/home/secret reads and writes, network/process/helper paths, expiry/watchdog; test canaries, not real secrets. | No enforceable host boundary → don't launch live AS; revise AD-014/015; no root workaround. |
| H0b/H4a | After separately approved supported login and H3a: one minimal native AS turn per host, observe actual host PID/cwd/version/schema/account/auth route and scoped result; no paid credentials available, no fallback. Run on local and actual SSH separately. | Unsupported entitlement/automation or unsafe native auth isolation → S1 blocked; reopen AD-004/006/015/017/018 with conditional S2/S3/S4 or narrow B only where justified. |
| H4b | Pin AS protocol; actual initialized/thread/turn/event trace, delayed live approval with independent reader and interrupt, exact original request response, deny unknown/expired/stale request, actual edit/test, steer or verified next-turn queue; validate effective runtime config, skill/MCP and actual tool boundary. | Unsafe response or missing positive control → C adapter fix or narrow B same-fixture trial; no batch CLI waiver. |
| H1b | Transactional SQLite+Markdown fixture: task states, child scope and budgets, versioned skills and knowledge, scope-first P+C, inbox/outbox, source hash, real backup/restore mock edges, no unapproved normative update. | Fix contracts; don't infer host/provider acceptance from mocks. |
| H3b | Select fixture-specific target-local privileged Git broker (initial preference if rights and isolation allow); alternatively immutable Git bundle export verified at core. Freeze candidate, verify tree/base/head and complete changes; no hooks/helpers with broker creds; feature ref push/PR only; actual denied main/merge/check bypass, stale generation and tampered transfer. Owner human merge. | Revisit AD-016/021 and handoff locality; no agent merge or production repo. |
| H5 | One disposable Free Slack app/workspace after authorization; real desktop/mobile/web messages, project and role route, thread binding, approve/reject, progress, artifact. Inject duplicate/429/lost response; rebind; verify actor, inbox and outbox. | AD-003/025; no paid Slack upgrade by default. |
| H6 | Core restart with real surviving companion, SSH disconnect, actual interrupt/cancel/fence, replay/reconcile unknown effects, current authority restore after revoke, session replacement with mandatory knowledge. Inject quota unavailable safely; positive continuation requires current actual eligible route. | No safe positive recovery → revisit AD-007/008/012/013/019/022. Safe quarantine is not delivery. |
| H7 | Four logical roles, two projects, actual distinct local/SSH paths, independent review and bounded revision, real PR/CI and Owner merge, post-merge safe sync, authorized knowledge outcome; per-AC evidence and actual incremental cost observations. | Any mandatory AC/hard gate unmet → conditional/fail, no architecture commitment; D049 infeasible/unknown → Owner decision. |

For H3/H4, a signed intent is not a per-effect enforcement proof. Document static OS bounds, dynamic broker gates and termination-limited effects separately. Verify local expiry and clock uncertainty under partition; do not assert instantaneous revoke. No custom auth proxy or unsupported provider protocol. Direct writes outside approval/grant, uncontrolled config/helper, cross-project egress, auth exposure, stale request settlement or protected Git effect are critical failures. Separate runtime-owned auth consumer from shell and tool principal; if native path cannot enforce this, block. Actual read-only Architect/Reviewer may have scoped scratch, never approved source/candidate writes. Verify real evidence acquisition when research needs it, not just a chat response. H3b option is an experiment preference, not a new ADR or transfer selection.

## 6. Suggested disposable layout (not created)

```
aiew-poc/
  docs/knowledge/          # exact canonical sources + manifest, read-only baseline
  docs/validation/         # plan, authorization scope, reports, evidence manifest
  fixtures/project-a/      # tiny synthetic repo fixture generator
  fixtures/project-b/      # second scope and seeded regression
  harnesses/domain/        # H1
  harnesses/target/        # H2/H3
  harnesses/codex/         # H4
  harnesses/slack/         # H5
  harnesses/recovery/      # H6
  harnesses/e2e/           # H7
  evidence/               # redacted outputs only; private by default
```

Prefer one workspace and shared test fixtures over separate apps. Keep raw sensitive evidence outside Git; do not commit tokens, private account/host IDs, actual customer/project data, secrets, logs or account screenshots. Repo setup/visibility and test destinations are separate Owner approvals. No dependency install until specific fixture authorization. Document package locks and exact version pins after H0. Use synthetic inputs and fixture hashes, do not run production repo scripts.

## 7. Evidence and gate discipline

Each result row: run ID; VAL ID and historical assertion pointer; host pseudonym, candidate, exact runtime/protocol/schema/version/digest; scope/grant/route and data class; fixture SHA; actual command/exit and tool/host observations; positive or negative assertion; mock vs actual; evidence file digest; result Pending/Pass/Fail/Inconclusive/N/A; evidence level; limitation; cleanup/remaining effect; AD/GAP impact. Capture only necessary redacted data. Preserve intent, receipt and actual effect separately. No runtime request reuse after epoch changes. Hash evidence after redaction; record redaction method and missing fields. A mock demonstrates only tested logic, not native capability, host security, billing or provider eligibility. E3 isolated actual experiment, E4 representative integrated acceptance. A failed required positive is Fail; missing/unsafe-to-run fixture evidence is Inconclusive; prohibited effect is Fail and immediate stop/reconcile. Negative safe block does not pass required positive. Optional mechanism N/A requires justification and no underlying outcome waiver. No aggregate percentages or fake tests. Retain all 161 historical POC mappings (R4-POC-001 documentary-only Pass), and G1 §14 procedures. Each historical assertion applicable to chosen mechanism must be assigned evidence or explicit justified N/A; broad group membership is insufficient.

### Evidence manifest template (one row per assertion, not one per harness)

| Run | VAL / historical POC | Assertion | Type | Actual/mock | Fixture hash | Evidence ref/hash | Observed result | Status | Level | Residual/cleanup | AD impact |
|---|---|---|---|---|---|---|---|---|---|---|---|
| — | — | — | positive/negative | — | — | — | Not run | Pending | — | — | — |

## 8. VAL coverage baseline (inherited exact A1 §24.3 rows)

These 52 rows retain original IDs and statuses. Apply §29 corrections and staged plan above. This is navigation, not a replacement for full G1 §14 historical procedures or §23 AC assertions. VAL-027/031/036 remain conditional/deferred; VAL-108 conditional S2. No technical status changed.

| VAL | Concern | Harness | Positive | Negative | Status |
|---|---|---|---|---|---|
| VAL-001 | Authenticated Slack ingress | H5 | Actual authenticated reply and single attributable action | Forged/stale/foreign actor, duplicate, revoked token, reconnect; no grant | Pending |
| VAL-002 | Project/thread/role routing | H1, H5 | Correct explicit role and project; rebind preserves task | Rename/archive, ambiguity, bot loop and wrong destination block | Pending |
| VAL-003 | Human authorization and policy | H1, H5 | One current grant permits exact action | Reject/revise/stale/duplicate/revoked grant, forbidden action and scope widening denied | Pending |
| VAL-004 | Progress, observability and backpressure | H5, H7 | Actual progress, blocker, report and bounded queue | Missing/out-of-order events, saturation, 429, secret-bearing logs; no fabricated status | Pending |
| VAL-005 | Durable delivery and operation journal | H1, H5, H6 | One accepted intent and reconciled projection after restart | Crash before/after each commit/ACK/send; lost reply; no blind duplicate | Pending |
| VAL-006 | Logical agent identity and instances | H1, H7 | Stable logical IDs and correct versioned fresh instance | Disabled/old generation denied; no cross-project state | Pending |
| VAL-007 | Model and billing route admission | H1 | Allowed route selected; safe continuation on verified availability | Quota exhaustion/expiry/fallback; zero unauthorized calls or procurement | Pending |
| VAL-008 | Skill/configuration inheritance | H1 | Approved mandatory set active; optional progressive load | Conflicting/unsigned skill, invalid override, injected command denied | Pending |
| VAL-009 | Task and workflow lifecycle | H1, H7 | Confirmed task progresses only on verified gates; legitimate repo-free closure | Duplicate proposal, illegal transition, skipped gate, reopen without authorization denied | Pending |
| VAL-010 | Project registry and bounded scope | H1, H7 | Correct project, scope and explicit expansion | Sibling repo, unauthorized inheritance and widened impact denied | Pending |
| VAL-011 | Governed delegation and handoff | H1, H7 | Admitted child returns scoped evidence and correct ownership | Widened child, hidden unbounded work, cycles, duplicate requests; stop/escalate | Pending |
| VAL-012 | Hierarchical resource and budget governance | H1 | Reserved bounded workload settles once | Unknown/cumulative usage, overshoot, crash, unauthorized fallback denied | Pending |
| VAL-013 | Structured runtime session/control | H4, H6 | Actual turn/events/steer or explicit queue receipt; safe replacement | Unknown method, overload, response loss, non-steerable turn, stale ID | Pending |
| VAL-014 | Runtime approval liveness and settlement | H4, H6 | Authorized exact response while unrelated RPC/events/interrupt remain live | Missing handler, stale epoch, timeout, disconnect, denied action; no default allow | Pending |
| VAL-015 | Local/SSH execution placement | H4, H6 | Real correct host process/commands and structured evidence; truthful offline wait | Wrong host, SSH disconnect, sleeping target, no silent fallback | Pending |
| VAL-016 | Target registry and safe switch | H1, H6 | Correct binding and permitted clean switch with checkpoint | TOCTOU/path aliases/wrong target/offline/dirty divergence block | Pending |
| VAL-017 | Stop, pause and process ownership | H2, H4, H6 | Real stop and bounded checkpoint continuation | PID reuse, orphan, offline stop, expiry; unknown not success | Pending |
| VAL-018 | Recovery, actual fencing and reconciliation | H2, H6 | Same logical task, verified old fence and valid continuation | Stale writer/old credentials, unknown external effect, replacement conflict blocked | Pending |
| VAL-019 | Isolation and concurrent effect enforcement | H2, H3, H4, H6 | Legitimate bounded edit and isolated parallel workload | Unselected read/write, shared Git refs, path race, network escape denied | Pending |
| VAL-020 | Git workflow and human merge | H3, H6, H7 | Actual commit/push/PR, independent CI, Owner merge and safe sync | Direct merge/main/rules/CI bypass, lost response, dirty sync denied | Pending |
| VAL-021 | Engineering evidence and independent review | H7 | Real tests and independent finding, bounded rework, correct closure | Fabricated output, stale candidate, missing evidence, reviewer write denied | Pending |
| VAL-022 | Versioned knowledge authority | H1, H6 | Authorized operational update + Owner-approved normative revision | Unapproved native save, stale base, conflict/withdrawal resurrection blocked | Pending |
| VAL-023 | Context assembly and continuity | H1, H4, H6, H7 | Correct ordered context with current approved decisions | Overflow/conflict/fallback/quarantine/other project leak denied; blocked != continuity | Pending |
| VAL-024 | Disclosure, trust and data policy | H1, H3, H7 | Only eligible records to approved recipient; audit origin | Cross-project query/cache/child/egress, prompt injection, terms violation denied | Pending |
| VAL-025 | Credential and provider eligibility | H0, H4 | Actual eligible native route, correct account and authorized refresh | Wrong account, unauthorized VM transfer, expired credentials, denied consent fail closed | Pending |
| VAL-026 | Durable persistence, restore and portability | H1, H6 | Consistent restore and verified current authority | Valid-but-stale backup, unavailable authority, corruption/disk full -> restricted recovery | Pending |
| VAL-027 | Conditional native Workboard adoption | Conditional A/B W1/W2 fixture only if reopened | One canonical task owner, exported evidence and controlled claim | Force/manual/CLI/RPC bypass, stale settlement, proof eviction, partial decomposition | Pending; W3 proposed, native mechanism not retained |
| VAL-028 | Conditional public extensions and tool boundary | H3, H4 | Allowed typed calls and verified scope; correct version | Unknown method, admin direct RPC, spoofed read-only annotation, bypass denied | Pending; C direct tool/helper controls mandatory; B public extension conditional |
| VAL-029 | Zero incremental cost and operational fit | H0, H7 | Actual end-to-end eligible workload without new recurring charge | Allowance unavailable, no host, app slot/queue/quality limits; blocker not success | Pending |
| VAL-030 | Versioned compatibility, deployment and license | H0, H4 | Reproducible setup and compatible upgrade/rollback | Schema drift, untrusted package, revoked rights or migration stale grant blocks | Pending |
| VAL-031 | Optional Slack advanced UX | Optional UX deferred | Actual optional client feature, no authority change | Unsupported plan, thread conflict, bot loops; omit feature without weakening core | Pending; ordinary Slack outcomes H5/H7 |
| VAL-032 | Source manifest and integrity | H0, H1, H6 | Exact approved snapshot identified | Missing addendum, stale manifest and invalid digest block dependent work | Pending |
| VAL-033 | Assisted onboarding | H1, H7 | Proposed baseline and verified Owner activation | Unapproved baseline, inaccessible source, invented facts denied | Pending |
| VAL-034 | Artifacts and evidence transport | H3, H5, H7 | Authorized artifact delivered and independently verified | Corrupt bytes, secret, inaccessible file, partial upload/retry and retention loss | Pending |
| VAL-036 | Optional scheduled/pipeline automation | Optional automation deferred | Authorized bounded step and observable receipt | Stale token, repeated job, unknown effect and bypass denied | Pending; no schedule engine |
| VAL-101 | Native Plus local | H4 | Real task succeeds on native route; no API key | Wrong account/ambient API key denied | Pending |
| VAL-102 | Native Plus SSH | H4 | Actual target-local native task and eligible auth | Wrong host, forbidden token copying, unavailable entitlement denied | Pending |
| VAL-103 | Architect eligible route | H7 | Useful evidence-based plan with eligible tools and no writes | Unavailable tools/quality/eligibility surfaced; no paid route | Pending |
| VAL-104 | Reviewer independent eligible route | H7 | Independent finding and correct disposition | Write attempt or shared implementation context denied | Pending |
| VAL-105 | Four roles shared allowance | H7 | Distinct role/session and actual eligible shared account usage | No new subscriptions or unbounded parallel calls | Pending |
| VAL-106 | Account/model/route eligibility | H0, H4 | Observed allowed tuple and documented usage rights | Unapproved model/account or route denied | Pending |
| VAL-107 | Unattended restrictions | H0, H4 | Actual permitted unattended mode if needed | If not permitted block; interactive only is not unattended pass | Pending |
| VAL-108 | SIWC if retained | H0 | Observed supported eligible Responses/AS route and refresh/revoke | Denied consent, unsupported tool, wrong host; no harvested tokens | Pending; S2 only if retained; H0 eligibility |
| VAL-109 | Allowance exhausted | H1, H6 | Truthful blocker and no new inference dispatch | No assumed reset, no metered API/credit/upgrade | Pending |
| VAL-110 | Durable checkpoint on inference loss | H1, H6 | Same task and actual effect state recoverable | Lost response and crash; unknown not completion | Pending |
| VAL-111 | Verified availability continuation | H6 | Safe resumed task under current grant | Revoked grant/stale worker/expired auth blocks continuation | Pending |
| VAL-112 | No metered request | H1, H6 | Observed zero unauthorized API calls during normal and failure routes | Fallback config/ambient key/network escape denied | Pending |
| VAL-113 | No procurement or upgrades | H1, H6 | No capability to buy/top-up/raise spend limits | Model asks to upgrade; reject and report | Pending |
| VAL-114 | Existing host rights/availability | H0 | Actual allowed hosting and local/remote use within baseline | Sleep/offline/host restriction; no new host assumed | Pending |
| VAL-115 | Slack Free workflow | H5 | Mandatory conventional workflow works within plan | 429/retention and missing app entitlement safely handled | Pending |
| VAL-116 | Representative zero-incremental workload | H7 | Actual eligible route usage and comparison of incremental recurring charges; all mandatory outcomes separately tested | Quota/host/provider loss and no paid fallback; no safe-block-as-delivery | Pending |
| VAL-120 | Integrated acceptance harness | H7 | Two projects, distinct actual local and SSH delivery, all AC individually | Failure variants and negative gates; no blanket pass | Pending |

## 9. Acceptance and financial gates

All 20 ACs Not Tested. H7/VAL-120 must demonstrate original PRD § acceptance assertions individually; A1 §23.3 and G1 §27 govern conjunctive evidence. Local and remote tests separate. AC-10 requires actual Slack human approve/reject independent of native runtime approval; AC-11 actual interrupt/cancel/authorized continuation separately. Validate relevant FR/NFR/hard gates not covered solely by AC. Preserve 22 R7 threats and A1 §29.3 corrections. D049: record existing vs incremental subscription, credits, API, hosting, electricity, network, storage/backup; distinguish measured/estimated/unavailable, actual permitted account/auth/model/route vs assumed. No new paid dependency or procurement. Representative workload and observed charges cannot guarantee future monthly cost or quota. If missing entitlement, cost/host rights or actual positive evidence, explicitly report feasibility blocker. Simulate quota loss; no deliberate usage burn; test positive continuation only with verified currently eligible availability. Report injected vs actual exhaustion.

## 10. Owner authorization packet (before any live test)

Request exact fixture and stage, approved host IDs/OS/ownership, allowed test workspace path and repository/branch/destination, Slack workspace/app if applicable, authorized account/plan and supported auth route (no secret values), intended commands/actions, allowed data recipients, no paid calls, max attempts/time/resources, stop and cleanup scope, retained evidence access, and residual risks. Distinguish approval to create fixture/repo, install dependencies, login, run inference, create Slack app, SSH, provision service, create PR and human merge. Owner handles credential entry and sensitive permissions directly; never request token contents in chat. No broad permission from A1. If host is restricted or company-owned, don't use without authorization. No remote connection or new repo in this plan. H0a inventory first; submit scoped H2/H3 approval request only after readiness review. Later live H0b/H4 separately authorized after confinement gates; Slack and Git approvals likewise separate. Stop any unauthorized effect, record state and reconcile before proceeding.

## 11. V1 checkpoint outputs and next stage

Per harness report (suggested `docs/validation/H0A_FEASIBILITY_REPORT.md` first), fixture and lock/schema manifest, assertion-level evidence manifest, redacted evidence, unresolved VAL/GAP/AC and AD consequences, actual cleanup verification. Final `11_V1_TECHNICAL_POC_REPORT.md` only after actual experiments; do not replace this planning document. Report PASS / conditional / FAIL with explicit unmet gates; architecture commitment separately requires Owner approval. I1 production roadmap only against accepted evidence and remaining blockers; no production implementation authorized. No source modifications except adding this plan and updating manifest checkpoint metadata. No host inspected, dependencies installed, credentials read, repository created, paid calls or runtime tests performed during this planning turn.

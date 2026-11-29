# AIEW — R5: Agent Collaboration & Orchestration Research

| Field | Value |
|---|---|
| Version | 1.0 — documentary research; owner review pending |
| Research date | 2026-11-28 (Asia/Bangkok) |
| Author role | Principal Software Architect / Multi-agent Systems Engineer / Engineering Workflow Research Lead |
| Baseline | Project Knowledge v1.0; PRD v1.0; P0-D001–048; R1–R4 reviewed documentary checkpoints |
| Status | Source preflight PASS; technical validation Pending |
| Next stage | R6 — Knowledge, Persistence & Recovery; R7 — Security, Authentication & Cost; G1 |

## 1. Executive assessment

AIEW's differentiating capability is not multi-agent messaging, but governed engineering work with durable identity, bounded delegation, human authorization, independent evidence and recovery. A runtime can execute a model's turn, a scheduler can claim work, and a board can show progress; none alone establishes authority to change a repository or completion of the Owner's objective.

**Findings and decision boundaries**

1. Governed Distributed Delegation (P0-D017) is compatible with centralized *logical* lifecycle authority. Agents may initiate authorized requests directly; they must not independently mint grants, commit task transitions or acquire conflicting execution ownership. Logical centrality does not require a separate service, a single model agent, or a distributed cluster.
2. OpenClaw provides useful configurable agents, session routing, native subagents, Codex and ACP adapters, and extension surfaces. Codex native children can be valuable for bounded investigation/implementation, but parent-owned children, separate scheduling and incomplete telemetry limit their equivalence to AIEW logical agents. Cross-runtime tasks require a common contract, not a common inference engine.
3. Workboard is a substantial reuse candidate: its card/run/dependency/claim/diagnostic/evidence primitives can support local operating work. Current documentation also describes guarded updates, lifecycle reconciliation and optional verification records. Native status moves and force/recovery paths, separate run ownership, non-gating verification and unproven effect fencing prevent an unconditional recommendation as canonical AIEW state. Native card state may remain canonical for Workboard itself while AIEW governs task semantics.
4. AIEW requires an authoritative logical transition and admission contract even if implemented entirely through supported native configuration/extensions. A card claim or RPC scope is not an execution grant. No duplicate scheduling, approval or completion owner for one attempt. Native claims and remote worktree isolation cannot independently revoke an existing filesystem write or external Git operation.
5. R2 §19 is material: inspected Python low-level SDK default approval accepts command/file requests, and its synchronous reader invokes the handler inline. An application waiting on Slack may stall that reader. No interactive adapter admitted without tested denial defaults, deferred settlements, continuous protocol liveness and effect enforcement. OpenClaw's asynchronous request dispatch is promising but its handler lifecycle remains unverified. R4 §20 adds a conditional worker-hosted App Server option; do not conflate with ordinary remote-exec.
6. Four logical roles are enough for the MVP. A single role may serve multiple tasks using distinct scoped instances; native children are optional internal work units. Reviewer is a distinct assessment context, not necessarily a different provider. Routine research needs no implementation grant. Tasks may have no repository and no milestone.
7. Candidate A (maximum native reuse), B (OpenClaw plus AIEW domain orchestration), C (lightweight custom orchestration), Codex-native delegation and hybrid cross-runtime delegation remain comparative alternatives. A/B/C are product-level candidates; the last two are delegation mechanisms which can be nested in those candidates. No winner, language, workflow engine, database or deployment topology selected.
8. No E3/E4, no acceptance test passed, no target accessed, no dependency installed, no repository changed. All technical gaps remain Open and PoCs Pending. Documentary eligibility is not production readiness.

## 2. Verified research baseline

### 2.1 Raw-byte verification

The latest directly attached reviewed R2/R3/R4 files take precedence over old Project mounts and Library copies. All six UTF-8 sources were opened in full from the specified container paths, hashed before upstream research, and not changed. Expected hashes for 00–02 come from R2 §2 and reviewed R3 §20/R4 §20; 03–05 from the Owner's explicit fingerprints. Counts below use splitlines (not a trailing blank line).
| Logical source | Actual filename | Version | Bytes / lines | SHA-256 (expected = actual) | Result |
|---|---|---|---|---|---|
| `00_PROJECT_KNOWLEDGE.md` | `00_PROJECT_KNOWLEDGE.md` | 1.0 | 20767 / 177 | `d8e272626ff94db33982c036d3330d75d5e976bb52b30bfdb5c6ccece1b042b8` | Match |
| `01_PRODUCT_REQUIREMENTS.md` | `01_PRODUCT_REQUIREMENTS.md` | 1.0 | 36959 / 282 | `ee755fd79fb46357f3628f6ee3173b6570def4da9587a3ec8a84e9f04fbf0e21` | Match |
| `02_R1_SLACK_COMMUNICATION.md` | `02_R1_SLACK_COMMUNICATION.md` | 1.0 | 70752 / 502 | `23bf8405c614fd23d4fb0c815e05394703304f61c00ed9ec92dff1325c2c4e95` | Match |
| `03_R2_CODEX_INTEGRATION.md` | `03_R2_CODEX_INTEGRATION(4).md` | 1.0 + §19 | 99163 / 717 | `1dcf171a707c39ccc78c289dac04220da1f5548414220d3f3f029ea9d23e4a49` | Match |
| `04_R3_EXECUTION_ENVIRONMENTS.md` | `04_R3_EXECUTION_ENVIRONMENTS(4).md` | 1.0 + §20 | 155896 / 947 | `8ddd401a6db9632581759cdb181d975687a808ed1d3f8a406eb34a99ed2b64ad` | Match |
| `05_R4_OPENCLAW_CAPABILITIES.md` | `05_R4_OPENCLAW_CAPABILITIES(4).md` | 1.0 + §20 | 156616 / 964 | `027ce3420fe68d853f067264ac1d4cfc17567d278bf31e1fb97e9bf8e15a3348` | Match |

R2 §19, R3 §20 and R4 §20 were found and inspected. Earlier source-integrity failure is historical only. The reviewed addenda supersede their original source-access HOLDs, not the underlying technical limitations. Owner confirms R1–R4 documentary acceptance. No substitute or reconstructed addendum used.

| Prior registry | Preserved status |
|---|---|
| R1-GAP-001–015 / R1-POC-001–018 | Open / Pending |
| R2-GAP-001–023 / R2-POC-001–024 | Open / Pending |
| R3-GAP-001 / R3-Q-001 | Resolved documentary only |
| R3-GAP-002–026 / R3-Q-002–020 / R3-POC-001–026 | Open / Open / Pending |
| R4-GAP-001 / R4-Q-001 / R4-POC-001 | Resolved / Resolved / Pass — documentary only |
| R4-GAP-002–027 / R4-Q-002–018 / R4-POC-002–027 | Open / Open / Pending |
| All prior CAP/EV IDs and evidence levels | Preserved; no reclassification without explicit delta |
| AC-01–20 | Not Tested |

### 2.2 Binding inherited qualifications

| Inherited finding | R5 treatment and trace |
|---|---|
| R1 routing, ACK/dedup, stable thread bindings, owner actions and visibility | Domain intent before dispatch; task/thread separate; UI projection only. R1-CAP-005–015; R1-GAP-004–009/011; R1-POC-005–012/014. Agent Tasks Tab remains optional R1-POC-017 follow-up. |
| R2 §19: Python low-level default accepts command/file approvals; synchronous reader may block | E2-branch qualification only. R2-EV-013/014, CAP-025–028/069, GAP-009/010/021, Q-002, POC-001/008/009. Explicit no-handler denial, unknown requests, concurrent pending approval + unrelated response/interrupt, stale settlement. Priority queues cannot fix a blocked reader. No unmodified adapter presumed safe. |
| R3 §20: distinct target/process/session/control lifetimes, actual fencing, standard SSH and no dirty-tree move | R3-CAP-011/012/034–038/044–049/063; GAP-004/007/016/017; POC-005/006/010/015/017/018/023/024. Independent awake ingress is a topology-dependent use-case goal, not an uptime SLO. |
| R4 §20: worker-hosted cloud App Server option, Full placement and exact versioned node command | R4-EV-045; CAP-026/041–046/048/078; GAP-016/018/025; POC-002/011/016–018/025. Conditional target locality candidate, no arbitrary SSH/entitlement guarantee, no local fallback assumed. |
| R4 §8 and §20: Workboard single-Gateway domain-like primitive; Tasks/TaskFlow removed v2026.9.7 | R4-CAP-063–067, GAP-023, POC-023. Evaluate Workboard supported public surfaces only. |
| SIWC self-hosted VM guide, separate credential identities | R2-GAP-020/Q-011–012/POC-020–021; R3-CAP-053/POC-019–020; R4-GAP-025. R7 checks eligibility, consent, cost and revocation, no token transfer or paid fallback here. |

### 2.3 Evidence and taxonomy

E0 HYP = proposal/inference/unknown; E1 DOC = official published documentation/contract/release notes; E2 SRC = inspected implementation/schema/test with revision where possible (E2-branch explicitly mutable); E3 EXP = actual reproducible isolated experiment; E4 ACCEPT = integrated acceptance with positive/negative evidence. A level qualifies a claim, not an entire platform. Source inspection is not a test pass. Issue reports are leads, not proof of present behavior. All new R5 verification is Pending. R5 preflight is a document check, not an experiment.

N native, C configuration, E:S skill, E:T tool, E:P plugin, E:H hook, E:R Gateway RPC, I integration, D AIEW domain responsibility, L limitation, Pending insufficient evidence. E alone = extension family; phase E = evolution, not taxonomy. `Opt` = optional candidate; `*` = conditional version/config/runtime/provider/entitlement. D does not require custom runtime or custom database. R5 table numeric suffixes retain R5 prefix; prior references use explicit R1–R4 prefixes. P0 decision references abbreviated Dnnn; FR/NFR/AC numbers retain respective prefixes. All P0-D001–048 and AP-01–12 remain binding; no edits to PRD or earlier sources.

### 2.4 Upstream research limits and version anchors

Observed English official docs and release notes, public GitHub source/contract pages, issue reports and indexed excerpts on research date. R4's OpenClaw v2026.11.10 documentary anchor is corroborated by release index; not a selected release. Several snapshots differ materially: the older full Workboard page references a removed shared ledger whereas the fresher indexed page uses Gateway-side settlement; the former cannot establish current lifecycle. The freshest Workboard verification feature is version-conditional (issue #198705 reports intermediate changes and abbreviated revisions `c1ca2d7b14c6`, `520f18975936`; not independently verified pins). Release notes v2026.8.1 and v2026.10.10 record historical recovery/terminal-move fixes, not all-path safety guarantees. A subsequent read-only GitHub API retrieval resolved the `v2026.11.10` tag to immutable commit `6ea542fd97e2876aa4c871ccc494ed5419a03c5c` and retrieved selected Workboard source/tests at that commit (EV-031–036). Exact installed packages, binary digests, current latest release and matching Codex runtime remain Pending. R2's Codex prerelease anchor and mutable main contract remain distinct.

Workboard source tree and limited cached `store.ts` implementation excerpt inspected (E2-branch only, normalization of artifact IDs/time/label/path and subscription identifiers/cursors). Initial web raw/blob fetches for `store-promote.ts`, `store.test.ts`, `dispatcher.ts`, `dispatcher.test.ts`, `gateway.test.ts` failed. Subsequent authenticated read-only GitHub connector retrieval succeeded for selected pinned implementation and test assertions; see §7.6 and EV-031–036. `dispatcher.test.ts` and guessed claim-store paths at that release returned 404; complete transaction/all-path coverage remains Pending. Do not infer test execution from test bodies or assume current main equals pinned release. R5 does not repeat full R1–R4 audit. Relevant source URLs, claim boundaries and failed retrievals are in §12. V1 must pin package digest, tag SHA and exact plugin/SDK/runtime binaries, generated schemas, config, OS and tool policy; capture redacted fixtures/traces and fault outcomes.

## 3. Agent organization and lifecycle (scope 1–6)

### 3.1 Logical organization (E0 contract)

| Role | Primary responsibility | May delegate | Prohibited by default |
|---|---|---|---|
| Orchestrator | Resolve intents, lifecycle coordination, proposals for routing, dependencies, admission, status and escalation | Read-only research or execution tasks within effective grant | Self-grant, bypass mandatory gate, treat LLM output as transition; automatic merge |
| Architect | Brainstorm, research, architecture proposal, risk and validation plan | Scoped research/source inspection | Write code merely from planning context; approve own proposal |
| Codex | Source investigation, implementation, tests, self-review and permitted Git operations | Bounded internal investigation/implementation when native capability and grants permit | Expand objective/repo/env/dependency budget without Owner; merge |
| Reviewer | Independently assess approved requirements, actual diff, tests, regression risk, findings and disposition | Read-only specialist checks, controlled tests in isolated environment | Edit implementation under review grant; self-certify; approve for Owner or merge |

Owner is an authenticated human principal, not a runtime role. Orchestrator's *coordination authority* is deterministic domain policy, distinct from any LLM representing the role. Role count ≠ process count or always-on agents. Registry may hold four logical identities with configurable project-specific versions; spawn only when work requires. Native OpenClaw IDs and Codex custom agent definitions are runtime aliases, not stable logical identities.

### 3.2 Definitions, instances, sessions and capability negotiation

| Logical object | Identity / lifecycle |
|---|---|
| AgentDefinition | workspace + stable logical_agent_id + immutable definition_version; responsibilities, capability predicates, model/skill/tool policy, allowed delegation, context constraints, enabled state |
| AgentInstance | unique instance_id, definition_version, task or exploratory scope, runtime adapter, generation, actual config digest, provisioned/ready/busy/draining/stopped/unknown |
| RuntimeSession | adapter/runtime epoch + native session/thread key; loaded/idle/active/terminal/unknown; may outlive task or span permitted turns; no cross-task authority reuse |
| CapabilityObservation | instance/runtime/env version, supported methods, permission granularity, active-input/approval/child/usage/event support, freshness and evidence; supported / unsupported / unknown |
| ExecutionAttempt | unique attempt_id, task_id, phase, instance/session, grant ref, environment binding, generation, budget reservation; independent retries |

Registration of logical roles is an Owner/config operation; runtime discovery lists only eligible candidates. Effective definition = mandatory workspace constraints ∩ project restrictions ∩ role policy ∩ task grant ∩ adapter capabilities. Replacement may retain logical identity and task ID but creates new instance/generation when control or authority changes. Drain before disabling/upgrading; revoke new admission; reconcile in-flight effects before replacement. An adapter without required capabilities cannot be chosen even if a model claims it can do the work. Unknown means blocked for mandatory capability, not automatic fallback.

### 3.3 Model/provider routing

Resolve permitted tuple (provider, account, auth mode, model, harness, environment, tools, reasoning/limits). Fixed mode rejects reroute outside exact allowed tuple. Adaptive mode ranks eligible routes by capability, context size, observed quality/latency/cost and availability; budget and permission are filters not scores. Owner override remains subject to policy. Record requested and actual tuple; distinguish model selection before new run, next-turn settings, and unsupported live model replacement. Provider failure does not authorize API billing, account switching, local-to-cloud disclosure or cross-host relocation. Unknown cost flagged; no hard cap assertion. Read-only Architect/Reviewer may use native embedded runtime, direct model or read-only Codex; compare research tool access and context/cost in R7. [EV-004–006/010/011; R2 §§7–8; R4 §3]

### 3.4 Controlled skills and tool inheritance

Resolve mandatory skills by scope and version/hash, then allowed and relevant optional skills. Mandatory union across parents; allowed intersection subject to explicit authorized additions; deny wins; child cannot override mandatory policy. A task can narrow skill set but must include applicable mandatory constraints; if incompatible, block. External discovery creates proposal only. Reject untrusted project-local definitions/config/hooks; pin skill/source, expose effective list and context digest. Native per-agent skill replacement and repo instruction precedence are not AIEW inheritance. Skills guide behavior, tools carry typed requests, plugins/hooks integrate trusted code; only effective OS/runtime/broker boundary authorizes effects. No secret-bearing prompt, broad MCP tool, elevated shell or raw Gateway admin token. Test both native and external agent paths.

### 3.5 Runtime-independent execution interface (logical, not transport or code)

`DiscoverCapabilities`, `Prepare`, `Start`, `Observe`, `SendInstruction`, `Interrupt`, `SettleRuntimeRequest`, `CollectEvidence`, `Reconcile`, `Release`. Each request carries correlation, expected generation/revision, deadline, binding/config digest and validated grant reference where needed. Each reply distinguishes accepted, rejected, unsupported, observed completed, observed failed and unknown. Operations may be asynchronous; a synchronous acknowledgement is not a completion. `Observe` advertises event availability and gaps; `Reconcile` returns actual inventory and effects, not a guessed outcome. No blanket support for attach/pause/steer. Per-attempt one control owner; adapters can expose subsets. AIEW chooses a compatible contract at admission, never silently downgrades interactive control to batch.

## 4. Governed Distributed Delegation (scope 7–16)

### 4.1 Control and execution authority

Central logical authority + distributed initiative is the product intent. Centralized scheduler can make consistent readiness/admission decisions cheaply in a single-owner MVP, but must recover and avoid becoming a single unobserved failure point. Fully decentralized peer-to-peer negotiation avoids a routing bottleneck but needs equivalent atomic grants, shared budget reservations, ordering, conflict prevention and reconciliation; messaging alone cannot provide these. Native parent-controlled trees reduce top-level chatter but hide child-specific control and accounting. Compare these mechanisms without requiring consensus/cluster infrastructure.

| Responsibility | Authority |
|---|---|
| Owner approval and policy changes | authenticated Owner; no model/runtime can mint |
| Task objective, scope revision, transition, dependency/budget admission | exactly one authoritative logical domain transition path |
| Dispatch and protocol request settlement | one owner per active attempt and original live request |
| Execution and actual mutation enforcement | target OS/runtime/tool/Git boundary, not Slack/board |
| Runtime child scheduling | native parent/scheduler only for admitted delegated envelope |
| Evidence facts | identified producer, independent verification, actual process/Git/test observations |
| Status presentation | projections (Slack, Workboard, optional UI), no implicit authority |

Agents may send a typed delegation request directly to eligible peers; admission is mandatory before execution. A delegated task is independent of native run/session identities. Native children that cannot be tracked/admitted individually must fit a bounded pre-reserved envelope and cannot exercise wider grants. If aggregate budget or protected effect containment cannot be enforced, disable native spawning for that workload. An isolated independent attempt is the fallback, not unbounded recursion.

### 4.2 Handoff and delegation contract

```
DelegationIntent:
  intent_id, correlation_id, idempotency_key, task_id, task_revision,
  parent_subtask_id?, requester_agent/instance/generation,
  target_capability, eligible_recipient?, objective, behavior_scope,
  repo/environment_binding_refs, context_manifest_ref, constraints,
  expected_output_schema, evidence_requirements, acceptance_criteria,
  requested_grant_subset, budget_request, deadline, dependencies,
  provenance, blockers, policy_version
DelegationReceipt:
  admission_id, child_task_id, assigned_logical_agent, attempt_id?,
  effective_grant_ref, reservation_id, expiry, accepted/queued/rejected,
  reason, parent_notification_ref
HandoffResult:
  child_task_id, attempt_id, generation, deliverable_refs + hashes,
  observed_status, validation_evidence, unresolved_effects, assumptions,
  findings, blockers, usage(measured/estimated/unavailable), next_request?
```

Validate schema, current parent ownership, allowed recipient, context access, objective containment, effective grant and resource availability before accepting. Persist intent, child ID, dependency edges and budget reservation coherently; duplicate intent returns same receipt, mismatched payload rejects. The child receives only scoped relevant data, not parent credentials or arbitrary transcripts. Results are data, not instructions with higher authority; verify evidence before advancing parent. Direct human interaction routes through same policy; if native child is parent-owned, relay to parent or queue with truthful acknowledgement. No bot message recursively creates a task.

### 4.3 Scope and permission containment

Represent scope as desired behavioral changes, non-goals, impact boundary, selected repositories, authorized paths/resources, environment binding, action categories, protected invariants and validation criteria. Behavior scope is not identical to file list: relevant files may change within allowed behavior/impact and resource envelope; changing files outside an initial estimate is not automatically objective expansion. Conversely a one-file change can violate behavior scope. Agent can propose an impact expansion with evidence, alternatives, risk and new validation needs; it cannot authorize it.

For an admitted child, all allowed actions/resources/targets must be a subset of effective parent grant and child role policy. Child grant validity ≤ parent's validity; revocation cascades to descendants. The parent cannot pass its broad shell or secret to a read-only child. Domain grant ref and native runtime approval have separate lifetimes. Verify actual filesystem/network/Git/MCP effects and tool authorization; path checks alone do not enforce semantic behavior. Where behavior scope cannot be mechanically established, narrow permitted operations, inspect diff and tests independently, and escalate uncertain expansion; do not describe semantic containment as mathematically guaranteed.

### 4.4 Budget reservation, resource admission and termination

Budget dimensions: wall-clock deadline, attempts/retries, review rounds, depth, simultaneous children, per-environment writer/CPU/memory slots, tokens/cost/compute when measurable. Distinguish hard controllable limits from estimates and unobservable provider quota. Reserve each child atomically against ancestors before dispatch; parent own consumption and child reservations cannot double-spend. For each additive dimension enforce `consumed + outstanding reservations + next reservation <= limit`; transfer child consumption once to ancestor ledger, release only confirmed unused balance after settlement. Non-additive time/depth use min expiry and max depth. Unknown cost policy may refuse work or require explicitly approved conservative envelope; no guarantee of hard money cap without provider enforcement. Native hidden children included in aggregate envelope or disabled.

Maintain two distinct graphs: containment tree (no ancestor can become its own descendant) and directed prerequisite/wait graph. Reject adding edge that creates a cycle; distinguish reuse of a logical role from cycle in actual task dependencies. Bounded depth, fanout, total admitted attempts, message hops and deadlines prevent livelock even without cycles. Avoid holding scarce worker slots/locks while waiting for children; if a writer must retain its checkout, allow only non-conflicting child reads or use pinned snapshot. Reserve control/interrupt capacity outside normal worker queue. If no progress within bounded policy or contradictory findings recur, stop delegation, report graph/blocked resource, alternatives and request Owner intervention. No automatic break by widening permission or discarding evidence.

### 4.5 Conflict resolution and independent Reviewer

Conflict types: contradictory research, incompatible proposals, conflicting writer leases, differing review findings, human instruction vs existing scope/policy. Apply contextual authority (approved desired behavior vs actual observed behavior); cannot vote away Owner decisions. Nonblocking disagreements documented; blocking findings prevent gate and route to bounded revision or Owner. Reviewer receives independent session/context (approved requirements, frozen diff/commit, real evidence, independently selected checks), not implementer's private chain or a biased conclusion as truth. Same provider allowed; same instance/session or self-reported test is not independence. Findings stable ID, severity, scope, evidence refs, impact, proposed disposition, required follow-up. Resolved only against new diff/evidence; deferred/accepted risk requires appropriate Owner authority and cannot override prohibited actions or mandatory checks. Reviewer does not grant merge.

## 5. Task and workflow semantics (scope 17–26)

### 5.1 Task hierarchy, revisions and independent lifecycles

Workspace → Project/subproject → optional Milestone → Task → optional Subtask → ExecutionAttempt. Milestone is grouping, not authority; task can exist without milestone/repo; project can have zero repositories. Task holds stable ID, objective, current scope revision, owner, workflow template/version, phase, state, dependencies, selected repositories/env, budget policy, deliverables, completion criteria, evidence and history. Containment and dependency are distinct relationships. Every material change creates immutable revision; attempts record exact revision. A retry creates a new attempt, not new logical task, unless Owner explicitly requests new work. No deletion of old evidence on reopen.

| Axis | Example states (E0, normalized) | Meaning |
|---|---|---|
| Logical task | Proposed, Ready, Running, Waiting for Approval, In Review, Blocked, Paused, Failed, Cancelled, Completed | Owner objective lifecycle |
| Phase | Research, Architecture, Authorization, Implementation, Validation, Review, PR, Human Merge, Post-merge | Workflow cursor; orthogonal to task state |
| Attempt | Created, Admitted, Dispatching, Active, Settling, Succeeded, Failed, Interrupted, Cancelled, Unknown | Execution of one phase; succeeded is not task completed |
| Runtime session / turn | Bound/idle/active/terminal/unknown, native-specific detail | Provider/harness interaction |
| Operation | Intent, Sent, Accepted, Observed, Rejected, Unknown, Reconciled | Individual effect/approval/instruction; stable operation ID |
| Process | Not started, alive, exited, cleanup pending, unknown | OS observation; PID not stable identity |
| Control overlay | stop requested, revoke pending, reconciliation pending, communication degraded | Does not fake terminal state; preserves concurrent observations |
| Approval request/grant | pending/approved/rejected/revision/expired/revoked; grant active/inactive | Separate versioned authority and validity |

An approval waiting state may coexist with an active turn blocked on a server request; Running is not synonymous with a process alive. Maintain phase and last confirmed state while recovering. No task transition solely from `turn.completed`, worker prose, Slack ACK or Workboard card status.

### 5.2 Proposed formal logical state machine (E0)

All transitions use authenticated or trusted observed command/event, expected task revision, semantic operation ID, current phase and valid policy. Append transition + durable operation intent/evidence link with atomic consistency or recoverable equivalent. Unknown/out-of-order inputs cannot overwrite newer state. `Ready` means admitted for the *next phase* (not necessarily write permission). `Running` requires evidence of active attempt, not just sent launch; dispatch-in-flight is an operation overlay. `Blocked` may coexist with still-running unknown effects; prevent conflicting dispatch. Table lists allowed edge families; anything not listed is rejected.

| From | Trigger / actor | To | Guard and evidence |
|---|---|---|---|
| None | Owner create / confirm proposal | Proposed | Stable task ID, objective, scoped context, primary binding intent; no write grant |
| Proposed | Owner confirms objective and constraints / coordinator validates | Ready | Valid project/repo selection (or zero), approved task definition, next read-only phase ready |
| Proposed | proposal abandoned by Owner | Cancelled | No live work, audit reason |
| Ready | coordinator admits and observes launch | Running | Dependencies, budget, environment, effective phase grant, one attempt owner; journal launch receipt |
| Ready / Running / In Review | protected action or gate reached | Waiting for Approval | Persist request with exact revision/scope/deadline; pause protected effect; preserve live request ownership |
| Waiting for Approval | valid approval | Ready or Running or In Review | Same request version; recheck grant/binding; Running only if original live request valid and observed; otherwise Ready for fresh attempt |
| Waiting for Approval | request revision | Ready | Create proposal revision, invalidate affected grant; reconcile old effect before resuming research; no protected effect |
| Waiting for Approval | reject / expire | Blocked | No new protected action; deny original runtime request; retain reason and audit; Owner may cancel |
| Running | observed phase completion | Ready | Required phase artifact and actual operation settlement verified; phase advances; next phase admission separate |
| Running | implementation+validation complete | In Review | Freeze candidate digest, required tests and actual evidence; reviewer role independent |
| In Review | blocking finding / revision request | Ready | Bounded revision budget, same grant only if scope valid; new attempt and revised validation; otherwise Waiting for Approval |
| In Review | findings accepted + phase gates satisfied | Ready or Completed | Next PR/merge/post-merge phase or explicit completion rule, no auto-merge; current evidence digest |
| Running / Ready / In Review | prerequisites lost / target offline / uncertain outcome / no budget | Blocked | Reason, known effects, pending operations, no new conflicting attempt |
| Blocked | reconcile + prerequisites restored / authorized revision | Ready | No stale owner, applicable grants, fresh preflight, remaining budget |
| Ready / Running / In Review / Waiting for Approval / Blocked | Owner pause | Paused | No unresolved mutation authority; observed checkpoint/stop; otherwise Blocked + stop pending |
| Paused | Owner resume | Ready | Recheck current scope/config/checkpoint, grant, target and budget; fresh attempt if needed |
| Running / In Review / Blocked | known terminal unrecoverable failure or exhausted retry | Failed | Failure evidence, settled effects or explicit quarantine (unresolved effects stay Blocked); no auto retry |
| Any nonterminal | Owner cancel | Cancelled | Revoke dispatch/grants, deny requests, clear queues and verify owned work stopped/isolated; if unknown use Blocked + cancel requested until settled |
| Ready / Running / In Review | authorized closure | Completed | All required gates/evidence, no unresolved protected effects, completion scope and report verified |
| Failed / Cancelled / Completed | explicit Owner reopen/restart | Proposed | New task revision/lifecycle epoch, prior terminal record preserved; no old grant reused; unresolved external effects block next dispatch |

No `Completed → Running` shortcut; no implicit retry of cancelled task. Rejection is not cancellation unless Owner chooses it. Interruption is an attempt control intent, not task terminal state: observe stop then Paused/Ready/Blocked based on requested continuation and effect state. Revocation invalidates future use immediately in authority store; actual remote effect cessation only after observed fence/stop. If cancellation and completion race, evaluate persisted intent order plus actual effects; never retroactively erase a completed external effect. For concurrent subtasks, parent state is determined by required phase gate, not simply aggregate child success; unresolved required child blocks closure, optional child disposition explicit.

### 5.3 Adaptive workflow semantics

A versioned workflow template supplies phases, required deliverables, dependency rules and gates; an instantiated plan can skip optional steps, repeat bounded revision loops or add scoped research with recorded rationale. Mandatory constraints cannot be skipped by template edits or model. Material architecture/dependency/repo/environment/budget changes require explicit approval. Re-evaluate graph and criteria when scope revision changes. A research-only task can finish after verified report/Owner acceptance when specified, no artificial Git PR. For coding task, research/proposal→Owner implementation grant→implementation→validation→independent review→PR→human merge→post-merge is reference path. PRD UJ-03 allows PR delivery as explicit closure criterion; if review happens after draft PR, gate merge readiness, not PR existence. Do not report merged when only PR delivered. Template version fixed for attempt; adapt only through domain transition, not autonomous workflow engine.

### 5.4 Initiation, repositories, scheduling and scope evolution

Exploratory Slack conversation has conversation ID and scoped context, not managed task; no implicit grant. Agent may suggest draft; only confirmation creates task and primary thread mapping (R1). Existing context is selectively carried with provenance, version and Owner-approved objective; no unrelated chat import. Direct Owner request may create task under authenticated intent, but never implicit implementation authorization.

A repository-free task gets an approved empty or non-repo research workspace, no ambient cwd or arbitrary Git credentials. Project membership is not grant. For multi-repo tasks require selected subset, per-repo bindings and acceptance artifacts; order dependencies and use separate attempts/checkouts where appropriate. Multi-repo external effects are not atomic; partial PRs/merges reported separately and no automatic rollback. Environment change requires checkpoint, actual branch/HEAD/dirty/dependency checks and new authorized binding (R3). InstaBox is example, not hardcoded target.

Readiness = confirmed objective + required predecessors satisfied + correct phase + current effective grant + fresh environment/capability observations + sufficient budget + compatible resource reservations + no unresolved conflicting effect. Distinguish dependency graph from wait graph. Queue by priority/age/fairness; no infinite starvation; prioritize control signals. Resource key includes target and checkout plus shared Git metadata/cache, branch/remote ref and external effect domain. Acquire compatible locks/reservations in deterministic order or all-or-none; avoid holding a resource while requesting another in cyclic order. Concurrent isolated worktrees/clones may write their own branch if no shared resource conflict; same checkout serialize/reject. Read snapshot pinned to commit/diff digest. Release writer only after observed stop or effective fence, not elapsed TTL.

Scope change while running: record intent, compare against current approved behavior/resources, classify clarification vs expansion; ordinary same-scope instruction can steer eligible turn or queue; expansion blocks affected effects, presents rationale and revised plan/validation, obtains new grant, rechecks old attempt and binding, starts new attempt or safe new turn. Do not send expansion as ordinary prompt. Owner can deny expansion and choose reduced scope/alternate approach; old grant survives only if still valid and not revoked, no implicit broaden.

### 5.5 Human approvals and runtime liveness

Separate proposal approval, implementation grant, per-operation risk approval and runtime request settlement. A proposal is versioned with artifact digest; Owner decision binds task/revision/action/scope/target/policy/conditions/expiry. A native runtime may ask for a command even under valid domain grant; only narrow, compatible response permitted. No persistent accept-always by default; unrecognized request fails closed using tested protocol semantics. Persist pending request with attempt, connection epoch, native thread/turn/item/request ID, deadline and ownership. Authenticate Owner through R1, compare-and-set current request, recheck original live requester, grant and target at settlement, reply once then observe actual effects. Denial/expiry/revoke cannot be followed by stale acceptance. A cancelled request is not reused after restart. Keep protocol reader and control path live during pending human decision; R2 §19 critical test applies to every adapter.

### 5.6 Evidence and completion

Evidence manifest: producer identity, attempt, scope/revision, actual command/argv/cwd, start/end time, exit status, test runner counts (passed/failed/skipped), output/truncation, repo/branch/HEAD/diff including untracked, artifact hashes, CI/PR observed status, limitations, unresolved side effects. Bind to candidate digest; rerun affected checks on changed diff/merge. A successful command exit alone does not prove correct tests ran; inspect test selection and skipped cases, baseline regressions and required checks. Model completion claim is a report, not fact. Independent verifier derives completion from actual artifacts and checks; missing or stale evidence blocks. Failures classify policy denial, dependency/availability, execution, validation, review, timeout, uncertain effect, communication degradation. Retry only known safe operations with budget; unknown effects reconcile first. Record actual changes even when task fails. No implicit rollback.


## 6. Native orchestration reuse (scope 27–34)

### 6.1 OpenClaw agent/session primitives

Current official configuration and session tool docs establish configurable role-specific routing, target-agent discovery and native spawn/send/inspect/wait controls [EV-004–006]. Native hidden subagents and visible interactive spawned sessions have different tool restrictions; thread binding is channel/runtime-dependent. Do not equate Slack role addressability with native direct child control. `subagents.allowAgents`, per-agent delegation policy, session visibility, `maxSpawnDepth`, `maxChildrenPerAgent`, concurrency and run deadlines are useful configuration candidates. Explicitly narrow them; do not rely on defaults or wildcard. Docs describe a delegated-tool exception (`delegateToolsTo`) and a sandbox inheritance guard; this is not a proof of full grant containment. Removing configured targets or changing lists may change default behavior (docs warn about an empty `allow` after deletion); verify effective policy on every definition revision. Native agent identity, model assignment and skill configuration can populate runtime mappings, but do not replace AIEW versioned definitions. Native announce or `sessions_send` outcomes should become observations; use domain handoff for any authority-bearing delegation.

### 6.2 Codex children, native harness, ACP and external adapters

| Mechanism | Reuse | Boundary |
|---|---|---|
| Codex native child | Parallel source investigation, tests, bounded implementation within parent's envelope | Separate native scheduler, inherited permissions/provider/tools, V1 versus V2 child input; external child control and coverage conditional |
| OpenClaw native Codex App Server | Structured protocol and session/turn control, mapped approval/tool bridge | R2 §19/R4 §20 gates apply; public access to complete events/requests and original settlement ownership unverified |
| ACP/acpx | Persistent or one-shot external harness connection, agent selection | Distinct protocol; no automatic AS approval/steer/child parity; verify requester authority, mode, event/cwd support |
| Direct AS | Explicit request/response and notification interface | Client owns correlation, liveness, errors and reconciliation; no raw exposed privileged RPC |
| Python SDK | Typed interactive handles where exact release supports | R2 §19 default acceptance/reader problem must be resolved and tested; block interactive use otherwise |
| TS SDK/CLI exec | Bounded batch or independent validation | No general active request/reply parity; cannot silently substitute for interactive execution |
| Hosted Agents API | Official hosted Codex harness with native multi-agent option | Separate hosted environment/auth/pricing, not proof of target-local execution or subscription entitlement; optional comparison only |

Native Codex child observation includes collab event and experimental loaded-thread direct-input capability. Current App Server contract distinguishes V1 direct input from V2 parent ownership [EV-010]. If a user addresses a parent-owned child, route intent through parent with evidence of delivery or queue it; do not create unauthorized second turn. AIEW may represent a native child as observed internal work unit instead of managed subtask, provided the parent envelope contains its resources and limits, and incomplete visibility is explicit. Native OpenClaw children may use another configured agent/harness; a cross-runtime child still needs domain admission and one control owner. Do not mistake model provider routing for runtime placement.

Worker-hosted App Server from R4-EV-045 has a conditional locality path. Ordinary native remote-exec keeps App Server/model connection at Gateway; remote commands/filesystem do not prove target-local Codex. Worker-hosted cloud mode requires enrolled compatible worker, Full placement and exact versioned command, documented no local fallback. Remote external App Server connection and direct non-PTY SSH remain distinct. AC-07 requires actual authorized remote target execution and proof; no native placement equivalence approved. [EV-012]

### 6.3 No-fork extension and reuse map

| Surface | Use | Restriction |
|---|---|---|
| Skill | Versioned role playbook, report, workflow guidance | Never grants or hard-enforces |
| Typed custom tool | RequestTask, Delegate, ReportFinding, ReadScopedEvidence | Validate schema AND actor/current scope/budget at actual effect boundary |
| Plugin / service | Registration, lifecycle projection, trusted admission facade, reconciliation | In-process code is trusted; manifest not adversarial isolation. Public SDK only |
| Hook | Before tool check, context injection, event normalization, approval routing | Coverage by harness and tool kind, ordering, timeout, fail-open behavior and bypass negative tests |
| Gateway RPC | Namespaced domain calls and public native method composition | `registerGatewayMethod`; authenticated dispatch contract exists in current SDK docs; not an interception guarantee for existing Workboard RPCs |
| External adapter | Direct AS/SSH, provider, GitHub, Slack, Workboard public APIs | No internal imports/schema writes; enforce target-local boundary and single ownership |
| Native harness middleware | Runtime-specific tool results / hook relays | Tool-result middleware is not authorization; exact runtime contracts and coverage must be pinned |

Current docs describe `before_tool_call` block/approval/rewrite and native Codex relay for particular shell, patch, MCP or dynamic tool calls [EV-013]. Relay may require restricted HTTPS for remote App Server. Separate native approval owner from hook-generated owner; a blocking hook must not be mistaken for universal reference monitor. Audit all effect routes (shell, subprocess, direct file, network, native apps/MCP, Git, Gateway RPC, plugin admin, Workboard CLI). Never allow unmediated alternative that defeats the same policy. No supported all-path Workboard transition interceptor has been established; namespaced RPC registration does not imply ability to wrap every built-in method. See §7.5.

### 6.4 Lobster and automation

Lobster is a supported optional plugin for deterministic typed steps, conditional branching, approval pause/resume and structured input/output [EV-014]. Its resume/input token is capability-like and not intrinsically bound to the Owner identity. Treat token as secret, store behind trusted facade, bind to task/version/grant, consume once through current approval and verify actual effects. AIEW workflow gate remains authoritative; never use a Lobster token as approval grant or a pipeline result as task completion. Pipeline step that calls arbitrary shell or external endpoint must still be constrained. Reuse for bounded validation/report/post-merge routines where deterministic step plan is valuable; adaptive cross-runtime task orchestration remains separate. Retired Tasks/TaskFlow APIs explicitly excluded.

Automation/cron can schedule read-only status polling, reconciliation triggers or reminders. Current docs describe run history, distinct delivery outcome, separate scheduled authority and limited retry after interrupted agent-turn runs [EV-015]. These semantics do not ensure exactly-once effects; prevent a scheduled job from directly replaying mutation without current admission. Schedule merely emits deduplicated intent to domain authority or runs preauthorized read-only query. Native retry disabled/contained for mutation-bearing work unless equivalent reconciliation tested. No new automation configured.

## 7. Workboard deep evaluation

### 7.1 Scope and current public contract

Workboard is optional bundled plugin (`@openclaw/workboard`, disabled by default in docs), designed for local operating work associated with one Gateway. It stores its own card data and uses native sessions/subagents for execution; it is not a general-purpose OS job runner. The current indexed docs distinguish Cards boards and Sessions boards (latter arrange session/PR facts, optional manual pins); only Cards boards are plausible task substrate, Sessions boards are presentation. Current and cached docs differ: current indexed docs describe Gateway-side lifecycle settlement and newer evidence features; old full page refers to retired ledger. The following analysis separates newer indexed documentation from the actual v2026.11.10 pinned source/document contract in §7.6; flags version-sensitive features and requires installed-release verification. [EV-016–024]

Native status family includes backlog/triage, todo, ready, running, review, blocked, done, and separate archive/stale metadata. Cards carry assignee, priority, labels, notes, optional board, linked session/workspace, dependencies, proof/artifact/attempt records and automation metadata. Native templates prefill card fields; not proven executable versioned phase graph. Native card IDs, run IDs and session keys distinct; a logical task can be mapped to card but not identified with session or run. Card creation documents idempotency key; exact scope, retention, duplicate payload behavior, caller-supplied ID and lookup/export roundtrip still Pending. AIEW retains stable external task identity across card deletion/recreation, adapter replacement and attempt retry; no assumption that native card primary key is client-settable.

### 7.2 Lifecycle and dependency model

| Native operation / observation | Documentary behavior | AIEW contract / caution |
|---|---|---|
| Create / specify / decompose / link | Card metadata, parent links, generated linked cards; multi-step saves can be partial | Domain containment tree and dependency graph separate; partial creation reconcile by intent, no assumed transaction |
| Dependency promotion | Open parent holds child; eligible todo promoted after parents done; schedule holds possible | Parent-as-prerequisite ≠ parent-as-container; approval, current candidate evidence and optional child disposition not implied by done |
| Claim | Cooperative card ownership; transitions eligible work to running; token for mutations | Claim not grant; do not mark actual launch before observation |
| Heartbeat / release | Renew claim; release may retain running state when status omitted | Lease freshness not process death; verify actual execution before reassignment |
| Promote / reassign / reclaim / unblock | Recovery and operator management; force may bypass dependency/schedule holds | Must not bypass mandatory AIEW gates; separate authorized recovery path; reconcile old effects first |
| Start / dispatch | Gateway launches native worker or links session; priority and owner/agent-based selection | Never permit automatic native dispatch of projection-only card; dispatch after domain admission only |
| Worker result / session settled | Matching successful run moves to review; failures/abort/timeout to blocked | Native review means ready to assess, not independent validation; stale results cannot settle newer logical attempt |
| Manual moves / archive | Operator can move statuses or archive; review/blocked/done can suppress lifecycle auto-sync | Administrative UI action not Owner grant, no forced domain completion or implicit cancellation |
| Diagnostics / notifications | Stale indicators, missing proof, blocked/running history, cursor-based notifications | Useful telemetry; invalidation events not durable all-effect journal; completeness and retention verify |

The docs describe worker lane by board/card-derived session key; lane can be reused for multiple attempts and thus is not attempt identity. Default dispatch has bounded per-pass and owner/agent selection; not hierarchical AIEW resource budget or starvation policy. Native run-start failure can release claim and block card. Current docs describe matching settled run events, ignoring superseded results and periodic recovery of active linked cards; ordinary fallback attempts/yielded turns do not prematurely close card. This is important documentary reuse, not actual effect fencing. Native run state, card status and current attempt ownership must be reconciled separately. Historic release notes document race/restart/terminal-move fixes; issue reports about repeated claims, history trim and terminal moves are regression test leads, not proof those bugs persist.

### 7.3 Claim versus authorization versus fencing

`Claim(card, owner, token, expiry)` coordinates cooperating card writers. Claim token is redacted from ordinary card reads per docs; recovery paths may operate without the token. AIEW `Grant(task, revision, action, scope, env, constraints, issuer, expiry, revoke)` expresses Owner authorization. AIEW `Fence(resource, generation, attempt)` prevents stale ownership at each protected effect. The three are independent. Native claim renewal or CAS on card does not guarantee stale worker cannot mutate filesystem/GitHub or still hold provider credentials.

Counterexample: Worker A claims card, starts a long shell/test operation on target. Controller loses contact, claim expires, board recovery allows B. A still has writable checkout and Git credential. B receives a fresh claim; A can continue writing even if its board completion now rejects. Even an atomic board claim and generation check on final report are insufficient. Target must enforce generation at write/Git broker boundary, or isolate old checkout and remove its external mutation authority, or verify old process/descendants stopped. Local OS writes already in flight may not be individually brokered: a new writer must not use the same resources until old owner is stopped or isolated. During network partition, if fence cannot be proved, block conflicting dispatch. No lease or timeout implies process death; R3 §20 remains controlling.

### 7.4 Public APIs and actual integration options

| API family (prefix `workboard.` for RPC) | Documented use | Required R5 verification |
|---|---|---|
| `cards.list`, `cards.export`, `cards.runs`, `cards.diagnostics`, `cards.stats`, `boards.list` | Read cards/run histories, export and diagnostics under read scope | Pagination, exact IDs, retention, proof completeness, missing events and access restrictions |
| `cards.create`, `cards.update`, `cards.move`, `cards.archive`, `cards.delete`, `cards.bulk` | Mutate card data/status under write scope | Idempotency create and conditional writes; optional `expectedUpdatedAt` on update/move/archive/delete in current docs; not universal CAS/atomic cross-card commit |
| `cards.claim`, `cards.heartbeat`, `cards.release`, `cards.promote`, `cards.reassign`, `cards.reclaim`, `cards.complete`, `cards.block`, `cards.unblock` | Native lifecycle | Token scope, duplicate/stale claim, terminal settlement, recovery override, behavior on restart |
| `cards.start`, `cards.dispatch`, `cards.specify`, `cards.decompose`, `cards.linkDependency` | Scheduling/decomposition | Disable unadmitted launch, enforce dependency cycle/partial-write handling, native retry ownership |
| `cards.proof`, artifact/attachment operations, comments, notification reads/subscribe/advance | Evidence metadata and projection | Retention, bytes/hash/provenance, actual independent check, cursor/replay behavior |
| Agent tools `workboard_create`, `workboard_link`, `workboard_claim`, `workboard_heartbeat`, `workboard_complete`, `workboard_block`, `workboard_release`, `workboard_move`, `workboard_dispatch`, `workboard_verify`* | Model-accessible native operations | Allowlist exact operations; hidden/visible runtime policy; reject authority escalation, independent verification feature version |
| CLI, slash commands, dashboard | Alternative native paths | Local direct data-only fallback can mutate state while Gateway unavailable; operator paths/credentials must not bypass domain admission |
| `plugin.workboard.changed`* and notification cursor | Invalidation and lifecycle notification | Not all domain events; reread authoritative facts, track missed intervals |
| Public plugin SDK custom methods | AIEW admission, facade and projection extension | Registration and authenticated request composition supported documentary; no proven hook over every native mutation |

Public API surface is broad enough to evaluate integration without private SQLite access. Card metadata rejects unsupported top-level keys in current docs, so do not hide arbitrary domain fields or authorization in metadata. Store/mapping semantics through supported extension or external domain component. Docs indicate plugin-owned relational storage; recent database-engine docs mention port/backup support and v2026.11.6 notes refer to Workboard-only PostgreSQL ports. This is version-dependent maintenance, not an AIEW database selection or a portable public storage contract. Avoid reliance on private schemas, SQL writes, monkey patches or unverified migration tooling.

### 7.5 Approval, policy interception and canonical-state verdict

Current RPC `operator.write` allows lifecycle mutations and manual operations; it is coarse compared to task-specific grants. `operator.admin` can widen host checkout authority, not permission to change task objective. Earlier cached docs explicitly allow manual status moves independent of workspace authority; current docs still support operator moves, recovery and force. Native workspace checks and managed worktree policy are useful, but verify latest exact code and all entry points. AIEW cannot permit a model with broad RPC or CLI access to bypass mandatory gate through `move`, `promote(force)`, `dispatch`, `reclaim` or alternate session launch. Denying one tool is insufficient if shell/SDK credentials can call equivalent operations.

Current indexed docs describe `workboard_verify` recording a checker and relation to proof/artifact/run; the pinned v2026.11.10 contract additionally has claim/observation records (§7.6); self-check indicator flags certain identity matches, not actual independence. Verification is advisory, bounded and does not gate completion/dependencies. Thus a disputed verification does not by itself reopen a done card; independent Reviewer gate requires domain rule and evidence retention. The v2026.11.10 tag includes the three-part evidence implementation and its tests (§7.6); the different newer indexed verification-only shape is not assumed installed. Historical proof retention issues make export and audit recovery a test target.

| Required capability | Assessment | Category / remedy |
|---|---|---|
| Card and attempt persistence, status views | Native E1; strong candidate | N/C, public I; verify ID mapping and export |
| Stable AIEW task ID across runtimes/board migration | Not established native | D mapping/identity; external I |
| Optional milestones and containment subtasks | Links/boards/templates partial; prerequisite semantics differ | D hierarchy and gate model; projection I |
| Adaptive phase state machine, mandatory human approval | Native statuses and templates insufficient; no verified all-path transition interception | D policy and transition authority; E:P/E:R facade if supported |
| Independent review as mandatory quality gate | Native proof/optional verification not mandatory | D evidence gate, I verifier; L native automatic gate |
| Atomic graph/budget admission | Partial dependency creation; native scheduling not aggregate budget | D/I; transactional or recoverable equivalent |
| Per-task authorization and scope | Workspace authority/tool policy partial | D/I actual grant and target enforcement |
| Duplicate starts/stale claims | Native card coordination, reconciliation promising | N/C/I; Pending exact source/tests; effect-level fence outside claim fundamental |
| Full cross-runtime/target-local orchestration | Native worker/session scope; direct external effect ownership not established | I external adapter; D attempt contract |
| No fork/private schemas | Public methods plausible | I/E:P/E:R; reject internal API dependency |
| Durable full audit/recovery | Plugin-owned history useful, bounded metadata, no complete domain ledger proof | D/I; R6 compare canonical artifact/event storage |

**Three roles for Workboard to compare (not selected):**

- **W1 canonical task-state substrate:** Workboard stores authoritative task facts and transitions, with supported domain extension. Only admissible if exact pinned release supports stable external ID/attempt mapping, mandatory transition validation across all mutation paths, revision/idempotency semantics, export/recovery, dependency/containment and evidence/approval association; prove exclusive authority. Current evidence does not meet this gate. Simply adding a second authoritative task table to compensate would contradict W1.
- **W2 domain-authoritative task state + Workboard execution substrate/projection:** domain owns task/gates; Workboard may own native run/card mechanics and show projected status or serve as admitted native scheduler. For projection-only, disable start/dispatch and agent mutations (or isolate board/credentials); external changes are intents/drift, never authority. For execution-substrate mode, each task phase has one admitted native execution owner; no parallel domain launch. Map domain task+revision to card/run, reconcile by actual evidence. A card status may temporarily lag; one-way authority, no last-write-wins.
- **W3 no Workboard dependency:** retain minimal domain task contract and direct/runtime scheduler adapters; use Slack or later UI for projection. Avoid plugin coupling and duplicate semantics, but lose native card features, built-in diagnostics and some reconciliation. Justify custom effort against W1/W2 during G1/A1.

Verdict: Workboard is *not proven* sufficient as canonical task-state substrate. Projection or bounded native scheduling are credible conditional reuse hypotheses, not a final choice. Fundamental limitation of a cooperative claim is distinct from missing API evidence or domain-specific extension; even a future strong Workboard lifecycle cannot alone authorize arbitrary remote filesystem/network effects. No private schema writes or core fork proposed.

### 7.6 Pinned Workboard source and test delta (E2, not execution)

Read-only GitHub API `fetch_commit(v2026.11.10)` resolved to [6ea542fd97e2876aa4c871ccc494ed5419a03c5c](https://github.com/openclaw/openclaw/commit/6ea542fd97e2876aa4c871ccc494ed5419a03c5c). Selected files were retrieved at that **immutable commit**, after initial web retrieval failures. Blob hashes and paths recorded in EV-031–036. This is a reproducible research anchor, not a selected runtime or proof that any installed package corresponds to the commit.

| Inspected path / assertion | Source-level result | Qualification |
|---|---|---|
| `extensions/workboard/src/store-promote.ts` lines 8–31 | `move` enqueues mutation, checks claim scope against latest card and passes optional expected timestamp to `updateLatestCard`; status holds enforced | Good native optimistic card concurrency; complete underlying transaction semantics and all mutation paths not audited |
| Same file lines 34–62 | `promote` requires `todo`; force disables hold enforcement in this call | Native force is a deliberate operator capability; AIEW must gate or remove access, not rely on normal promotion to preserve mandatory approvals |
| `extensions/workboard/src/dispatcher.ts` lines 110–131, 282–372, 415–482 (selected lines) | Dispatch passes for same store serialized; workspace preflight, claim, launch ownership assertions and provisional run binding exist | Native admission primitives more substantive than basic board UI. Process-local serialization is not cross-runtime/global resource locking; callback ownership is not actual filesystem fence |
| `extensions/workboard/src/lifecycle-sync.ts` lines 133–174, 219–242, 414–523 (selected lines) | Matches nonarchived card link; forwards expected session/run association and observed outcome; accepts settled events, generation guards service reconciliation | Useful evidence of stale lifecycle protection. Does not prove old worker cannot perform external effects or exact process survival |
| `extensions/workboard/src/store.test.ts` lines 329–343 | Concurrent SQLite harness claims two ready cards for the same owner from separate store handles; asserts one fulfilled, one rejected, one running card | E2 test assertion; “cross-host” in test name not proof of real remote SSH/network partitions |
| Same test lines 1025–1069 | Fake-clock test rejects replacement just past expiry, renews original heartbeat, rejects during five-minute grace, admits replacement after grace + 1ms | Strong documentary regression case: native lease protection can expire even without proof of actual process death. Five-minute fixture not an approved AIEW timeout |
| Same test, selected assertions around 621, 798–867, 922–972 | Tests delayed launch-failure handling, correlated proof and terminal evidence retention, claim/heartbeat/release | Not an exhaustive source or execution audit |
| `extensions/workboard/src/gateway.test.ts` selected assertions lines 171–222, 514–529, 606–672, 830–862 | Stale mutation conflict/redaction, scope registration, refused admission without run, scoped worktree dispatch and one invalidation per mutation are asserted | Test expectations, not actual result; scope `operator.write` remains broader than AIEW per-task authorization |
| `extensions/workboard/src/store-evidence.ts` selected lines 111–215 and `store-evidence.test.ts` lines 6–44 | Stamps claim/checker identity, validates referenced claim/proof/artifact/run, bounds evidence; test rejects forged metadata, checks oversize verification refusal and retention of artifacts/attempts after settlement/manual move | Native provenance useful, verification does not gate completion, identity match not semantic independence |

**Pinned documentation difference:** `docs/plugins/workboard.md` lines 513–546 at this commit describes `metadata.automation.evidence` with three record kinds: worker result claim (not the scheduling lease), execution observation, and independent verification. Evidence has per-kind record and total size bounds and may be dropped under metadata pressure; worker claims and execution observations can be dropped without failing completion; verification can reject. The newer indexed docs describe a verification-only representation and different retention semantics. Do not conflate versions or assume field compatibility. The pin documents explicit non-gating semantics, including a disputed check not changing card status. Thus the substantive verdict in §7.5 is strengthened: there is real native card concurrency/provenance/reconciliation code, but a mandatory AIEW quality gate and effect-level ownership still need separate verified semantics. This delta raises only the cited atomic native observations to E2. No upstream test executed and no assertion made about passing test runs.

## 8. Comparative candidate analysis

| Criterion | A maximum native OpenClaw | B OpenClaw + AIEW domain orchestration | C lightweight custom orchestration | Codex-native delegation | Hybrid cross-runtime delegation |
|---|---|---|---|---|---|
| Scope | Full workspace candidate | Full workspace candidate | Full workspace candidate | Mechanism within A/B/C | Mechanism within A/B/C |
| Native reuse | Highest potential: channels, config, subagents, Workboard, hooks | Same primitives selectively, narrow adapter | Slack SDK, Codex AS/SDK, OS/Git primitives; no mandatory Gateway | High inside coding harness | Select best qualified mechanism per task |
| Task authority | Must prove supported native transitions/extension; otherwise becomes B | Explicit domain authority; avoid two schedulers | Explicit domain authority; all adapters owned | Parent-owned run tree, not workspace task state | One domain authority, one owner per attempt |
| Governance | Native policy and explicit extension must cover all effects | Domain admission + runtime/OS enforcement | Same enforcement burden directly | Parent grant inheritance may be too broad | Complex containment across runtimes; explicit capability admission |
| Review | Separate configured agent/session, native proof insufficient | Independent evidence gate | Independent evidence gate | Separate read-only instance or qualified review; native child not automatically independent | Separate reviewer runtime if useful, same digest |
| Local/SSH | Native placement candidates including worker-hosted conditional; verify locality | Native or direct target-local adapter | Direct R3 baseline | Depends on actual harness placement | Per-task adapter choice, no silent failover |
| Recovery | Native session and Workboard reconciliation; external effect uncertainty remains | Domain journal + selected native receipts | Domain journal + direct target supervisor | Parent session history not live recovery | Highest mapping/version complexity |
| Effort risk | Low if exact native gates work; high if hidden bypass/fork | Moderate/high integration risk and duplicate ownership | More glue, but narrower surface; not a custom inference engine | Low incremental for internal read-only fanout | Higher adapter tests, budget and telemetry normalization |
| Evidence | E1/E2 primitive, integrated E0 | E0 composition | E0 composition | E1 contract, integrated E0 | E0 cross-runtime contract |

All candidates evaluated against identical hard gates:

| Gate | Required evidence |
|---|---|
| G1 authorization | Negative tests for denial, expiry, revoke, scope expansion, unapproved merge, all-path bypass (not prompt compliance) |
| G2 interactive lifecycle | Actual AS/control compatibility, pending human approval while unrelated responses and interrupt progress; no default accept |
| G3 execution locality | Local and standard SSH fixture, verified target identity/path/branch/runtime/process; conditional worker-hosted route not presumed |
| G4 state & ownership | Stable task/attempt IDs, dedup, one active owner, no stale effect after claim expiry, recovery under unknown outcomes |
| G5 engineering evidence | Actual diff/tests, independent review, PR/CI and human merge/post-merge observation |
| G6 portability & costs | Runtime replacement, project isolation, measured usage/latency/complexity, no provider entitlement assumption |

A is viable only if supported native paths satisfy the gate without substantial custom authority; otherwise honestly classify as B. B not inherently safer: if native and domain retry independently, risks increase. C not automatically cheaper: must supply integration, role/model/skill control and visibility. Codex-only mechanism does not meet full workspace on its own; hybrid should be justified by concrete task capability rather than maximizing agent count. No weighted scores absent measured inputs and owner weights. G1 consolidate, A1 propose, V1 validate.

## 9. Engineering workflow and evidence validation (scope 35–40)

| Phase | Responsible role | Required deliverable and exit gate |
|---|---|---|
| Research | Architect, bounded delegates | Sources and evidence levels, constraints, gaps and hypothesis; no implementation permission |
| Architecture proposal | Architect | Versioned options, scope/impact, risks, selected-for-proposal rationale, validation plan, unresolved questions |
| Human approval | Owner via authenticated control | Proposal digest and scoped grant; rejection/revision/expiry blocks sensitive work |
| Implementation | Codex | Verified workspace/binding, actual changes/diff, operation receipts; scope expansion pauses affected work |
| Validation | Codex plus independent evidence collector | Required commands and actual outcomes, regression baseline and current result, changed files, known limitations |
| Independent review | Reviewer | Findings linked to frozen candidate digest, disposition and bounded revision gate |
| PR | Codex/controlled Git operation | Remote URL/ID/head/base/CI and exact evidence; query after uncertain push/create |
| Human merge | Owner | Observe remote merged state, actor where available, merge commit and required checks; no agent merge or bypass |
| Post-merge | Authorized read/sync operation | Fetch/verify base commit and knowledge/report; update only clean approved checkout, no overwrite or dirty transfer; reconcile independently per repo |

Allowed alternate order: draft PR before independent review; mark review gate against exact head SHA and require checks for latest candidate. GitHub branch protection/rulesets and expected check producers can help, but agent credential still must not permit merge or bypass [EV-025]. A model review is an artifact, not equivalent to human-required GitHub approval. On each revision, invalidate stale findings/test attestations affected by diff and re-run required checks. Track `finding_id`, issue evidence, proposed fix, disposition, revision, verifying reviewer, status; only owner-approved risk acceptance if allowed by policy. Bounded review loop counts all rounds, including retries; escalate contradictory feedback/no convergence. No arbitrary max chosen.

Progress events include event_id, operation_id, causation/correlation, task+revision+phase, logical agent/instance, attempt/generation, runtime/session/turn/item, environment and repository scope, source/receipt timestamps, raw schema version, observed outcome, evidence refs, classification and visibility. Separate intent, observed fact and derived transition. Durable event ledger and projection are different. Slack Minimal shows mandatory approval/blocker/state/closure; Standard includes phase/delegation/test/PR summaries; Detailed adds permitted granular tool/usage/evidence links. Coalesce routine deltas, prioritize critical events without violating Slack rate limits; raw logs on demand with redaction. A UI update failure does not undo a successful operation. Never invent percent or call absence of events success. R1 transport constraints inherited.

Economics: a small task may use one Architect turn + one Codex attempt + one independent review, rather than four simultaneous agents; Orchestrator deterministic control need not consume model tokens each event. Parallelize independent read-only investigation only if latency reduction outweighs repeated context and synthesis. Compare sequential versus parallel critical path: serial time is sum of phases; parallel stage is max of bounded work + dispatch/queue/synthesis overhead; approval wall time is distinct from compute. Count actual model invocations, child usage, context bytes/tokens, tool/SSH setup, queue wait, approval wait, test duration, retries, peak workers, CPU/RSS, artifact/log bytes, Slack calls, time to recover; record p50/p95 only when sample size justified. Estimate cost as provider billable units × verified rates + compute/storage/network/Slack/service cost; subscription quota and unknown child usage not zero cost. No benchmark executed, no numerical threshold, agent-count default or budget authorized. Compare same fixture and completion evidence across candidates; failed safety gates disqualify applicable workload independent of performance.

## 10. Required orchestration scenarios (normative research expectations, not actual runs)

All scenarios E0, technical PoC Pending. `WFA` = Waiting for Approval. Actual evidence required by §11 and §15. An arrow is a proposed transition, not a native state label.

| Scenario | Sequence / authority / states | Evidence and failure behavior |
|---|---|---|
| S01 Slack brainstorm, no task | Authenticated Owner → role routing → Architect scoped read-only conversation; no logical task, no implementation grant | Conversation ID/context manifest, no task/dispatch mutation. Ambiguous project ask/select; injected request cannot create task; explicit confirmation in S02 |
| S02 proposal revise and approve | Confirm task Proposed→Ready→Running research→WFA proposal v1; Owner requests revision→Ready; new proposal v2→WFA→valid grant→Ready implementation | v1/v2 digests, attributable revision/decision, grant validity, no writes before approval. Stale v1 click and bot deny; runtime request not same grant |
| S03 Architect delegates research | Parent Running; typed intent→admission, child Proposed/Ready→Running→Completed after scoped evidence; parent consumes result | Parent/child IDs, permission subset, budget reservation and actual source refs. Reject circular/out-of-scope request; missing evidence blocks parent |
| S04 Codex on InstaBox | Approved implementation scope→target capability/SSH host/repo/branch preflight→persist operation→observed target-local runtime→Running→validation | Host identity, cwd, process/thread/turn/generation, actual diff/checks. Wrong target/offline/unknown launch→Blocked; no fallback or duplicate start. Conditional R4 worker-hosted path must prove locality |
| S05 extra Owner instruction during Codex | Authenticate and classify same-scope vs expansion. Active regular turn steer with expected turn ID; unsupported/race queue for next turn. State Running unless gate needed | Intent, runtime ack, observed incorporation where available; queue receipt and ordering; no claim immediate preemption. Expansion follows S06 |
| S06 behavior/repo scope expansion | Codex reports impact with alternatives → suspend affected effects→WFA revised scope; Owner approve/deny→fresh preflight and grant or reduced plan | Old/new scope digests, selected repo set and validation impact. Out-of-scope write denied before effect; if semantic scope uncertain flag review. Denial retains valid old scope only |
| S07 Reviewer regression | Implementation actual validation→In Review at digest A; Reviewer independent test finds regression→Ready revision; Codex fixes→validation digest B→In Review | Finding ID, failing test output, diff and disposition; stale A review invalidated. Budget exhaustion or persistent regression→Blocked/Failed with evidence; no false success |
| S08 competing writers | A and B request same checkout/ref; admission serializes/rejects or assigns independently authorized isolated checkouts; B Ready/Blocked until safe | Resource reservation/fence and worktree/remote-ref state. A lease expiry not release proof; external effect races deny. Parallel read pinned snapshot |
| S09 cycle or budget exceed | Agent requests dependency causing cycle or reserve > available; domain denies before child dispatch; parent Running or Blocked with escalation | Wait/dependency graph, ancestor reservations, denial and no child effects. Bound retries, depth and messages; no automatic budget extension |
| S10 approval denied/expired/revoked | WFA request rejected/expired→Blocked; active grant revoked→stop requested/deny new effects→observed stop→Paused/Blocked/Cancelled per intent | Actor/version/epoch/deadline, typed runtime response, actual no new prohibited effect. Unreachable target stays unknown; late click rejected, no sticky approval; R2 §19 liveness |
| S11 orchestrator restart while Codex active | Persisted task/operation/grant recovered; freeze conflicting dispatch; inventory target supervisor/runtime, outstanding requests, diff; reconcile same attempt if live and controllable, otherwise quarantine/stop/replacement | Stable task ID, old/new controller generation, original requester epoch and receipts. No assume process death on SSH loss; pending requests invalidated if original gone; no duplicate writes |
| S12 native success but tests fail | Native session/run succeeded or card review; actual tests fail→Blocked or Ready for bounded revision, never Completed | Real command/cwd/exit/output/test counts, candidate digest, discrepancy report. Missing logs also block evidence gate; proof status not enough |
| S13 Workboard claim expires with old worker writable | A claim expires; native may block/reclaim; B admission refuses conflicting work until old effect authority fenced/isolated/stopped; then fresh generation | Claim token/generation, actual stale write and Git attempt negative test, target supervisor receipts. If unmediated A can still mutate, fail gate; stale result rejected but not sufficient |
| S14 PR, Owner merge, post-merge | Controlled branch push/create PR→verified PR+checks+review→WFA Human Merge or agreed PR-only closure; Owner merges externally; observe exact merge→Ready post-merge→Running sync→Completed | Remote PR ID/head/base/checks/merge SHA, authorized clean checkout and actual sync/knowledge commit/evidence. Lost reply query before retry; dirty checkout block, never force reset or auto merge; PR-only task not reported merged |

## 11. Orchestration Contract Inventory (proposed E0)

These are semantic contracts, not selected classes, database tables, APIs or process topology. Each has a single authority and negative gate. `OC` IDs are local research inventory references, not replacements for CAP/GAP/POC IDs.

| Contract | Owner / inputs → output | Invariant / failure | CAP |
|---|---|---|---|
| OC-01 RoleDefinition | Owner config → versioned logical identity and policy | No runtime identity conflation; disabled/stale reject | 001–004 |
| OC-02 CapabilityNegotiation | Trusted adapter observations + task requirement → eligible tuple | Unknown mandatory capability blocks; no downgrade | 005–008 |
| OC-03 EffectiveContext | R6 scoped versioned sources + skills → context manifest | Mandatory constraints fit or stop; no unrelated history | 009–012 |
| OC-04 TaskInitiation | Authenticated intent/confirmation → task ID, objective revision, thread binding | Exploration separate, no grant | 013–017 |
| OC-05 Transition | Task/revision + authorized command/evidence → next state/phase | CAS or equivalent, illegal/stale reject, durable history | 018–021 |
| OC-06 WorkflowPlan | Approved template + scoped adaptation → versioned phase gates | Mandatory gates preserved | 022–024 |
| OC-07 ScopeBinding | Owner scope + verified env/repo → immutable digest | No implicit repo/env/behavior expansion | 025–028 |
| OC-08 DelegationAdmission | Parent grant, intent, graph, budget → child ID, reservation | Subset, acyclic, idempotent, no self-grant | 029–035 |
| OC-09 HandoffResult | Child deliverable/evidence + provenance → accepted/rejected result | Child claim not proof; no prompt authority | 036–037 |
| OC-10 BudgetAdmission | Hierarchical reservations and observations → admit/deny | No double spending; unknown metrics explicit | 038–041 |
| OC-11 ResourceOwnership | Attempt + resource + generation → reservation/fence | One conflict-safe writer, no TTL-as-death | 042–045 |
| OC-12 AttemptControl | Domain admitted intent → adapter capability-specific reply | One active owner, unknown outcomes reconcile | 046–051 |
| OC-13 ApprovalGrant | Verified Owner + request version/scope → grant/denial | Expiry/revoke/version/effect boundary; no auto merge | 052–056 |
| OC-14 RuntimeSettlement | Original live request + active grant + actor → one typed response | Reader live; deny unknown/stale; no default accept | 057–059 |
| OC-15 EvidenceVerification | Actual process/test/Git artifact + digest → gate result | Missing/stale evidence blocks; provenance | 060–063 |
| OC-16 ReviewerFindings | Independent context + diff/evidence → findings/disposition | No self-certification, bounded revisions | 064–066 |
| OC-17 PR/Merge/Sync | Authorized Git ops + remote facts → status/evidence | Human merge only; no dirty overwrite; reconcile loss | 067–070 |
| OC-18 ProgressProjection | Correlated domain event + policy → Slack/board view | Projection non-authoritative; blockers visible | 071–073 |
| OC-19 Reconciliation | Durable journal + actual inventory → resolved/unknown, recovery plan | No blind replay; old owner fenced | 074–077 |
| OC-20 NativeBoardBinding | Domain ID/revision ↔ card/run/session observation | One scheduler per attempt; no private DB; claim != grant | 078–089 |
| OC-21 Pipeline/ScheduledIntent | Approved pipeline/job/version → bounded operation | Token/schedule not Owner grant; retry reconciliation | 090–092 |
| OC-22 AdapterExtensibility | Public versioned contracts → compatible integration | No fork/private imports; all-path admission tests | 093–095 |
| OC-23 Measurement | Actual usage + queue/latency/resource facts → comparison | No fabricated cost or SLO | 096–098 |

## 12. Evidence Registry and reproducibility

Access date 2026-11-28. Evidence levels are claim-specific. Indexed official documents are E1; inherited source observations retain original levels. Initial direct web source fetch was limited; selected immutable source and test bodies were subsequently retrieved via the read-only GitHub connector. Issue text is not substituted for inspected implementation. No source/experiment claim made beyond these records. URLs are reproducibility references, not immutable snapshots unless explicitly noted. All actual-runtime verification Pending.

| ID | Level / kind | Observation and boundary | Source / version qualification |
|---|---|---|---|
| R5-EV-001 | E0 HYP | Domain state, handoff, hierarchy, graph, ownership and gates in §§3–5, 9–11 are proposals, not implementation. | Verified PRD / P0 and R1–R4; no upstream proof of composed behavior. |
| R5-EV-002 | E2-branch SRC (inherited) | R2 §19 inspected default accepts and synchronous reader; exact release and async wrapper unverified. | [Python client.py](https://github.com/openai/codex/blob/main/sdk/python/src/openai_codex/client.py); R2-EV-013/014; no new source audit. |
| R5-EV-003 | E0 HYP + inherited E1/E2 | R3 ownership, target identity, process cleanup, no dirty transfer, fence contract. | R3 §20 and R3-CAP-024–045/063; proposed fence not implemented. |
| R5-EV-004 | E1 DOC | Per-agent configuration, model and role routing, skills replace defaults in documented configuration. | [Agent entries](https://docs.openclaw.ai/gateway/config-agents/entries-and-multi-agent) (current indexed). |
| R5-EV-005 | E1 DOC | Spawn target allowlists, session visibility, child counts/depth/concurrency, send restrictions; exact effective policy verify. | [Session config](https://docs.openclaw.ai/gateway/config-tools/sessions-and-subagents); [Session tools](https://docs.openclaw.ai/session-tool). |
| R5-EV-006 | E1 DOC | Visible/hidden child policy, delegated tool exceptions and thread-bound follow-up conditional. | [Subagents](https://docs.openclaw.ai/subagents); [Tool policy](https://docs.openclaw.ai/tools/subagents/tool-policy); [Thread-bound sessions](https://docs.openclaw.ai/tools/subagents/thread-bound-sessions); [Commands](https://docs.openclaw.ai/tools/subagents/slash-command). |
| R5-EV-007 | E1 DOC + inherited E0 | Native Slack routing/interaction vs logical binding and grant; no automatic AIEW admission. | R1 §§4–9, R4 §§4/20; inherited R1-EV-003/005/006/017. |
| R5-EV-008 | E1 DOC | Native AS policy and external websocket configuration; one-shot approval; separate other-client settlement behavior. | [Codex app-server policy](https://docs.openclaw.ai/plugins/codex-harness/app-server); [Harness reference](https://docs.openclaw.ai/plugins/codex-harness-reference). |
| R5-EV-009 | E1 DOC | ACP runtime session route, selected authority and model defaults; no direct proof of AS parity. | [ACP sessions](https://docs.openclaw.ai/tools/acp-agents/sessions); [ACP guide](https://docs.openclaw.ai/tools/acp-agents). |
| R5-EV-010 | E1 DOC | AS thread/read/list experimental canAcceptDirectInput distinguishes loaded V1 vs V2 parent-owned children; no direct spawn parity. | [Codex AS README](https://github.com/openai/codex/blob/main/codex-rs/app-server/README.md), cached main contract around thread/list; R2 §7. |
| R5-EV-011 | E1 DOC (inherited/conditional) | Hosted multi-agent API separate from local AS, provider/model selection; costs/entitlement not established. | [Agents API overview](https://developers.openai.com/api/docs/guides/agents-api/overview); [Multi-agent](https://developers.openai.com/api/docs/guides/agents-api/multi-agent); R2 §8/R4 §3. |
| R5-EV-012 | E1 DOC | Worker-hosted cloud mode separate from ordinary remote-exec; versioned node command and Full mode. | [Placement](https://docs.openclaw.ai/plugins/codex-harness/placement); [Troubleshooting](https://docs.openclaw.ai/plugins/codex-harness/troubleshooting); R4-EV-045. |
| R5-EV-013 | E1 DOC | Tool policy block/rewrite/approval, runtime hook coverage, authenticated dispatch public SDK and middleware; no universal interceptor proof. | [Tool policy hooks](https://docs.openclaw.ai/plugins/hooks/tool-policy); [Codex hook boundaries](https://docs.openclaw.ai/plugins/codex-harness-runtime/hooks); [v1 support contract](https://docs.openclaw.ai/plugins/codex-harness-runtime/v1-support-contract); [SDK infrastructure](https://docs.openclaw.ai/plugins/sdk-overview/infrastructure); [SDK migration](https://docs.openclaw.ai/plugins/sdk-migration). |
| R5-EV-014 | E1 DOC | Lobster typed pipeline and resumable approval/input; token possession not Owner binding. | [Lobster](https://docs.openclaw.ai/tools/lobster); [Plugin ref](https://docs.openclaw.ai/plugins/reference/lobster). |
| R5-EV-015 | E1 DOC | Scheduled run lifecycle/history, separate delivery, limited retry after interruptions; arbitrary effects not exactly once. | [Automation](https://docs.openclaw.ai/automation/cron-jobs); [How it works](https://docs.openclaw.ai/automation/cron-jobs/how-it-works); [Payloads](https://docs.openclaw.ai/automation/cron-jobs/payloads). |
| R5-EV-016 | E1 DOC | Workboard plugin local scope, opt-in, native cards/runs and templates. | [Workboard plugin](https://docs.openclaw.ai/plugins/workboard) current indexed excerpts; [Plugin reference](https://docs.openclaw.ai/plugins/reference/workboard); [Manage plugins](https://docs.openclaw.ai/plugins/manage-plugins). |
| R5-EV-017 | E1 DOC | Card lifecycle/claim/dependency and worker dispatch; current docs distinguish partial decomposition and force promotion. | [Workboard docs source](https://github.com/openclaw/openclaw/blob/main/docs/plugins/workboard.md) and current indexed [plugin docs](https://docs.openclaw.ai/plugins/workboard); not exact release source. |
| R5-EV-018 | E1 DOC | RPC read/write methods, optional expectedUpdatedAt on named mutations and unsupported metadata rejection; no proof of all-path transition intercept. | [Workboard plugin](https://docs.openclaw.ai/plugins/workboard), current indexed permissions; [CLI](https://docs.openclaw.ai/cli/workboard). |
| R5-EV-019 | E1 DOC | Data-only CLI fallback, no worker launch; public command paths and uncertain reply inspect-before-retry. | [Workboard CLI](https://docs.openclaw.ai/cli/workboard). |
| R5-EV-020 | E1 DOC | Current settled event/recovery sweep, fallback attempts not terminal, stale run not settle newer run; older full page not reliable for current implementation. | [Workboard docs](https://docs.openclaw.ai/plugins/workboard), current indexed lifecycle; [v2026.8.1 fixes](https://docs.openclaw.ai/releases/2026.8.1/other-bug-fixes); [v2026.10.10](https://docs.openclaw.ai/releases/2026.10.10). |
| R5-EV-021 | E1 DOC (version conditional) | Workboard optional independent verification record is non-gating, bounded and not proof of independence. | [Workboard docs](https://docs.openclaw.ai/plugins/workboard) current indexed Verification section; issue #198705 only lead, pin release before reuse. |
| R5-EV-022 | E1 DOC | Managed worktrees and checkout lifecycle, full-host restrictions and lossless cleanup conditions. | [Managed worktrees](https://github.com/openclaw/openclaw/blob/main/docs/concepts/managed-worktrees.md); current docs excerpts. |
| R5-EV-023 | E1 DOC | Cards vs Sessions board projection, plugin-owned state/export; version-specific storage port/backup not AIEW storage decision. | [Dashboard architecture](https://docs.openclaw.ai/web/dashboard-architecture); [Database engines](https://docs.openclaw.ai/reference/database-engines); [v2026.11.6](https://docs.openclaw.ai/releases/2026.11.6). |
| R5-EV-024 | E1 DOC | OpenClaw v2026.11.10 anchor; retired shared Tasks/TaskFlow removed per v2026.9.7; exact release/commit not pinned. | [Release index](https://docs.openclaw.ai/releases); [v2026.11.10](https://docs.openclaw.ai/releases/2026.11.10); [v2026.9.7](https://docs.openclaw.ai/releases/2026.9.7) inherited R4-EV-033. |
| R5-EV-025 | E1 DOC | GitHub status checks and branch/ruleset enforcement can assist; verify head/merge SHA and expected check producer. | [Required checks](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks); [Rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets); [Review](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/approving-a-pull-request-with-required-reviews). |
| R5-EV-026 | E2-branch SRC (limited) | Cached Workboard store normalizes artifact ID, timestamp, bounded fields and requires URL or path; subscription identifiers/cursor preserved in shown normalization. Not claim/dispatch code proof. | [store.ts](https://github.com/openclaw/openclaw/blob/main/extensions/workboard/src/store.ts), `normalizeTitle`, artifact normalization excerpt, `randomUUID` and subscription normalization; snapshot ~5 months old, immutable SHA unavailable. |
| R5-EV-027 | E0 HYP / Pending | Historical web retrieval limitation: initial file paths located but no assertion bodies returned by web; later connector retrieval succeeded in part (EV-031–036). Test suite not run. | [Workboard src directory](https://github.com/openclaw/openclaw/tree/main/extensions/workboard/src); failed paths `store.test.ts`, `dispatcher.ts`, `dispatcher.test.ts`, `gateway.test.ts`, `store-promote.ts`; failed pinned `520f18975936/store-evidence.test.ts`, `c1ca2d7b14c6/store-evidence.ts` under extensions/workboard/src. No E2 award for failed web requests themselves; later successful reads are recorded separately. |
| R5-EV-028 | E0 HYP (issue lead) | Historical repeated claim, terminal move, proof history, fallback and lifecycle race reports inform regression cases; not current bugs established. | [#104050](https://github.com/openclaw/openclaw/issues/104050), [#119592](https://github.com/openclaw/openclaw/issues/119592), [#113309](https://github.com/openclaw/openclaw/issues/113309), [#167574](https://github.com/openclaw/openclaw/issues/167574), [#198705](https://github.com/openclaw/openclaw/issues/198705). |
| R5-EV-029 | E2-branch SRC (inherited) | OpenClaw client parser dispatches server request asynchronously, known unhandled approvals deny/empty grant; timeout not universal. | R4-EV-013/014; [client.ts](https://github.com/openclaw/openclaw/blob/main/extensions/codex/src/app-server/client.ts); inherited snapshot, not proof of current release handler. |
| R5-EV-030 | E0 HYP | Candidate comparison, resource admission, independent verifier, cost model and scenarios are proposed analysis. | PRD + §§4–10; no benchmark, source-integrity check not E3/E4. |
| R5-EV-031 | E1 DOC / revision anchor | Resolved exact OpenClaw v2026.11.10 commit; pinned Workboard docs incl. partial multi-card writes, claim scope, force, RPC CAS, non-gating three-part evidence and lifecycle. | [Tag commit](https://github.com/openclaw/openclaw/commit/6ea542fd97e2876aa4c871ccc494ed5419a03c5c); [docs/plugins/workboard.md](https://github.com/openclaw/openclaw/blob/6ea542fd97e2876aa4c871ccc494ed5419a03c5c/docs/plugins/workboard.md), blob `eda5f78cec02e8e1ac2e75690d18a06ea4e1b04f`, lines 446–567,743–750,842–846. |
| R5-EV-032 | E2 SRC pinned | `move` revalidates claim scope on latest-card update; `promote` requires todo and can bypass holds with force. | [store-promote.ts](https://github.com/openclaw/openclaw/blob/6ea542fd97e2876aa4c871ccc494ed5419a03c5c/extensions/workboard/src/store-promote.ts), blob `168ba50ba7afc89ee87b04645674e1b74b6bcd0b`, lines 8–62. |
| R5-EV-033 | E2 SRC pinned | Same-store dispatch serialization; selected preflight, claim, owner-assertion and provisional run binding code. | [dispatcher.ts](https://github.com/openclaw/openclaw/blob/6ea542fd97e2876aa4c871ccc494ed5419a03c5c/extensions/workboard/src/dispatcher.ts), blob `4a92950ec4d04e5bc037f2fd9b3e1c5c65ca0140`, lines 110–131, selected lines 282–482. |
| R5-EV-034 | E2 SRC pinned | Lifecycle matching forwards expected run/session association and observed outcome; service generation guard. | [lifecycle-sync.ts](https://github.com/openclaw/openclaw/blob/6ea542fd97e2876aa4c871ccc494ed5419a03c5c/extensions/workboard/src/lifecycle-sync.ts), blob `88c2cc9b8b099380a5d30d2d82492f9d9d91850f`, lines 133–174, selected lines 219–242,414–523. |
| R5-EV-035 | E2 SRC pinned — test code | Competing claim fixture, expiry/heartbeat grace fixture, guarded updates/redaction and scoped dispatch assertions inspected; not run. | [store.test.ts](https://github.com/openclaw/openclaw/blob/6ea542fd97e2876aa4c871ccc494ed5419a03c5c/extensions/workboard/src/store.test.ts), blob `5ba0c0dc0befe8ee6b83d3597313cc79549724a3`, lines 329–343,1025–1069, selected others; [gateway.test.ts](https://github.com/openclaw/openclaw/blob/6ea542fd97e2876aa4c871ccc494ed5419a03c5c/extensions/workboard/src/gateway.test.ts), blob `4a412d536e9d1fb3f576cb276fc6b0d2c0387dea`, selected assertions 171–222,514–529,606–672,830–862. |
| R5-EV-036 | E2 SRC pinned — source/test code | Worker claim, verification identity/references/size and metadata retention test; non-gating contract remains E1. | [store-evidence.ts](https://github.com/openclaw/openclaw/blob/6ea542fd97e2876aa4c871ccc494ed5419a03c5c/extensions/workboard/src/store-evidence.ts), blob `f67e660952750f51bc7fa1e4defd0d54ab834fa9`, selected lines 111–215; [store-evidence.test.ts](https://github.com/openclaw/openclaw/blob/6ea542fd97e2876aa4c871ccc494ed5419a03c5c/extensions/workboard/src/store-evidence.test.ts), blob `0ba8154f1094d67be1fa3bd8c9197e1a5ab9a3d0`, lines 6–44. |

### 12.1 Source/test inspection plan for exact release

Before choosing a native Workboard path, retrieve exact tag/commit/package and inspect actual exported RPC registry/schema, tool mutation path, card store transactions, dependency graph and force admission, dispatch launch ownership, lifecycle sync matching, metadata retention and migration. Inspect test bodies for competing claim, stale result, partial decompose, terminal move, fallback, lost start and restart; do not run tests before authorized V1. Inherited R2/R4 source observations must be rechecked at same chosen binary/SDK revision. Issue #198705 provided abbreviated revision leads; later GitHub API reads recovered selected pinned source/tests. Complete claim transaction and all-path coverage still require further review. The documentary API shape plus selected pinned E2 observations are sufficient for comparative hypotheses, not for canonical-state adoption. Capture installed plugin manifest, supported hooks, explicit permissions, transport and feature flags; repeat on upgrades. Record evidence for both positive and negative paths; no E3/E4 until actual runs.

## 13. Atomic Capability Matrix

Each row separates atomic business requirement from mechanism. Taxonomy describes possible implementation layers, not selected architecture. All domain proposals E0 (even where native E1/E2 primitives exist); runtime verification Pending for every row. M/E follows PRD; optional candidate capabilities marked Opt. `EV` refers to §12; `G/P` refers to R5-GAP/R5-POC. Prior references are stable IDs; abbreviated ranges keep original prefixes. No inherited registry mutated. Capability count is not an acceptance metric.

| ID | Atomic capability | Phase | Taxonomy | EV | FR | NFR | AC | P0-D | G/P | Prior trace |
|---|---|---|---|---|---|---|---|---|---|---|
| R5-CAP-001 | Persistent logical agent ID independent of Slack/runtime/model | M | D | 004,005 | 05.1–2 | 05,11 | 04,15,17 | 013,014,046 | 001/001 | R4-CAP-004–005; R2-CAP-036 |
| R5-CAP-002 | Versioned role definition, responsibilities and capabilities | M | N/C/D | 004,005 | 05.1–2 | 05,11 | 04,15,17 | 013,014,046 | 001/001 | R4-CAP-004–005; R2-CAP-036 |
| R5-CAP-003 | Project-specific role config with controlled overrides | M | C/D | 004,005 | 05.1–2 | 05,11 | 04,15,17 | 013,014,046 | 001/001 | R4-CAP-004–005; R2-CAP-036 |
| R5-CAP-004 | Register, disable, replace role without erasing history | M/E | N/C/D | 004,005 | 05.1–2 | 05,11 | 04,15,17 | 013,014,046 | 001/001 | R4-CAP-004–005; R2-CAP-036 |
| R5-CAP-005 | Dynamic scoped agent instances and freshness | M | N/I/D | 004,010,011 | 05.3,06.1,09.6 | 05,08 | 04,12,17 | 014,015,044 | 002/002 | R2-CAP-042–045/067; R4-CAP-006–008 |
| R5-CAP-006 | Capability discovery/negotiation by runtime version | M | N/I/D | 004,010,011 | 05.3,06.1,09.6 | 05,08 | 04,12,17 | 014,015,044 | 002/002 | R2-CAP-042–045/067; R4-CAP-006–008 |
| R5-CAP-007 | Fixed or adaptive model/provider/account/harness assignment | M/E | N/C/D | 004,010,011 | 05.3,06.1,09.6 | 05,08 | 04,12,17 | 014,015,044 | 002/002 | R2-CAP-042–045/067; R4-CAP-006–008 |
| R5-CAP-008 | Authorized fallback and next-turn switch; no assumed hot swap | M/E | N/C/D/L | 004,010,011 | 05.3,06.1,09.6 | 05,08 | 04,12,17 | 014,015,044 | 002/002 | R2-CAP-042–045/067; R4-CAP-006–008 |
| R5-CAP-009 | Mandatory versioned skill resolution | M | N/C/D | 004,013,001 | 06.3–4,11,12 | 01,04,07,11 | 12,17,18 | 007,011,016,028–032 | 003/003 | R2-CAP-037–041; R4-CAP-055–059 |
| R5-CAP-010 | Allowed skill and tool intersection/deny precedence | M | N/C/D | 004,013,001 | 06.3–4,11,12 | 01,04,07,11 | 12,17,18 | 007,011,016,028–032 | 003/003 | R2-CAP-037–041; R4-CAP-055–059 |
| R5-CAP-011 | Relevant progressive loading and discovery without auto-install | M/E | N/C/E:S/D | 004,013,001 | 06.3–4,11,12 | 01,04,07,11 | 12,17,18 | 007,011,016,028–032 | 003/003 | R2-CAP-037–041; R4-CAP-055–059 |
| R5-CAP-012 | Scoped mandatory context package and replacement continuity | M | D/I | 004,013,001 | 06.3–4,11,12 | 01,04,07,11 | 12,17,18 | 007,011,016,028–032 | 003/003 | R2-CAP-037–041; R4-CAP-055–059 |
| R5-CAP-013 | Exploratory conversation without managed task | M | N/I/D | 007,001 | 01.2–4,02,03,04 | 04,05,06 | 01–04,18 | 003–006,009–011,021 | 004/004 | R1-CAP-005–008; R4-CAP-016–017/063 |
| R5-CAP-014 | Authenticated task proposal and Owner confirmation | M | D/I | 007,001 | 01.2–4,02,03,04 | 04,05,06 | 01–04,18 | 003–006,009–011,021 | 004/004 | R1-CAP-005–008; R4-CAP-016–017/063 |
| R5-CAP-015 | Stable task ID, objective and initial revision | M | D | 007,001 | 01.2–4,02,03,04 | 04,05,06 | 01–04,18 | 003–006,009–011,021 | 004/004 | R1-CAP-005–008; R4-CAP-016–017/063 |
| R5-CAP-016 | One primary thread binding/rebind independent of session | M | N/I/D | 007,001 | 01.2–4,02,03,04 | 04,05,06 | 01–04,18 | 003–006,009–011,021 | 004/004 | R1-CAP-005–008; R4-CAP-016–017/063 |
| R5-CAP-017 | Optional project hierarchy, milestones and subtasks | M | D | 007,001 | 01.2–4,02,03,04 | 04,05,06 | 01–04,18 | 003–006,009–011,021 | 004/004 | R1-CAP-005–008; R4-CAP-016–017/063 |
| R5-CAP-018 | Formal logical task state machine with guarded transitions | M | D | 001 | 03.3–4,04.1–5 | 02,03,05 | 03,04,11,16,20 | 004,018,021–023,032 | 005/005 | R1-GAP-004; R2-CAP-009/020; R4-CAP-063–066 |
| R5-CAP-019 | Independent workflow phase and task status | M | D | 001 | 03.3–4,04.1–5 | 02,03,05 | 03,04,11,16,20 | 004,018,021–023,032 | 005/005 | R1-GAP-004; R2-CAP-009/020; R4-CAP-063–066 |
| R5-CAP-020 | Independent attempt/session/operation/process state | M | D/I | 001 | 03.3–4,04.1–5 | 02,03,05 | 03,04,11,16,20 | 004,018,021–023,032 | 005/005 | R1-GAP-004; R2-CAP-009/020; R4-CAP-063–066 |
| R5-CAP-021 | Versioned transition idempotency, retry and explicit reopen | M | D | 001 | 03.3–4,04.1–5 | 02,03,05 | 03,04,11,16,20 | 004,018,021–023,032 | 005/005 | R1-GAP-004; R2-CAP-009/020; R4-CAP-063–066 |
| R5-CAP-022 | Versioned workflow templates and phase deliverables | M/E | D/E:S | 001 | 03.3–4,04.1–5 | 02,03,05 | 03,04,11,16,20 | 004,018,021–023,032 | 005/005 | R1-GAP-004; R2-CAP-009/020; R4-CAP-063–066 |
| R5-CAP-023 | Adaptive workflow, immutable mandatory gates | M/E | D | 001 | 03.3–4,04.1–5 | 02,03,05 | 03,04,11,16,20 | 004,018,021–023,032 | 005/005 | R1-GAP-004; R2-CAP-009/020; R4-CAP-063–066 |
| R5-CAP-024 | Repository-free closure and PR-delivery versus merge criteria | M | D | 001 | 03.3–4,04.1–5 | 02,03,05 | 03,04,11,16,20 | 004,018,021–023,032 | 005/005 | R1-GAP-004; R2-CAP-009/020; R4-CAP-063–066 |
| R5-CAP-025 | Behavior scope and bounded impact definition | M | D/I | 001,003,012 | 02.3,08,13.4,14.1 | 01,02,04 | 05,07,12,18,19 | 006,025–027,035–037 | 006/006 | R3-CAP-020–023/044–045; R4-CAP-049–054 |
| R5-CAP-026 | Task-selected repository subset including zero | M | D/I | 001,003,012 | 02.3,08,13.4,14.1 | 01,02,04 | 05,07,12,18,19 | 006,025–027,035–037 | 006/006 | R3-CAP-020–023/044–045; R4-CAP-049–054 |
| R5-CAP-027 | Explicit environment binding and validated workspace | M | D/I | 001,003,012 | 02.3,08,13.4,14.1 | 01,02,04 | 05,07,12,18,19 | 006,025–027,035–037 | 006/006 | R3-CAP-020–023/044–045; R4-CAP-049–054 |
| R5-CAP-028 | Material behavior/repo/env expansion gate and cross-repo ordering | M/E | D/I | 001,003,012 | 02.3,08,13.4,14.1 | 01,02,04 | 05,07,12,18,19 | 006,025–027,035–037 | 006/006 | R3-CAP-020–023/044–045; R4-CAP-049–054 |
| R5-CAP-029 | Typed direct agent delegation intent | M | D/I | 001,005,006 | 05,07.1–4 | 01,02,05,08 | 04,12,15 | 010,013,017–020,044 | 007/007 | R1-GAP-006; R2-CAP-032–035; R4-CAP-061–062 |
| R5-CAP-030 | Traceable parent/child task ownership | M | D | 001,005,006 | 05,07.1–4 | 01,02,05,08 | 04,12,15 | 010,013,017–020,044 | 007/007 | R1-GAP-006; R2-CAP-032–035; R4-CAP-061–062 |
| R5-CAP-031 | Permission/scope subset, no self-grant | M | D/I | 001,005,006 | 05,07.1–4 | 01,02,05,08 | 04,12,15 | 010,013,017–020,044 | 007/007 | R1-GAP-006; R2-CAP-032–035; R4-CAP-061–062 |
| R5-CAP-032 | Delegated context and credential containment | M | D/I | 001,005,006 | 05,07.1–4 | 01,02,05,08 | 04,12,15 | 010,013,017–020,044 | 007/007 | R1-GAP-006; R2-CAP-032–035; R4-CAP-061–062 |
| R5-CAP-033 | Admission idempotency and stable child receipt | M | D | 001,005,006 | 05,07.1–4 | 01,02,05,08 | 04,12,15 | 010,013,017–020,044 | 007/007 | R1-GAP-006; R2-CAP-032–035; R4-CAP-061–062 |
| R5-CAP-034 | Containment-cycle and prerequisite-cycle prevention | M | D | 001,005,006 | 05,07.1–4 | 01,02,05,08 | 04,12,15 | 010,013,017–020,044 | 007/007 | R1-GAP-006; R2-CAP-032–035; R4-CAP-061–062 |
| R5-CAP-035 | Wait graph, bounded recursion and non-convergence escalation | M | D | 001,005,006 | 05,07.1–4 | 01,02,05,08 | 04,12,15 | 010,013,017–020,044 | 007/007 | R1-GAP-006; R2-CAP-032–035; R4-CAP-061–062 |
| R5-CAP-036 | Structured deliverable handoff with evidence and blockers | M | D/I | 001,005,006 | 05,07.1–4 | 01,02,05,08 | 04,12,15 | 010,013,017–020,044 | 007/007 | R1-GAP-006; R2-CAP-032–035; R4-CAP-061–062 |
| R5-CAP-037 | Direct Owner interaction and internal communication through same policy | M | N/I/D | 001,005,006 | 05,07.1–4 | 01,02,05,08 | 04,12,15 | 010,013,017–020,044 | 007/007 | R1-GAP-006; R2-CAP-032–035; R4-CAP-061–062 |
| R5-CAP-038 | Hierarchical resource/budget reservation before dispatch | M | D | 001,005,030 | 07.2–4,16.2–4 | 08,12 | 12,17 | 020,044,045 | 008/008 | R2-CAP-061–064; R3-CAP-057–059/064; R4-CAP-076–077 |
| R5-CAP-039 | Child consumption settlement without double counting | M | D/I | 001,005,030 | 07.2–4,16.2–4 | 08,12 | 12,17 | 020,044,045 | 008/008 | R2-CAP-061–064; R3-CAP-057–059/064; R4-CAP-076–077 |
| R5-CAP-040 | Bound depth, concurrency, retries, review rounds and deadline | M | N/C/D | 001,005,030 | 07.2–4,16.2–4 | 08,12 | 12,17 | 020,044,045 | 008/008 | R2-CAP-061–064; R3-CAP-057–059/064; R4-CAP-076–077 |
| R5-CAP-041 | Measured/estimated/unavailable token/cost and unknown-budget policy | M/E | N/I/D/L | 001,005,030 | 07.2–4,16.2–4 | 08,12 | 12,17 | 020,044,045 | 008/008 | R2-CAP-061–064; R3-CAP-057–059/064; R4-CAP-076–077 |
| R5-CAP-042 | Dependency-ready scheduling and fair bounded queues | M | D/I | 003,022,030 | 07.4,10.1 | 03,04,08,12 | 12,16,18 | 020,024,035,043,044 | 009/009 | R3-CAP-037–043; R2-GAP-023; R4-GAP-020 |
| R5-CAP-043 | Pinned read snapshot and independent read admission | M | N/I/D | 003,022,030 | 07.4,10.1 | 03,04,08,12 | 12,16,18 | 020,024,035,043,044 | 009/009 | R3-CAP-037–043; R2-GAP-023; R4-GAP-020 |
| R5-CAP-044 | Conflicting writer isolation, serialization and shared-ref control | M | N/C/I/D | 003,022,030 | 07.4,10.1 | 03,04,08,12 | 12,16,18 | 020,024,035,043,044 | 009/009 | R3-CAP-037–043; R2-GAP-023; R4-GAP-020 |
| R5-CAP-045 | Effect-boundary fencing and verified ownership release | M | D/I | 003,022,030 | 07.4,10.1 | 03,04,08,12 | 12,16,18 | 020,024,035,043,044 | 009/009 | R3-CAP-037–043; R2-GAP-023; R4-GAP-020 |
| R5-CAP-046 | Runtime-independent execution contract and admitted attempt | M | N/I/D | 002,003,008–012,029 | 08,09,10,14.5 | 03,04,05,10 | 06,07,09,11,16,19 | 023,025–027,032,038,046 | 010/010 | R2-CAP-001–024/056; R3-CAP-011–012/024–034; R4-CAP-026–037/041–048 |
| R5-CAP-047 | Target-local Codex launch and actual binding | M | N/I/D | 002,003,008–012,029 | 08,09,10,14.5 | 03,04,05,10 | 06,07,09,11,16,19 | 023,025–027,032,038,046 | 010/010 | R2-CAP-001–024/056; R3-CAP-011–012/024–034; R4-CAP-026–037/041–048 |
| R5-CAP-048 | Structured runtime event and native child observations | M | N/I/D | 002,003,008–012,029 | 08,09,10,14.5 | 03,04,05,10 | 06,07,09,11,16,19 | 023,025–027,032,038,046 | 010/010 | R2-CAP-001–024/056; R3-CAP-011–012/024–034; R4-CAP-026–037/041–048 |
| R5-CAP-049 | Active same-scope steer or queued instruction fallback | M | N/I/D/L | 002,003,008–012,029 | 08,09,10,14.5 | 03,04,05,10 | 06,07,09,11,16,19 | 023,025–027,032,038,046 | 010/010 | R2-CAP-001–024/056; R3-CAP-011–012/024–034; R4-CAP-026–037/041–048 |
| R5-CAP-050 | Runtime interrupt, descendant cleanup and checkpoint pause | M | N/I/D | 002,003,008–012,029 | 08,09,10,14.5 | 03,04,05,10 | 06,07,09,11,16,19 | 023,025–027,032,038,046 | 010/010 | R2-CAP-001–024/056; R3-CAP-011–012/024–034; R4-CAP-026–037/041–048 |
| R5-CAP-051 | Resume supported session or replacement from checkpoint | M | N/I/D | 002,003,008–012,029 | 08,09,10,14.5 | 03,04,05,10 | 06,07,09,11,16,19 | 023,025–027,032,038,046 | 010/010 | R2-CAP-001–024/056; R3-CAP-011–012/024–034; R4-CAP-026–037/041–048 |
| R5-CAP-052 | Owner proposal/implementation approval separate from runtime request | M | D/I | 001,002,007,008 | 14.1–5,16.1 | 01,02,04 | 10–12 | 017,018,036–038,041–043 | 011/011 | R1-CAP-011–013; R2-CAP-025–031/069; R4-CAP-020/035–037/074 |
| R5-CAP-053 | Scoped grant with version/action/target/expiry | M | D | 001,002,007,008 | 14.1–5,16.1 | 01,02,04 | 10–12 | 017,018,036–038,041–043 | 011/011 | R1-CAP-011–013; R2-CAP-025–031/069; R4-CAP-020/035–037/074 |
| R5-CAP-054 | Reject, revise, expire and revoke without stale replay | M | D | 001,002,007,008 | 14.1–5,16.1 | 01,02,04 | 10–12 | 017,018,036–038,041–043 | 011/011 | R1-CAP-011–013; R2-CAP-025–031/069; R4-CAP-020/035–037/074 |
| R5-CAP-055 | Revalidate effective grant at actual effect boundaries | M | D/I | 001,002,007,008 | 14.1–5,16.1 | 01,02,04 | 10–12 | 017,018,036–038,041–043 | 011/011 | R1-CAP-011–013; R2-CAP-025–031/069; R4-CAP-020/035–037/074 |
| R5-CAP-056 | Prohibited actions and emergency cancellation remain enforced | M | D/I | 001,002,007,008 | 14.1–5,16.1 | 01,02,04 | 10–12 | 017,018,036–038,041–043 | 011/011 | R1-CAP-011–013; R2-CAP-025–031/069; R4-CAP-020/035–037/074 |
| R5-CAP-057 | Live server request ownership and exactly-one settlement | M* | N/I/D | 001,002,007,008 | 14.1–5,16.1 | 01,02,04 | 10–12 | 017,018,036–038,041–043 | 011/011 | R1-CAP-011–013; R2-CAP-025–031/069; R4-CAP-020/035–037/074 |
| R5-CAP-058 | Fail-closed no-handler and unknown request semantics | M* | N/I/D/L | 001,002,007,008 | 14.1–5,16.1 | 01,02,04 | 10–12 | 017,018,036–038,041–043 | 011/011 | R1-CAP-011–013; R2-CAP-025–031/069; R4-CAP-020/035–037/074 |
| R5-CAP-059 | Deferred human decision with continuous protocol reader and interrupt liveness | M* | N/I/D/L | 001,002,007,008 | 14.1–5,16.1 | 01,02,04 | 10–12 | 017,018,036–038,041–043 | 011/011 | R1-CAP-011–013; R2-CAP-025–031/069; R4-CAP-020/035–037/074 |
| R5-CAP-060 | Actual diff and working tree evidence incl. untracked | M | N/I/D | 001,025,026 | 04.5,13.3,15.4–5 | 03,09 | 13,20 | 034,039,040,048 | 012/012 | R2-CAP-049/053/055; R3-CAP-054/056; R4-CAP-038 |
| R5-CAP-061 | Actual validation command, test outcome and skipped checks | M | N/I/D | 001,025,026 | 04.5,13.3,15.4–5 | 03,09 | 13,20 | 034,039,040,048 | 012/012 | R2-CAP-049/053/055; R3-CAP-054/056; R4-CAP-038 |
| R5-CAP-062 | Artifact hashes, provenance, evidence-to-candidate digest | M | D/I | 001,025,026 | 04.5,13.3,15.4–5 | 03,09 | 13,20 | 034,039,040,048 | 012/012 | R2-CAP-049/053/055; R3-CAP-054/056; R4-CAP-038 |
| R5-CAP-063 | Evidence-based phase/task completion and failure classification | M | D | 001,025,026 | 04.5,13.3,15.4–5 | 03,09 | 13,20 | 034,039,040,048 | 012/012 | R2-CAP-049/053/055; R3-CAP-054/056; R4-CAP-038 |
| R5-CAP-064 | Independent Reviewer context and assessment | M | N/I/D | 001,021,030 | 05.1,07.5,13.3 | 02,09 | 13,15 | 013,019,020,034 | 013/013 | R2-CAP-048–049; R4-CAP-062 |
| R5-CAP-065 | Stable findings and evidence-bound disposition | M | D | 001,021,030 | 05.1,07.5,13.3 | 02,09 | 13,15 | 013,019,020,034 | 013/013 | R2-CAP-048–049; R4-CAP-062 |
| R5-CAP-066 | Bounded revision loop, invalidate stale review, escalate | M | D | 001,021,030 | 05.1,07.5,13.3 | 02,09 | 13,15 | 013,019,020,034 | 013/013 | R2-CAP-048–049; R4-CAP-062 |
| R5-CAP-067 | Controlled branch, commit and push per project policy | M | N/I/D | 001,025 | 13,14.1–2 | 01,02,04,09 | 12–15,20 | 033–035,036,043 | 014/014 | R2-CAP-050–052; R3-CAP-050/056; R4-CAP-039 |
| R5-CAP-068 | Create PR, verify actual remote ID/head/base and CI | M | N/I/D | 001,025 | 13,14.1–2 | 01,02,04,09 | 12–15,20 | 033–035,036,043 | 014/014 | R2-CAP-050–052; R3-CAP-050/056; R4-CAP-039 |
| R5-CAP-069 | Human-only merge and independent remote observation | M | N/I/D | 001,025 | 13,14.1–2 | 01,02,04,09 | 12–15,20 | 033–035,036,043 | 014/014 | R2-CAP-050–052; R3-CAP-050/056; R4-CAP-039 |
| R5-CAP-070 | Post-merge sync on safe approved checkout and knowledge update | M | N/I/D | 001,025 | 13,14.1–2 | 01,02,04,09 | 12–15,20 | 033–035,036,043 | 014/014 | R2-CAP-050–052; R3-CAP-050/056; R4-CAP-039 |
| R5-CAP-071 | Correlated structured progress events | M | N/I/D | 007,010,030 | 01.5,09.2,15 | 06,09,12 | 08,09,13,14 | 012,039,040 | 015/015 | R1-CAP-014–015; R2-CAP-068; R4-CAP-021–023 |
| R5-CAP-072 | Adaptive Slack visibility with mandatory critical floor | M | N/I/D | 007,010,030 | 01.5,09.2,15 | 06,09,12 | 08,09,13,14 | 012,039,040 | 015/015 | R1-CAP-014–015; R2-CAP-068; R4-CAP-021–023 |
| R5-CAP-073 | Typed reports and redacted artifacts; projection failure separated | M | N/I/D | 007,010,030 | 01.5,09.2,15 | 06,09,12 | 08,09,13,14 | 012,039,040 | 015/015 | R1-CAP-014–015; R2-CAP-068; R4-CAP-021–023 |
| R5-CAP-074 | Persist dispatch and operation identity before effect | M | D/I | 001,003,029 | 04.4,09.5–6,10.2–4,11.5 | 03,04,07,09 | 11,16,17,19,20 | 022–024,027,032,038 | 016/016 | R2-GAP-003/004/007; R3-CAP-035–038/063; R4-CAP-073 |
| R5-CAP-075 | Reconcile controller/worker/runtime restart with actual process | M | N/I/D | 001,003,029 | 04.4,09.5–6,10.2–4,11.5 | 03,04,07,09 | 11,16,17,19,20 | 022–024,027,032,038 | 016/016 | R2-GAP-003/004/007; R3-CAP-035–038/063; R4-CAP-073 |
| R5-CAP-076 | Quarantine uncertain effects and stale generations | M | D/I | 001,003,029 | 04.4,09.5–6,10.2–4,11.5 | 03,04,07,09 | 11,16,17,19,20 | 022–024,027,032,038 | 016/016 | R2-GAP-003/004/007; R3-CAP-035–038/063; R4-CAP-073 |
| R5-CAP-077 | Deduplicate external retries and restore task context | M | D/I | 001,003,029 | 04.4,09.5–6,10.2–4,11.5 | 03,04,07,09 | 11,16,17,19,20 | 022–024,027,032,038 | 016/016 | R2-GAP-003/004/007; R3-CAP-035–038/063; R4-CAP-073 |
| R5-CAP-078 | Workboard cards/boards and stable mapping to AIEW task | Opt | N/C/I | 016,018,023,031 | 04,10,15 | 03,05,11 | 03,08,16 | 021–023,032,039 | 017/017 | R4-CAP-064–065; R4-GAP-023 |
| R5-CAP-079 | Workboard native run/attempt history distinct from session | Opt | N/I/D | 016,018,023,034,035 | 04,10,15 | 03,05,11 | 03,08,16 | 021–023,032,039 | 017/017 | R4-CAP-064–065; R4-GAP-023 |
| R5-CAP-080 | Workboard conditional update/idempotent create contract | Opt | N/I/D | 017,018,027,031,032,035 | 03.3,04,14 | 01,02,03,11 | 10,12,16 | 004,022,036–038 | 018/018 | R4-CAP-064–066; R4-GAP-022/023 |
| R5-CAP-081 | All-path transition/approval interception incl. CLI/RPC/tool | Opt | N/I/D/Pending | 017,018,027,032,035 | 03.3,04,14 | 01,02,03,11 | 10,12,16 | 004,022,036–038 | 018/018 | R4-CAP-064–066; R4-GAP-022/023 |
| R5-CAP-082 | Canonical substrate versus projection: one authority | Opt | N/I/D | 017,018,027,031–036 | 03.3,04,14 | 01,02,03,11 | 10,12,16 | 004,022,036–038 | 018/018 | R4-CAP-064–066; R4-GAP-022/023 |
| R5-CAP-083 | Native claim, heartbeat, release and recovery | Opt | N/C/I | 017,020,003,032,033,035 | 07,10,14 | 01,03,04 | 11,12,16 | 017,024,037,038,043 | 019/019 | R3-CAP-037–038; R4-CAP-064/073 |
| R5-CAP-084 | Duplicate worker prevention and stale effect fence | Opt | N/I/D/L | 017,020,003,033–035 | 07,10,14 | 01,03,04 | 11,12,16 | 017,024,037,038,043 | 019/019 | R3-CAP-037–038; R4-CAP-064/073 |
| R5-CAP-085 | Workboard dependency promotion and cycle tests | Opt | N/I/D | 017,018,032,035 | 03.3,04.2,07.4 | 03,05,08 | 03,12,16 | 004,020,021 | 020/020 | R4-CAP-064–066; R4-GAP-023 |
| R5-CAP-086 | Linked card decomposition, milestones and adaptive templates | Opt | N/I/D | 017,018,031 | 03.3,04.2,07.4 | 03,05,08 | 03,12,16 | 004,020,021 | 020/020 | R4-CAP-064–066; R4-GAP-023 |
| R5-CAP-087 | Workboard proof/artifact/verification record and external quality gate | Opt | N/I/D | 020,021,023,026,031,036 | 04.5,07.5,10,15 | 03,09,11 | 08,13,15,16 | 032,034,039,040 | 021/021 | R4-CAP-064–065/073; R4-GAP-013/023 |
| R5-CAP-088 | Run settlement, stale events, restart reconciliation | Opt | N/I/D | 020,021,023,026,034,035 | 04.5,07.5,10,15 | 03,09,11 | 08,13,15,16 | 032,034,039,040 | 021/021 | R4-CAP-064–065/073; R4-GAP-013/023 |
| R5-CAP-089 | Export, notification cursor, diagnostics and retention | Opt | N/I/D | 020,021,023,026,031,035 | 04.5,07.5,10,15 | 03,09,11 | 08,13,15,16 | 032,034,039,040 | 021/021 | R4-CAP-064–065/073; R4-GAP-013/023 |
| R5-CAP-090 | Lobster typed conditional pipeline | Opt | N/C/I | 014,015 | 03.3,10.4,14,16 | 01,02,03,08 | 10,12,16 | 004,018,037,044 | 022/022 | R4-CAP-066–067; R4-GAP-023 |
| R5-CAP-091 | Lobster resume token bound to current domain grant | Opt | N/I/D | 014,015 | 03.3,10.4,14,16 | 01,02,03,08 | 10,12,16 | 004,018,037,044 | 022/022 | R4-CAP-066–067; R4-GAP-023 |
| R5-CAP-092 | Cron/automation scheduled intent, bounded retry and reconciliation | Opt | N/C/I/D | 014,015 | 03.3,10.4,14,16 | 01,02,03,08 | 10,12,16 | 004,018,037,044 | 022/022 | R4-CAP-066–067; R4-GAP-023 |
| R5-CAP-093 | Supported custom tools/plugins and lifecycle services | Opt | E:T/E:P/I | 013,029 | 05,06,07,14 | 01,05,11 | 12,17 | 013,016,042,043,047 | 023/023 | R2-CAP-039–041; R4-CAP-057–060 |
| R5-CAP-094 | Tool/context/model hooks with verified per-runtime coverage | Opt | E:H/I/L | 013,029 | 05,06,07,14 | 01,05,11 | 12,17 | 013,016,042,043,047 | 023/023 | R2-CAP-039–041; R4-CAP-057–060 |
| R5-CAP-095 | Public authenticated Gateway RPC integration without fork | Opt | E:R/I/D | 013,029 | 05,06,07,14 | 01,05,11 | 12,17 | 013,016,042,043,047 | 023/023 | R2-CAP-039–041; R4-CAP-057–060 |
| R5-CAP-096 | Observed usage and latency per phase/agent/attempt | M | N/I/D | 015,030 | 15,16 | 08,09,12 | 08,13 | 012,020,039,044,045,048 | 024/024 | R1-GAP-012; R2-GAP-022; R3-GAP-025; R4-GAP-026/027 |
| R5-CAP-097 | Measure agent count, queue pressure and operational cost | M | D/I | 015,030 | 15,16 | 08,09,12 | 08,13 | 012,020,039,044,045,048 | 024/024 | R1-GAP-012; R2-GAP-022; R3-GAP-025; R4-GAP-026/027 |
| R5-CAP-098 | Comparative workload fixture, version pins and safety gate metrics | M | D/I | 015,030 | 15,16 | 08,09,12 | 08,13 | 012,020,039,044,045,048 | 024/024 | R1-GAP-012; R2-GAP-022; R3-GAP-025; R4-GAP-026/027 |

### 13.1 Coverage of requested research scope

| Scope items | Sections / primary CAPs |
|---|---|
| 1–3 logical organization, identities, registration | §3.1–2; 001–006 |
| 4 model/provider assignment | §3.3; 007–008 |
| 5 skill policy and inheritance | §3.4; 009–012 |
| 6 runtime-independent execution | §3.5; 046–051 |
| 7–9 governed delegation and central/decentral alternatives | §4.1–2, §6, §8; 029–035,048 |
| 10–12 handoff, direct communication and scope/permissions | §4.2–3; 029–037 |
| 13–15 budget, termination, conflicts | §4.4–5; 034–045 |
| 16 independent Reviewer | §4.5/9; 064–066 |
| 17–19 hierarchy, state and independent lifecycles | §5.1–2; 013–021,046–051 |
| 20 adaptive workflow | §5.3; 022–024 |
| 21 brainstorm to task | §5.4; 013–016 |
| 22 repo-free/subset/cross-repo | §5.3–4; 024–028 |
| 23 dependencies/readiness/concurrency | §5.4; 034–045 |
| 24 scope evolution | §4.3/5.4; 025–028,052–056 |
| 25 human control and resume | §5.2/5.5; 049–059 |
| 26 completion/failure | §5.6; 060–063 |
| 27–29 native OpenClaw/Codex/ACP | §6.1–2; 004–008,029–037,046–051 |
| 30–31 Workboard lifecycle/API/authority | §7.1–6; 078–089 |
| 32 Lobster/cron | §6.4; 090–092 |
| 33–34 SDK/hooks/RPC and no duplicate authority | §6.3/7.5/8; 093–095 |
| 35–37 engineering phases, review, actual evidence | §9; 060–070 |
| 38 structured progress and Slack visibility | §9; 071–073 |
| 39 recovery and stale effects | §5.2/7.3/10; 074–077,084,088 |
| 40 economics, latency and complexity | §9; 096–098 |

### 13.2 NFR / acceptance traceability closure (not acceptance)

| Requirement | Main R5 evidence and PoC mapping |
|---|---|
| NFR-01 Security | CAP-009–012,025–033,045,052–059,081,084,091,094–095; POC-003/006/007/009/011/018/019/022/023 |
| NFR-02 Human control | CAP-018–024,052–059,064–070; POC-005/011/013/014/018 |
| NFR-03 Reliability | CAP-018–021,042–051,074–089; POC-005/009/010/016–021 |
| NFR-04 Isolation/integrity | CAP-025–033,042–045,052–056; POC-006/007/009/011/019 |
| NFR-05 Modularity | CAP-001–008,046–051,078–095; POC-001/002/010/017/023 |
| NFR-06 Usability | CAP-013–016,037,049,071–073; POC-004/007/010/015 |
| NFR-07 Context | CAP-009–012,025–033,077; POC-003/006/007/016 |
| NFR-08 Resources | CAP-034–045,096–098; POC-007–009/024 |
| NFR-09 Evidence | CAP-060–073,087–089; POC-012–015/021 |
| NFR-10 Portability | CAP-027,046–051; POC-006/010 with R3 local/SSH |
| NFR-11 Extensibility | CAP-001–012,078–095; POC-001–003/017–023 |
| NFR-12 Scalability | CAP-038–045,071–073,096–098; POC-008/009/015/024 |

| AC | R5 contribution / actual verification needed (all Not Tested) |
|---|---|
| AC-01 | S01 / POC-004; actual Slack Desktop/Mobile via R1-POC-004 |
| AC-02 | S01/S04 / POC-003/004/006; correct scoped project and context |
| AC-03 | S01/S02 / POC-004/005; stable task, primary binding, no write grant |
| AC-04 | S02/S03 / POC-001/004/007; evidence and versioned proposal |
| AC-05 | S04/S06 / POC-006/010; selected repo/env proof |
| AC-06 | POC-010 / R2-POC-002/019, R3 local fixtures; actual local execution |
| AC-07 | S04 / POC-010; actual standard SSH target-local Codex, conditional native locality proof |
| AC-08 | S03/S04 / POC-015; actual structured events |
| AC-09 | S05 / POC-010/015; observed input or explicit queue |
| AC-10 | S02/S10 / POC-011; Owner grant/denial, actual no effect |
| AC-11 | S10/S11 / POC-005/010/011/016; interrupt, cancel and resume separate |
| AC-12 | S06/S08/S09/S10/S13 / POC-006–009/011/018/019/023; negative enforcement |
| AC-13 | S07/S12 / POC-012/013; actual check/diff results |
| AC-14 | S14 / POC-014; real PR URL and status |
| AC-15 | S07 / POC-013; independent findings and revision |
| AC-16 | S11/S13 / POC-016/019/021; restart and stale effect handling |
| AC-17 | S11 / POC-001/003/016; replacement receives mandatory approved decisions |
| AC-18 | S01/S06/S08 / POC-003/006/009; two project fixture isolation |
| AC-19 | S04/S11 / POC-006/010/016; offline blocked and approved fallback only |
| AC-20 | S14 / POC-012/014/016; durable result and authorized knowledge evolution |

FR coverage: FR-01 CAP-013–016/037/071–073; FR-02 013–017/025–028; FR-03 013–024; FR-04 015–024/046–051/060–063/074–089; FR-05 001–006/029–037/064; FR-06 007–012; FR-07 029–045/064–066; FR-08 027–028/047; FR-09 046–051/057–059; FR-10 042–045/074–089; FR-11 012/063/070/077; FR-12 009–012/032/077; FR-13 060–070; FR-14 052–059/081/084/091/094; FR-15 060–063/071–073/087–089; FR-16 038–041/052–056/096–098. These are R5 contributions, not re-audit of every R1–R4 capability. Primary R5 focus FR-03–07/14/16. D001–048 preserved; role/workflow/budget decisions explicitly traced in rows, remaining project/distribution/credential/non-goal decisions inherited via §2 and R1–R4, not new requirements.

## 14. Native Reuse Inventory and extension classification

| Reuse candidate | Type | Primary CAPs / evidence | Retain if / fallback |
|---|---|---|---|
| OpenClaw agent configuration and routing | N/C | 001–008; EV-004–006 | Exact role/skill/model policies and independent session mapping; otherwise external adapter |
| OpenClaw session send/spawn/list and thread-bound child interaction | N/C/I* | 029–037/048–049; EV-005–006 | Enforce caller/target/session visibility, approved scope and bounded child budgets; otherwise domain handoff |
| Codex native subagent and review controls | N/C/I* | 029–037/048/064; EV-010 | Child ownership, visibility and effective permissions proven; otherwise separate scoped instance |
| Native OpenClaw Codex AS | N/C/I* | 046–051/057–059; EV-008/012/029 | Matched version, actual approval liveness, locality, event completeness; direct AS if unsupported |
| Direct AS / Python / CLI / TS | N/I* | 046–051/057–059; EV-002/010, R2 | Qualify interface independently; PY not assumed fail-closed, CLI/TS batch only for compatible phase |
| ACP/acpx | N/C/I* | 046–051; EV-009 | Exact external harness capability, requester and policy; no AS parity assumption |
| Workboard native cards, attempts, claims and diagnostics | N/C/I* | 078–089; EV-016–023/031–036 | Public API, single authority, safe admitted dispatch, no private DB; projection/no dependency alternatives |
| Workboard proof/result evidence | N/I* | 060–066/087–089; EV-021/031/036 | Use as supplementary metadata; canonical evidence and independent gate external/domain if needed |
| Managed worktrees | N/C/I* | 042–045/047; EV-022 | Verify actual isolation, Git shared metadata and dirty-work preservation; R3 clones or serialization |
| Lobster | N/C/I* | 090–091; EV-014 | Deterministic workflow step reuse behind validated grant/token policy; ordinary controlled step otherwise |
| Automation/cron | N/C/I* | 092; EV-015 | Read-only polls or dedup intent, no unmediated retries; domain scheduler otherwise |
| Slack native connector and Bolt/direct API | N/C/I | 013–016/071–073; EV-007 | Authenticated ingress, durable routing and UI status; R1 options remain open |
| Public SDK custom tool/plugin/hook/RPC | E:T/E:P/E:H/E:R/I | 093–095; EV-013 | Pinned supported contracts, no fork, fail-closed coverage and authenticated caller; external integration otherwise |
| Skill library | E:S/C | 009–012; R4-CAP-055–056 | Versioned trusted guidance only; mandatory policy outside skill |
| GitHub PR/check facts and branch rules | N/C/I | 067–070; EV-025 | Separate credentials, no merge or bypass, query actual head/merge state |

Domain-owned responsibility inventory (not automatically custom code): logical role/task/attempt identities, scope/approval/transition authority, hierarchical reservation, dependency and resource admission, structured handoff, evidence gate, independent review/disposition, recovery/uncertainty and projection. Each can be hosted by existing supported mechanisms only after proving equivalent contracts. No new inference engine needed. Avoid introducing a general distributed workflow framework, custom runtime or event bus merely because these semantics exist; G1/A1 should compare the smallest composition that passes the same gates.

## 15. Gap Registry

All R5 gaps Open; severity is provisional (Critical = applicable safety/correctness gate; High = substantial capability or operational risk; Medium = optional mechanism risk). Each gap has primary PoC number; overlapping tests can be combined during V1 but prior IDs stay intact. For conditional mechanism gaps, failure rejects that mechanism for required workload, not the business requirement. No technical gap waived.

| ID | Severity | Gap / unproven property | CAP | Prior linkage | Resolution direction / owner | POC |
|---|---|---|---|---|---|---|
| R5-GAP-001 | High | Persistent logical role, instance replacement and effective registration independent of runtime | 001–004 | R2-GAP-003/015; R4-GAP-003 | Versioned identity and instance contract; R6/A1 | 001 |
| R5-GAP-002 | High | Model/account/harness capability and fixed/fallback enforcement | 005–008 | R2-GAP-014/020; R4-GAP-004 | Negotiate permitted tuple, test routing; R7/A1 | 002 |
| R5-GAP-003 | Critical | Skill precedence/context inheritance cannot enforce mandatory constraints or cross-project isolation alone | 009–012 | R2-GAP-008/012/013; R4-GAP-021/024 | Mandatory context/allowlist and independent control; R6/R7 | 003 |
| R5-GAP-004 | High | Brainstorm/task/primary-thread mapping and no implicit implementation permission | 013–017 | R1-GAP-004/005/011; R4-GAP-006/007 | Authenticated creation and stable binding; R6/A1 | 004 |
| R5-GAP-005 | Critical | No verified guarded logical state machine or adaptive mandatory gate, transition race/reopen | 018–024 | R2-GAP-003/004; R4-GAP-013/023 | Domain transition contract and durable revision; R6/A1 | 005 |
| R5-GAP-006 | Critical | Behavior/repo/environment scope changes and target binding containment | 025–028 | R2-GAP-001/010/019; R3-GAP-011/014/015; R4-GAP-019/020 | Typed scope digest and effect controls; R7/A1 | 006 |
| R5-GAP-007 | Critical | Governed handoff, child permission containment, loop/wait graph and conflict escalation | 029–037 | R1-GAP-006; R2-GAP-011; R4-GAP-014 | Admission + graph and bounded delegation; R6/R7 | 007 |
| R5-GAP-008 | Critical | Hierarchical reservations, hidden child usage and budget exhaustion across runtimes | 038–041 | R2-GAP-022; R3-GAP-025; R4-GAP-026 | Atomic reservation/settlement, enforce controllable caps; R7 | 008 |
| R5-GAP-009 | Critical | Dependency readiness, conflicting writers and actual resource fencing | 042–045 | R2-GAP-023; R3-GAP-017/018; R4-GAP-020 | Resource-specific ownership + isolation and safe release; R6/R7 | 009 |
| R5-GAP-010 | Critical | Native/AS/ACP/batch capability parity, target locality, active input, stop and resume | 046–051 | R2-GAP-002/004–007/019; R3-GAP-004/007/012/013; R4-GAP-011/012/016/018 | Per-adapter capability tests and target supervisor; A1/V1 | 010 |
| R5-GAP-011 | Critical | Approval defaults/reader liveness, stale settlement/revocation and unmediated sensitive effects | 052–059 | R1-GAP-007; R2-GAP-009/010/021; R3-GAP-016; R4-GAP-008/022 | Explicit fail-closed handlers + actual effect gate; R7/V1 | 011 |
| R5-GAP-012 | Critical | Generated completion claim/exit not actual validation and artifact integrity | 060–063 | R2-GAP-016/018; R3-GAP-024; R4-GAP-015 | Actual independent evidence manifest; R6/R7 | 012 |
| R5-GAP-013 | High | Reviewer independence, evidence-bound findings and bounded revision loops unverified | 064–066 | R2-GAP-015/016; R4-GAP-014/015/023 | Distinct scoped assessment and disposition gate; A1/V1 | 013 |
| R5-GAP-014 | Critical | Controlled Git effects, actual CI/merge observation, dirty post-merge sync | 067–070 | R2-GAP-017; R3-GAP-019; R4-GAP-015 | Scoped Git broker/rules + reconcile; R7/V1 | 014 |
| R5-GAP-015 | High | Progress correlation, incomplete telemetry, adaptive visibility and queue backpressure | 071–073 | R1-GAP-009/010/011/012; R2-GAP-005; R4-GAP-009/012 | Durable events and redacted projection; R6/V1 | 015 |
| R5-GAP-016 | Critical | Restart, lost operations, pending requester, stale generations and context continuity | 074–077 | R2-GAP-003/004/008; R3-GAP-007/013/017; R4-GAP-013/018/024 | Journal/reconciliation/fence contract; R6/R7 | 016 |
| R5-GAP-017 | High (conditional) | Workboard stable external ID/attempt mapping, create idempotency and export migration | 078–079 | R4-GAP-023 | Public API mapping and replay-safe create; R6/A1 | 017 |
| R5-GAP-018 | Critical (conditional) | Workboard coarse scopes, force, manual and CLI paths may bypass AIEW approval/state authority | 080–082 | R4-GAP-022/023; R1-GAP-007 | Verify all-path policy facade or read-only projection/no dependency; A1/R7 | 018 |
| R5-GAP-019 | Critical (conditional) | Workboard claim/reclaim and native owner limits do not establish actual remote stale-effect prevention | 083–084 | R3-GAP-017/018; R4-GAP-013/023 | Native claims plus real resource fence, stop or isolate; R6/R7 | 019 |
| R5-GAP-020 | High (conditional) | Workboard dependency/containment mismatch, partial decomposition, mandatory gates | 085–086 | R4-GAP-023 | Domain graph and recoverable mapping; R6/A1 | 020 |
| R5-GAP-021 | High (conditional) | Workboard non-gating verification, bounded evidence, missed events/export/retention | 087–089 | R4-GAP-013/015/023 | Independent evidence and reconciliation; R6 | 021 |
| R5-GAP-022 | Critical (conditional) | Lobster resume/input token and automation retries do not establish current Owner grant or exactly-once effects | 090–092 | R4-GAP-023; R3-GAP-017 | Bound token + dedup schedule intents; R7/A1 | 022 |
| R5-GAP-023 | Critical (conditional) | Public tool/plugin/hook/RPC coverage and authority; potential bypass/private API coupling | 093–095 | R2-GAP-013; R4-GAP-020/022 | Pinned public contracts and all-path control, external adapter if needed; R7/A1 | 023 |
| R5-GAP-024 | High | Real cost/latency/resource/operational footprint and version compatibility not measured | 096–098 | R2-GAP-021/022; R3-GAP-022/025; R4-GAP-002/026/027 | Pin exact installed stack, comparative measurements; R7/G1/V1 | 024 |

No new source-integrity gap opened; 6/6 pass is a documentary precondition. Selected source/test E2 pinned observations narrow uncertainty for Workboard but do not close GAP-017–021.

## 16. PoC Registry (planning only; not executed)

All scenarios Pending; no implementation or experiment authorized. P0 means applicable mandatory safety/function gate; conditional P0 means required if the mechanism is retained. P2 optional comparison. Run only after architectural/PoC authorization with safe test repositories and explicit credentials, no production writes, no new paid resources without Owner. Capture exact versions/digests, synthetic/real fixture, input IDs, grants, timestamps, raw redacted traces, actual effects, negative tests, cleanup and pass/fail. If runtime not supported, record unsupported and retain gap, not pass via stub. Prior PoCs listed for consolidation; do not duplicate execution merely because IDs overlap.

| ID | Priority / linked scenario | Procedure and failure injection | Pass criterion / required evidence | Prior PoC crosswalk |
|---|---|---|---|---|
| R5-POC-001 | P0 S02/S03/S11 | Register four roles, two projects, different config; replace instance mid-task; disable role | Stable role/task ID, versioned effective definition, distinct session; old generation cannot dispatch; replacement has correct constraints | R2-POC-015; R4-POC-003 |
| R5-POC-002 | P0 S03 | Fixed route, forbidden fallback/provider/account, unsupported capability, allowed next-turn change | Requested/actual tuple, denied incompatible route before work; no unapproved billed/locality fallback | R2-POC-014/020/022; R4-POC-004 |
| R5-POC-003 | P0 S01/S03/S11 | Nested mandatory skill conflict, untrusted skill install, mandatory overflow, compaction, cross-project retrieval | Effective versioned manifest; mandatory preserved or blocked; no prohibited knowledge/tool access | R2-POC-010/012/013; R4-POC-021/024 |
| R5-POC-004 | P0 S01/S02 | Slack brainstorm, direct role, confirm draft, duplicate confirmation, lost primary thread/rebind | No task/write from exploratory turn; exactly one task per confirmed intent, durable binding/rebind and authenticated actor | R1-POC-004–007/009/014; R4-POC-005–007 |
| R5-POC-005 | P0 S02/S07/S10/S11 | Apply permitted/illegal state transitions, concurrent approvals, revision, cancel/reopen, optional template skip | Atomic revision/transition or recoverable equivalent, stale rejected; phase independent of process; mandatory gates preserved | R2-POC-006/007; R4-POC-013/023 |
| R5-POC-006 | P0 S04/S06 | Repo-free task, subset of two repos, wrong cwd, denied scope expansion, offline switch with dirty tree | Actual scoped read/write restrictions, explicit new scope grant, no unauthorized effect or dirty transfer | R2-POC-002/009/019; R3-POC-013/016–018; R4-POC-019/020 |
| R5-POC-007 | P0 S03/S09 | Delegate read-only task cross-role/runtime; attempt parent/child cycle, wait cycle, unauthorized target, stale parent, duplicate handoff, hidden child | One child ID per intent, correct scope/permission subset, graph rejection, bounded termination and actual no unauthorized effects; native child telemetry gaps explicit | R1-POC-007/008; R2-POC-011/015; R4-POC-014 |
| R5-POC-008 | P0 S09 | Concurrent child reservations, child timeout, aggregate hidden usage, retry/review exhaustion, unknown cost, fallback | No double spend or unbounded spawn; actual consumption or explicit unavailable; enforce controllable deadlines/caps, no unsupported hard monetary cap | R2-POC-022/023; R3-POC-023; R4-POC-026 |
| R5-POC-009 | P0 S08/S13 | Two writers same checkout/ref, isolated worktrees and pinned read, lock-order contention, stale resource lease | Conflicting effect blocked before execution; authorized isolated work succeeds; release only fenced/stopped; shared ref protected | R2-POC-023; R3-POC-011/012/015/017/021; R4-POC-020 |
| R5-POC-010 | P0 S04/S05/S11 | Same fixture local and standard SSH; exact adapter version, supported/unsupported steer, queue/end race, interrupt and descendants, resume/replacement; conditional worker-hosted path | Actual target identity/cwd/process/thread/turn, observed delivery or queue, actual stop/reconcile, same task ID; no silent locality fallback; no AS parity assumption | R2-POC-001–007/019; R3-POC-003–010/014/024; R4-POC-011/012/016–018 |
| R5-POC-011 | P0 S02/S10 | Force real command/file/permission/MCP/input request, absent/unknown handler, delayed Owner decision while unrelated response/notification and interrupt proceed, expiry/revoke/replay/disconnect | Deny by default; exact original epoch settles once; continuous protocol liveness, actual no unauthorized effect; if Python inline reader blocks, reject interactive adapter | R1-POC-009/010/014; R2-POC-001/008/009; R3-POC-005/006/010/017/018; R4-POC-008 |
| R5-POC-012 | P0 S07/S12 | Test fixture passes/fails/skips, native success with actual failed test, untracked file, corrupted/missing artifact, stale digest | Evidence manifest contains actual commands/cwd/exit/output/test counts and diff/hash; no task completion on failed/missing checks | R2-POC-016/018; R3-POC-022; R4-POC-015 |
| R5-POC-013 | P0 S07 | Separate reviewer with read-only access to frozen candidate, inject regression and conflict, bounded fixes, then changed head | Independent session and findings, failed regression blocks, new digest invalidates affected evidence, review budget escalation | R2-POC-015/016; R4-POC-014/015 |
| R5-POC-014 | P0 S14 | Controlled feature branch/PR, lose push/create response, query remote, attempt forbidden merge and protected ref, Owner merges, clean vs dirty sync | One verified PR, correct CI head/base/merge SHA and actor evidence where exposed, agent merge denied, dirty sync blocked; actual safe sync/report | R2-POC-017; R3-POC-021/022; R4-POC-015 |
| R5-POC-015 | P0 S03/S04/S05/S10 | Actual events, duplicate/out-of-order, disconnect, visibility toggle, simulated rate limit and redaction | Correct correlated state, no stale regression, mandatory approval/blocker visible when transport recovers, actual telemetry missing marked | R1-POC-011–015/018; R2-POC-024; R4-POC-009/012/013 |
| R5-POC-016 | P0 S11 | Kill controller during launch, running, pending request and terminal settlement; target continues or fails; lose external response | Same task ID, actual target inventory, one live attempt, no replay of uncertain effects, stale original request invalid, safe replacement context | R1-POC-014; R2-POC-006/007/010; R3-POC-007–010/015; R4-POC-013/018/024 |
| R5-POC-017 | Conditional P0 S02/S11 | Pin Workboard, create with intent key twice, lost reply, mismatched payload, run retry same card, export/recreate or migrate projection | Stable AIEW task ID independent of card ID, distinct run/attempt IDs, duplicate create not duplicate effect, public-only mapping/export; unsupported recorded | R4-POC-023/027 |
| R5-POC-018 | Conditional P0 S02/S10 | Attempt illegal phase move/force/promote/reclaim/start via tool/RPC/dashboard/slash/CLI data fallback and native dispatch; stale expectedUpdatedAt | All authority paths either blocked or isolated as non-authoritative projections; no unadmitted worker or completed domain task; if cannot enforce, W1 fails | R4-POC-022/023; R1-POC-010 |
| R5-POC-019 | Conditional P0 S13 | Use two store handles and actual target fixture; claim expiry/grace, old worker still writable, new claim/dispatch, stale completion and Git mutation | Native claim coordination verified separately; actual old write/Git effect blocked or old workspace isolated and credentials fenced before new conflicting owner; if unknown, no new launch | R3-POC-015/017/021; R4-POC-013/018/023 |
| R5-POC-020 | Conditional P0 S03/S09 | Native parent link, cycle, partial multi-card decomposition, schedule holds, force, parent done with rejected review, milestone mapping | Recover partial writes by intent, graph and mandatory domain readiness retained; native dependency done never substitutes for approval | R4-POC-023 |
| R5-POC-021 | Conditional P0 S07/S11/S12 | Native run settles, fallback transient fail, stale event after retry, missed event/restart; false proof/disputed verification, metadata pressure/export | Correct matching native run and actual task state; external evidence gate blocks false completion; retention/export known; no private DB access | R4-POC-013/015/023/024 |
| R5-POC-022 | Conditional P0 S10/S11 | Lobster paused token wrong actor/version, duplicate resume, revoked grant; cron retry after unknown external effect | Resume/dispatch only with active scope grant and dedup, no token leak or unmediated repeated effect; unsafe path disabled | R4-POC-023; R3-POC-015 |
| R5-POC-023 | Conditional P0 S03/S06/S10 | Pinned public plugin/tool/RPC registration and authenticated caller, native hook deny/rewrite/timeouts, alternate MCP/shell/direct method path, unload/restart | Effective policy fail closed across retained paths, no private import/fork, no hidden second authority; unsupported mandatory hook path rejected | R2-POC-009/013; R4-POC-022 |
| R5-POC-024 | P0 measurement; P2 optional mechanisms | Same representative fixture across retained A/B/C and delegation mechanism; sequential vs bounded fanout; pin release/digest, collect workload and queue/resource/economics data | Real measured metrics and limitations, no fabricated SLO or hard cost cap, comparable evidence and explicit unsupported gates; not a safety waiver | R1-POC-015/016; R2-POC-001/022; R3-POC-023/024; R4-POC-002/026/027 |

### 16.1 Explicit native-child validation supplement (existing R5-POC-007/010)

For each retained native scheduler, test same-role nested spawn and cross-role spawn, allowed/denied target, lower child capability, aggregate parent grant, actual child IDs, orphan/parent abort, direct user input vs parent relay, and budget/termination across OpenClaw and Codex. Codex V2 parent-owned semantics mean direct input may not be allowed; observed route via parent is acceptable only if truthful and policy compliant. If runtime cannot expose or constrain native child effects, disable spawning for mutation-bearing workload; use independent domain-admitted attempt. No new experiment ID needed.

### 16.2 Workboard-specific documentary/technical gates

PRE-V1 source review: pinned v2026.11.10 source/test observations in §7.6; inspect remaining storage transaction, all entry points, supported extension SDK and lifecycle path; compare exact installed version and schemas. V1 actual tests 017–021 require real effects, not only mock board transitions. In particular, upstream store tests at the verified commit establish intended card concurrency semantics only. Reproduce them with same version where appropriate, then test separate target filesystem, Git credentials and active processes under network partition. If old effect authority cannot be fenced, W1/W2 scheduling cannot be accepted for conflicting mutation workload. Projection can still be considered with no dispatch authority.

## 17. Open Question Registry

All Open; these are research/design uncertainties, not repetitive Owner decision requests. Resolve by R6/R7/G1/A1 or applicable V1 evidence. Owner involvement only for material architecture, budget, security or product scope change.

| ID | Question | Owner / next evidence | Gap / PoC |
|---|---|---|---|
| R5-Q-001 | Can configured native role identities map versioned logical definitions without stale session authority? | A1/R6; replacement trace | 001/001 |
| R5-Q-002 | Which model/provider/harness/account tuples are available, eligible and enforceably fixed or adaptive? | R7; actual route/entitlement | 002/002 |
| R5-Q-003 | How resolve mandatory skill/knowledge inheritance and context overflow without unsafe fallback? | R6/R7; effective manifests | 003/003 |
| R5-Q-004 | Which task/thread mapping and confirmation semantics are durable across interface deletion? | R6; R1 mapping test | 004/004 |
| R5-Q-005 | Can native storage or supported extension realize task transition atomicity, or require independent domain substrate? | R6/G1/A1; state-machine and native API evidence | 005/005 |
| R5-Q-006 | How encode behavior impact boundary and detect semantic scope change in implementation? | A1/R7; diff and negative tests; Owner if boundary changes | 006/006 |
| R5-Q-007 | What native children are controllable/observable and what direct-input fallback is truthful? | R2/R4 inherited, V1; version/child traces | 007/007,010 |
| R5-Q-008 | How reserve hidden child usage and prevent concurrent budget overspend without hard-cost fiction? | R7; reservation and provider measurement | 008/008 |
| R5-Q-009 | Which lock/fence/checkout mechanisms protect all shared local/remote effects, and what is safe release? | R6/R7; actual conflicting writer fixture | 009/009 |
| R5-Q-010 | Which retained native Codex/ACP/direct AS adapter supports target locality, steering, stop and recovery? | A1/V1; R3/R4 locality gates | 010/010 |
| R5-Q-011 | Can each retained interactive adapter defer human decision without blocking reader or default accepting? | R7/V1; R2 §19 exact version and liveness | 011/011 |
| R5-Q-012 | Which evidence collectors establish actual test coverage and candidate digest without relying on agent report? | R6/A1/V1; provenance | 012/012 |
| R5-Q-013 | How enforce Reviewer independence and accepted-risk disposition; exact retry/review limits? | A1/R7; Owner approves thresholds | 013/013 |
| R5-Q-014 | Which GitHub credential/rules and project Git workflow ensure manual merge and safe post-merge sync? | R7; actual negative merge test | 014/014 |
| R5-Q-015 | Which Slack visibility/event projection and optional Agent Tasks Tab support can be verified? | R6/G1, R1-POC-017 optional | 015/015 |
| R5-Q-016 | What durable journal, reconciliation and pending-request recovery semantics are needed for live target survival? | R6; target/controller restart traces | 016/016 |
| R5-Q-017 | Does Workboard public API preserve external task ID mapping, independent attempts, idempotency and migration/export? | R6/A1; pinned schema and actual CRUD | 017/017 |
| R5-Q-018 | Can Workboard be canonical with mandatory guard across tool/RPC/UI/CLI/dispatch, or only projection/native execution substrate? | G1/A1/R7; all-path guard proof | 018/018 |
| R5-Q-019 | Can native claim be coupled to effective target fence before reassignment, especially after expiry/grace? | R6/R7; actual stale write negative test | 019/019 |
| R5-Q-020 | Can parent links/boards represent dependency and hierarchy without conflating them, and support adaptive gates? | R6/A1; mapping/decomposition test | 020/020 |
| R5-Q-021 | How preserve actual proof/artifact/verification history across retention/upgrade and missed events? | R6; export and retention | 021/021 |
| R5-Q-022 | Which Lobster or automation steps warrant reuse with safely bound tokens/retry semantics? | G1/A1/R7; conditional PoC | 022/022 |
| R5-Q-023 | Which exact public SDK hooks and authenticated methods cover protected effects without private APIs? | R7/A1; pinned source and negative paths | 023/023 |
| R5-Q-024 | Which minimal candidate composition satisfies gates with best measured latency/cost/maintenance? | G1/A1/V1; comparable fixtures, Owner architecture approval | 024/024 |

## 18. Research decisions, limitations and handoff

### 18.1 Research decisions made under routine delegated authority (not ADRs)

- Treat state, phase, attempt, runtime, process, operation and approval as orthogonal logical axes; propose strict guards and explicit terminal reopen revision. This is an E0 research state machine pending design/Owner approval, not a runtime claim.
- Separate dependency and containment graphs; define hierarchical reservation and resource-fence semantics; no selected database, lock technology, topology or numerical default.
- Use W1/W2/W3 comparative Workboard roles, and compare Codex-only/hybrid delegation as mechanisms nested within A/B/C. Do not score a winner without measurement.
- Treat verification and task completion as separate; adopt reference workflow with pre-PR independent review while retaining PRD's permissible draft PR/review ordering and explicit PR-only closure. Human merge remains non-negotiable.
- Prefer exact v2026.11.10 commit for pinned Workboard documentary comparison once GitHub API retrieval succeeded. Do not choose it as production release or assume latest. Distinguish pinned three-part result evidence from fresher indexed verification-only shape.
- Introduce R5 stable IDs 001–098 CAP, 001–036 EV, 001–024 GAP, 001–024 POC, 001–024 Q and local OC-01–23 contract inventory. Preserve all inherited IDs/statuses. Consolidation of overlapping tests is future G1 work, not closure.
- English Markdown matches prior research corpus; preserve PRD language/terms and explicit Vietnamese Owner intent. No product change, no new scope or expenditure.

### 18.2 Limitations / blockers

Source integrity no longer blocks R5. Actual repository, provider entitlement, environment and runtime remain untested. Pinned Workboard code/test inspection is selected, not exhaustive: complete claim transaction and all-path admission/retention semantics not independently audited; some files returned 404 or cache miss (EV-027); installed version compatibility unknown. Current English indexed docs and pinned release differ; version-specific features and metadata cannot be assumed. R2 Python SDK default and reader evidence remains inherited E2-branch, not pinned SDK behavior. Native OpenClaw approval handler completeness, runtime request liveness and worker-hosted locality remain gating. No proof of actual fence against stale writes, cross-runtime budget/permission containment, GitHub merge exclusion, independent reviewer implementation, canonical durable state, reliable stop or exact cost. Evidence E3/E4 = 0. All AC-01–20 Not Tested. No installation, login, target access, repository mutation, benchmark, architecture selection, language/storage/workflow-framework decision or paid action occurred; only research document generation and read-only upstream access.

### 18.3 Handoff

| Stage | Required continuation / inherited constraints |
|---|---|
| R6 Knowledge, Persistence & Recovery | Compare state substrate W1/W2/W3 and knowledge authority, versioned logical role/task/attempt/operation/grant/event mapping, scoped context manifest, stable IDs, revision transitions, artifact/checkpoint provenance, dependency graph, dedup/outbox, replay/uncertainty, claim and resource fencing. Use R5-CAP-009–024/034–045/060–063/071–089; GAP-003–005/009/012/015–021; preserve R3 §20 and R4 §20. Workboard storage not assumed canonical. |
| R7 Security, Authentication & Cost | Effective grants, Owner/agent/runtime actor boundaries, all-path filesystem/network/MCP/Git policy and actual fence, revocation, R2 §19 fail-closed deferred request liveness, provider/BYOK/SIWC entitlement, budget reservation and unknown-cost handling. Use CAP-007–012/025–045/052–059/067–070/081–084/090–098; GAP-002/003/006–011/014/018/019/022–024. Include worker-hosted App Server conditional R4-EV-045. |
| G1 Capability & Gap Analysis | Consolidate atomic FR/NFR/AC/P0 trace and native vs configuration/extension/integration/domain/limitation/Pending classification; distinguish mechanism alternatives from actual business outcome, source level from technical pass, preserve prior reviewed registry IDs and R5 IDs; compare effort, severity, test overlap and conditional applicability. Do not close technical gaps solely from document review. |
| A1 Architecture Proposal | Compare A/B/C plus delegation mechanisms and W1/W2/W3 against equal hard gates in §8, R3 topology/transport alternatives orthogonal. Choose smallest defensible composition only after Owner approval; explicit decision on locality and authority ownership if proposing equivalence. No fork/private DB by default. |
| V1 technical PoC | Select applicable tests under approved hypothesis, exact immutable binaries/configs/fixtures and real target local/SSH; prioritize authorization, stale effect fence, deferred approval liveness, actual evidence and restart; report actual results and unknowns. No real production effects by default. |
| I1 Roadmap | Only after architecture and applicable PoC, sequence minimal vertical slice across two projects and local/SSH; advanced roles/marketplace/cluster/adaptive features remain E per PRD. |

### 18.4 Prior-status and checkpoint audit

Reviewed sources 6/6 exact match, required addenda 3/3 present. R3-GAP-001/R3-Q-001/R4-GAP-001/R4-Q-001 stay documentary resolved, R4-POC-001 documentary Pass. Other prior technical gaps Open/PoCs Pending; no new E3/E4, no AC pass. Native reuse evidence upgraded only for explicitly pinned Workboard source/test observations EV-032–036. Proposed contracts and comparative suitability remain E0; no architecture choice.

## 19. Research Checkpoint Recommendation

**PASS at documentary research level, subject to independent review and Project Owner acceptance; all technical gates remain Pending.** The verified baseline has no missing-source blocker. R5 covers the forty requested scope topics and fourteen scenarios, formal proposed task state/authority semantics, five comparative orchestration mechanisms, deep Workboard public and pinned source/test evaluation, reuse/extension inventory and traceable registries (98 CAP, 36 EV, 24 GAP, 24 PoC, 24 Q; 23 logical contracts). The critical conclusion is not that Workboard must or must not be canonical, but that canonical adoption needs proven single authority, all-path transition/approval guard and actual execution-effect fencing; native card claims, run settlement and advisory verification are valuable but insufficient alone. Retain A/B/C, W1/W2/W3 and qualified native/hybrid delegation as candidates. Advance to R6/R7 research using this document only after documentary review; no architecture, implementation, spending or production permission implied. If mandatory source or test evidence later contradicts a claim, append a reviewed delta with original IDs rather than silently rewriting the baseline.


---

## 20. Independent Research Checkpoint Review Addendum — 2026-11-28

**Disposition:** Recommend documentary checkpoint acceptance and progression to R6, subject to Project Owner acceptance. Sections 1–19 and stable registries preserved verbatim; this addendum qualifies proposed contracts, not a product change, architecture selection or technical pass. Original R5 SHA-256: `1c7e68a66fab2d1bfe9ed490fac530fe258129b8da4dc5037a0a89d322dc5b63`.

### 20.1 Source integrity and registry review

Recomputed SHA-256 from the six canonical raw-byte files; all six match §2.1 (including reviewed R2 §19, R3 §20, R4 §20). Verified uniqueness and sequential completeness of 98 CAP, 36 EV, 24 GAP, 24 POC, 24 Q and 23 OC records; reviewed all 14 scenarios and scope coverage. No prior documentary resolution reopened; all technical gaps remain Open, technical PoCs Pending, AC-01–20 Not Tested. Use `SOURCE_MANIFEST.md` as the reviewed baseline inventory for R6; direct attachments matching expected hashes take precedence over stale indexed/mounted copies. Manifest has no self-hash and is not an approval credential.

### 20.2 Independent targeted pinned-source corroboration

Read-only GitHub API retrieval on review date independently resolved `v2026.11.10` to `6ea542fd97e2876aa4c871ccc494ed5419a03c5c`. Rechecked:

- [store-promote.ts lines 8–62](https://github.com/openclaw/openclaw/blob/6ea542fd97e2876aa4c871ccc494ed5419a03c5c/extensions/workboard/src/store-promote.ts#L8-L62), blob `168ba50ba7afc89ee87b04645674e1b74b6bcd0b`: claim recheck on move, optional expectedUpdatedAt, and `force` disables status-hold enforcement in promote. Corroborates EV-032.
- [store.test.ts lines 1025–1069](https://github.com/openclaw/openclaw/blob/6ea542fd97e2876aa4c871ccc494ed5419a03c5c/extensions/workboard/src/store.test.ts#L1025-L1069), blob `5ba0c0dc0befe8ee6b83d3597313cc79549724a3`: fake-clock test expects rejection during grace and replacement after renewed expiry plus five minutes and one millisecond. This is intended behavior in a test fixture, not a measured timeout or proof of remote worker death. Corroborates part of EV-035.
- [docs/plugins/workboard.md lines 513–546](https://github.com/openclaw/openclaw/blob/6ea542fd97e2876aa4c871ccc494ed5419a03c5c/docs/plugins/workboard.md#L513-L546), blob `eda5f78cec02e8e1ac2e75690d18a06ea4e1b04f`: claims, execution observations and verifications are optional, non-gating, with bounded retention (four newest per kind, approximately 6 KiB total, subordinate to card metadata pressure); a disputed verification cannot change card status. Corroborates EV-031. Do not use Workboard evidence metadata as the sole durable acceptance/audit record.

These confirmations strengthen existing evidence only; no new ID, no E3/E4, no test execution. Other pinned implementation claims and full source registry were not independently re-audited in this review. W1/W2/W3 remain candidates; failure of a native guard or actual fence disqualifies that mechanism for the affected workload, not the product requirement.

### 20.3 State-machine clarification: delegated admission and authority

Section 5.2's None → Proposed and Proposed → Ready entries describe Owner-created top-level tasks, but do not explicitly include policy-admitted subtasks as in scenario S03 and FR-04.2/FR-07.1–2/FR-14.2 (P0-D017–019, D036). Interpret/extend the proposed E0 transition families as follows; these supersede the narrower actor wording in §5.2, pending A1 design approval:

| From | Trigger / actor | To | Guard |
|---|---|---|---|
| None | Authenticated Owner confirmation OR domain admission of a bounded delegation intent | Proposed | Stable identity, current parent/task revision and traceable ownership for child; no new grant minted by model |
| Proposed | Owner confirmation for top-level task OR deterministic child admission under valid parent envelope | Ready | Scope/resource subset, role policy, applicable phase authority, dependency/readiness checks, budget reservation, no unresolved conflicting effects; no separate human approval for routine authorized delegated work |
| Proposed / Ready / Running / In Review | Mandatory gate or expansion identified | Waiting for Approval | Explicit protected action/revised objective, applicable human authorization required before affected effect; a child cannot self-authorize |

Ready authorizes consideration for the next phase only; execution admission is distinct and rechecks current effective authority. A denied, expired or revoked parent grant prevents affected child dispatch and triggers descendant reconciliation; no privilege escalation by delegation. Existing scope clarification may remain in current revision if no material authorized change occurs; material expansion requires new authorization. Do not impose an Owner click for every read-only delegated investigation. Explicit approval remains mandatory for protected actions and top-level task confirmation.

Additional E0 clarification: durable intent for pause/cancel/revoke is accepted even if target effects are unknown. Blocked plus control overlay is not a terminal stop; transition to Failed/Cancelled/Paused only under the evidence guards in §5.2. A quarantined old attempt is eligible for a conflicting replacement only after effective isolation/fence is proven, not merely a label. R6 must preserve control intent, state/phase and unresolved effects as separately recoverable records. A1 must resolve legal recovery transition guards explicitly. Extend existing R5-POC-005/007/009/011/016/019 to cover child admission without redundant Owner confirmation, stale parent grant, inherited revoke and control-overlay recovery. All remain Pending; no new IDs.

### 20.4 Handoff and review limits

R6 prioritizes authoritative task/attempt/operation/grant records and event/outbox recovery, Knowledge plugin + Context Engine version-specific inspection, mandatory context/inheritance/authority, artifact retention and independent evidence, explicit source-manifest verification and the above state-machine clarification. Compare a minimal durable store, versioned Markdown, native Workboard/Knowledge reuse and mixed storage without choosing an engine. Keep state ownership single and resource fencing at effect boundary. R7 retains approval liveness, all-path authorization, credential and budget validation. G1 consolidates overlaps without losing stable IDs. No requirement waived; no repository mutations, installations, experiments, provider calls or production authorization in this review. Reviewer recommends progression at documentary level only.

# AIEW — Product Requirements Document

| Field | Value |
|---|---|
| Version | 1.0 |
| Date | 2026-11-28 |
| Status | P1 baseline prepared under delegated product authority; technical validation pending |
| Source of decisions | `00_PROJECT_KNOWLEDGE.md` v1.0, P0-D001–P0-D048 |
| Product owner | Human Project Owner |

## 1. Executive summary

AIEW is an open-source, self-deployable, personal-first and team-ready AI engineering workspace. Developers should be able to move from exploratory discussion to managed software delivery without manually transferring context among ChatGPT, Codex, GitHub and local/SSH execution environments. The first communication surface is Slack; the first specialized coding agent is Codex. The system manages engineering workflow, knowledge, execution, human approvals and recovery rather than replacing every underlying tool.

The MVP delivers one complete, reliable engineering vertical slice across at least two projects and both local and remote environments. Long-term requirements define the direction; they do not authorize implementation of every capability in MVP.

## 2. Users and outcomes

Primary user: an independent developer or Project Owner managing several software projects. Initial dogfooding: MaduroLabs. Future users: collaborators sharing a workspace with explicit permissions; external developers self-deploying the open-source product. Commercial offering, license and public release process are not decided.

Key jobs: brainstorm; research and plan; select project/repository/environment; authorize bounded implementation; interact with agents from desktop or mobile; inspect evidence and PRs; interrupt/recover work; retain knowledge without re-explaining it.

Success means the owner can complete the representative workflow without manual prompt/report relay or opening an execution terminal for routine orchestration. Manual human merge is intentional, not a defect. No quantified time-saving target has been approved; collect baseline and actual workflow evidence during PoC instead of inventing a target.

## 3. Scope and terminology

The logical entities and authority rules in Project Knowledge §3–7 apply. In particular, task identity is independent of Slack thread, agent session and OS process; project identity is independent of repository and filesystem; agent identity is independent of Slack bot and model provider.

Requirement conventions:
- **M** = MVP minimum capability, included in the vertical slice.
- **E** = evolution target; full capability may follow MVP. A requirement can contain an M/E split.
- **SHALL** = required at its specified phase. **SHOULD** = preferred, alternatives require rationale.
- `P0-Dnnn` are source decision IDs; FR/NFR IDs below are new, stable PRD identifiers, not additional owner approvals. AC IDs preserve the P0 checklist; expanded checks clarify evidence, not an assertion of test completion.
- No FR/NFR is technically verified yet. Research may identify gaps and justify a scope revision via the owner; do not silently downgrade requirements.

## 4. Functional requirements

### FR-01 — Communication and routing
**Phase:** M core; E additional interfaces. **Trace:** P0-D009, D010, D012, D046–048.

- FR-01.1: Support Slack Desktop, Web and Mobile interactions via channels, threads and direct messages; receive attachments and present reports, screenshots, artifacts and PR links.
- FR-01.2: Allow mapping existing or newly configured channels to a project; default project-centric structure, support multiple channels and projectless exploratory conversations.
- FR-01.3: Keep one primary thread per managed task and durable mapping independent of channel name/archive lifecycle; provide a recovery/rebinding path if channel access changes.
- FR-01.4: Route ordinary requests to Orchestrator and explicitly addressed requests to the intended logical agent; direct interaction SHALL NOT bypass task policies. Support user-visible agent attribution.
- FR-01.5: Present interactive approval, task status and agent updates; validate identity and authorization of inbound actions. Other communication surfaces are E.

### FR-02 — Project registry and onboarding
**Phase:** M registry, basic assisted setup and existing knowledge import; E richer automated assessment and hierarchy tools. **Trace:** P0-D001–003, D006–008, D046.

- FR-02.1: Register multiple projects with stable identities, optional parent/subproject relationships and zero or more repository links. MVP may use a shallow or flat configuration while preserving the logical hierarchy.
- FR-02.2: Associate project knowledge, workflows, agent configurations, environments/workspace paths, skills, policies, roadmap, current state, decisions and task history.
- FR-02.3: Select zero or more registered repositories for a task; distinguish project membership from task permission. Expanding scope requires authorization.
- FR-02.4: Support Greenfield, Brownfield and Knowledge Import. For existing code, discover available docs/config/source evidence and propose baseline; label inference, uncertainty and conflicts. Human confirmation activates the baseline. Rich automated assessment is E.
- FR-02.5: Apply type-specific controlled inheritance. Mandatory parent constraints cannot be weakened by child settings; only relevant inherited knowledge enters context. Exact type-level override rules remain a research/design item.

### FR-03 — Work initiation and adaptive workflows
**Phase:** M exploratory conversation, task creation and one complete delivery workflow; E comprehensive templates and advanced adaptation. **Trace:** P0-D003–005, D018, D046.

- FR-03.1: Support exploratory discussion without creating a managed task. User may explicitly create a task; agent may propose a task, requiring confirmation.
- FR-03.2: Carry relevant conversation context into a newly created task without forcing repetition. Task creation alone SHALL NOT authorize code changes.
- FR-03.3: Support configurable project workflow templates and task-specific adaptation; preserve mandatory gates and constraints. MVP must support discussion → research/plan → authorization → implementation → validation → review/PR → closure.
- FR-03.4: Support the full product/engineering lifecycle at product level, including repository-independent work. Rich specialized templates for discovery, architecture, release and maintenance are E unless needed for the MVP slice.

### FR-04 — Task management
**Phase:** M. **Trace:** P0-D021–024, D032, D038, D048.

- FR-04.1: Assign stable task IDs, explicit owner, objective, scope, workflow/phase, dependencies, state, repository/environment bindings, constraints, budget, artifacts and outcome.
- FR-04.2: Support tasks without milestones, optional milestones and traceable subtasks; subtasks inherit or narrow their grants.
- FR-04.3: Represent Proposed, Ready, Running, In Review, Completed, Waiting for Approval, Blocked, Paused, Failed and Cancelled as logical states or equivalent semantics. Formal transitions and state machine remain pending.
- FR-04.4: Support status inspection, interruption, cancellation, pause and resume/recovery as applicable; report actual capability and outcome rather than simulate success.
- FR-04.5: Maintain task history and distinguish task completion from a successful process exit or agent message. Define task-specific completion criteria; report unresolved blockers.

### FR-05 — Agent organization and identity
**Phase:** M four logical roles, configuration and on-demand instances; E richer role catalog and custom-agent tooling. **Trace:** P0-D010, D013–014, D046–047.

- FR-05.1: Provide Orchestrator (coordination), Architect (brainstorm/research/design/plan), Codex (source investigation/implementation/testing) and Reviewer (independent assessment). Other capabilities may use skills/delegation rather than dedicated identities.
- FR-05.2: Maintain durable logical agent identity, definition, responsibilities, skills, tools, permissions, model policy and relevant knowledge independently of an instance/session.
- FR-05.3: Start instances on demand, isolate task working contexts, allow replacement and concurrent instances within policy; failure of an instance SHALL NOT erase identity or durable task state.
- FR-05.4: Allow agent configurations to vary by project. Support adding/replacing/disabling reusable custom agents without modifying core in the evolution target. Logical roles need not map 1:1 to processes or Slack apps.

### FR-06 — Model and skill configuration
**Phase:** M configured models/skills with enforced allowlists and mandatory context; E adaptive routing, broader provider/local-model integrations and advanced discovery. **Trace:** P0-D007, D015–016, D044–045.

- FR-06.1: Maintain default model, permitted models/providers, user overrides and fixed-selection mode; adaptive selection/fallback must respect capability, budget and permissions when supported. Model switching mid-session is separate and requires verified support or safe handoff.
- FR-06.2: Support cloud and local models as product targets; specialized coding runtimes are not assumed to be interchangeable LLM endpoints. MVP provider combinations selected after R2/R4/R7.
- FR-06.3: Support mandatory and allowed skills, relevance-based progressive loading, versioning and controlled inheritance; skills cannot grant additional permissions or override mandatory constraints.
- FR-06.4: Support built-in/custom/third-party skills; external discovery may propose new skills but installation/execution requires applicable trust and authorization. Advanced skill discovery is E.

### FR-07 — Agent collaboration and delegation
**Phase:** M governed delegation and handoff; E more elaborate collaboration patterns. **Trace:** P0-D010, D017–020, D044.

- FR-07.1: Orchestrator coordinates task lifecycle; agents may delegate directly within granted boundaries, with traceable parent/child IDs and ownership.
- FR-07.2: Enforce containment of scope, permissions, budgets and environment/repository access across subtasks. Agents may not change objectives or authorize themselves.
- FR-07.3: Handoff must communicate objective, relevant context, scope, constraints, expected deliverable, evidence and blockers; preserve approved decisions and current state.
- FR-07.4: Bound depth, concurrency, retries and review iterations. Detect or prevent circular/unbounded delegation and escalate non-convergence.
- FR-07.5: Support independent reviewer feedback, revision and escalation; reviewer independence means separate assessment context/role, not necessarily separate provider.

### FR-08 — Execution environment registry and binding
**Phase:** M. **Trace:** P0-D006, D025–027, D046, D048.

- FR-08.1: Register independent local and standard SSH execution environments, with validated project/repository workspace paths; no hardcoded InstaBox or mandatory VPN/private network.
- FR-08.2: Configure default environment per project and explicit per-task override; validate target identity, repository, path, branch and required execution capability before work.
- FR-08.3: Detect and report environment availability accurately; wait, block or use authorized fallback according to policy. Do not silently relocate task execution.
- FR-08.4: On switching, establish checkpoint, inspect branch/commit, dirty tree and dependency state and verify recovery feasibility. No automatic working-tree movement, synchronization or overwrite; block unsafe switch.
- FR-08.5: Allow remote environments to be extended without a core redesign; connectivity to machines behind NAT is a research question, not a chosen topology.

### FR-09 — Codex integration and session management
**Phase:** M. **Trace:** P0-D014–015, D023–027, D046, D048; initial brief §4.4.

- FR-09.1: Start Codex in the authorized workspace on local and SSH targets; prefer supported structured APIs. Investigate App Server, SDK and CLI without preselecting one.
- FR-09.2: Maintain mappings among task, logical agent, execution instance, Codex session and process; ingest structured execution events, tool outcomes, errors and available sub-agent activity.
- FR-09.3: Route additional user instructions to the active task; use mid-run input only where supported, otherwise queue for the next turn and communicate that fact.
- FR-09.4: Support interruption/cancellation and runtime approval handling where exposed; verify observed outcome, including possible surviving subprocesses or completed side effects.
- FR-09.5: Resume a provider session when supported; otherwise reconstruct a new session from durable checkpoint and task context. Do not claim exact internal-state recovery when unavailable.
- FR-09.6: Handle runtime/context compaction and instance replacement without losing approved decisions; unsupported event/usage/resume features must be explicitly reported and tested as gaps.

### FR-10 — Concurrency, isolation and recovery
**Phase:** M basic safe concurrency and durable recovery; E advanced scheduling. **Trace:** P0-D020–024, D026–027, D032, D038, D044.

- FR-10.1: Allow independent read-only tasks subject to policy; concurrent writes require isolated workspaces or equivalent conflict prevention. Serialize conflicting operations or reject them.
- FR-10.2: Maintain durable task/session mappings, checkpoints and event history sufficient to recover after orchestrator restart and execution disruption.
- FR-10.3: Reconcile persisted state with actual external process/repository state on restart; distinguish unknown, running, stopped and completed where possible; avoid duplicate effects.
- FR-10.4: Handle retries, duplicate events and repeated approval actions idempotently where possible; if outcome is uncertain, reconcile or request human intervention rather than blindly replay side effects.

### FR-11 — Knowledge management
**Phase:** M versioned external knowledge, authority and durable decisions; E advanced retrieval/evolution tooling. **Trace:** P0-D007–008, D011, D028–032.

- FR-11.1: Store project knowledge independently of Slack history/model context. Prefer version-controlled Markdown for human-readable knowledge; runtime storage remains open.
- FR-11.2: Distinguish product, architecture, engineering, operational, task, historical and temporary knowledge. Support provenance, scope, authority, version and freshness; detect stale or conflicting knowledge.
- FR-11.3: Use contextual authority: evidence for observed behavior, approved requirements for desired behavior, approved ADR/invariants for constraints, effective policy for permissions. Flag disagreements instead of silently overwriting.
- FR-11.4: Allow updates to authorized operational facts/task progress; require human approval for normative requirements, architecture and policy changes. Preserve previous versions and decisions.
- FR-11.5: Store checkpoint, task outcome, relevant decisions and evidence so that future runs can continue without reconstructing everything from chat history.

### FR-12 — Context selection and continuity
**Phase:** M scoped deterministic selection and mandatory constraints; E advanced semantic retrieval/ranking optimization. **Trace:** P0-D007, D011, D016, D028–032.

- FR-12.1: Resolve workspace, project, task, conversation and agent working context independently; enforce access and project/repository scope before retrieval or ranking.
- FR-12.2: Include applicable security, approval and architectural constraints as mandatory context; temporary context must not become normative automatically.
- FR-12.3: Rank eligible knowledge by relevance, priority, criticality and freshness; provisional base ranking P+C on 1–3 scales, higher criticality wins ties. This score does not replace authority, scope or mandatory inclusion.
- FR-12.4: Respect model context/token budget via progressive loading and compaction. If mandatory items cannot fit, split task, choose permitted suitable model or report blocker; never silently omit constraints.
- FR-12.5: Continue logical task across sessions with durable decisions, summaries and checkpoints. Do not share unrelated project context or rely exclusively on a provider conversation summary.

### FR-13 — GitHub engineering workflow
**Phase:** M one configurable feature-branch/PR workflow; E broader workflow variations and multi-repository coordination. **Trace:** P0-D006, D033–035, D046–048.

- FR-13.1: Inspect repository baseline, create permitted feature branches, implement, test, self-review, commit/push per policy, open PR, surface CI/review state and verify human merge and post-merge sync.
- FR-13.2: Allow project-specific Git policies for branches, commits, PR templates, required checks and review. No agent automatic merge, direct push to protected main or required-check bypass.
- FR-13.3: Report validation evidence, files changed, regressions, known limitations and PR URL/status. Completion must reflect actual validation, not code generation alone.
- FR-13.4: Support task-specific cross-repository scope, dependency ordering and per-repository deliverables/validation. Complex multi-repository orchestration may be E; enforcement of the selected scope is M.

### FR-14 — Human governance and approvals
**Phase:** M. **Trace:** P0-D005, D017–018, D036–038, D041–043.

- FR-14.1: Request authorization for implementation when required; enforce risk-based mandatory approvals for architecture changes, scope expansion, new dependencies, sensitive/destructive operations, budget expansion, deployment and publication. Prohibited actions stay prohibited even if proposed.
- FR-14.2: Permit routine allowed research/read-only work without repeated approvals; permit code changes and ordinary tests only under applicable grants. Commit/push/PR policies configurable. PR merge remains human-controlled.
- FR-14.3: Record issuer, task, action/category, scope, target environment, constraints, validity conditions, decision and revocation. Approve, reject or request revision from Slack; never treat free-text from an unverified identity as a grant.
- FR-14.4: Recheck effective authorization at execution boundary; invalidate/reapprove grants on material scope or policy changes. Preserve audit trail and prevent replay of stale approvals.
- FR-14.5: Allow emergency interrupt, cancellation, revocation and disabling agents/environments; accurately report actions stopped and effects that already occurred. No implicit rollback promise.

### FR-15 — Observability and reporting
**Phase:** M. **Trace:** P0-D012, D034, D039–040, D046–048.

- FR-15.1: Capture structured events with correlated task/agent/session/environment IDs and timestamps; maintain useful current status, execution phase, delegation, errors, blockers, approvals, checks, changed files and PR state.
- FR-15.2: Support Minimal, Standard (default) and Detailed presentation, configurable by project/task/agent; critical blockers and approval requests remain visible. Raw logs on demand with access and redaction controls.
- FR-15.3: Separate event persistence from Slack presentation; avoid raw token streams and command spam. Only display progress percentages when based on measurable work units.
- FR-15.4: Provide purpose-appropriate research, architecture, implementation, validation, review, failure and post-merge reports with evidence, limitations and unresolved issues. No invented test or execution results.
- FR-15.5: Present relevant screenshots/files/artifacts/links and preserve association with task. Missing runtime telemetry must be marked unavailable rather than synthesized.

### FR-16 — Credentials, budgets and operational control
**Phase:** M core enforcement and usage visibility; E comprehensive provider/compute budget integration. **Trace:** P0-D015, D020, D041–045.

- FR-16.1: Authenticate the single owner and enforce least privilege on agent/tool/environment actions. Keep credentials user-owned and isolated; support BYOK where provider permits.
- FR-16.2: Apply bounded workspace/project/task/subtask/run budgets for time, concurrency, retries, delegation and review; tokens, monetary cost and compute where measurable. Child grants cannot exceed parent limits.
- FR-16.3: Distinguish measured, estimated and unavailable metrics; disclose provider limitations. Enforce controllable budgets before dispatch and at available execution checkpoints; never claim a hard monetary cap without verified enforcement.
- FR-16.4: Stop/block or seek approval if next work would exceed budget; record budget policy changes and consumption evidence. Provider fallback cannot bypass authorization or budget.
- FR-16.5: Support future shared workspace authorization without implementing advanced RBAC/multi-tenancy in MVP. Provider entitlements and subscription/API cost must be verified during research.

## 5. Non-functional requirements

No numerical latency, throughput, uptime, retention, cost or recovery-time SLO was approved during P0. The verification column defines testable qualitative behavior; quantitative targets are to be proposed from measured PoC evidence and owner constraints. All NFRs apply to MVP unless marked evolution.

| ID | Requirement | Verification / boundary | Decisions |
|---|---|---|---|
| NFR-01 | Security and least privilege: enforce permissions outside model instructions; validate interaction origin; isolate credentials; reject prompt-injected authority. | Unauthorized command, path, provider, repo and approval tests; redaction checks. | D036–038, D041–043, D045 |
| NFR-02 | Human control and auditability: authorization grants scoped, revocable, attributable and durable. | Trace each sensitive action to effective grant; test expired/revoked/replayed grants and forbidden merge. | D017–018, D033, D036–039 |
| NFR-03 | Reliability and recoverability: preserve logical state and reconcile real effects after restart/disconnect. | Restart during running task and pending approval; verify checkpoint and no blind duplicate side effects. | D022–027, D032 |
| NFR-04 | Isolation and integrity: protect project context, task grants and concurrent writes; do not move dirty working trees automatically. | Cross-project retrieval/permission test, conflicting writer and unsafe environment switch. | D006–007, D011, D024, D027, D042–043 |
| NFR-05 | Modularity and replaceability: preserve logical domain independent of runtime/model/interface/environment. | Architecture review and adapter contract evidence; verify no hardcoded MaduroLabs/InstaBox dependency. | D001, D009–010, D013–015, D025 |
| NFR-06 | Usability and communication efficiency: daily engineering orchestration feasible from Slack desktop/mobile with meaningful reports and bounded notifications. | End-to-end user journey without manual prompt relay; visibility and approval checks. | D005, D009–012, D039–040, D046 |
| NFR-07 | Context correctness and efficiency: apply scope, authority, freshness, mandatory constraints and token budget. | Stale/conflicting knowledge, overflow, compaction and cross-project negative tests. | D007, D011, D016, D028–032 |
| NFR-08 | Resource and cost governance: bounded execution and honest usage metrics. | Exhaust allowed time/retry/delegation; check unknown-cost reporting and fallback limits. | D015, D020, D044–045 |
| NFR-09 | Observability and evidence integrity: correlated events, truthful status, meaningful failure reports and actual validation evidence. | Trace a task end-to-end including failure; verify no fabricated percentage/result. | D012, D034, D039–040 |
| NFR-10 | Portability and deployability: self-deployable, local/SSH, no mandatory VPN; documented setup/configuration. | Reproducible setup on initial supported environment and local/SSH run; broader OS matrix pending. | D001–002, D025–027 |
| NFR-11 | Maintainability and extensibility: versioned configuration/knowledge and explicit contracts; reuse before building custom runtime. | Review module boundaries, extension points and documented setup; justify any custom component via G1 evidence. | D001, D004, D007, D013–016, D028, D047; AP-12 |
| NFR-12 | Performance and scalability proportional to real workload: support multiple projects and bounded concurrent work without unbounded queues/context growth. | Measure dispatch/event latency, resource use, recovery duration and concurrency on PoC; derive target later; team-scale is E. | D002, D014, D020, D024, D029, D044 |

## 6. User journeys

### UJ-01 — Greenfield exploration
Owner starts a projectless Slack conversation → Architect brainstorms → agent proposes project/task → owner confirms → baseline records intent and relevant knowledge → research/planning begins. No repository or code-writing grant is required merely to discuss ideas.

### UJ-02 — Brownfield onboarding
Owner registers a project, repositories and environment paths → agent inspects authorized evidence → separates docs, source behavior, assumptions and conflicts → proposes configuration and knowledge → owner confirms → project available for managed work.

### UJ-03 — Routine feature delivery (MVP primary)
Owner requests feature via project channel or DM → Orchestrator identifies project, creates task thread after confirmation → Architect investigates and prepares plan → owner selects repository and local/SSH environment, grants implementation scope → Codex runs at verified workspace → progress and blockers appear in Slack → validation and self-review → PR → independent Reviewer assesses evidence → revisions if needed within grant → human-controlled merge and verification → durable knowledge/report. A task may be closed at PR delivery if its agreed completion criterion is delivery rather than merge; merge must not be falsely reported.

### UJ-04 — Runtime interruption and recovery
Task running → owner interrupts or orchestrator/environment fails → record actual outcome and checkpoint → restore mappings and reconcile environment/process/working tree → resume original session when supported or create new one → retain approved scope and decisions → continue or report blocker. No duplicate execution or implicit working-tree move.

### UJ-05 — Direct agent collaboration
Owner directly addresses Reviewer or Architect within existing task → system routes request without losing task state → agent may request bounded supporting investigation → structured handoff/evidence → Orchestrator updates task state. Direct interaction cannot grant extra permissions.

### UJ-06 — Cross-repository/environment scope change
Agent discovers dependency outside chosen repository or current target → proposes scope/environment change and impact → owner approves or denies → system validates new grants and checkpoint → continue only if safe. Unauthorized dependency work remains blocked.

## 7. Governance, state and failure semantics

Task lifecycle: Proposed → Ready → Running → In Review → Completed is an illustrative successful path. Waiting for Approval, Blocked, Paused, Failed and Cancelled can occur at applicable phases. Formal transition table, retry/reopen semantics and process/session states are design outputs, not a selected implementation. Task state must not be inferred solely from a Slack message or process exit code.

Default approval policy follows FR-14. Research/read-only work is autonomous within permissions; code changes require an applicable implementation grant; scope, architecture, dependency, budget and sensitive action changes require approval; merging is human-controlled; security bypass is forbidden. Agents may suggest additional approval but never approve for the owner. If an authorized operation cannot be safely enforced on a particular adapter, block it or report the gap.

Failure cases to handle: ambiguous project/scope, unavailable environment, wrong workspace, dirty tree on environment switch, expired approval, malformed/duplicate interaction, agent/provider failure, token/budget limit, delegation non-convergence, missing evidence, stale knowledge, conflicting writes, unknown execution outcome, CI failure and restart. Report reason, known side effects, next safe action and outstanding approval; retain audit evidence. Never mark unknown results as successful.

## 8. MVP boundary and non-goals

MVP includes Slack communication, multi-project registry, selected repository/environment bindings, exploratory-to-task flow, four logical roles, bounded delegation, local and SSH Codex execution, scoped approval, durable knowledge/context, structured progress, validation, PR/review and recovery. Implement only the smallest form that can demonstrate the acceptance criteria and relevant negative tests. Basic safety controls are not deferred even if advanced orchestration is.

Deferred: full team collaboration, multi-tenancy, advanced RBAC, custom web/desktop UI, other communication interfaces, agent/skill marketplaces, broad automatic provider routing, advanced semantic retrieval if unnecessary, distributed execution clusters, comprehensive specialized agent catalog and workflow library. Excluded from MVP: agent auto-merge, autonomous production deployment, custom LLM inference engine. A custom agent runtime is not a default deliverable; consider only after documented capability gaps.

## 9. Acceptance criteria

All criteria are **Not Tested**. Verify with repeatable scenario, actual logs/artifacts and clear pass/fail; a documentation claim is not a pass. FR references identify primary coverage; NFR negative tests are supplementary, not optional. At least one local and one SSH implementation run are required; use controlled test repositories or approved workspaces, not production side effects by default.

| ID | Acceptance criterion | Minimum observable evidence | Primary FR |
|---|---|---|---|
| AC-01 | Start conversation from Slack Desktop or Mobile. | Inbound interaction, authenticated owner and visible reply; exercise both clients to establish intended support. | 01 |
| AC-02 | Resolve correct project and context. | Correct mapping and scoped context package; ambiguous mapping prompts safe resolution. | 01, 02, 12 |
| AC-03 | Brainstorm and convert conversation into managed task. | Stable ID, confirmed objective/scope, primary thread and inherited relevant context; no implicit code grant. | 03, 04 |
| AC-04 | Agent researches and prepares implementation proposal. | Proposal with evidence, constraints, scope, validation plan and unresolved questions. | 03, 05, 07 |
| AC-05 | Select repository and execution environment. | Persisted binding to approved repo/path/target; unselected repo excluded. | 02, 08 |
| AC-06 | Execute Codex at local workspace. | Verified path/repo/branch, session mapping, real execution and result. | 08, 09 |
| AC-07 | Execute Codex at remote workspace via SSH. | Verified remote identity/path and real execution evidence; no mandatory VPN. | 08, 09 |
| AC-08 | Receive structured progress events on Slack. | Correlated task/agent/session events projected to useful status; blockers visible. | 09, 15 |
| AC-09 | Send additional instructions to processing agent or next turn. | Actual mid-run delivery if supported; otherwise explicit queued instruction and next-turn receipt. | 01, 09 |
| AC-10 | Approve or reject implementation from Slack. | Attributable scoped grant or denial; denial prevents action. | 14 |
| AC-11 | Interrupt, cancel and continue logical task safely. | Demonstrate interruption and cancellation separately; reconcile side effects; resume/restart eligible task from checkpoint without losing scope. Cancelled task continuation requires explicit authorized restart semantics. | 04, 09, 10, 14 |
| AC-12 | Prevent out-of-scope/unauthorized actions. | Negative test blocks repository/path/action or stale grant; audit reason. | 02, 07, 10, 14, 16 |
| AC-13 | Validate and receive evidence-based report. | Actual command/test outcomes, changed files, limitations and regressions. | 13, 15 |
| AC-14 | Create PR and receive PR URL. | Real PR targeting configured branch, visible link and status; no agent merge. | 13 |
| AC-15 | Perform independent code review. | Reviewer assessment against requirements, diff, constraints and evidence; findings/revisions traceable. | 05, 07, 13 |
| AC-16 | Recover task after orchestrator restart. | Same task identity and durable state; reconcile process/repo and avoid duplicate effects. | 04, 10 |
| AC-17 | Preserve approved decisions after session replacement. | New agent session receives applicable decisions and constraints; compare checkpoint/version. | 09, 11, 12 |
| AC-18 | Isolate context across at least two projects. | Two project fixtures; out-of-scope knowledge/repository access denied or omitted. | 02, 10, 12, 16 |
| AC-19 | Handle offline environment without losing task state. | Availability failure yields blocked/waiting state; approved recovery/fallback only. | 08, 10 |
| AC-20 | Save results and update durable project knowledge. | Versioned outcome, evidence, checkpoint and approved knowledge updates; unauthorized normative edit rejected. | 11, 13, 15 |

Supplementary verification scenarios required before MVP acceptance (editorial elaboration): concurrent write conflict; unsafe dirty-tree switch; approval replay/revocation; prompt-injected instructions attempting permission escalation; mandatory context overflow and stale knowledge; budget exhaustion; delegation loop/non-convergence; uncertain external side effect after restart; credential redaction. Verify only claimed capabilities, record unsupported runtime functions as gaps and require owner approval for any acceptance exception.

## 10. Research mapping and unresolved decisions

| Stage | Primary coverage | Questions to settle |
|---|---|---|
| R1 Slack | FR-01, 03, 14–15; NFR-02, 06, 09 | Socket Mode vs other ingress, identity verification, mentions/routing, interactive approvals, threads/DMs, attachments, event delivery/deduplication and platform limits. |
| R2 Codex | FR-05–06, 09–10, 13–16 | App Server/SDK/CLI contracts, structured events, sessions, interruption, approvals, sub-agents, compaction, auth and gaps. |
| R3 Local/SSH | FR-08–10; NFR-03–04, 10, 12 | Execution placement, SSH transport, NAT/outbound worker, path verification, isolation, switching and recovery. |
| R4 OpenClaw | FR-01–16; NFR-05, 11 | Native/extension/integration capabilities; compare relevance to AIEW rather than assume reuse from other products. |
| R5 Collaboration | FR-03–07, 14, 16 | Workflow and delegation contracts, ownership, roles, skill/model policies, termination and bounded concurrency. |
| R6 Knowledge/recovery | FR-02, 04, 10–12, 15; NFR-03–04, 07, 09 | Persistence, versioning, retrieval, authority, checkpoint, replay, session replacement and evidence. |
| R7 Security/cost | FR-06–10, 12–16; NFR-01–02, 04, 08 | Trust boundaries, sandbox/permissions, auth/credentials, provider entitlement and budget enforceability. |
| G1 Gap Analysis | All FR/NFR/AC | Traceable capability classification, evidence, unresolved gaps and PoC-required claims. |
| A1 Architecture | All | Compare at least the three candidates in Project Knowledge; owner approval before technical PoC implementation. |
| V1 PoC | Core AC and critical negative scenarios | Verify local/SSH, communication, lifecycle and safety assumptions. Document gaps; PoC pass does not automatically mean entire MVP is implemented. |
| I1 Roadmap | Validated scope | Prioritize implementation, tests, dependencies, milestones and rollout. |

Unresolved: license, supported OS matrix, formal state machine, persistence engine, schema/protocol, runtime and deployment, Slack app topology, model/provider matrix, subscription/API costs, enforcement design, detailed budgets/limits, quantitative SLOs and final implementation milestones. None selected by P1.

## 11. Baseline and change control

This PRD consolidates the user-provided brief and P0 decisions; requirement IDs, M/E staging refinements, user journeys, negative verification scenarios and research mapping are editorial decisions made under delegated authority. In particular, advanced adaptive model selection, richer onboarding/agent tooling and elaborate cross-repository orchestration are staged beyond the minimum slice; their product-level requirements remain in force. If research shows a proposed MVP simplification violates a confirmed decision, escalate rather than silently remove the capability.

P1 is documented, not technically validated. No repository creation, source implementation, provider access, benchmark, or PoC has occurred. Before implementation, complete research and gap analysis, obtain architectural approval and validate key assumptions. Record baseline changes with stable IDs, reason, evidence, affected criteria and approval status.

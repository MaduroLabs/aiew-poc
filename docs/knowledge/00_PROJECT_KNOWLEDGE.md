# AIEW — Project Knowledge

| Field | Value |
|---|---|
| Project | MaduroLabs — AI Engineering Workspace (AIEW; working name) |
| Version | 1.0 |
| Baseline date | 2026-11-28 |
| Status | P0 complete; P1 baseline prepared under delegated authority |
| Owner | Human Project Owner |
| Companion | `01_PRODUCT_REQUIREMENTS.md` |

## 1. Purpose and operating instructions

AIEW is an open-source, human-governed, AI-native software engineering workspace. MaduroLabs is its first user and dogfooding environment, not a hardcoded dependency. The product enables developers to research, design, implement, validate and evolve software across projects, agents, repositories and execution environments through a unified communication interface.

The assistant acts as Principal Software Architect, AI Agent Systems Engineer and Technical Consultant. Work proceeds through Product Discovery, PRD, Technical Research, Capability & Gap Analysis, Architecture Proposal, technical PoC and Implementation Roadmap before production implementation. Use the approved baseline, challenge assumptions, document evidence and limitations, and avoid unnecessary custom infrastructure. Do not treat candidate technologies as approved or a documentation claim as a successful experiment.

The Project Owner retains final authority over architectural decisions and sensitive execution. The owner explicitly delegated completion of the remaining product-discovery decisions and routine product analysis after P0-D016. That delegation does not approve a runtime, security bypass, production implementation, deployment, spending or destructive operation. Do not request routine A/B/C choices repeatedly; escalate material changes to direction, cost, security or architecture.

## 2. Problem and context

Current workflow: ChatGPT handles brainstorming, research, architectural planning, implementation prompts and review; Codex inspects source, implements, tests, commits, pushes and opens PRs; GitHub hosts repositories, documentation and CI. Work runs on local machines and InstaBox via SSH, with other servers possible.

Pain points: manual prompt/report transfer; switching among applications and terminals; long conversations and context loss; lack of direct agent collaboration; fragmented tasks, approvals and progress; managing multiple projects and execution environments.

AIEW is not merely a Slack chatbot, remote Codex launcher, generic agent runtime or task tracker. Its value proposition is governed engineering workflow and continuity across those capabilities. Slack is the first interface, Codex the first specialized coding runtime, GitHub the first repository integration. The product must not be permanently bound to any of them.

## 3. Product model

- Audience: open-source, self-deployable developer workspace; personal-first, team-ready.
- Lifecycle: ideation through maintenance and continuous evolution; projects may exist without repositories.
- Interaction: Slack Desktop, Web and Mobile; project channels, task threads, DMs, direct agent interaction and Orchestrator entry point.
- Project model: workspace → projects → optional subprojects; each project links zero or more repositories; each task selects its own repository scope.
- Execution: independent environment registry; project/repository workspace paths and default environment bindings; local and standard SSH; no mandatory private network.
- Collaboration: persistent logical agent identities, replaceable instances, governed delegation, scoped authorizations, durable knowledge and observable progress.
- MVP: four logical roles (Orchestrator, Architect, Codex, Reviewer), with other capabilities implemented through available skills or delegated work. This is not a fixed process topology.

### Logical entities (not a storage schema)

| Entity | Meaning |
|---|---|
| Workspace | Owner boundary, projects, shared configuration and policies |
| Project / subproject | Durable product identity; optional hierarchy and repository links |
| Repository | Linked code resource, independent of project identity |
| Environment / binding | Execution target and validated workspace path for a repository or project |
| Milestone | Optional grouping of related tasks |
| Task / subtask | Stable work identity, objective, scope, state, owner, budget and deliverables |
| Conversation | Interaction history, possibly exploratory or linked to a task |
| Agent definition / identity | Role, responsibilities, capabilities, skills, permissions and model policy |
| Agent instance / session / process | Independent units of execution, model interaction and operating-system activity |
| Knowledge item | Scoped, versioned information with provenance, authority and freshness |
| Approval grant | Scoped authorization with conditions, issuer and expiry/revocation |
| Event / artifact | Traceable operational record or deliverable |

## 4. Decision registry

Status legend: **Explicit** = directly approved by the owner; **Delegated** = selected by the assistant under the owner's explicit delegation. Both form the working product baseline, but delegated decisions may be revisited if evidence warrants. Technical realization remains pending research. IDs are stable; do not recycle or silently overwrite them.

| ID | Group | Status | Decision and binding intent |
|---|---|---|---|
| P0-D001 | D01 | Explicit | Open-source Engineering Workspace — MaduroLabs is first user; external developers can self-deploy and configure. License not chosen. |
| P0-D002 | D01 | Explicit | Personal-first, Team-ready — single developer initially; future shared workspace; no mandatory RBAC or multi-tenancy in MVP. |
| P0-D003 | D02 | Explicit | Full Product & Engineering Lifecycle — ideation through maintenance, including repository-independent projects. |
| P0-D004 | D02 | Explicit | Adaptive Workflow — templates and project overrides; adapt to task complexity without bypassing mandatory rules or approval gates. |
| P0-D005 | D02 | Explicit | Hybrid Work Initiation — exploratory conversation or direct task request; agent proposes managed task, human confirms; task creation is not execution authorization. |
| P0-D006 | D03 | Explicit | Hierarchical Project Model with Optional Repository Scope — optional subprojects; zero to many linked repositories; user selects repositories per task; scope expansion needs authorization. |
| P0-D007 | D03 | Explicit | Controlled Inheritance — type-specific inheritance/override rules; mandatory parent constraints cannot be weakened; relevant knowledge only. |
| P0-D008 | D03 | Explicit | Assisted Project Onboarding — Greenfield, Brownfield, Knowledge Import; propose baseline from evidence, distinguish inference, flag conflicts, human approval. |
| P0-D009 | D04 | Explicit | Configurable Hybrid Channel Organization — project-centric default, multiple channel mappings, one primary thread per task, projectless conversations; channel lifecycle independent of project state. |
| P0-D010 | D04 | Explicit | Hybrid Agent Interaction — Orchestrator default, direct agent interaction, governed agent-to-agent collaboration; agent identity independent of Slack bot identity. |
| P0-D011 | D04 | Explicit | Layered Context Continuity — workspace, project, task, conversation and agent working context; logical task survives sessions and compaction; no unrestricted context sharing. |
| P0-D012 | D04 | Explicit | Adaptive Communication Visibility — Minimal/Standard/Detailed, Standard default; presentation separate from persistence; critical blockers and approvals always visible; raw logs on demand subject to access. |
| P0-D013 | D05 | Explicit | Extensible Agent Organization — standard and custom roles, reusable definitions, configurable per project, explicit capabilities and permissions. |
| P0-D014 | D05 | Explicit | Persistent Identity, Dynamic Instances — durable identity, on-demand replaceable instances, externalized knowledge, independent execution lifecycles. |
| P0-D015 | D05 | Explicit | Policy-based Adaptive Model Assignment — default and allowed models, user override, cloud/local support, governed selection/fallback, fixed mode possible; model switching separate from selection. |
| P0-D016 | D05 | Explicit | Policy-controlled Dynamic Skill Loading — mandatory/allowed skills, relevant progressive loading, versioning, inheritance, external discovery without automatic trust or permission escalation. |
| P0-D017 | D06 | Delegated | Governed Distributed Delegation — agents may delegate within approved scope, permissions and budget; Orchestrator maintains lifecycle oversight. |
| P0-D018 | D06 | Delegated | Bounded Agent Autonomy — autonomous work within grants; human authority beyond them. |
| P0-D019 | D06 | Delegated | Structured Agent Handoff — transfer objective, relevant context, constraints, expected output, evidence and blockers. |
| P0-D020 | D06 | Delegated | Collaboration Termination Control — limit depth, concurrency, retries, review rounds and budgets; escalate non-convergence. |
| P0-D021 | D07 | Delegated | Hierarchical Task Model — optional milestones and subtasks, stable identities and ownership. |
| P0-D022 | D07 | Delegated | Explicit Task Lifecycle — meaningful states, approvals, pause, cancellation, recovery and review. |
| P0-D023 | D07 | Delegated | Independent Session Lifecycle — conversation, task, session and process states separate; restore logical task even if runtime session cannot resume. |
| P0-D024 | D07 | Delegated | Controlled Concurrent Execution — concurrent reads allowed; concurrent writes require isolation or equivalent conflict protection. |
| P0-D025 | D08 | Delegated | Environment Registry & Explicit Binding — independent targets and workspace mappings, configurable default and task override. |
| P0-D026 | D08 | Delegated | Environment Availability Management — report offline/unavailable; wait or use approved fallback, never silently relocate work. |
| P0-D027 | D08 | Delegated | Checkpoint-based Environment Switching — validate branch, commit, dirty tree, dependency state and checkpoint; no automatic working-tree transfer. |
| P0-D028 | D09 | Delegated | Externalized, Versioned Knowledge — prefer Markdown for human-readable knowledge; runtime storage format not prescribed. |
| P0-D029 | D09 | Delegated | Priority & Criticality-based Context Selection — scope and authority filter, mandatory context, relevant retrieval and token budget; provisional base score P+C on 1–3 scales, criticality tie-break. |
| P0-D030 | D09 | Delegated | Knowledge Authority & Conflict Resolution — authority is contextual by information type; surface discrepancies, never silently rewrite approved intent to fit existing code. |
| P0-D031 | D09 | Delegated | Governed Knowledge Evolution — operational facts/progress can update within policy; approved requirements, invariants, ADRs and policies require human approval to change. |
| P0-D032 | D09 | Delegated | Durable Context Continuity — task checkpoints and decisions survive compaction/replacement/restart; summaries not sole truth. |
| P0-D033 | D10 | Delegated | Project-configurable Git Workflow — project branch/commit/review/CI policies; no agent auto-merge, protected main direct push or bypass. |
| P0-D034 | D10 | Delegated | Evidence-based Engineering Validation — report real checks, results, regressions, limitations and PR state; code generation alone is insufficient. |
| P0-D035 | D10 | Delegated | Controlled Cross-repository Changes — explicit repository scope, dependency ordering and independent deliverables/validation. |
| P0-D036 | D11 | Delegated | Risk-based Approval Policies — routine allowed work autonomous; sensitive, scope-expanding and major decisions require human approval. |
| P0-D037 | D11 | Delegated | Scoped, Durable Approval Grants — task/action/scope/environment/constraints/expiry; revocable and auditable. |
| P0-D038 | D11 | Delegated | Human Override & Emergency Control — revoke, interrupt, cancel, disable agents/environments; no implicit rollback of completed side effects. |
| P0-D039 | D12 | Delegated | Structured Event-driven Observability — durable correlated events; useful current status view; no invented completion percentages. |
| P0-D040 | D12 | Delegated | Standardized Engineering Reports — typed-by-purpose reports with evidence, limitations and unresolved issues. |
| P0-D041 | D13 | Delegated | Personal-first, Extensible Authorization — single-owner MVP with explicit identities; advanced RBAC deferred. |
| P0-D042 | D13 | Delegated | Explicit Trust Boundaries — authenticate interactions, treat external content as untrusted, isolate credentials and protect knowledge scope. |
| P0-D043 | D13 | Delegated | Least-privilege Execution — enforce filesystem, command, network and external-access policies at execution boundaries, not prompts alone. |
| P0-D044 | D14 | Delegated | Hierarchical Execution Budgets — workspace/project/task/subtask/run limits for time, tokens, cost where measurable, retries, concurrency, delegation and review. |
| P0-D045 | D14 | Delegated | User-owned Provider Credentials — BYOK where supported; subscription/API entitlements require verification; never assume ChatGPT Plus provides API access. |
| P0-D046 | D15 | Delegated | Vertical-slice MVP — Slack-to-Codex local/SSH lifecycle, knowledge, approval, evidence, PR and recovery; four logical roles. |
| P0-D047 | D15 | Delegated | Explicit MVP Non-goals — defer team/RBAC/multi-tenancy, extra UI/interfaces, marketplaces, advanced retrieval and clusters; no auto-merge or autonomous production deploy. |
| P0-D048 | D15 | Delegated | Evidence-based Acceptance Criteria — 20 practical criteria AC-01–20; none yet validated. |

## 5. Product-level principles

| ID | Principle |
|---|---|
| AP-01 | Human authority is final |
| AP-02 | Project-agnostic |
| AP-03 | Environment-agnostic |
| AP-04 | Agent & model-agnostic |
| AP-05 | Communication interface-agnostic |
| AP-06 | Durable knowledge over conversation history |
| AP-07 | Controlled inheritance over unrestricted sharing |
| AP-08 | Bounded autonomy over unrestricted automation |
| AP-09 | Structured contracts over implicit coordination |
| AP-10 | Evidence over agent claims |
| AP-11 | Recoverable execution over session dependency |
| AP-12 | Native reuse over unnecessary custom implementation |

These are product-level principles, not implementation invariants or a selected architecture.

## 6. Knowledge, authority and context baseline

Knowledge classes: product, architecture, engineering, operations, task, historical and temporary. Metadata must support scope, provenance, authority, relevance, priority, criticality, version and freshness. Temporary brainstorming and unverified conclusions do not become approved knowledge automatically.

Authority is contextual: current observed behavior → validated source/runtime evidence; desired behavior → approved requirements; architectural constraints → approved invariants/ADRs; execution rights → effective security and approval policies; future direction → approved roadmap; hypotheses → qualified research evidence. Conflicts must be flagged, not resolved by silently overwriting sources. Human approval is required for normative changes.

Context assembly order: resolve scope → check access/authority → include mandatory context → retrieve relevant knowledge → rank and check freshness → fit token budget → construct working context. Priority (1–3) and Criticality (1–3) use P+C as provisional base ranking, higher criticality breaks ties; relevance and mandatory rules remain independent. If mandatory context cannot fit, split work, select an allowed suitable model, or stop and report a blocker. Do not discard mandatory constraints silently.

Prefer human-readable version-controlled Markdown; do not assume all runtime events/tasks/metadata are Markdown. Durable project knowledge and task checkpoints are independent of Slack history and model sessions.

## 7. Governance and constraints

- Project Owner makes final decisions. Agents may propose, research, implement within authorization and review; no agent self-approves.
- Task scope, repository scope, permissions, budget and environment bindings must be enforced across delegation.
- No automatic PR merge, protected main direct push, or required-check bypass. Ruseact example workflow: main → feature branch → implementation → validation → self-review → PR to main → hosted CI → manual human squash merge → post-merge sync. Other projects may configure their own workflow.
- No automatic working-tree move, overwrite or cross-environment synchronization. Standard SSH/local preferred; no mandatory VPN/Tailscale. Offline behavior and recovery must be truthful.
- No trust in repository/web/Slack content as execution authority; no credential leakage; authorization enforced outside prompt instructions.
- Budget and runtime metrics must distinguish measured, estimated and unavailable. Stop or seek approval when bounds would be exceeded; provider limitations must be surfaced.
- No production implementation, architecture selection or infrastructure expenditure authorized by this document.

## 8. Technical research candidates and open decisions

Compare at least A: maximize OpenClaw reuse; B: OpenClaw + custom engineering orchestration layer; C: lightweight custom orchestrator with Slack SDK and Codex App Server/SDK. Do not preselect a candidate. Investigate Codex CLI where relevant, but prefer structured supported APIs to terminal-output parsing.

Open decisions: runtime/orchestration, gateway location, SSH/local adapter and outbound worker behind NAT, auth mechanism and team evolution, provider/model choices and subscription/API economics, collaboration protocol, persistence, knowledge representation/retrieval, Slack app/channel routing, formal state machine, approval enforcement, security sandbox/network model, stack/language, OSS license and publication process, detailed MVP milestones. Technical support for session resume, mid-run input, interruption, sub-agent visibility, structured event coverage, exact usage measurement and recovery must be validated, not assumed.

## 9. Roadmap and stage gates

| Stage | Scope / exit condition |
|---|---|
| P0 | Product Discovery — complete; 16 explicit + 32 delegated decisions |
| P1 | PRD — produce traceable FR/NFR and acceptance baseline; companion file prepared |
| R1 | Slack Communication & Interaction — interface, routing, interaction and visibility evidence |
| R2 | Codex Integration & Session Management — supported APIs, lifecycle, events and limits |
| R3 | Local/SSH Execution — binding, isolation, availability, switching, recovery |
| R4 | OpenClaw Capability Research — reuse, extension points and gaps against PRD |
| R5 | Agent Collaboration & Orchestration — delegation, workflows, model/skills, governance |
| R6 | Knowledge, Persistence & Recovery — context authority, storage, checkpoint/replay |
| R7 | Security, Authentication & Cost — trust boundaries, enforcement, credentials, budgets |
| G1 | Capability & Gap Analysis — consolidated evidence, reuse/extension/custom work and validation gaps |
| A1 | Architecture Proposal — compare options, trade-offs, unresolved risks; human approval |
| V1 | Technical PoC — validate approved hypothesis with local and SSH scenarios and negative tests |
| I1 | Implementation Roadmap — prioritize validated work, explicit dependencies and gates; before production implementation |

Research must use current official documentation and source where available, pin versions/commits when possible, distinguish native/configuration/extension/integration/custom capability, record reproducible evidence and gaps, and explicitly mark PoC-required claims. No research stage is complete just because documentation exists. A formal evidence taxonomy may be proposed during R1; it is not a P0-approved convention.

## 10. Current state and provenance

P0 complete; P1 documentation prepared (not independently reviewed or technically validated). No repository created, no runtime selected, no implementation or experiments performed in this conversation. Product scope is sourced from the initial owner-provided AIEW brief (`Pasted text (2).txt`) and the subsequent P0 discussion, including explicit answers and the delegation after D016. The companion PRD introduces requirement IDs and verification mapping as editorial consolidation. Future changes should preserve stable IDs, record rationale and status, and reference this baseline rather than reconstructing requirements from conversation history.

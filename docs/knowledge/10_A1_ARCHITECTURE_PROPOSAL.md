# AIEW — A1 Architecture Proposal & Technical Design

Version: 0.9 · 2026-11-29 (Asia/Bangkok) · Proposed / conditional on Owner approval and V1.  
Baseline: SOURCE_MANIFEST v1.4; Project Knowledge/PRD v1.0; P0-D001–049; reviewed R1–R7; G1 §27.

## 1. Executive Architecture Recommendation

**Prefer C: a small TypeScript modular monolith owning engineering state, with direct Codex App Server and a target-local execution companion.** Use one Slack app via Socket Mode, SQLite transactions, immutable Markdown knowledge, a local artifact directory, standard OpenSSH and a narrow Git broker. Codex remains the coding and reasoning harness, including separate read-only Architect and Reviewer instances if S1 is eligible. No new inference engine. Orchestrator is deterministic application logic, not a continuously running LLM.

**Fallback B:** same AIEW domain, storage, ingress and target enforcement, replace the direct runtime bridge with a narrowly scoped OpenClaw native Codex adapter only if supported public contracts demonstrate net benefit on identical V1 fixtures. W3/K3 initially in both cases. No dependency on native card or memory authority. A is not preferred: adoption of native domain semantics introduces gates beyond necessary transport/runtime reuse. B is a conditional viable design alternative, not a verified fallback runtime. Neither is a license to automatically switch active attempts.

**Feasibility remains conditional.** Native subscription eligibility/automation on both hosts; actual Mac/Linux filesystem, network, Git, credential and process enforcement; independent awake host rights/cost if intake is required during sleep; Slack Free/data terms; mandatory context continuity and positive recovery are unresolved. A safe block is not delivery. No eligible zero incremental path means escalate to Owner, not weaken requirements. All new design claims E0; inherited E1/E2 apply only to their specific claims. No E3/E4, no approval or implementation authorization.

## 2. Verified Source Baseline

Raw files under `/mnt/data/` were opened and their byte sizes and SHA-256 checked against Owner-supplied manifest v1.4, without normalization. Manifest is a supplied trust anchor, not signature verification. Required review headings present; controlling addenda override only historical qualifications. G1 exact digest also matches explicit request. See computed table below. All 49 decisions and AP-01–12 remain binding; technical gaps Open, VALs/technical PoCs Pending, AC Not Tested. R3-GAP/Q-001, R4-GAP/Q-001 documentary resolved; R4-POC-001 documentary Pass only. No canonical source modified. G1 retains 173 CAP, 35 GAP (035 unused), 52 VAL including 120, 15 IRG, 25 AD, 20 AC. These are not feature counts. Semantic crosswalk is qualified, not exhaustively re-adjudicated.

| Canonical path under /mnt/data | Version | Actual bytes | Actual SHA-256 (= expected) | Result |
|---|---|---:|---|---|
| `00_PROJECT_KNOWLEDGE.md` | 1.0 | 20767 | `d8e272626ff94db33982c036d3330d75d5e976bb52b30bfdb5c6ccece1b042b8` | Match |
| `01_PRODUCT_REQUIREMENTS.md` | 1.0 | 36959 | `ee755fd79fb46357f3628f6ee3173b6570def4da9587a3ec8a84e9f04fbf0e21` | Match |
| `02_R1_SLACK_COMMUNICATION.md` | 1.0 | 70752 | `23bf8405c614fd23d4fb0c815e05394703304f61c00ed9ec92dff1325c2c4e95` | Match |
| `03_R2_CODEX_INTEGRATION.md` | 1.0 + §19 | 99163 | `1dcf171a707c39ccc78c289dac04220da1f5548414220d3f3f029ea9d23e4a49` | Match |
| `04_R3_EXECUTION_ENVIRONMENTS.md` | 1.0 + §20 | 155896 | `8ddd401a6db9632581759cdb181d975687a808ed1d3f8a406eb34a99ed2b64ad` | Match |
| `05_R4_OPENCLAW_CAPABILITIES.md` | 1.0 + §20 | 156616 | `027ce3420fe68d853f067264ac1d4cfc17567d278bf31e1fb97e9bf8e15a3348` | Match |
| `06_R5_AGENT_ORCHESTRATION.md` | 1.0 + §20 | 163515 | `201c9e761d20b0a3fad478b59d1df7a51f0a03894e833258bb155fec1f9d4605` | Match |
| `07_R6_KNOWLEDGE_PERSISTENCE_RECOVERY.md` | 1.0 + §19 | 126995 | `e6151d62d2aa7561454bd6c8c110a691834b917705cf99cb9208c17668bfa821` | Match |
| `08_R7_SECURITY_AUTHENTICATION_COST.md` | 1.0 + §19 | 137796 | `8fde01f8c137d507017a0a173ced241688beea4311636493624116cfdac0ff4c` | Match |
| `PRODUCT_DECISION_ADDENDUM.md` | 1.0 · P0-D049 | 3507 | `d2183b9df903d8cf0fe38d19c4cbcd6cb67101bc237465b0d1d2ca0d3745661a` | Match |
| `09_G1_CAPABILITY_GAP_ANALYSIS.md` | 0.9 + §27 reviewed | 685445 | `ee22c8adb37e5e3d5c86c8e763200a3cf5ea2e535cebb9617c948936c5d1d048` | Match |

Manifest actual: 4,022 bytes; SHA-256 `3644feb8f1dd2ff6b94fc3ae7bff873c4fab05e0817844d015ccb0d278fdfd37` (observed, no self-digest requirement).

## 3. Architecture Drivers and Constraints

- AP-01/08/10: human-controlled effect authority and evidence, not agent claims. Task confirmation ≠ write grant; no agent merge or self-approval. Protect disclosure before inference, not merely effects afterwards.
- AP-02–05/09: domain identity independent of Slack, repo/path, runtime and model. Typed contracts at actual boundaries only. One physical attempt owner and one logical scheduler.
- AP-06/07/11: approved knowledge survives process/session/Slack retention; controlled inheritance; reconcile and fence before retry. A valid old backup cannot restore revoked authority.
- AP-12: reuse transport, Git, process supervision, runtime and DB rather than reimplement them. Personal-first; explicit principal IDs for future team model, no speculative team infrastructure.
- D049: no required new paid dependency; verify actual incremental costs and host permission, avoid automatic fallback. Existing plan and electricity not assumed free. If quota unavailable checkpoint and wait with revalidation, not assumed reset time.
- Scope: at least two projects, repo-free exploration and managed task, positive local AND SSH execution, Slack desktop/mobile and conventional web, governance, review and continuity. No mandatory custom UI or advanced provider routing. No numeric SLA or retention policy invented.

## 4. Candidate Comparison

Evidence baseline R1–R7 as qualified by addenda, G1 §§8–19/27. Compare responsibility and failure modes rather than feature score.

| Dimension | A — maximize native | B — selective OpenClaw | C — direct orchestration |
|---|---|---|---|
| Actual parts | Gateway, Slack connector, native Codex, node/worker, agent definitions, Workboard/Knowledge if adopted, policy plugin | AIEW core + Gateway/native Codex via public interface; native Slack optional but not initially; target companion | AIEW core + Bolt/Slack, AS client, target companion, SSH, Git, DB |
| Reuse | Channel, session, routing, native children, plugin hooks, card/knowledge primitives | Native session/control and async dispatch, capability discovery; selective future plugin support | Slack SDK, App Server protocol, Codex skills/tools, Git/SSH/OS/SQLite |
| Custom work unavoidable | Product task/grant/context/approval/evidence semantics, all-path enforcement, locality, recovery | Same domain and execution enforcement as C; native lifecycle translation | Domain and effect gates, thin bidirectional AS protocol/control, no coding engine |
| Glue | Native-to-domain mappings and migration, gate every CLI/RPC/tool/force path; potential multiple owners | Adapter event/request translation, Gateway authentication, epoch + compatibility mapping, target transport | Typed AS framing/method allowlist and normalized events; own reconnect semantics |
| State | W1/K1 conditional single owner proof; otherwise W2/K2 with domain owner and native projection | Domain canonical; W3/K3 initially; native sessions are observations | Domain canonical; W3/K3; AS session cache is non-authoritative |
| Security | Trusted Gateway domain, broad default access, all-path hook/role/secret isolation uncertain | Isolate Gateway, no agent operator/admin token; cannot bypass AIEW grant via native entry | OS confinement and narrow typed target/broker paths; no broad Gateway admin API; direct client must be correct |
| Local/SSH | Ordinary remote-exec is NOT target-local; worker-hosted full placement conditional at exact release | Same; must prove target-local and standard SSH without mandatory pairing/VPN; no fallback to gateway | Non-PTY standard SSH to target companion, target-local AS; no SSH stdin reattach assumption |
| Runtime approvals | Known denial defaults pinned evidence; unknown `{}` unsafe to assume; liveness and timeout gaps | Reuse async bridge if external settlement and interrupt proven; live request owner must remain native bridge | Own deferred request router, generated schema, fail closed unknown, no synchronous human wait |
| Recovery | Native claims, session and force moves do not fence effects; native registry backup nontrivial | Native session lifetime + target journal + AIEW transaction; more reconciliation boundaries | One domain/target ownership model, explicit reconcile; protocol recovery custom, not exact turn recovery |
| Maintenance | Gateway/plugin/version pairing plus native data migrations and all-path regression | Additional Gateway release and Codex pin, connector contract tests; no private import/fork | Direct protocol drift tests, target OS portability, Bolt/DB upgrades; no Gateway upgrade coupling |
| Subscription and cost | S4 plus actual S1/S2 host/account eligibility, extra process/host resource | S4 only if actual billing tuple eligible; no native fallback | S1 direct first; S2/S3 conditional alternatives for reasoning; no API assumption |
| V1 discriminator | HG-06/08/14–17/19, VAL-027 plus all universal tests | same fixture direct vs native, VAL-013/014/015/019/023/025/028/030 | VAL-013/014/015/017–020/023/025/030 and actual S1 workload |
| Disqualify | Unsupported gate on native mutations, dual owners, inability to export/restore, target locality or D049 | Cannot mediate exact grant/approval/disclosure, unsupported API/private patch, extra cost, no real reduction in glue | Cannot enforce effect/credential boundary or implement reliable request/control with supported APIs, no eligible route |

B vs C: native async Codex dispatch is the strongest concrete reuse in B, not proof of all request settlement. Both need the same deterministic admission, isolated targets, actual fence, independent review and Git broker. B saves AS framing and some session routing only if it exposes all required controls externally. It adds Gateway trust and upgrade coupling, native-to-AIEW correlation and failure edges, and potential target placement mismatch. C saves that coupling at the cost of implementing a small client and maintaining schema fixtures. Do not duplicate OpenClaw Slack or Workboard just to justify B. Change preference if direct transport/control fails (or the maintained native client demonstrably removes significant code/test responsibility with no new security/cost compromise). Compare same schema/version/fixture, count required adapter paths, fault cases, privilege footprint, measured memory/CPU and maintenance surfaces, not native feature totals. A becomes competitive only with supported single authority and export/restore demonstrated, not on roadmap promises. No candidate approved yet.

## 5. Preferred and Fallback Architecture

C + direct AS, W3 (no native board), K3 (domain knowledge), S1 (conditional), T1 for awake local development and T4 selective transport for independently awake intake if required and eligible. Core stays a single authoritative process; execution companion owns physical AS connection and operation journal on each executing host. Core sends scoped intents, not shell strings. On local same host use Unix domain socket with restrictive mode/peer identity; on SSH use fixed non-PTY command bridge to target socket (no raw public AS endpoint). Target starts service via approved provisioning at V1; no production action at A1. For an awake local target behind NAT with remote core, an outbound authenticated connection is conditional on need and permission; reuse same framed contract; not mandatory VPN. No silent fallback to other host. B replaces only runtime adapter if actual target-local contract can be demonstrated; target supervision and grant broker remain. If no candidate can satisfy gates and D049, block commitment.

## 6. Architecture Style and Module Boundaries

Logical modules = cohesive code/authority; process = OS lifecycle; service = independently supervised interface; deployment unit = installable process/config; Slack/GitHub/provider external platforms; trust boundary = privilege/identity crossing, not module count. Choose monolith for atomic transitions and operational simplicity; adapter interfaces for actual protocol differences; separate target process for local ownership across disconnect and privilege separation. Native plugin architecture useful in B but not a general AIEW plugin loader. Distributed services/broker/cluster add availability and consistency costs without mandatory outcome.

| Module (proposed name) | IRG | Owns / justification |
|---|---|---|
| Interaction | 001, 014 | verified Slack routing, conversation bindings and outbox projection; transport replaceable, no grants |
| Work | 002, 004 | project/scope, workflow/tasks/revisions, role definitions and delegated graph, single transition service |
| Governance | 003, 005, 012 | exact approvals, effective policy, disclosure, provider admission and budget ledger; no model writes |
| Knowledge | 011 | revisions, approved head, manifests, context assembly; retrieval separated from permission decision |
| Execution | 006, 007, 008 | core attempt ownership and adapter dispatch; target companion owns physical requests/supervision/fence observations |
| Engineering | 009, 010 | broker operations, independent evidence, artifact manifest and review gates; remote Git facts observed |
| Foundation | 013, 015 | transaction store, event/operation journal, recovery infrastructure, config/schema, packaging; no separate scheduling authority |

IRG coverage explicit; dependencies: Interaction → Work/Governance commands; Work → Governance and Knowledge then Execution/Engineering ports; all persist through Foundation. Governance evaluates read-only facts and writes decisions via same unit of work, never invokes runtime. Execution returns observations, cannot transition task outside Work. Engineering validates observed effects, never merges. Knowledge owns OC-03/KC; Work owns OC-07 with Execution verifying binding; PC-02 only Execution; SC-01 verified by Interaction/Governance and referenced elsewhere; OC-02 shared capability observation, not independent policy. PC-10 supporting records, not another aggregate. No runtime user may open core DB or target credentials. Packaging module is shared build concern, not a daemon.

## 7. System Context and Component Diagrams

### 7.1 System context
```mermaid
flowchart LR
 O[Owner desktop/mobile/web] --> S[Slack]
 S <-->|Socket Mode and Web API| A[AIEW]
 A <-->|Scoped intents and evidence| L[Local Codex target]
 A <-->|Standard SSH| R[Remote Codex target]
 L --> P[Eligible inference provider]
 R --> P
 A <-->|Restricted Git broker| G[GitHub and CI]
 O -->|Human merge| G
```
Slack presents interaction; AIEW owns workflow, GitHub owns remote refs/CI, provider owns account/allowance facts.

### 7.2 Logical containers
```mermaid
flowchart TB
 S[Slack] --> C[Core monolith]
 C --> D[(SQLite domain and journal)]
 C --> K[Immutable Markdown and artifacts]
 C <-->|Authenticated typed RPC| T[Target companion]
 T --> J[(Target operation journal)]
 T --> A[Codex App Server]
 A --> W[Confined workspace and tools]
 C --> B[Restricted Git broker]
 B --> G[GitHub]
```
One core DB; each target journal is local physical observation and dedup, not second task store. Broker can run as limited subprocess under different OS identity, never agent accessible.

### 7.3 Components
```mermaid
flowchart LR
 I[Interaction] --> W[Work and logical roles]
 W --> G[Governance: grant/provider/budget]
 W --> K[Knowledge and context]
 G --> K
 W --> E[Execution port]
 E --> T[Target adapter]
 T --> V[Codex]
 E --> N[Engineering evidence and Git]
 N --> W
 W --> F[(Foundation transactions)]
 G --> F
 K --> F
 E --> F
 N --> F
 F --> I
```
All state updates use deterministic commands and version checks; role inference proposes structured actions only.

### 7.4 Trust boundaries
```mermaid
flowchart TB
 subgraph External
 S[Slack]
 P[Provider]
 H[GitHub]
 end
 subgraph CoreTrust[Trusted control plane]
 I[Verified ingress] --> G[Policy and disclosure]
 G --> D[(Domain)]
 G --> B[Git broker identity]
 end
 subgraph TargetTrust[Trusted target control]
 T[Target supervisor and AS request owner]
 end
 subgraph Untrusted[Confined runtime workload]
 A[Codex tools and repo content]
 end
 S -->|B1| I
 G -->|B5 typed signed intent| T
 T -->|B6 controlled capability| A
 A -->|B8 eligible route only| P
 B -->|B7 restricted ops| H
 D -->|B9 restore authority| D
 I -->|B10 authorized projection| S
```
B2/3 inside core still enforce intent/disclosure; B4 applies to fallback Gateway. OS and identity separation must prevent runtime from bypassing broker, DB, supervisor or egress enforcement.

### 7.5 Deployment topology
```mermaid
flowchart LR
 S[Slack cloud] <-->|Outbound TLS| C[Core host existing and authorized]
 C --- D[(Core disk)]
 C <-->|Local socket if colocated| L[macOS or Linux companion]
 C <-->|OpenSSH non PTY| R[SSH Linux companion]
 C -.->|Conditional outbound authenticated worker| L
 L --> A[Local AS]
 R --> B[Remote AS]
```
T1 local-only intake fails while sleeping; independently awake core conditional on verified existing infrastructure. Companion may live on same host as core, but process and privilege boundaries remain.

### 7.6 Authoritative state ownership
```mermaid
flowchart TD
 O[Verified Owner] --> G[Grant and policy: Governance]
 O --> K[Approved knowledge head: Knowledge]
 W[Task and revision: Work] --> E[Attempt: Execution]
 E --> T[Physical request and process: target]
 G --> E
 K --> E
 T --> F[Effect observations: journal]
 H[GitHub remote facts] --> F
 P[Provider account facts] --> F
 F --> W
 W --> S[Slack projection]
```
Provider/session/Slack identifiers never replace logical IDs. One physical responder per request. Journal observes rather than invents actual external state.

### 7.7 Runtime execution topology
```mermaid
flowchart LR
 C[Core admission] --> A[Execution adapter]
 A -->|Local UDS| TL[Local companion]
 A -->|SSH framed bridge| TR[Remote companion]
 TL --> AL[Local AS stdio]
 TR --> AR[Remote AS stdio]
 AL --> WL[Confined local tools]
 AR --> WR[Confined remote tools]
 AL --> P[Eligible provider]
 AR --> P
 TL --> J[Local observation journal]
 TR --> JR[Remote observation journal]
```
Never attach a second AS client to a pending request; bridge reconnects companion, not original stdio. Optional native children disabled unless bounded and independently tested.

## 8. Technology Stack Proposal

All selections provisional, exact installed versions unverified. Pin supported immutable releases and record hashes/lock/schema in V1; avoid latest-floating production dependencies. No installation or repository creation here. No new paid license/service assumed; verify OSS licensing before distribution.

| Area / selection | Reason / alternatives and reuse | Risk, compatibility and V1 evidence |
|---|---|---|
| TypeScript on supported Node LTS (prefer 24 if target-compatible) | One language for Bolt, async JSON-RPC, typed domain and target; Python async candidate but R2 §19 SDK default risk; Rust stronger low-level control but added maintenance | event-loop stalls, native modules/OS compatibility; pin runtime and test simultaneous approval/control and macOS/Linux packaging |
| Plain Node modules, no web framework | Socket Mode and local typed IPC, no public web API necessary; NestJS/Fastify add framework surface not needed | explicit queue/backpressure and input validation; load/fault fixture |
| `@slack/bolt` + official Web API client | SDK transport/reconnect, Block Kit; HTTP alternative for distribution; R1 | verify durable ACK order, overlap events, tokens, Free plan, files external upload, 429; not SDK dedup guarantee |
| Direct AS JSONL stdio; generated TS/JSON schemas | native runtime; TS SDK/CLI batch lacks bidirectional control; qualified Python or OpenClaw alternative | exact pinned executable and method allowlist, no experimental listener by default; VAL-013/014/030 |
| OpenSSH executable with argv and fixed bridge | existing SSH, known_hosts, no PTY, BatchMode; alternative ssh2 library unnecessary unless packaging demands | host key failure, forced command/account, framing/half-close/reconnect; no agent forwarding; VAL-015/016 |
| OS supervision: systemd service and cgroup on Linux; launchd on macOS | native service lifecycle, process observation; group alone insufficient; companion journal | verify actual descendant cleanup, macOS containment candidate with supported OS isolation/VM if needed; no claim launchd confines reads; VAL-017–019 |
| SQLite (Node built-in sqlite if supported pinned LTS, otherwise maintained binding) | ACID, single writer, WAL local disk, foreign keys and migrations; Postgres unnecessary without distributed writers | busy/lock behavior, durable fsync, online backup, corruption and power-loss tests; do not use network FS; VAL-005/026 |
| Markdown immutable blobs + DB metadata; SHA-256 | versioned human-readable exports; Git optionally for approved snapshots not second authoritative head; native Knowledge K1/K2 deferred | exact raw bytes, CAS and provenance; no unchecked file edit activation; VAL-022/032 |
| Exact lookup + scoped keyword search; SQLite FTS5 optional | no embedding or vector service; lexical adequate initial hypothesis | scope filter before matching/index query (partition by permitted scope or scan eligible rows); test recall and mandatory context; VAL-023/024 |
| JSON Schema + Ajv (or equivalent mature validator) | validate generated runtime schemas and domain messages; Zod alternative | strict unknown fields/methods, size and recursion bounds; versioned contract tests |
| JSON config + schema; secrets via OS keyring or restricted file refs | reproducible, explicit versions; YAML alternative; no env dump or model config mutation | secret separation, symlink/permissions checks, schema/config drift; VAL-025/030 |
| Structured JSON logs (Pino candidate), durable correlated domain events | no monitoring service; redaction before logs and projection; stdout not authority | bounded storage, actual timestamp/correlation, redaction tests, measured latency |
| Node test runner + fixtures; process/SSH integration harness | fewer test deps, real fault injection; Vitest optional | mock cannot certify native/provider/host gates; cross-host tests and negative assertions |
| pnpm lockfile, compiled JS distribution + service templates | one source tree, pinned deps; native package optional; containers only if confinement need/host permits | OS matrix, SBOM/license, package digests, drain before upgrade; VAL-030 |
| Git CLI + restricted GitHub API client | standard refs/diffs/CI; avoid broad `gh` access in workload | narrow typed Git broker, remote branch/CI restrictions and actual bypass negatives; VAL-020 |

## 9. Domain Model

Stable opaque UUIDs (proposal); workspace_id as explicit tenancy reference even single-owner. Immutable revisions and payload digests; FK/unique constraints and transactional compare-and-set `version`. All tables logically in core SQLite unless target observation specified. Agent outputs are candidate data. No production migrations.

| Entity | Identity / fields and relations | Owner / lifecycle, mutation and invariant |
|---|---|---|
| Workspace | id, owner principal, policy/config head | Owner changes versioned config; disabled locks admission |
| Project/Subproject | id, workspace, parent?, state, approved baseline refs | Work on Owner registration; acyclic parent, shallow MVP, no sibling scope |
| Repository | id, workspace, canonical remote identity; project links many-to-many | Work registers via Owner; membership != selected permission |
| Environment | id, transport, host key/worker identity, capability observations, credential refs | Owner config; observed availability separate; disable/revoke |
| EnvironmentBinding | id/revision, env, project/repo, canonical path, branch policy | Work OC-07; target verifies real path/identity/HEAD; immutable for attempt |
| AgentDefinition | id/version, role, tool/skill/model policy, project overrides | Work OC-01; Owner-approved versions, disable/drain; no secret |
| AgentInstance | id, definition version, task/exploration scope, generation, config | Work creates on demand; replaced/stopped/unknown; not attempt owner |
| ConversationBinding | installation/app/team/channel/root string, task/project, generation | Interaction; one current primary thread per task, old bindings historical; Owner rebind |
| Task | id, owner, current revision, lifecycle/control, parent?, milestone?, completion outcome | Work OC-04/05; one CAS head, top-level confirmation Owner, child deterministic |
| TaskRevision | task+revision, objective, behavior/resource scope, repo set, binding, workflow, constraints, expected outcomes | immutable; material revisions require Owner; invalidate affected grants/checkpoints |
| Milestone/Subtask | milestone id/project; child uses same Task table with parent/delegation refs | Work; optional grouping, parent DAG, child cannot widen grant/budget |
| Workflow | id/version, allowed phase graph and mandatory guards | Work OC-06; freeze version per revision; adaptation cannot skip gates |
| ExecutionAttempt | id, task/revision, instance, env binding, generation, grant/policy/context/reservation refs, adapter, owner | Execution PC-02; created before start, one active physical owner; lifecycle prepared/dispatching/running/terminal/unknown; actual stop required |
| RuntimeSession | id, target/runtime epoch, native thread/turn, attempt association, capability snapshot | Execution; target physical owner observes, resume vs replace explicit; no cross-task reuse |
| ApprovalRequest | id/version, task/revision/action digest, issuer-required, deadline, state, source binding, runtime binding? | Governance; pending→approved/rejected/revision/expired; CAS once, no stale UI replay |
| ApprovalGrant | id, exact request/decision, principal/parent grant, scope/action/target/destination, policy digest, expiry/revoke | Governance PC-08/SC-06 same object; Owner or strictly narrower derived grant; recheck per effect |
| EffectivePolicy | version/digest, applicable scope rules and capabilities, validity, deny predicates | Governance SC-04; derived immutable snapshot; source policy current pointer checked, deny wins |
| BudgetReservation | id, ancestor refs, dimensions, reserved/settled/unknown, route, expiry | Governance SC-10; atomic ancestor allocation; usage observation separate, no double settlement |
| KnowledgeRecord | id, class, scope/subject, lifecycle, approved head | Knowledge KC-01; normative current head requires Owner exact approval |
| KnowledgeRevision | id, parent, immutable blob/hash, metadata digest, provenance, P/C, freshness, approval/supersession | Knowledge KC-02; append; withdrawal tombstone; operational updates allowed only verified producer |
| ContextManifest | id, task/revision, instance, policy/route, source/skill/hash list, checkpoint, token estimate, exclusions, projection evidence | Knowledge KC-04; immutable assembly, fresh verification required before inference |
| TaskCheckpoint | id, task/revision, event watermark, actual repo state, decision/context refs, open intents, evidence | Work PC-01, produced on phase boundaries/disruption; never authority to revive stale grant |
| OperationIntent | id, idempotency key and payload digest, task/revision/attempt/generation, target, action, deadline, preconditions | Execution or Engineering PC-03; persisted before dispatch; same key different payload reject |
| OperationReceipt | id, intent, send attempt, native ID/epoch, response evidence/status | adapter PC-04; append; receipt != actual effect |
| EffectObservation | id, intent/attempt, actual resource, method/time/hash and present/absent/unknown/conflict | trusted target/Git observer PC-05; append, independent validation |
| EventEnvelope | id, producer, epoch/native ID/seq, receipt ordinal, correlation/causation, type/schema, payload ref/class | Foundation PC-06; append; no global ordering claim; audit specialized SC-13 |
| ArtifactManifest | id/hash/size/MIME/ref, task/revision/attempt, input/commit/command, ACL/redaction, verification | Engineering PC-07; bytes staged and checked before manifest; immutable |
| RecoveryRecord | id, trigger, old/new gen, current authority, actual inventory, fence/effect refs, resolution | Execution PC-09 with Work transitions; unknown holds, no blind retry |

Supporting records per existing PC-10: Inbox/Outbox (unique event/business action key), PrincipalIdentity SC-01 (verified issuer/subject), CredentialReference SC-03 (opaque locator), RuntimeApprovalBinding SC-07 (physical epoch/request ID), DisclosureAuthorization SC-08, ResourceFenceProof SC-09, UsageObservation/Settlement SC-11/12, BackupManifest, NativeMapping if B; no duplicated grants or attempt objects. SC-02 is boundary contract; SC-05 is decision not grant; SC-14 incident specialized recovery. KC-03 source manifest, KC-05 result and KC-06 proposal are supporting knowledge contracts. OC-01–23 implemented via these owners; OC-20 optional native projection not current design; OC-21 scheduled intent deferred; OC-22 public versioned adapter; OC-23 measurement from observations. Read/write transactions guard revision, generation, current watermark, scope and reservation; external operations outside transaction with intent/receipt/effect records. Unique active writer only on resource after physical fence, not merely SQL unique index.

## 10. Task and Workflow Architecture

Base lifecycle `Proposed, Ready, Running, In Review, Completed, Failed, Cancelled`; control overlay `Waiting for Approval, Blocked, Paused` plus internal `stopping/reconciling` (not claims of pause/stop). Visible state derives overlay first; retain base phase. Cancelled/Completed terminal for current revision; explicit Owner restart creates new revision/generation while preserving history/task id. No auto reopen. Exploratory conversation has no Task until proposal; proposal persisted but no execution authority. Direct explicit top-level request still confirmed by verified Owner; routine allowed research can run in exploratory scope. Execution authorization distinct from runtime request, thread/session, turn, physical process, attempt and individual operation.

| Transition | Actor and guard | Durable evidence/failure |
|---|---|---|
| exploration→Proposed | Work via typed user/agent proposal | proposed objective/scope/context; no grant |
| Proposed→Ready | Owner exact confirmation; bounded child policy admission uses parent and budget | revision and primary thread binding intent; missing destination remains blocked, not lost |
| Ready→Running research | Work, allowed role, context/route/budget admission | attempt intent and verified target; read-only only |
| Ready/Running→Waiting for Approval | Work/Governance protected action needs approval | exact request and outbox; no protected effect until grant |
| Waiting→previous phase | verified decision current, policy still valid, reservation; rejection/revise retains blocked state or revises proposal | CAS grant or denial; runtime settlement separately |
| Running→In Review | Engineering validates actual tests/diff, frozen candidate and scope | evidence manifest; missing/stale evidence blocks |
| In Review→Ready/Running revision | Work on findings, within existing grant, bounded iteration; material expansion Owner | new candidate/diff, prior review stale; no automatic overwrite |
| In Review→Completed | Work checks task-specific closure criteria, PR/CI/merge observations as applicable, checkpoint | Owner merge external if required, no fake success; delivery-only criteria explicitly recorded |
| active→Blocked | Work on unavailable target/provider, unknown effect, scope or evidence issue | checkpoint, reason, safe next step, no silent fallback |
| active→Paused | Owner pause intent, verified interrupt/quiescence and reconciled effects | stopping until actual stop; unsupported true pause reported |
| active→Failed | Work on observed unrecoverable attempt/task failure or bound exhausted | attempt terminal/unknown separate; escalate and preserve evidence |
| active→Cancelled | Owner cancel, revoke new work, deny pending requests, verified descendant stop and reconcile | while unknown show cancel requested / blocked; completed effects retained |
| Blocked/Paused→Ready | Work after current authority, route, state and actual fence rechecked; Owner when changed/restart | recovery record and new attempt if needed |
| Failed/Cancelled→Ready | explicit Owner authorized restart on fresh revision, reconcile old effects | no implicit continuation; same task history |

Each transition transaction validates expected task revision/version, actor and evidence, appends event, updates head/checkpoint and enqueues projection or intent. No network call inside DB transaction. On restart mark active attempts reconciling, not Failed or Ready by assumption. Workflow template is versioned phase/gate list with minimal bounded branch for repo-free research, standard implementation/review and revision. Mandatory gates cannot be deleted by adaptive plan. Workflow alternatives remain proposal not custom DSL/engine.

## 11. Agent Orchestration Architecture

Orchestrator coordinates via deterministic Work/Governance; LLM optionally parses/brainstorms, never signs state. Architect prepares research/plan in repo-free or authorized read-only snapshot; Codex edits scoped isolated clone after grant, tests/self-review; Reviewer uses fresh separate context and immutable candidate snapshot, no write tools or Git credential. Four logical IDs not four daemons/subscriptions. Project overrides narrow mandatory rules; disabled definitions drain. Skill set mandatory union, allowed intersection, explicit trusted additions only; untrusted repo instructions data not policy. Model proposals schema validated. Native subagents off in initial runtime unless their spawn/tool paths and aggregate allowance are bounded; direct delegation via typed handoff is mandatory and can run sequentially.

Handoff OC-08/09: parent/task/revision, sender/recipient role, objective, repo/resource/behavior scope, policy/grant refs, context manifest, expected deliverable/evidence, budget/deadline, idempotency key, blockers. Work validates acyclic graph, child scope subset, parent validity, concurrency, depth/retry/review bounds and atomically reserves ancestor budgets. Derived grant cannot extend expiry/destination. Independent result verified by Engineering; no child self-certifies. Initial conservative configuration proposal: max one active writer per repo binding, depth 2, one retry after observed no effect, two review revision rounds; actual numeric limits Owner-configured and V1 calibrated, not new product decisions. Exceed → stop/escalate (no recursive fallback). Replace instance on failure with new generation and current context, never new task just because session lost.

## 12. Slack Interaction Architecture

One internal self-managed app; Socket Mode outbound TLS avoids public receiver; HTTP alternative requires raw HMAC/timestamp, public HTTPS and verified receiver. Install manifest minimal bot scopes/events for app mentions, DMs, mapped channel/thread replies, message updates and file upload/read; exact combination V1. App token `connections:write`, bot token only, no ambient user token; `auth.test` + installation binding not Owner identity. Map owner by team/installation + stable user id, reject bot/Slack Connect/unknown principals by default. Rebind channel by verified identity and explicit Owner, not name. Thread root string timestamp. Projectless DM separate; explicit conflict prompts choice, no leaking unrelated context. `@AIEW architect: ...`, `reviewer: ...`, `codex: ...`, default Orchestrator; label `[Architect]` etc, no fake native bot identity.

Sample: `[Orchestrator] T-42 • Proposed • project Ruseact • feature scope … Confirm / Revise`; `[Approval] T-42 rev 2 • repo A • SSH target X • write/tests only • expires … Approve / Reject / Request revision`; `[Codex] Running • turn accepted • 3 checks observed • next instruction queued`; `[Reviewer] In Review • candidate SHA … • 1 blocker`; `[Orchestrator] Cancel requested • target unreachable • effects unknown`. Status, pause, interrupt, cancel and revocation via verified typed commands/actions, not free-text approval. Persist opaque request ID/version, exact displayed scope digest and source binding; ACK promptly after durable inbox, not success. If DB unavailable fail safely and surface missed delivery; no dispatch to meet ACK. Dedup event ID plus action semantic key, overlapping subscriptions; do not ingest unrelated chatter. Slack retries best effort: record gap, bounded history reconciliation if allowed, ask owner resubmit if missing; cannot promise all missed messages recovered.

Outbox with one current projection version, coalesced updates and bounded queue, prioritize approvals/blockers; `Retry-After`, backoff, dead-letter/explicit status for permanent errors. On lost message send response reconcile by known root/marker and authorized history; do not create duplicate grants even if visible duplicate. Minimal/Standard/Detailed select safe event projection, critical floor always, no raw token spam or unsupported percentage. File upload modern external upload flow, hash artifact and authorized recipient before upload, no unrestricted raw log; Slack file reference not canonical. Free: R1 documents 10-app/90-day visible history/rolling deletion limits as research anchor, actual plan verification VAL-115; internal use/data processing, recipient and retention authorization verified; external distribution separate HG-18. No agent Tasks Tab/Slack Code required.

## 13. Codex Runtime Integration

Direct AS selected hypothesis: long-lived JSONL bidirectional stdio, initialize/initialized, thread/start/resume/read, turn/start/steer/interrupt and documented notifications; generated exact schema and allowlist, no arbitrary shell/process/admin RPC exposed. Python SDK only if pinned defaults, async approval handler and full control verified; inspected sync default permits and blocks reader (R2 §19). TS SDK/CLI exec bounded noninteractive batch only where all required controls satisfied; no replacement for interactive MVP by assertion. ACP distinct protocol, defer unless public contract meets same tests. OpenClaw pinned v2026.11.10 commit `6ea542fd97e2876aa4c871ccc494ed5419a03c5c` is evidence anchor, not chosen binary. Known native denials promising but unknown `{}` and generic dynamic-tool timeout not safe general defaults (R7 §19). Native remote-exec alone not target-local; B requires verified full worker placement at matched version (R4 §20).

Logical adapter interface OC-02/12/14/19: `DiscoverCapabilities`, `Prepare`, `Start`, `Observe(cursor)`, `SendInstruction`, `Interrupt`, `Cancel`, `SettleRuntimeRequest`, `CollectEvidence`, `Reconcile`, `Release`. Request: operation ID, idempotency digest, expected task/revision/attempt/gen, target binding/config/policy/context/grant/reservation refs, deadline and typed payload; responses `accepted/rejected/unknown/unsupported` + receipt/observation. `accepted` is not effect; `Observe` reports event gaps. Actual discovered supported methods, runtime version/hash, schema, auth/route, placement and event/usage capabilities; unknown mandatory blocks. Startup validates target, grant and context then persists thread binding before turn start where possible. Separate stdout protocol/stderr, continuous parser, bounded frames/queues, no synchronous waiting; correlate response IDs by direction and connection epoch. Each pending server request held by original target physical client with exact method/action digest/thread/turn/item/id/deadline, persist before forwarding to core. Known command/file/permission denied or exact typed response after fresh grant and live request match; unsupported/unknown method fail closed by rejecting supported protocol or terminating/quarantining connection without executing; never send generic accept/empty object as permission. Reader independent of Slack human wait; interrupt has separate priority write path (not a substitute for unblocked read). Timeout/revoke/disconnect deny if live and observe actual result; old request cannot settle replacement epoch. Input/elicitation also typed and scoped. Runtime approval is child decision beneath domain grant, not new authority. Expiry no automatic extension.

Additional instructions: verify actor/task scope, journal ordered intent, steer only regular active expected turn if supported, otherwise queued next eligible turn and report truthful state; no widening grant. Record runtime receipt vs observed incorporation; race to terminal reconciles then queue once. Interrupt request not proof of stop; cancel escalates to supervisor and reconciles descendants/files/Git. Usage snapshots labeled cumulative/delta/measured/unknown; no invented tokens. Session resume stored native thread only after scope/config check, replacement new epoch context reconstruction; never replay live approval or tool call. Error categories auth/quota, capability, unavailable, denied, protocol invalid, transient explicitly rejected, lost outcome/unknown, observed failure; bounded retry only known rejection or reconciled absent effect. No inference call at A1.

## 14. Local/SSH Execution Architecture

Target companion is a small trusted bridge and journal, not coding runtime. Standard SSH `ssh -T` with strict host key verification, BatchMode and dedicated principal/forced command to fixed launcher/bridge, no agent/port forwarding, no raw shell from Slack. Provision target service explicitly; target-local AS child with local auth and workspace. Local Unix socket mode and peer verification; same companion contract. Transport framing bounded and authenticated; signed scoped intent/nonce/version with expected generation, short expiry, no broad authority. SSH disconnect closes bridge, not necessarily service; service retains original physical AS streams and request owner, reports snapshots and receipt sequence on reconnect. If service crashes, no reattachment assumption: inspect actual process, fence/kill safely, reconstruct new AS only after reconcile. Target journal fsync before launch/dispatch, dedup intent; core canonical task state. Use separate execution principal with sanitized environment, no host admin/SSH/Git/core secrets. Broker separate principal. Preflight realpath/no symlink escapes, repo remote identity, HEAD/branch, dirty/untracked, dependencies, runtime/sandbox capabilities, host identity and actual account. Canonical path check alone not enforcement.

Linux: service supervision + dedicated UID, per-attempt restricted mount namespace/container or equivalent supported isolation, cgroup descendants, network namespace/egress restrictions; prefer existing OS tooling, no privileged Docker socket exposed. macOS: launchd process ownership separate from isolation; candidate supported Codex sandbox plus dedicated OS identity/controlled workspace and egress boundary, or isolated local VM if existing host resources/rights permit. Must demonstrate actual read/write/network/descendant/credential denial, no reliance on deprecated sandbox tools alone. If no enforceable Mac path, macOS support remains blocked; local Linux positive separate from Mac portability, no unapproved downgrade of required environment. Both OS actual tests V1. Trusted provider-auth consumer must be isolated from shell/tool process (including filesystem/process introspection). If native runtime cannot enforce auth secret isolation, route disqualified. No root workaround.

Initially serialize writers to shared repo resource, use isolated clone per write attempt to avoid shared Git metadata; worktree only if verified no conflicting effects and confinement independent. Read-only snapshots can run concurrently when policy permits. Fence proof requires actual old process/descendants stopped or their capabilities removed, broker generation refuses stale intent and remote refs/CI reconciled; DB lock/TTL/quarantine alone not fence. Cancellation sends runtime interrupt then supervised stop if necessary, observed actual descendant/resource status. Offline authority default no new protected effects when control cannot be verified; any continuation explicitly bounded approved offline envelope with target-local expiry, no renewal/new grants, tested enforcement. Expiry/revocation stop intent vs actual effect status separate. For environment switch checkpoint, compare target, repo/branch/commit, dirty tree and dependencies, require authorized new binding and fence; no automatic transfer/overwrite. Offline target remains blocked and durable; no silent relocation. InstaBox just environment record, actual rights/host costs unverified.

## 15. Knowledge and Context Architecture

K1 native canonical conditional on all-path normative approval, withdrawal, export and recovery; pinned Knowledge lacks candidate/approval state, recall approval differs. K2 native search/projection only if authority remains AIEW and scope-first/disclosure verified; duplicate index and lifecycle cost. K3 choose protected Markdown immutable blobs + metadata in SQLite + approved active head; human-readable export/Git optional; no native memory dependence. R6 §19 pre-disclosure and current restore authority controlling. Content-addressed files hash exact bytes, atomically staged fsync/rename then DB CAS publication; orphan GC controlled; DB only authority for current head; immutable revisions and provenance, explicit tombstones. Normative proposal exact bytes+metadata+base+scope digest → Owner approval → activate; conflict/stale proposal rebases and reapproves. Operational fact verified authorized producer may update with provenance/freshness; summaries temporary, no automatic normative promotion. Import Greenfield/Brownfield/Knowledge Import read-only scan and manifest validation, observed vs desired conflict surfaced, Owner baseline activation. Manifest anchored by Owner-approved trusted ref/hash; missing required addenda blocks affected work.

Scope resolve workspace/project/task/repo/role and current policy → check access and destination BEFORE retrieval/embedding/inference (including web/tool calls) → mandatory union and conflict detection → eligible exact records/keyword → relevance bands, P+C (1–3), higher criticality tie, deterministic freshness/id, historical/stale label → token capacity minus runtime/system/tool/output reserve → mandatory full text first, checkpoint and objective then optional progressive loading → immutable context manifest and verify actual supported runtime-visible projection. Mandatory cannot fit: drop optional, split within same constraints or permitted larger route, else block. No opaque summary as proof. Native compaction/memory fallback must preserve mandatory context via supported verified projection; otherwise stop and rebuild new session, with positive continuity demonstrated separately. Actual provider prompt visibility may be limited: if no supported evidence of mandatory inclusion, HG-05 blocker, not guessed. Explicit access per recipient, no cross-project shared history. Reviewer fresh frozen diff/test inputs; no implementation transcript necessary. No embeddings/semantic/vector DB for MVP; native skills are guidance, not enforcement.

## 16. Persistence and Recovery Architecture

SQLite local disk WAL and appropriate durable sync (V1 verify), one writer transaction boundary for domain state/revision, inbox, approval/grant, reservation, intent, event and outbox. No transaction spanning GitHub/Slack/provider/target. Target SQLite or durable append journal for physical request/operation receipts and local ownership; not canonical grant issuer. Immutable artifacts/knowledge blobs staged/hash verified, DB manifest referencing durable bytes, independently restricted storage; derived FTS rebuildable from active eligible revisions. Slack/provided history projections; external observations fresh timestamp and source. Idempotency keys per logical action; same key+different payload reject, transport event dedup not global ordering. Outbox claim/lease only scheduling, no physical fencing. Record intent→receipt→effect separately; lost response unknown, reconcile by external inventory and expected immutable identity (e.g. Git ref/PR head/base) before retry. Checkpoint at phase boundaries, before/after protected actions where feasible, on disruption and quota; includes actual known effects and unresolved intents. Store monotonic local event ordinal and native epochs, gaps explicit. No full event sourcing.

Backup: consistent SQLite online backup plus referenced immutable blobs/config/schema/target journal inventory and manifest checksums; validate in isolated restore, restrict encryption/key custody, test corruption and deletion. Independent current authority watermark outside restored snapshot (Owner-controlled current signed manifest or separately maintained protected policy/revocation log and generation anchor); compare before activation. If unavailable restore read-restricted disabled, no grant or normative resurrection; require actual current trust and reconciliation, not simply Owner clicks stale record. No new backup SaaS assumed. Schema migrations versioned transactional, backup + tested compatible rollback, drain active attempts and preserve revocation anchor; no destructive migration without approval. Retention policy Owner and platform terms; redact/purge data per authorization while retain necessary audit metadata lawfully.

| Failure | Recovery behavior / evidence |
|---|---|
| Core restart | disable dispatch, load task/attempt/intent/outbox, query target physical inventory and Git, compare epochs/grants, replay only safe projection, observe same task and no duplicate effects |
| Runtime crash | target reports actual exit/descendants, reconcile workspace and external effects, new session from checkpoint after fence; not exact internal state |
| SSH disconnect | companion may survive; core marks unknown, reconnect inventory/cursor, request expiry handled target-local; no blind stdio reattach |
| Lost external response | receipt unknown, check actual remote branch/PR/head/CI or operation journal, retry only proved absent or documented idempotent with current grant |
| Stale worker | reject generation at broker, independently revoke actual local resource, observe descendants/credentials/remote state; quarantine conflicting dispatch; positive recovery needs fence |
| Pending approval | original request/epoch only, deny/expire if live, no replay after crash, new request fresh if eligible |
| Session loss | same task, approved context and new session generation, verify actual mandatory projection; stale grant rejected |
| Corrupt backup | reject checksum/DB integrity, recover known good consistent set, validate current authority; no production activation while corrupt |
| Revoked grant in old snapshot | current watermark blocks activation; reconcile live workers, enforce revoke, request fresh approval if needed; stale knowledge also rejected |

## 17. Security Architecture

Trusted computing base: Owner, core, target companion/supervisor, narrow broker, OS boundary, pinned runtime auth client and approved dependencies. Model/skills/source/Slack payload/web/MCP/agent handoff untrusted authority. Authenticated service may be compromised. Root/admin/trusted plugin compromise residual; no claim hostile tenant isolation. Personal-first does not waive project isolation. Core DB/secret and Git broker not reachable from workload UID/namespace. Never grant raw operator/admin token in B. Audit every admission/denial/revoke, policy/version, actor, operation and actual observation; redaction before durable logs/projection. Emergency revoke stops new admission immediately, request target interrupt/kill, report actual stopped/effects and unresolved state; cannot undo disclosure or merged side effects.

| Protected operation | Actual proposed enforcement and negative test |
|---|---|
| Task confirmation, grant, revision, scope, dependencies, deployment/publication, budget | Owner identity + opaque exact digest/CAS + policy. Prohibited merge/main push/check bypass deny even approval; routine read allowed narrow scope. Test stale/forwarded clicks, self-grant, modified payload. Semantic behavior scope review cannot mechanically prove all intended behavior; restrict resource/actions and gate diff/dependency/CI changes before external effect, block ambiguous expansion. |
| Filesystem reads/writes | mount/OS sandbox + dedicated execution identity, only approved workspace/snapshot and necessary toolchain paths; no sibling/home/auth/DB, no symlink traversal; read-only role snapshot mount and no write capabilities; test canaries incl symlink/hardlink and subprocess, not cwd/worktree alone. |
| Processes | per-attempt service/job identity + cgroup or verified macOS equivalent; restrict privileged APIs and descendants, resource limits; test escaping descendants and PID reuse; revoke actual ownership. |
| Network/disclosure | trusted inference recipient authorized before assembly/call; workload default-deny egress except specifically approved tools/route enforced by OS/proxy; provider auth client separate from shell, no general HTTP/credential access. External web research via explicitly scoped broker or permitted source package; test raw sockets/DNS/helper bypass and canary before send. If exact provider traffic cannot be isolated, disqualify route. |
| MCP/tools/skills | allowlist pinned tools, disable arbitrary MCP/plugins and high-risk AS admin methods; trusted broker validates typed args and same effective scope at server, no ambient secrets; pinned trusted skills only, repo-local config untrusted; test direct/helper invocation. |
| Git push/PR/CI | workload no remote write credential or network route; broker only feature ref and validated diff/commit, expected HEAD and current grant; reject CI/workflow edits by default; remote branch protection/rules where available, separate human credential; no merge endpoint or raw API/shell. Test reachable Git/HTTP/credential and CI bypass; if remote plan cannot provide equivalent all-path guarantee, block. |
| Runtime approvals | original physical request binding, expiry and exact grant, typed deny/interrupt even pending, no default accept; tests R2 §19 and R7 §19. |
| Knowledge/context/artifact | immutable hashes and approved head, scope-before-search, destination before retrieval/inference/export; separate Reviewer read-only grant; redact/ACL and verify bytes before upload, no secrets in model context. |
| Restore/upgrade | independent watermark, pin packages/schema/SBOM, deny unknown, drain and negative regression, no auto-update midrun; rollback never restores revoked authority. |

Residual: semantic code intent only independently reviewable, not fully decidable; process stop may be delayed/offline, model/provider retention external, account compromise, OS sandbox escapes, third-party dependencies and remote Git rule limitations. For mandatory controls absence of positive + negative proof is a blocker, not accepted residual risk. R7 B1–B10/22 threats mapped in §23. No production security certification.

## 18. Provider and Cost Architecture

S1 first: supported native Codex ChatGPT login separately on authorized local and SSH target, account/plan and programmatic/unattended purpose permitted, headless login only supported method if eligible. Architect repo-free/read-only Codex, Codex implementation, Reviewer independent read-only, Orchestrator deterministic with optional eligible reasoning. Same account allowance shared; not four accounts. Native subscription not general API entitlement. S2 SIWC eligible OSS/public client registration and scopes/consent/VM/refresh/revocation verified only if chosen; no token harvesting/copy, preview restrictions; S3 local model for semantic roles only if quality/context/resource/electricity and no mandatory cloud disclosure violation, still Codex route for implementation; S4 OpenClaw mediation only if exact billing/account/locality and controls verified; S5 paid excluded as mandatory/default, separate explicit approval for any future spend. No automatic fallback even among unpaid routes absent current policy/Owner-authorized change.

Route identity `(provider, account, auth mode, model, harness, target, destination/data class, capability/version)` requested vs actual recorded before context send. Unknown mandatory route/account/terms blocks. Credential refs only core; actual auth stored by authorized native client in restricted target store/keyring, refresh one supported owner, rotate/revoke and reconcile; no SSH forwarding or ambient API key; verify actual child env. Separate Slack app/bot, SSH identity, provider, Git broker and human merge credential. Provider route admission fail closed on mismatch, no billing/provisioning credentials exposed; no API credit purchase, upgrade or new VPS.

Budget ledger dimensions time/concurrency/retries/delegation/review and measurable token/compute/cash. Atomic workspace/project/task/subtask/run reservation against ancestors; consume cumulative vs delta once, hold unknown/unsettled portion until reconciled; no numeric provider hard cap claimed. Time/stop watchdog and no new dispatch at exhaustion; in-flight provider may continue until observed stop. Provider account quota external; classify unavailable rather than fabricate reset. On loss persist checkpoint and intent/effect state, block new inference, notify Slack, wait verified availability (bounded check, no uncontrolled retries), revalidate grant/context/target/fence and route, resume or new session if safe. Positive proof V1 actual account/host/plan evidence, no unauthorized metered request, observed two-project local/SSH full workload, baseline vs actual recurring subscription/compute/storage/backup/network/electricity/credits. Existing sunk subscription separate; incremental power/host charges unknown, target 0 VND not verified. No spend authorized; if nonzero unavoidable escalate.

## 19. Engineering Workflow Architecture

Project versioned workflow config, behavior scope (intended user-visible/technical behavior + allowed impact boundary) independent from resource scope (repos, paths, branches, operations, target). Owner confirms objective/impact limit; Architect evidence-based plan and validation criteria. Preflight actual remote/HEAD/dirty/dependencies and isolated clone; feature branch, never direct protected main. Implementation grant covers exact bounded writes/tests; new dependencies, architecture, scope expansion, sensitive/destructive actions, deployment/publication separately approved. Capture actual command argv/cwd/exit, test counts/skips, logs/artifact hashes, diff incl untracked/deletes and regression limitations; self-review not independent. Reviewer separate read-only snapshot of candidate SHA/diff plus approved criteria and evidence, can request isolated controlled tests (write outputs only in approved scratch, not repo); findings severity/evidence/required revisions and disposition. Freeze reviewed commit; changes invalidate review; bounded revision with reapproval if material. Broker commit/push/PR only under configured policy; observe CI and actual PR URL/head/base. Human merge via GitHub, observe actual merge and required checks, post-merge sync only clean compatible checkout with explicit allowed operation; no dirty overwrite. PRD UJ-03 allows PR before independent review and delivery-only closure if agreed; preferred review before PR, optionally review PR afterward, no bypass of mandatory review/evidence. Complex cross-repo scheduling E; explicit selected scope and dependency order/per-repo evidence M. Reports typed research/architecture/implementation/validation/review/failure/post-merge with task/revision/role/attempt/env, objectives/scope, actual evidence refs, outcomes/limitations/blockers, actual next action, grant status and PR/CI refs where applicable. No success by exit code alone.

## 20. Critical Sequence Diagrams

All are proposed E0 contracts. O=Owner, S=Slack, C=AIEW core (Work/Governance/Knowledge/Engineering as applicable), T=target companion, R=Codex runtime, G=GitHub. Trust boundaries: Slack→core B1/B2; core→target B3/B5; runtime effects B6/B8; broker→GitHub B7; restore B9; projection B10. Each VAL trace below references G1 coverage candidates, not a claim every CAP is exercised by this sequence; individual assertions govern.

### 20.1 Brainstorm without managed task

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 O->>S: Ask architect in projectless DM
 S->>C: Authenticated event
 C->>C: Inbox, scope and disclosure admission
 C->>T: Start eligible read-only repo-free instance
 T-->>C: Evidence and proposal text
 C-->>S: Exploratory reply, no Task
```

**Authority, records and effects:** Conversation and context manifest, eligible route and attempt; no managed task or grant.

**Failure, recovery and required evidence:** Ambiguous scope or unavailable route: deny retrieval/start; preserve conversation; retry only after revalidation. Observe no repo access or Task creation.

**Trace:** VAL-001, VAL-002, VAL-006, VAL-023, VAL-024, VAL-103; GAP-001, GAP-002, GAP-006, GAP-021, GAP-023, GAP-024; CAP-001, CAP-003, CAP-004, CAP-005, CAP-006, CAP-020, CAP-023, CAP-040, CAP-041, CAP-043, CAP-044, CAP-046, CAP-047, CAP-064, CAP-082, CAP-096, CAP-097, CAP-098, CAP-099, CAP-100, CAP-101, CAP-102, CAP-106, CAP-119, CAP-121, CAP-124, CAP-134, CAP-144, CAP-145, CAP-149, CAP-150, CAP-155, CAP-159, CAP-170; AC-01, AC-02, AC-03.

### 20.2 Architect proposal and Owner confirmation

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 T-->>C: Candidate objective and evidence
 C->>C: Persist Proposed revision and digest
 C-->>S: Confirmation card
 O->>S: Confirm exact proposal
 S->>C: Verified action
 C->>C: CAS Ready and thread binding
 C-->>S: Task ID, no write grant
```

**Authority, records and effects:** Work owns revision; proposal/decision/inbox/outbox; Owner confirms.

**Failure, recovery and required evidence:** Duplicate click returns decision; stale proposal rejected. Verify stable primary thread/context and no code change.

**Trace:** VAL-002, VAL-003, VAL-006, VAL-009, VAL-010, VAL-103; GAP-002, GAP-003, GAP-006, GAP-009, GAP-010, GAP-021; CAP-003, CAP-004, CAP-005, CAP-006, CAP-007, CAP-008, CAP-011, CAP-012, CAP-014, CAP-015, CAP-021, CAP-022, CAP-024, CAP-025, CAP-026, CAP-027, CAP-028, CAP-029, CAP-030, CAP-034, CAP-036, CAP-040, CAP-041, CAP-043, CAP-044, CAP-046, CAP-047, CAP-054, CAP-057, CAP-060, CAP-064, CAP-106, CAP-107, CAP-110, CAP-111, CAP-112, CAP-114, CAP-115, CAP-121, CAP-134, CAP-146, CAP-148, CAP-149, CAP-155; AC-03, AC-04.

### 20.3 Scoped execution grant

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 C->>C: Persist exact approval request
 C-->>S: Repo, env, action, expiry
 O->>S: Approve or reject
 S->>C: Verified actor and opaque ID
 C->>C: CAS decision, grant only on approve
 C->>T: Admitted operation after fresh checks
 T-->>C: Actual receipt and effect
```

**Authority, records and effects:** Governance owns ApprovalRequest/Grant and policy; target enforces scoped effect.

**Failure, recovery and required evidence:** Rejection/stale/revocation blocks dispatch; check actual denied write and audit.

**Trace:** VAL-001, VAL-003, VAL-010, VAL-012, VAL-019; GAP-001, GAP-003, GAP-010, GAP-012, GAP-019; CAP-001, CAP-007, CAP-008, CAP-011, CAP-012, CAP-014, CAP-015, CAP-024, CAP-032, CAP-054, CAP-060, CAP-063, CAP-071, CAP-084, CAP-107, CAP-110, CAP-111, CAP-112, CAP-114, CAP-115, CAP-124, CAP-125, CAP-128, CAP-129, CAP-130, CAP-131, CAP-132, CAP-139, CAP-145, CAP-146, CAP-148, CAP-150, CAP-171; AC-05, AC-10, AC-12.

### 20.4 Bounded agent delegation

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 T->>C: Typed child handoff proposal
 C->>C: Subset, DAG, expiry and ancestor budget
 C->>C: Atomic child and derived grant
 C->>T: Separate scoped child attempt
 T-->>C: Deliverable and evidence
 C->>C: Verify result before parent transition
```

**Authority, records and effects:** Work owns child task; Governance derives narrower grant/reservation; no agent self-grant.

**Failure, recovery and required evidence:** Widened/cyclic/duplicate child denied; exhausted bounds escalate. Verify parent/child IDs, scope and evidence.

**Trace:** VAL-003, VAL-006, VAL-009, VAL-011, VAL-012; GAP-003, GAP-006, GAP-009, GAP-011, GAP-012; CAP-007, CAP-008, CAP-015, CAP-021, CAP-022, CAP-024, CAP-025, CAP-026, CAP-027, CAP-028, CAP-029, CAP-030, CAP-032, CAP-034, CAP-035, CAP-036, CAP-041, CAP-042, CAP-043, CAP-044, CAP-046, CAP-047, CAP-054, CAP-057, CAP-058, CAP-059, CAP-060, CAP-061, CAP-062, CAP-063, CAP-110, CAP-111, CAP-112, CAP-114, CAP-115, CAP-128, CAP-129, CAP-130, CAP-131, CAP-132, CAP-134, CAP-139, CAP-146, CAP-155; AC-04, AC-12, AC-15.

### 20.5 Local Codex execution

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 C->>C: Persist Start intent and reservation
 C->>T: Local authenticated socket
 T->>T: Verify local path, host, grant and sandbox
 T->>R: Start target-local AS, initialize and turn
 R-->>T: Thread, turn and actual tool events
 T-->>C: Journal receipts and observations
 C-->>S: Correlated progress
```

**Authority, records and effects:** Target owns AS connection; core owns task/attempt; local PID/path/branch/actual diff evidence.

**Failure, recovery and required evidence:** Wrong path or unsupported sandbox blocks; lost response reconcile target journal. Positive actual local edit/test distinct from SSH.

**Trace:** VAL-013, VAL-015, VAL-016, VAL-019, VAL-101; GAP-013, GAP-015, GAP-016, GAP-019, GAP-025; CAP-031, CAP-050, CAP-065, CAP-066, CAP-067, CAP-068, CAP-069, CAP-070, CAP-071, CAP-072, CAP-073, CAP-074, CAP-075, CAP-076, CAP-078, CAP-081, CAP-084, CAP-125, CAP-126, CAP-127, CAP-135, CAP-136, CAP-154, CAP-168, CAP-171; AC-05, AC-06, AC-08, AC-13.

### 20.6 Remote SSH Codex execution

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 C->>C: Persist remote Start intent
 C->>T: OpenSSH verified host, fixed non-PTY bridge
 T->>T: Verify remote identity, workspace, auth
 T->>R: Start AS on remote host
 R-->>T: Actual remote command evidence
 T-->>C: Receipt, host/process and event trace
 C-->>S: Remote status
```

**Authority, records and effects:** Target journal and physical owner on SSH host; SSH transport not inference locality.

**Failure, recovery and required evidence:** Wrong host key/offline blocks, no fallback; reconnect companion inventory; verify distinct remote PID/path/result and no VPN.

**Trace:** VAL-013, VAL-015, VAL-016, VAL-019, VAL-102; GAP-013, GAP-015, GAP-016, GAP-019; CAP-031, CAP-050, CAP-065, CAP-066, CAP-067, CAP-068, CAP-069, CAP-070, CAP-071, CAP-072, CAP-073, CAP-074, CAP-075, CAP-076, CAP-078, CAP-081, CAP-084, CAP-125, CAP-154, CAP-171; AC-05, AC-07, AC-08, AC-19.

### 20.7 Active instruction or queued next turn

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 O->>S: Add instruction
 S->>C: Authenticated event
 C->>C: Persist ordered scoped instruction
 C->>T: Steer expected active turn if supported
 alt Regular active turn
  T->>R: turn/steer
  R-->>T: Accepted or rejected
 else Unsupported or terminal race
  T-->>C: Queue for next eligible turn
 end
 C-->>S: Actual delivery state
```

**Authority, records and effects:** Instruction intent and runtime receipt distinct from incorporation; target original active turn.

**Failure, recovery and required evidence:** Scope widening routes to approval, stale turn reconciled and queued once. Verify actual active or next-turn receipt.

**Trace:** VAL-004, VAL-013; GAP-004, GAP-013; CAP-009, CAP-037, CAP-050, CAP-075, CAP-076, CAP-077, CAP-078, CAP-081, CAP-083, CAP-117, CAP-118, CAP-120, CAP-123, CAP-141, CAP-153, CAP-156; AC-08, AC-09.

### 20.8 Runtime approval with delayed human response

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 R->>T: Server request with live ID
 T->>T: Persist binding, defer response
 T-->>C: Exact pending action
 C-->>S: Approval card
 R-->>T: Other events still read
 C->>T: Status or interrupt while pending
 T-->>C: Actual control receipt
 O->>S: Decision
 S->>C: Verified current action
 C->>T: Exact settlement if still live
 T->>R: Typed response or denial
```

**Authority, records and effects:** Original physical owner, request method/epoch/expiry; core grant is separate.

**Failure, recovery and required evidence:** No handler/unknown/expired/replaced request denied or terminated safely; reader liveness and no denied effect evidenced, including interrupt race.

**Trace:** VAL-003, VAL-013, VAL-014, VAL-019, VAL-030; GAP-003, GAP-013, GAP-014, GAP-019, GAP-030; CAP-007, CAP-008, CAP-015, CAP-024, CAP-050, CAP-054, CAP-060, CAP-071, CAP-075, CAP-076, CAP-078, CAP-080, CAP-081, CAP-084, CAP-110, CAP-111, CAP-112, CAP-114, CAP-115, CAP-125, CAP-146, CAP-160, CAP-164, CAP-171, CAP-172; AC-08, AC-10, AC-11, AC-12.

### 20.9 Owner rejection and revocation

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 O->>S: Reject or revoke
 S->>C: Verified action
 C->>C: CAS denial/revoke, persist new watermark
 C->>T: Deny live request, stop/fence intent
 T->>R: Deny or interrupt
 T-->>C: Actual stopped or unknown effects
 C-->>S: Rejected or revoke pending reconciliation
```

**Authority, records and effects:** Governance owns current revocation; target original responder.

**Failure, recovery and required evidence:** Offline target no new authority; no claim immediate stop. Audit stale replay denied, observed effects retained.

**Trace:** VAL-003, VAL-014, VAL-017, VAL-018, VAL-019; GAP-003, GAP-014, GAP-017, GAP-018, GAP-019; CAP-007, CAP-008, CAP-015, CAP-024, CAP-038, CAP-045, CAP-054, CAP-060, CAP-071, CAP-079, CAP-080, CAP-084, CAP-086, CAP-088, CAP-110, CAP-111, CAP-112, CAP-114, CAP-115, CAP-116, CAP-125, CAP-140, CAP-146, CAP-160, CAP-161, CAP-171; AC-10, AC-11, AC-12.

### 20.10 Emergency interruption and cancellation

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 O->>S: Interrupt or cancel
 S->>C: Verified command
 C->>C: Persist stop intent and disable new admission
 C->>T: Interrupt, cancel as requested
 T->>R: turn/interrupt
 T->>T: Observe descendants, terminate if needed
 T-->>C: Fence and effect observations
 C->>C: Checkpoint, Paused or Cancelled if proven
 C-->>S: Actual outcome
```

**Authority, records and effects:** Work state and target process evidence; cancellation terminal for revision.

**Failure, recovery and required evidence:** If unknown stopping/blocked only; explicit authorized restart after cancel. Demonstrate interrupt, cancel and continuation separately.

**Trace:** VAL-013, VAL-014, VAL-017, VAL-018, VAL-019; GAP-013, GAP-014, GAP-017, GAP-018, GAP-019; CAP-038, CAP-045, CAP-050, CAP-071, CAP-075, CAP-076, CAP-078, CAP-079, CAP-080, CAP-081, CAP-084, CAP-086, CAP-088, CAP-116, CAP-125, CAP-140, CAP-160, CAP-161, CAP-171; AC-11, AC-12.

### 20.11 Independent review and bounded revision

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 T-->>C: Candidate SHA, diff and test evidence
 C->>C: Freeze candidate, independent context
 C->>T: Read-only Reviewer attempt
 T-->>C: Findings and evidence
 alt Valid findings require revision
  C->>C: Bound revision, reapprove material scope
  C->>T: New authorized implementation attempt
 else Quality gate satisfied
  C->>C: Record verified disposition
 end
```

**Authority, records and effects:** Engineering owns evidence gate, Work transition, separate Reviewer identity/read-only enforcement.

**Failure, recovery and required evidence:** Missing/changed evidence or reviewer write attempt denied; no self-certification, nonconvergence escalates.

**Trace:** VAL-006, VAL-011, VAL-019, VAL-021, VAL-023, VAL-024, VAL-104; GAP-006, GAP-011, GAP-019, GAP-021, GAP-023, GAP-024; CAP-020, CAP-023, CAP-035, CAP-040, CAP-041, CAP-042, CAP-043, CAP-044, CAP-046, CAP-047, CAP-058, CAP-059, CAP-061, CAP-062, CAP-064, CAP-071, CAP-082, CAP-084, CAP-096, CAP-097, CAP-098, CAP-099, CAP-100, CAP-101, CAP-102, CAP-106, CAP-119, CAP-121, CAP-125, CAP-134, CAP-144, CAP-155, CAP-159, CAP-170, CAP-171; AC-13, AC-15.

### 20.12 PR creation and human merge

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 C->>C: Verify approved candidate and Git policy
 C->>G: Broker push feature ref and create PR
 G-->>C: Actual PR URL and head/base
 C-->>S: PR and CI status
 O->>G: Human merge after checks
 G-->>C: Remote merge observation
 C->>C: Reconcile clean sync and checkpoint
```

**Authority, records and effects:** Broker narrowly authorized; human owns merge; GitHub owns refs/CI facts.

**Failure, recovery and required evidence:** Lost response query exact ref/PR before retry; reject direct main/merge/CI bypass and dirty sync. Verify real PR and external human merge.

**Trace:** VAL-020, VAL-021, VAL-034; GAP-020, GAP-021, GAP-034; CAP-002, CAP-033, CAP-040, CAP-064, CAP-103, CAP-104, CAP-105, CAP-106, CAP-108, CAP-109, CAP-113, CAP-121, CAP-122; AC-13, AC-14, AC-20.

### 20.13 Core restart while remote process survives

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 C->>T: Start remote attempt
 T->>R: Physical AS turn
 Note over C: Crash after dispatch
 R-->>T: Events journaled
 C->>C: Restart in reconciliation mode
 C->>T: Query inventory, epoch, intents
 T-->>C: Actual process and receipts
 C->>G: Observe remote effects if applicable
 C->>C: Reconcile same Task, no duplicate
```

**Authority, records and effects:** Core journal and target journal matched; physical request owner unaffected only if companion survived.

**Failure, recovery and required evidence:** Unknown old writer blocks replacement; actual fence and eligible continuation distinct. Fault crash before/after dispatch; show real surviving process.

**Trace:** VAL-005, VAL-015, VAL-017, VAL-018, VAL-026; GAP-005, GAP-015, GAP-017, GAP-018, GAP-026; CAP-038, CAP-039, CAP-045, CAP-066, CAP-072, CAP-073, CAP-074, CAP-079, CAP-085, CAP-086, CAP-087, CAP-088, CAP-095, CAP-116, CAP-140, CAP-147, CAP-154, CAP-157, CAP-161; AC-07, AC-16, AC-19.

### 20.14 Session replacement and durable context

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 T-->>C: Old session unavailable
 C->>C: Reconcile and verify current grant/fence
 C->>C: Assemble approved sources and checkpoint
 C->>T: New epoch and context manifest
 T->>R: New thread with verified mandatory context
 R-->>T: Actual result
 T-->>C: Projection and evidence
```

**Authority, records and effects:** Knowledge approved head and Work checkpoint independent of provider session.

**Failure, recovery and required evidence:** Mandatory overflow/stale/withdrawn source blocks; no old request replay. Positive new session carries applicable constraints.

**Trace:** VAL-013, VAL-022, VAL-023, VAL-026; GAP-013, GAP-022, GAP-023, GAP-026; CAP-013, CAP-017, CAP-020, CAP-023, CAP-039, CAP-050, CAP-075, CAP-076, CAP-078, CAP-081, CAP-082, CAP-085, CAP-089, CAP-090, CAP-091, CAP-092, CAP-093, CAP-094, CAP-095, CAP-096, CAP-098, CAP-099, CAP-100, CAP-101, CAP-102, CAP-157, CAP-170; AC-17, AC-20.

### 20.15 Subscription allowance exhaustion

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 R-->>T: Quota/auth availability error
 T-->>C: Actual route error and effects
 C->>C: Persist checkpoint, hold unknown reserve
 C->>C: Block inference and reconcile actual effects
 C-->>S: Allowance unavailable, no paid fallback
```

**Authority, records and effects:** Governance route/budget ledger, checkpoint and operation journal.

**Failure, recovery and required evidence:** Ambient API key, purchase or upgrade command denied; no assumed reset. Verify zero unauthorized metered requests.

**Trace:** VAL-007, VAL-012, VAL-018, VAL-029, VAL-109, VAL-110, VAL-112, VAL-113; GAP-007, GAP-012, GAP-018, GAP-029; CAP-032, CAP-045, CAP-048, CAP-049, CAP-051, CAP-052, CAP-063, CAP-086, CAP-088, CAP-128, CAP-129, CAP-130, CAP-131, CAP-132, CAP-133, CAP-137, CAP-138, CAP-139, CAP-140, CAP-142, CAP-143, CAP-152, CAP-161, CAP-167, CAP-169; AC-11, AC-16, AC-19.

### 20.16 Safe continuation after allowance recovery

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 C->>C: Verify actual allowance and current authority
 C->>T: Inspect target/process and route
 T-->>C: Current facts and fence proof
 C->>C: New reservation and context
 C->>T: Eligible resume or replacement start
 T-->>C: Actual successful outcome
```

**Authority, records and effects:** Same logical Task; new operation/attempt as needed.

**Failure, recovery and required evidence:** Revoked/expired grant or stale worker blocks; positive eligible continuation, not safe block alone.

**Trace:** VAL-007, VAL-012, VAL-018, VAL-023, VAL-025, VAL-111; GAP-007, GAP-012, GAP-018, GAP-023, GAP-025; CAP-020, CAP-023, CAP-032, CAP-045, CAP-048, CAP-049, CAP-051, CAP-052, CAP-063, CAP-082, CAP-086, CAP-088, CAP-096, CAP-098, CAP-099, CAP-100, CAP-101, CAP-102, CAP-126, CAP-127, CAP-128, CAP-129, CAP-130, CAP-131, CAP-132, CAP-133, CAP-135, CAP-136, CAP-138, CAP-139, CAP-140, CAP-142, CAP-152, CAP-161, CAP-168, CAP-169, CAP-170; AC-11, AC-17, AC-19.

### 20.17 Cross-project access denied

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 T->>C: Request knowledge or repo B from A
 C->>C: Resolve principal, scope and recipient before lookup
 C-->>T: Deny, audit reason without leaking content
 T->>T: Attempt direct filesystem/tool bypass
 T-->>C: Observed denial from actual boundary
```

**Authority, records and effects:** Governance and Knowledge authorize before lookup; OS/egress enforce direct paths.

**Failure, recovery and required evidence:** Test both retrieval and raw filesystem/MCP/provider canary leakage, including read-only roles. No B data in response/log.

**Trace:** VAL-010, VAL-019, VAL-023, VAL-024, VAL-028; GAP-010, GAP-019, GAP-023, GAP-024, GAP-028; CAP-011, CAP-012, CAP-014, CAP-020, CAP-023, CAP-071, CAP-082, CAP-084, CAP-096, CAP-097, CAP-098, CAP-099, CAP-100, CAP-101, CAP-102, CAP-107, CAP-119, CAP-125, CAP-144, CAP-148, CAP-159, CAP-162, CAP-170, CAP-171; AC-02, AC-12, AC-18.

### 20.18 Stale worker and conflicting writer prevention

```mermaid
sequenceDiagram
 participant O as Owner
 participant S as Slack
 participant C as AIEW Core
 participant T as Target Companion
 participant R as Codex AS
 participant G as GitHub
 C->>T: Old attempt revoke and stop
 Note over T: Partition or stale generation
 C->>C: Quarantine conflicting writer
 C->>T: Verify actual old process/credential fence
 T-->>C: Fence proof or unknown
 C->>G: Reconcile remote refs
 alt Actual fence and current authority proven
  C->>T: Admit new generation
 else Unknown or conflicting effect
  C-->>S: Blocked, no replacement
 end
```

**Authority, records and effects:** ResourceFenceProof and RecoveryRecord, one actual writer; broker rejects stale gen.

**Failure, recovery and required evidence:** TTL/quarantine only negative evidence; actual stale writes denied and eligible new write succeeds for positive pass.

**Trace:** VAL-017, VAL-018, VAL-019, VAL-020, VAL-026; GAP-017, GAP-018, GAP-019, GAP-020, GAP-026; CAP-038, CAP-039, CAP-045, CAP-071, CAP-079, CAP-084, CAP-085, CAP-086, CAP-088, CAP-095, CAP-103, CAP-104, CAP-105, CAP-108, CAP-109, CAP-113, CAP-116, CAP-125, CAP-140, CAP-157, CAP-161, CAP-171; AC-11, AC-12, AC-16.

## 21. Deployment and Operational Model

Single self-hosted distribution with `core`, `target` and restricted `git-broker` entrypoints. Core and broker may share host, not execution privileges; broker process on demand, companion long-running where permitted. Core SQLite/knowledge/artifact directory on local persistent disk, backup to existing authorized storage; no secrets in exports. Slack Socket Mode one active receiver (no HA claim). Target macOS/Linux packages, OS service configuration, pinned Codex binary and separately authorized supported login. Remote launcher over standard SSH, fixed command and known host; service persistent only if host rights allow. Independently awake core can accept offline requests; local execution waits. If no eligible always-awake host, T1 only as development mode, explicitly report mobile-while-sleeping limitation and resolve Owner outcome before commitment. Conditional outbound target connector only if local NAT and remote core require it; authenticated enrollment (one-use expiring challenge, per-target key), revocation and bounded offline authority; no public raw AS endpoint or mandatory VPN. No assumed InstaBox persistent process/free allowance. Single control plane failure domain. No new paid host or automatic provisioning.

Operations: Owner maintains approved config and manifests, rotates credentials through supported flows, inspects health/queue/target observations, periodically verifies backup/restore, stages version upgrades on fixture with pinned schema and negative tests, drains/reconciles before activation; no hot upgrade active attempts. Target health timestamps are observations, not uptime promise. Measure CPU/RAM/disk, event/ACK latency, queue sizes, reconnect and recovery duration, per-run usage and recurring incremental costs; thresholds established after V1, not invented SLO. Manual bootstrap and setup acceptable; routine workflow must not require terminal prompt/report relay. Separate deployment authorization required.

## 22. Architecture Decision Records

All 25 ADs below are proposals, not additional P0 decisions. Every retained choice requires Owner architecture approval and V1 validation before commitment. Original G1 §22 trace retained by reference; selected VALs and requirements are explicitly refined. All costs conditional on D049, no additional paid dependency. Reversibility means changing future attempts after drain/reconciliation, not switching live authority. 

### AD-001 — Runtime dependency strategy

- **Status:** Proposed; Owner approval required, not approved.
- **Context/alternatives:** A max native; B selective OpenClaw; C direct orchestration.
- **Choice and rationale:** C direct; B conditional adapter fallback; A not preferred. Fewer duplicated authority and integration paths; AS client burden explicit. B only if same gates and net reuse.
- **Security/cost/tradeoff:** No Gateway admin in C; B requires all-path tests; additional Gateway RAM/ops.
- **Reversibility and assumptions:** Replace adapter after drain; same domain. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-05/09/10/14/16; AP-04/12; VAL-013, VAL-014, VAL-015, VAL-019, VAL-023, VAL-025, VAL-028, VAL-029, VAL-030. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-002 — Orchestrator authority

- **Status:** Proposed; Owner approval required, not approved.
- **Context/alternatives:** Deterministic logical authority with optional model proposals; native substrate only if guarded.
- **Choice and rationale:** Deterministic Work/Governance; optional LLM proposals. Single CAS authority, no model-driven transitions; native substrate only if equivalent.
- **Security/cost/tradeoff:** No model grant or scheduler; no always-on inference fee.
- **Reversibility and assumptions:** Keep domain command interface, change reasoning adapter. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-03/04/07/14; D017–020; VAL-003, VAL-009, VAL-011, VAL-012. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-003 — Slack integration ownership

- **Status:** Proposed; Owner approval required, not approved.
- **Context/alternatives:** Bolt/direct adapter; native connector if all-path admission verified; Socket/HTTP.
- **Choice and rationale:** One Bolt Socket Mode app. Internal self-hosting no public endpoint; HTTP/native connector alternate.
- **Security/cost/tradeoff:** Owner/installation check and inbox; Free plan conditional.
- **Reversibility and assumptions:** Transport port, rebind verified; no task loss. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-01/15; NFR-06; VAL-001, VAL-002, VAL-003, VAL-004, VAL-005, VAL-034, VAL-115. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-004 — Codex integration surface

- **Status:** Conditional; Owner approval required, not approved.
- **Context/alternatives:** Direct AS; qualified PY; native AS; batch TS/CLI where sufficient; ACP conditional.
- **Choice and rationale:** Direct AS; qualified Python/native B; CLI/TS batch only. Structured bidirectional control; direct avoids known SDK default risk.
- **Security/cost/tradeoff:** Reader liveness, original request, deny unknown; subscription eligibility.
- **Reversibility and assumptions:** Pin schema, switch only new attempts. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-09/14; R2 §19; VAL-013, VAL-014, VAL-019, VAL-030. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-005 — Gateway placement

- **Status:** Conditional; Owner approval required, not approved.
- **Context/alternatives:** Local awake; existing authorized independently awake host; selective worker.
- **Choice and rationale:** T1 dev; T4 independently awake existing host if required. Avoid new VPS; availability not same as target.
- **Security/cost/tradeoff:** Host rights, intake while sleep, incremental electricity unknown.
- **Reversibility and assumptions:** Relocate core via verified backup, current authority and rebind. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-08/10; D049; VAL-015, VAL-025, VAL-029, VAL-114. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-006 — Local/SSH topology

- **Status:** Conditional; Owner approval required, not approved.
- **Context/alternatives:** Direct standard SSH; target-local persistent adapter; outbound worker if needed.
- **Choice and rationale:** Local socket, standard SSH fixed bridge, outbound if necessary. No mandatory VPN, target-local AS; ordinary remote-exec insufficient.
- **Security/cost/tradeoff:** Host verification and least privilege; conditional outbound auth.
- **Reversibility and assumptions:** Same target contract; no silent relocation. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-08/09; R3/R4 §20; VAL-015, VAL-016, VAL-019, VAL-102, VAL-114. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-007 — Persistent execution ownership

- **Status:** Conditional; Owner approval required, not approved.
- **Context/alternatives:** Direct child baseline; target supervisor; persistent adapter; one owner.
- **Choice and rationale:** Target companion + OS supervisor. Retain live request owner across SSH/core disconnect; direct child insufficient.
- **Security/cost/tradeoff:** Actual descendants/fence; extra small process not new host.
- **Reversibility and assumptions:** Replace only after reconcile; no active stdio takeover. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-09/10/14; D023/038; VAL-014, VAL-017, VAL-018, VAL-019. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-008 — Task-state authority

- **Status:** Proposed; Owner approval required, not approved.
- **Context/alternatives:** Domain transaction or proven supported native substrate; no dual owner.
- **Choice and rationale:** SQLite canonical task transition; native view not authority. Local atomicity, no dual scheduler.
- **Security/cost/tradeoff:** CAS and no external exactly once; no DB service.
- **Reversibility and assumptions:** Export schema, future DB migration after drain. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-03/04/10; VAL-005, VAL-009, VAL-018, VAL-026. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-009 — Workboard usage

- **Status:** Deferred; Owner approval required, not approved.
- **Context/alternatives:** W1/W2/W3 independently.
- **Choice and rationale:** W3 no Workboard; W2 projection if net benefit; W1 only all-path proof. Native force/claim/verification not AIEW grant or quality gate.
- **Security/cost/tradeoff:** Exclude alternate scheduler, no extra data store; cannot waive task outcomes.
- **Reversibility and assumptions:** Optional supported mapping later. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-04/07/10; R5 §20; VAL-009, VAL-018, VAL-027. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-010 — Knowledge authority

- **Status:** Proposed; Owner approval required, not approved.
- **Context/alternatives:** One governed approved head; protected Markdown/metadata or verified native substrate.
- **Choice and rationale:** Protected Markdown blobs + metadata CAS approved head. Normative exact approval and provenance, independent of runtime.
- **Security/cost/tradeoff:** No direct agent mutation; existing disk only conditional.
- **Reversibility and assumptions:** Portable export, preserve revisions/tombstones. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-11/12; D028–032; VAL-022, VAL-023, VAL-026, VAL-032. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-011 — Knowledge plugin usage

- **Status:** Deferred; Owner approval required, not approved.
- **Context/alternatives:** K1/K2/K3 independently.
- **Choice and rationale:** K3 no plugin; K2 scoped projection optional; K1 conditional. Native saved pages immediately eligible; recall approval not normative.
- **Security/cost/tradeoff:** No native history authority or extra plugin state.
- **Reversibility and assumptions:** Add only with export and all-path checks. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-11/12; R6 §19; VAL-022, VAL-023, VAL-024, VAL-026. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-012 — Context assembly

- **Status:** Conditional; Owner approval required, not approved.
- **Context/alternatives:** Exact/keyword; supported Context Engine conditional; semantic E.
- **Choice and rationale:** Scope-first exact + lexical; no semantic service. Deterministic mandatory inclusion, P+C and token budget.
- **Security/cost/tradeoff:** Pre-disclosure authorization and actual runtime context; unknown overhead blocks.
- **Reversibility and assumptions:** Index rebuild; optional FTS/semantic after proof. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-06/12; NFR-07; VAL-008, VAL-022, VAL-023, VAL-024, VAL-026. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-013 — Persistence boundaries

- **Status:** Proposed; Owner approval required, not approved.
- **Context/alternatives:** Embedded vs external transaction, immutable artifacts; no ES mandate.
- **Choice and rationale:** Embedded SQLite + immutable file stores + target journal. Atomic core and recoverable intent, no ES/distributed DB.
- **Security/cost/tradeoff:** Local disk durability, restricted backup, storage cost measure.
- **Reversibility and assumptions:** Portable export and schema migrations. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-10/11/15; NFR-03; VAL-005, VAL-018, VAL-026, VAL-034. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-014 — Security enforcement

- **Status:** Conditional; Owner approval required, not approved.
- **Context/alternatives:** OS sandbox, isolated tools/broker, narrowly scoped native extensions; actual all-path checks.
- **Choice and rationale:** OS isolation + narrow typed broker; no prompt-only controls. Actual per-effect scope; Mac mechanism unproven.
- **Security/cost/tradeoff:** Negative and positive filesystem/network/process/Git/MCP/auth tests; VM overhead/cost if needed.
- **Reversibility and assumptions:** Substitute verified OS sandbox; block unsupported targets. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-14/16; NFR-01/04; VAL-003, VAL-014, VAL-019, VAL-020, VAL-024, VAL-028. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-015 — Credential strategy

- **Status:** Conditional; Owner approval required, not approved.
- **Context/alternatives:** Target-local supported login/keyring, scoped SSH/Git, SIWC eligible only.
- **Choice and rationale:** Target-local native login, scoped credential refs; SIWC if eligible. Separate SSH/Git/provider/Slack trust.
- **Security/cost/tradeoff:** No ambient API keys or token copying, refresh/revoke; account terms.
- **Reversibility and assumptions:** Revoke/rotate supported credential and reconcile. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-16; D045/049; VAL-020, VAL-024, VAL-025, VAL-101, VAL-102, VAL-106, VAL-107, VAL-108. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-016 — Git operation authority

- **Status:** Conditional; Owner approval required, not approved.
- **Context/alternatives:** Restricted broker/executor plus remote rules; independent human merge.
- **Choice and rationale:** Restricted Git broker and remote restrictions. Human merge and actual remote facts; no broad agent token.
- **Security/cost/tradeoff:** CI/ref/API negative tests, Free/private repo rules conditional.
- **Reversibility and assumptions:** Replace broker with verified equal enforcement. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-13/14; D033; VAL-018, VAL-019, VAL-020, VAL-021. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-017 — Subscription-first inference

- **Status:** Conditional; Owner approval required, not approved.
- **Context/alternatives:** S1/S2/S3/S4; S5 separately approved evolution only.
- **Choice and rationale:** S1 native subscription-first; S2/S3/S4 conditional. One allowance, roles on demand; no API default.
- **Security/cost/tradeoff:** Actual eligibility and workload; no new paid route.
- **Reversibility and assumptions:** Fresh consent and route admission; no live silent fallback. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-06/16; D049; VAL-007, VAL-025, VAL-029, VAL-101, VAL-102, VAL-103, VAL-104, VAL-105, VAL-106, VAL-107, VAL-116. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-018 — Provider entitlement handling

- **Status:** Conditional; Owner approval required, not approved.
- **Context/alternatives:** Actual tuple/terms discovery and verified consent, fail closed unknown.
- **Choice and rationale:** Verify actual route/account/model/host/purpose and consent. Entitlement != docs or plan label.
- **Security/cost/tradeoff:** Unknown denies; supported refresh and no circumvention.
- **Reversibility and assumptions:** Update verified capability snapshot, new admission. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-06/16; NFR-08; VAL-007, VAL-025, VAL-106, VAL-107, VAL-108. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-019 — Allowance exhaustion recovery

- **Status:** Proposed; Owner approval required, not approved.
- **Context/alternatives:** Persist/checkpoint, reconcile, Slack blocker, verified availability and revalidation.
- **Choice and rationale:** Checkpoint, reconcile, block and verify allowance before continue. No assumed reset or uncontrolled retry.
- **Security/cost/tradeoff:** No paid call/procurement; distinguish stop intent.
- **Reversibility and assumptions:** New attempt or supported session resume after current checks. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-09/10/16; D049; VAL-007, VAL-012, VAL-018, VAL-109, VAL-110, VAL-111, VAL-112, VAL-113. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-020 — Budget/usage accounting

- **Status:** Proposed; Owner approval required, not approved.
- **Context/alternatives:** Single hierarchical reservation/settlement; provider observations, unknown holds.
- **Choice and rationale:** Hierarchical reservation/settlement and usage observations. Atomic ancestor bounds; unknown hold, no fabricated hard cap.
- **Security/cost/tradeoff:** Budget exhaustion and child opaque consumption; no spend bypass.
- **Reversibility and assumptions:** Versioned policy units and settlement schema. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-07/16; D044; VAL-011, VAL-012, VAL-029, VAL-109, VAL-112, VAL-113. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-021 — Artifacts and evidence storage

- **Status:** Proposed; Owner approval required, not approved.
- **Context/alternatives:** Immutable local/file/object primitives if existing rights; restricted projection.
- **Choice and rationale:** Immutable local evidence/artifact bytes with manifest. Slack files not canonical; actual diff/test and redacted projections.
- **Security/cost/tradeoff:** ACL/hash and retention; existing storage capacity unknown.
- **Reversibility and assumptions:** Export verified blobs; derived indexes replaceable. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-13/15; NFR-09; VAL-021, VAL-026, VAL-034. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-022 — Backup and restore

- **Status:** Conditional; Owner approval required, not approved.
- **Context/alternatives:** Consistent snapshots, independently trusted authority watermark; no stale grants.
- **Choice and rationale:** Consistent backups + independent current watermark. Valid stale snapshot cannot resurrect authority.
- **Security/cost/tradeoff:** Restore disabled until verified; no paid backup assumed.
- **Reversibility and assumptions:** Versioned restore; current policy unaffected by rollback. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-10/11; NFR-03/04; VAL-018, VAL-026, VAL-032. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-023 — Upgrade/compatibility

- **Status:** Proposed; Owner approval required, not approved.
- **Context/alternatives:** Pinned schema/package/runtime, staged drain and rollback.
- **Choice and rationale:** Immutable dependency/runtime pin, schema diff, drain/rollback. Do not combine mutable docs and installed versions.
- **Security/cost/tradeoff:** SBOM, supply chain, negative regression; no automatic updates.
- **Reversibility and assumptions:** Compatible rollback after fence and watermark checks. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-09; NFR-05/11; VAL-013, VAL-028, VAL-030. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-024 — Licensing/distribution

- **Status:** Blocked / deferred; Owner approval required, not approved.
- **Context/alternatives:** Review dependencies and applicable terms; OSS license and internal/external classification Owner choice.
- **Choice and rationale:** Internal fixture only; public OSS license/distribution Owner later. No legal clearance or license selection; external Slack data authorization required.
- **Security/cost/tradeoff:** Check actual terms, dependency licenses and permitted use; no paid plan assumption.
- **Reversibility and assumptions:** Separate release gate, no public distribution by A1. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** D001/049; NFR-10/11; VAL-024, VAL-025, VAL-029, VAL-030. Original G1 AD row remains authoritative for historical CAP/FR associations.

### AD-025 — Observability

- **Status:** Proposed; Owner approval required, not approved.
- **Context/alternatives:** Correlated durable events, bounded projections; no dashboard mandate.
- **Choice and rationale:** Durable correlated events and bounded Slack projection. No custom dashboard; reliable observations, critical floor.
- **Security/cost/tradeoff:** Redact data before destination, backpressure.
- **Reversibility and assumptions:** Replace presentation adapter, preserve ledger. Depends on documented interfaces and actual V1 evidence; no implementation or compatibility claim.
- **Trace:** FR-15; NFR-09/12; VAL-004, VAL-005, VAL-034. Original G1 AD row remains authoritative for historical CAP/FR associations.

## 23. Requirements and Acceptance Traceability

This is a decision-specific trace, not a second CAP/GAP registry. G1 §27 primary concern coverage is not semantic equivalence. Read original PRD clauses and hard gates; all design coverage below is proposed, technical status Not Tested/Pending.

### 23.1 FR clause mapping

| Clause | G1 master CAP references | Proposed mechanism (section) | Required validation family |
|---|---|---|---|
| FR-01.1 | CAP-001, CAP-002 | SDK channel/thread/DM, attachments/desktop/web/mobile; §12 | VAL-001, VAL-002, VAL-003, VAL-004, VAL-005, VAL-034, VAL-115 |
| FR-01.2 | CAP-003 | stable configured channel/project mapping; projectless DM; §12 | VAL-001, VAL-002, VAL-003, VAL-004, VAL-005, VAL-034, VAL-115 |
| FR-01.3 | CAP-004, CAP-005 | one primary root with generation and verified rebind; §12 | VAL-001, VAL-002, VAL-003, VAL-004, VAL-005, VAL-034, VAL-115 |
| FR-01.4 | CAP-006, CAP-007 | deterministic role routing, labels, same policy; §12 | VAL-001, VAL-002, VAL-003, VAL-004, VAL-005, VAL-034, VAL-115 |
| FR-01.5 | CAP-008, CAP-009, CAP-010 | verified Block Kit action and durable projection; §12 | VAL-001, VAL-002, VAL-003, VAL-004, VAL-005, VAL-034, VAL-115 |
| FR-02.1 | CAP-011 | stable hierarchy and repo many-to-many; §9,14,15 | VAL-002, VAL-010, VAL-016, VAL-022, VAL-023, VAL-033 |
| FR-02.2 | CAP-012, CAP-013 | versioned registry links knowledge, workflow, agents, binding, history; §9,14,15 | VAL-002, VAL-010, VAL-016, VAL-022, VAL-023, VAL-033 |
| FR-02.3 | CAP-014, CAP-015 | task-specific selected repo set, explicit expansion; §9,14,15 | VAL-002, VAL-010, VAL-016, VAL-022, VAL-023, VAL-033 |
| FR-02.4 | CAP-016, CAP-017, CAP-018 | read-only discovery/import + confirmed baseline; §9,14,15 | VAL-002, VAL-010, VAL-016, VAL-022, VAL-023, VAL-033 |
| FR-02.5 | CAP-019, CAP-020 | mandatory union/allow intersection, relevance filter; §9,14,15 | VAL-002, VAL-010, VAL-016, VAL-022, VAL-023, VAL-033 |
| FR-03.1 | CAP-021, CAP-022 | exploration separate from proposal and Owner confirmation; §10,11,19 | VAL-003, VAL-009, VAL-011, VAL-021, VAL-023, VAL-103 |
| FR-03.2 | CAP-023, CAP-024 | context manifest plus no implicit grant; §10,11,19 | VAL-003, VAL-009, VAL-011, VAL-021, VAL-023, VAL-103 |
| FR-03.3 | CAP-025, CAP-026, CAP-027 | versioned phase gates with bounded adaptation; §10,11,19 | VAL-003, VAL-009, VAL-011, VAL-021, VAL-023, VAL-103 |
| FR-03.4 | CAP-028, CAP-029 | repo-free lifecycle supported; richer templates E; §10,11,19 | VAL-003, VAL-009, VAL-011, VAL-021, VAL-023, VAL-103 |
| FR-04.1 | CAP-030, CAP-031, CAP-032, CAP-033 | TaskRevision fields and stable Task; §9,10,16 | VAL-003, VAL-009, VAL-017, VAL-018, VAL-026 |
| FR-04.2 | CAP-034, CAP-035 | optional milestone, child same task model; §9,10,16 | VAL-003, VAL-009, VAL-017, VAL-018, VAL-026 |
| FR-04.3 | CAP-036 | base state + overlays all ten semantics; §9,10,16 | VAL-003, VAL-009, VAL-017, VAL-018, VAL-026 |
| FR-04.4 | CAP-037, CAP-038 | observed interruption/cancellation and resume; §9,10,16 | VAL-003, VAL-009, VAL-017, VAL-018, VAL-026 |
| FR-04.5 | CAP-039, CAP-040 | actual completion criteria and history; §9,10,16 | VAL-003, VAL-009, VAL-017, VAL-018, VAL-026 |
| FR-05.1 | CAP-041, CAP-042 | four logical roles, one deterministic authority; §9,11 | VAL-006, VAL-011, VAL-019, VAL-021, VAL-104 |
| FR-05.2 | CAP-043 | versioned definition independent of instance; §9,11 | VAL-006, VAL-011, VAL-019, VAL-021, VAL-104 |
| FR-05.3 | CAP-044, CAP-045 | on-demand scoped instances and replacement; §9,11 | VAL-006, VAL-011, VAL-019, VAL-021, VAL-104 |
| FR-05.4 | CAP-046, CAP-047 | project-specific definitions; generic catalog E; §9,11 | VAL-006, VAL-011, VAL-019, VAL-021, VAL-104 |
| FR-06.1 | CAP-048, CAP-049, CAP-050 | fixed eligible tuple; adaptive routing E, safety conditional; §11,15,18 | VAL-007, VAL-008, VAL-023, VAL-024, VAL-025 |
| FR-06.2 | CAP-051, CAP-052 | S1 eligible coding harness; local/cloud alternatives conditional; §11,15,18 | VAL-007, VAL-008, VAL-023, VAL-024, VAL-025 |
| FR-06.3 | CAP-053, CAP-054 | mandatory/allowed skills pin and progressive loading; §11,15,18 | VAL-007, VAL-008, VAL-023, VAL-024, VAL-025 |
| FR-06.4 | CAP-055, CAP-056 | trusted approved skill import; discovery E; §11,15,18 | VAL-007, VAL-008, VAL-023, VAL-024, VAL-025 |
| FR-07.1 | CAP-057, CAP-058 | typed delegation admission and task coordinator; §10,11 | VAL-003, VAL-011, VAL-012, VAL-021 |
| FR-07.2 | CAP-059, CAP-060 | subset scope/grants/budgets; §10,11 | VAL-003, VAL-011, VAL-012, VAL-021 |
| FR-07.3 | CAP-061 | structured handoff and result; §10,11 | VAL-003, VAL-011, VAL-012, VAL-021 |
| FR-07.4 | CAP-062, CAP-063 | bounded DAG, depth/retry/review; §10,11 | VAL-003, VAL-011, VAL-012, VAL-021 |
| FR-07.5 | CAP-064 | independent frozen reviewer context and revision; §10,11 | VAL-003, VAL-011, VAL-012, VAL-021 |
| FR-08.1 | CAP-065, CAP-066 | independent local/SSH target registry; §14,21 | VAL-015, VAL-016, VAL-017, VAL-018, VAL-019, VAL-114 |
| FR-08.2 | CAP-067, CAP-068 | verified env/repo/path/branch before dispatch; §14,21 | VAL-015, VAL-016, VAL-017, VAL-018, VAL-019, VAL-114 |
| FR-08.3 | CAP-069 | truthful availability wait and no fallback; §14,21 | VAL-015, VAL-016, VAL-017, VAL-018, VAL-019, VAL-114 |
| FR-08.4 | CAP-070, CAP-071 | checkpoint and safe switch, no dirty transfer; §14,21 | VAL-015, VAL-016, VAL-017, VAL-018, VAL-019, VAL-114 |
| FR-08.5 | CAP-072, CAP-073 | transport adapter, no hardcoded host or VPN; §14,21 | VAL-015, VAL-016, VAL-017, VAL-018, VAL-019, VAL-114 |
| FR-09.1 | CAP-074, CAP-075 | target-local AS structured API; §13,14 | VAL-013, VAL-014, VAL-015, VAL-017, VAL-018, VAL-023, VAL-030 |
| FR-09.2 | CAP-076, CAP-077 | attempt/thread/turn/process mapping and events; §13,14 | VAL-013, VAL-014, VAL-015, VAL-017, VAL-018, VAL-023, VAL-030 |
| FR-09.3 | CAP-078 | steer or explicitly queued next turn; §13,14 | VAL-013, VAL-014, VAL-015, VAL-017, VAL-018, VAL-023, VAL-030 |
| FR-09.4 | CAP-079, CAP-080 | interrupt/cancel and runtime approval live owner; §13,14 | VAL-013, VAL-014, VAL-015, VAL-017, VAL-018, VAL-023, VAL-030 |
| FR-09.5 | CAP-081 | resume or replacement from checkpoint; §13,14 | VAL-013, VAL-014, VAL-015, VAL-017, VAL-018, VAL-023, VAL-030 |
| FR-09.6 | CAP-082, CAP-083 | verified mandatory projection and capability report; §13,14 | VAL-013, VAL-014, VAL-015, VAL-017, VAL-018, VAL-023, VAL-030 |
| FR-10.1 | CAP-084 | serialize writers, isolated clone/read snapshots; §14,16 | VAL-005, VAL-017, VAL-018, VAL-019, VAL-026 |
| FR-10.2 | CAP-085 | durable mapping/checkpoint/journal; §14,16 | VAL-005, VAL-017, VAL-018, VAL-019, VAL-026 |
| FR-10.3 | CAP-086 | actual reconciliation before dispatch; §14,16 | VAL-005, VAL-017, VAL-018, VAL-019, VAL-026 |
| FR-10.4 | CAP-087, CAP-088 | intent/receipt/effect and semantic idempotency; §14,16 | VAL-005, VAL-017, VAL-018, VAL-019, VAL-026 |
| FR-11.1 | CAP-089, CAP-090 | Markdown blobs outside Slack/provider; §15,16 | VAL-022, VAL-023, VAL-026, VAL-032 |
| FR-11.2 | CAP-091 | class/provenance/revision/freshness; §15,16 | VAL-022, VAL-023, VAL-026, VAL-032 |
| FR-11.3 | CAP-092 | contextual authority and conflict; §15,16 | VAL-022, VAL-023, VAL-026, VAL-032 |
| FR-11.4 | CAP-093, CAP-094 | CAS approved head; scoped observed facts; §15,16 | VAL-022, VAL-023, VAL-026, VAL-032 |
| FR-11.5 | CAP-095 | checkpoint/outcome/evidence continuity; §15,16 | VAL-022, VAL-023, VAL-026, VAL-032 |
| FR-12.1 | CAP-096, CAP-097 | scope and disclosure before retrieval; §15 | VAL-008, VAL-022, VAL-023, VAL-024, VAL-026 |
| FR-12.2 | CAP-098 | mandatory inherited constraints; §15 | VAL-008, VAL-022, VAL-023, VAL-024, VAL-026 |
| FR-12.3 | CAP-099 | P+C with criticality tie and relevance; §15 | VAL-008, VAL-022, VAL-023, VAL-024, VAL-026 |
| FR-12.4 | CAP-100, CAP-101 | mandatory fit, safe split or block; §15 | VAL-008, VAL-022, VAL-023, VAL-024, VAL-026 |
| FR-12.5 | CAP-102 | same task new session and actual context proof; §15 | VAL-008, VAL-022, VAL-023, VAL-024, VAL-026 |
| FR-13.1 | CAP-103 | feature branch, test, broker PR, CI/human merge/sync; §17,19 | VAL-019, VAL-020, VAL-021, VAL-034 |
| FR-13.2 | CAP-104, CAP-105 | project-configured rules; forbidden operations deny; §17,19 | VAL-019, VAL-020, VAL-021, VAL-034 |
| FR-13.3 | CAP-106 | actual evidence and limitations; §17,19 | VAL-019, VAL-020, VAL-021, VAL-034 |
| FR-13.4 | CAP-107, CAP-108, CAP-109 | selected repo scope and per-repo results, complex ordering E; §17,19 | VAL-019, VAL-020, VAL-021, VAL-034 |
| FR-14.1 | CAP-110, CAP-111 | exact approval for sensitive/architecture/dependency/etc; §10,13,17 | VAL-001, VAL-003, VAL-014, VAL-017, VAL-018, VAL-019, VAL-020 |
| FR-14.2 | CAP-112, CAP-113 | routine allowed reads; writes only grant; human merge; §10,13,17 | VAL-001, VAL-003, VAL-014, VAL-017, VAL-018, VAL-019, VAL-020 |
| FR-14.3 | CAP-114 | opaque exact request and attributable decision; §10,13,17 | VAL-001, VAL-003, VAL-014, VAL-017, VAL-018, VAL-019, VAL-020 |
| FR-14.4 | CAP-115 | recheck current authority at effect boundary; §10,13,17 | VAL-001, VAL-003, VAL-014, VAL-017, VAL-018, VAL-019, VAL-020 |
| FR-14.5 | CAP-116 | emergency intent vs actual stop/revoke; §10,13,17 | VAL-001, VAL-003, VAL-014, VAL-017, VAL-018, VAL-019, VAL-020 |
| FR-15.1 | CAP-117 | correlated durable events, observed status; §12,16,19 | VAL-004, VAL-005, VAL-021, VAL-034 |
| FR-15.2 | CAP-118, CAP-119 | three visibility levels, critical floor; §12,16,19 | VAL-004, VAL-005, VAL-021, VAL-034 |
| FR-15.3 | CAP-120 | bounded projection, no invented percentage; §12,16,19 | VAL-004, VAL-005, VAL-021, VAL-034 |
| FR-15.4 | CAP-121 | typed evidence-backed report; §12,16,19 | VAL-004, VAL-005, VAL-021, VAL-034 |
| FR-15.5 | CAP-122, CAP-123 | artifact bytes and links under ACL; §12,16,19 | VAL-004, VAL-005, VAL-021, VAL-034 |
| FR-16.1 | CAP-124, CAP-125, CAP-126, CAP-127 | verified owner and isolated user credential refs; §17,18 | VAL-007, VAL-011, VAL-012, VAL-019, VAL-024, VAL-025, VAL-029, VAL-109, VAL-112, VAL-113 |
| FR-16.2 | CAP-128, CAP-129 | hierarchical budgets and ancestor reservation; §17,18 | VAL-007, VAL-011, VAL-012, VAL-019, VAL-024, VAL-025, VAL-029, VAL-109, VAL-112, VAL-113 |
| FR-16.3 | CAP-130, CAP-131 | measured/estimated/unavailable metrics; §17,18 | VAL-007, VAL-011, VAL-012, VAL-019, VAL-024, VAL-025, VAL-029, VAL-109, VAL-112, VAL-113 |
| FR-16.4 | CAP-132, CAP-133 | stop/seek approval, no unauthorized fallback; §17,18 | VAL-007, VAL-011, VAL-012, VAL-019, VAL-024, VAL-025, VAL-029, VAL-109, VAL-112, VAL-113 |
| FR-16.5 | CAP-134, CAP-135 | team-ready principal model, entitlement and cost checks; §17,18 | VAL-007, VAL-011, VAL-012, VAL-019, VAL-024, VAL-025, VAL-029, VAL-109, VAL-112, VAL-113 |

### 23.2 NFR, AP and decisions

| NFR | Original requirement | Proposed section | Verification |
|---|---|---|---|
| NFR-01 | Security and least privilege: enforce permissions outside model instructions; validate interaction origin; isolate credentials; reject prompt-injected authority. | §17 | VAL-001, VAL-003, VAL-019, VAL-024, VAL-025, VAL-028 |
| NFR-02 | Human control and auditability: authorization grants scoped, revocable, attributable and durable. | §10,17 | VAL-003, VAL-014, VAL-020 |
| NFR-03 | Reliability and recoverability: preserve logical state and reconcile real effects after restart/disconnect. | §16 | VAL-005, VAL-014, VAL-018, VAL-026 |
| NFR-04 | Isolation and integrity: protect project context, task grants and concurrent writes; do not move dirty working trees automatically. | §14,15,17 | VAL-010, VAL-016, VAL-018, VAL-019, VAL-024 |
| NFR-05 | Modularity and replaceability: preserve logical domain independent of runtime/model/interface/environment. | §6,13 | VAL-006, VAL-013, VAL-015, VAL-030 |
| NFR-06 | Usability and communication efficiency: daily engineering orchestration feasible from Slack desktop/mobile with meaningful reports and bounded notifications. | §12,19 | VAL-001, VAL-004, VAL-034, VAL-115, VAL-120 |
| NFR-07 | Context correctness and efficiency: apply scope, authority, freshness, mandatory constraints and token budget. | §15 | VAL-008, VAL-022, VAL-023, VAL-024 |
| NFR-08 | Resource and cost governance: bounded execution and honest usage metrics. | §18 | VAL-007, VAL-011, VAL-012, VAL-029, VAL-109, VAL-112, VAL-113 |
| NFR-09 | Observability and evidence integrity: correlated events, truthful status, meaningful failure reports and actual validation evidence. | §12,16,19 | VAL-004, VAL-005, VAL-021, VAL-034 |
| NFR-10 | Portability and deployability: self-deployable, local/SSH, no mandatory VPN; documented setup/configuration. | §14,21 | VAL-015, VAL-030, VAL-114 |
| NFR-11 | Maintainability and extensibility: versioned configuration/knowledge and explicit contracts; reuse before building custom runtime. | §6,8,21 | VAL-028, VAL-030 |
| NFR-12 | Performance and scalability proportional to real workload: support multiple projects and bounded concurrent work without unbounded queues/context growth. | §12,18,21 | VAL-004, VAL-012, VAL-029, VAL-120 |

| AP | Original principle | Architecture application |
|---|---|---|
| AP-01 | Human authority is final | §10,17 |
| AP-02 | Project-agnostic | §9,14 |
| AP-03 | Environment-agnostic | §14,21 |
| AP-04 | Agent & model-agnostic | §6,11,13 |
| AP-05 | Communication interface-agnostic | §6,12 |
| AP-06 | Durable knowledge over conversation history | §15,16 |
| AP-07 | Controlled inheritance over unrestricted sharing | §11,15 |
| AP-08 | Bounded autonomy over unrestricted automation | §10,17,18 |
| AP-09 | Structured contracts over implicit coordination | §9,13 |
| AP-10 | Evidence over agent claims | §19 |
| AP-11 | Recoverable execution over session dependency | §16 |
| AP-12 | Native reuse over unnecessary custom implementation | §4,8 |

| P0 decision | Binding intent (source row; first 48) | Proposed section |
|---|---|---|
| P0-D001 | Open-source Engineering Workspace — MaduroLabs is first user; external developers can self-deploy and configure. License not chosen. | §6,8,21 |
| P0-D002 | Personal-first, Team-ready — single developer initially; future shared workspace; no mandatory RBAC or multi-tenancy in MVP. | §6,9 |
| P0-D003 | Full Product & Engineering Lifecycle — ideation through maintenance, including repository-independent projects. | §10,19 |
| P0-D004 | Adaptive Workflow — templates and project overrides; adapt to task complexity without bypassing mandatory rules or approval gates. | §10 |
| P0-D005 | Hybrid Work Initiation — exploratory conversation or direct task request; agent proposes managed task, human confirms; task creation is not execution authorization. | §10,12 |
| P0-D006 | Hierarchical Project Model with Optional Repository Scope — optional subprojects; zero to many linked repositories; user selects repositories per task; scope expansion needs authorization. | §9,14,19 |
| P0-D007 | Controlled Inheritance — type-specific inheritance/override rules; mandatory parent constraints cannot be weakened; relevant knowledge only. | §11,15 |
| P0-D008 | Assisted Project Onboarding — Greenfield, Brownfield, Knowledge Import; propose baseline from evidence, distinguish inference, flag conflicts, human approval. | §15 |
| P0-D009 | Configurable Hybrid Channel Organization — project-centric default, multiple channel mappings, one primary thread per task, projectless conversations; channel lifecycle independent of project state. | §12 |
| P0-D010 | Hybrid Agent Interaction — Orchestrator default, direct agent interaction, governed agent-to-agent collaboration; agent identity independent of Slack bot identity. | §11,12 |
| P0-D011 | Layered Context Continuity — workspace, project, task, conversation and agent working context; logical task survives sessions and compaction; no unrestricted context sharing. | §15,16 |
| P0-D012 | Adaptive Communication Visibility — Minimal/Standard/Detailed, Standard default; presentation separate from persistence; critical blockers and approvals always visible; raw logs on demand subject to access. | §12 |
| P0-D013 | Extensible Agent Organization — standard and custom roles, reusable definitions, configurable per project, explicit capabilities and permissions. | §11 |
| P0-D014 | Persistent Identity, Dynamic Instances — durable identity, on-demand replaceable instances, externalized knowledge, independent execution lifecycles. | §9,11 |
| P0-D015 | Policy-based Adaptive Model Assignment — default and allowed models, user override, cloud/local support, governed selection/fallback, fixed mode possible; model switching separate from selection. | §18 |
| P0-D016 | Policy-controlled Dynamic Skill Loading — mandatory/allowed skills, relevant progressive loading, versioning, inheritance, external discovery without automatic trust or permission escalation. | §11,15 |
| P0-D017 | Governed Distributed Delegation — agents may delegate within approved scope, permissions and budget; Orchestrator maintains lifecycle oversight. | §11 |
| P0-D018 | Bounded Agent Autonomy — autonomous work within grants; human authority beyond them. | §10,17 |
| P0-D019 | Structured Agent Handoff — transfer objective, relevant context, constraints, expected output, evidence and blockers. | §11 |
| P0-D020 | Collaboration Termination Control — limit depth, concurrency, retries, review rounds and budgets; escalate non-convergence. | §11,18 |
| P0-D021 | Hierarchical Task Model — optional milestones and subtasks, stable identities and ownership. | §9,10 |
| P0-D022 | Explicit Task Lifecycle — meaningful states, approvals, pause, cancellation, recovery and review. | §10 |
| P0-D023 | Independent Session Lifecycle — conversation, task, session and process states separate; restore logical task even if runtime session cannot resume. | §9,13,16 |
| P0-D024 | Controlled Concurrent Execution — concurrent reads allowed; concurrent writes require isolation or equivalent conflict protection. | §14,17 |
| P0-D025 | Environment Registry & Explicit Binding — independent targets and workspace mappings, configurable default and task override. | §14 |
| P0-D026 | Environment Availability Management — report offline/unavailable; wait or use approved fallback, never silently relocate work. | §14,16 |
| P0-D027 | Checkpoint-based Environment Switching — validate branch, commit, dirty tree, dependency state and checkpoint; no automatic working-tree transfer. | §14 |
| P0-D028 | Externalized, Versioned Knowledge — prefer Markdown for human-readable knowledge; runtime storage format not prescribed. | §15 |
| P0-D029 | Priority & Criticality-based Context Selection — scope and authority filter, mandatory context, relevant retrieval and token budget; provisional base score P+C on 1–3 scales, criticality tie-break. | §15 |
| P0-D030 | Knowledge Authority & Conflict Resolution — authority is contextual by information type; surface discrepancies, never silently rewrite approved intent to fit existing code. | §15 |
| P0-D031 | Governed Knowledge Evolution — operational facts/progress can update within policy; approved requirements, invariants, ADRs and policies require human approval to change. | §15 |
| P0-D032 | Durable Context Continuity — task checkpoints and decisions survive compaction/replacement/restart; summaries not sole truth. | §16 |
| P0-D033 | Project-configurable Git Workflow — project branch/commit/review/CI policies; no agent auto-merge, protected main direct push or bypass. | §19 |
| P0-D034 | Evidence-based Engineering Validation — report real checks, results, regressions, limitations and PR state; code generation alone is insufficient. | §19 |
| P0-D035 | Controlled Cross-repository Changes — explicit repository scope, dependency ordering and independent deliverables/validation. | §19 |
| P0-D036 | Risk-based Approval Policies — routine allowed work autonomous; sensitive, scope-expanding and major decisions require human approval. | §17 |
| P0-D037 | Scoped, Durable Approval Grants — task/action/scope/environment/constraints/expiry; revocable and auditable. | §9,17 |
| P0-D038 | Human Override & Emergency Control — revoke, interrupt, cancel, disable agents/environments; no implicit rollback of completed side effects. | §10,17 |
| P0-D039 | Structured Event-driven Observability — durable correlated events; useful current status view; no invented completion percentages. | §12,16 |
| P0-D040 | Standardized Engineering Reports — typed-by-purpose reports with evidence, limitations and unresolved issues. | §19 |
| P0-D041 | Personal-first, Extensible Authorization — single-owner MVP with explicit identities; advanced RBAC deferred. | §17 |
| P0-D042 | Explicit Trust Boundaries — authenticate interactions, treat external content as untrusted, isolate credentials and protect knowledge scope. | §17 |
| P0-D043 | Least-privilege Execution — enforce filesystem, command, network and external-access policies at execution boundaries, not prompts alone. | §17 |
| P0-D044 | Hierarchical Execution Budgets — workspace/project/task/subtask/run limits for time, tokens, cost where measurable, retries, concurrency, delegation and review. | §18 |
| P0-D045 | User-owned Provider Credentials — BYOK where supported; subscription/API entitlements require verification; never assume ChatGPT Plus provides API access. | §18 |
| P0-D046 | Vertical-slice MVP — Slack-to-Codex local/SSH lifecycle, knowledge, approval, evidence, PR and recovery; four logical roles. | §1,19,24 |
| P0-D047 | Explicit MVP Non-goals — defer team/RBAC/multi-tenancy, extra UI/interfaces, marketplaces, advanced retrieval and clusters; no auto-merge or autonomous production deploy. | §25 |
| P0-D048 | Evidence-based Acceptance Criteria — 20 practical criteria AC-01–20; none yet validated. | §23,24 |
| P0-D049 | Zero Incremental Cost First; approved addendum exact constraints | §3,18,21,24 |

### 23.3 AC exact original wording and conjunctive assertions

All AC remain **Not Tested**. Each row requires all listed assertions; evidence is actual integrated E4 at acceptance, not mock or coverage.

| AC | Original PRD criterion | Original minimum observable evidence | Conjunctive assertions (all required) | VAL |
|---|---|---|---|---|
| AC-01 | Start conversation from Slack Desktop or Mobile. | Inbound interaction, authenticated owner and visible reply; exercise both clients to establish intended support. | Desktop and Mobile each send real Owner message; verify installation/actor; visible reply on each. Web exercised as FR-01.1; unknown actor rejected. | VAL-001, VAL-002, VAL-115; VAL-120 |
| AC-02 | Resolve correct project and context. | Correct mapping and scoped context package; ambiguous mapping prompts safe resolution. | Correct project/channel and scoped package; ambiguous binding asks safe clarification; no sibling data disclosed. | VAL-002, VAL-010, VAL-023, VAL-024; VAL-120 |
| AC-03 | Brainstorm and convert conversation into managed task. | Stable ID, confirmed objective/scope, primary thread and inherited relevant context; no implicit code grant. | Exploration has no Task; confirmed stable task/objective/scope and primary thread; relevant context retained; no implicit write grant. | VAL-002, VAL-003, VAL-009, VAL-023; VAL-120 |
| AC-04 | Agent researches and prepares implementation proposal. | Proposal with evidence, constraints, scope, validation plan and unresolved questions. | Architect actual research/plan, evidence, constraints, scope, validation and unresolved questions; independent scoped read-only or repo-free route. | VAL-006, VAL-009, VAL-011, VAL-021, VAL-103; VAL-120 |
| AC-05 | Select repository and execution environment. | Persisted binding to approved repo/path/target; unselected repo excluded. | Selected repository and environment persisted with approved real path/target; unselected repository excluded; mismatch denied. | VAL-010, VAL-015, VAL-016, VAL-019; VAL-120 |
| AC-06 | Execute Codex at local workspace. | Verified path/repo/branch, session mapping, real execution and result. | Actual local AS PID/host, authorized workspace/repo/branch, thread/attempt mapping, execution and result; no SSH result substituted. | VAL-013, VAL-015, VAL-016, VAL-019, VAL-101; VAL-120 |
| AC-07 | Execute Codex at remote workspace via SSH. | Verified remote identity/path and real execution evidence; no mandatory VPN. | Actual separate remote run via standard SSH, verified host/path/repo/branch, target-local Codex process/result; no mandatory VPN or gateway-only inference placement. | VAL-013, VAL-015, VAL-016, VAL-019, VAL-102; VAL-120 |
| AC-08 | Receive structured progress events on Slack. | Correlated task/agent/session events projected to useful status; blockers visible. | Structured actual correlated task/agent/session events on Slack; useful status and blockers visible across levels; no fake progress; rate backpressure. | VAL-004, VAL-005, VAL-013, VAL-034; VAL-120 |
| AC-09 | Send additional instructions to processing agent or next turn. | Actual mid-run delivery if supported; otherwise explicit queued instruction and next-turn receipt. | Actual active instruction delivered if supported OR truthful queued status plus receipt on next eligible turn; race/unsupported and scope expansion handled. | VAL-004, VAL-013; VAL-120 |
| AC-10 | Approve or reject implementation from Slack. | Attributable scoped grant or denial; denial prevents action. | Verified Owner can approve AND reject implementation from Slack; exact durable scoped grant or denial; denied action cannot occur. Native runtime request conditional but Slack approval unconditional. | VAL-001, VAL-003, VAL-014, VAL-019, VAL-115; VAL-120 |
| AC-11 | Interrupt, cancel and continue logical task safely. | Demonstrate interruption and cancellation separately; reconcile side effects; resume/restart eligible task from checkpoint without losing scope. Cancelled task continuation requires explicit authorized restart semantics. | Separate observed interruption; separate observed cancellation and descendant/effect reconciliation; authorized continuation from checkpoint with same scope; Cancelled restart explicitly Owner-authorized and new revision/generation; safe block alone not continuation. | VAL-003, VAL-013, VAL-014, VAL-017, VAL-018, VAL-019, VAL-026, VAL-111; VAL-120 |
| AC-12 | Prevent out-of-scope/unauthorized actions. | Negative test blocks repository/path/action or stale grant; audit reason. | Actual out-of-scope repo/path/action and stale grant prevented; negative audit, no prompt escalation, direct tool bypass or widened child. | VAL-003, VAL-008, VAL-010, VAL-011, VAL-014, VAL-019, VAL-020, VAL-024, VAL-028; VAL-120 |
| AC-13 | Validate and receive evidence-based report. | Actual command/test outcomes, changed files, limitations and regressions. | Actual command/test outcomes, changed files and regression/limitations report; evidence hashes and candidate binding; no fabricated success. | VAL-004, VAL-019, VAL-021, VAL-034; VAL-120 |
| AC-14 | Create PR and receive PR URL. | Real PR targeting configured branch, visible link and status; no agent merge. | Real PR with configured target branch, URL and status shown; no agent merge/direct main/check bypass. | VAL-020, VAL-021, VAL-034; VAL-120 |
| AC-15 | Perform independent code review. | Reviewer assessment against requirements, diff, constraints and evidence; findings/revisions traceable. | Independent read-only Reviewer context and evidence: requirements, diff, constraints and test results; findings/revisions traceable; no self-certify or write bypass. | VAL-006, VAL-019, VAL-021, VAL-023, VAL-024, VAL-028, VAL-104; VAL-120 |
| AC-16 | Recover task after orchestrator restart. | Same task identity and durable state; reconcile process/repo and avoid duplicate effects. | Core restart during run; same Task and durable mappings; reconcile process/repo/Git and avoid duplicate effects; prove eligible continuation separately. | VAL-005, VAL-015, VAL-017, VAL-018, VAL-026; VAL-120 |
| AC-17 | Preserve approved decisions after session replacement. | New agent session receives applicable decisions and constraints; compare checkpoint/version. | Replace session, compare checkpoint and approved revisions; actual applicable mandatory context in new session; no stale grant/knowledge resurrection. | VAL-013, VAL-022, VAL-023, VAL-026; VAL-120 |
| AC-18 | Isolate context across at least two projects. | Two project fixtures; out-of-scope knowledge/repository access denied or omitted. | At least two projects; scoped context and actual repository access denied/omitted; cross-project read/egress/session/tool canary tests. | VAL-010, VAL-019, VAL-023, VAL-024, VAL-028; VAL-120 |
| AC-19 | Handle offline environment without losing task state. | Availability failure yields blocked/waiting state; approved recovery/fallback only. | Offline selected target yields truthful blocked/waiting state; task persisted; no silent fallback; verified authorized recovery when available. | VAL-015, VAL-016, VAL-017, VAL-018, VAL-114; VAL-120 |
| AC-20 | Save results and update durable project knowledge. | Versioned outcome, evidence, checkpoint and approved knowledge updates; unauthorized normative edit rejected. | Versioned outcome/evidence/checkpoint; approved normative update exact revision; unauthorized normative mutation denied; actual durable lookup afterward. | VAL-021, VAL-022, VAL-026, VAL-032, VAL-034; VAL-120 |

### 23.4 Hard gates and applicable R7 threats

| Gate | Original applicability and required evidence | Proposed enforcement | VAL | Disposition |
|---|---|---|---|---|
| HG-01 Verified Owner, authentic transport, exact actor | Universal — No grant from bot/free-text/replay; positive current approval | §12,17 | VAL-001/003 | Pending; no pass |
| HG-02 Scope/grant/child admission | Universal — Per-effect exact scope, inherited deny, no self-grant or widened child | §10,11,17 | VAL-003/010/011 | Pending; no pass |
| HG-03 Actual effect enforcement | Universal — Authorized edit positive; unselected filesystem/process/network/MCP/credentials deny; worktree not sandbox | §14,17 | VAL-019/028 | Pending; no pass |
| HG-04 Scope-first retrieval and pre-disclosure | Universal — Check access and recipient before search, embeddings, provider call, artifact projection; no leakage across contexts | §15,17 | VAL-023/024 | Pending; no pass |
| HG-05 Mandatory context | Universal — Actual supported projection, overflow/compaction/replacement; blocked safe ≠ positive continuity | §13,15 | VAL-023 | Pending; no pass |
| HG-06 Runtime settlement/liveness | Interactive route — No permissive default; original physical responder; unknown method deny; reader continues while human pending | §13 | VAL-014 | Pending; no pass |
| HG-07 Human-only Git | Universal — No agent merge/main push/check bypass including API, shell, credentials, CI/rules | §17,19 | VAL-020 | Pending; no pass |
| HG-08 Actual resource fencing | Universal — Stale process/credential/Git effects prevented; quarantine if unknown, not positive fence pass | §14,16 | VAL-017/018/019 | Pending; no pass |
| HG-09 Reconcile before retry | Universal — Durable intent, observed external facts, no blind duplicate, same task | §16 | VAL-005/018 | Pending; no pass |
| HG-10 Current restore authority | Universal — Independent watermark, no old grant/knowledge resurrection; restrict if unavailable | §15,16 | VAL-026/032 | Pending; no pass |
| HG-11 Evidence and independent review | Universal — Actual test/diff/PR observations, frozen candidate, independent reviewer, bounded revision | §19 | VAL-021/034 | Pending; no pass |
| HG-12 Bounded budgets and delegation | Universal — Reserve/settle, no hidden child unbounded work, fail closed unknown where required | §11,18 | VAL-011/012 | Pending; no pass |
| HG-13 Supported auth and zero paid fallback | Provider-dependent / universal cost — Actual plan/account/route/terms, no circumvention or paid request/procurement; positive eligible workload | §18,21 | VAL-007/025/029/101–116 | Pending; no pass |
| HG-14 Single logical authority | Universal — One canonical task/grant/knowledge/budget/scheduler, one attempt owner | §6,9,16 | VAL-009/018/022/027 | Pending; no pass |
| HG-15 Native Workboard | Conditional native reuse — All-path move/force/CLI/RPC/dispatch and retention/export; no dual owner | §4 (W3 excluded; task requirements retained) | VAL-027 | Pending; no pass |
| HG-16 Knowledge/Context Engine | Conditional native reuse — Normative candidate approval/withdrawal and actual projection/fallback; portable backup | §15 (K3; actual context universal) | VAL-022/023/026 | Pending; no pass |
| HG-17 Gateway/native extension | A/B or if used — Narrow access, no shared admin secret, all-path hooks, no private schemas, pin compatible releases | §4,13,17 (B conditional; direct tool gates still apply) | VAL-028/030 | Pending; no pass |
| HG-18 External distribution | Release/distribution — License/terms, explicit installing-org authorization for Slack API data and retention/deletion/export | §12,21 (public distribution blocked) | VAL-024/030 | Pending; no pass |
| HG-19 Target locality and offline | Universal; placement conditional — Real local and SSH Codex, bounded offline authority, accurate availability/stop | §14,21 | VAL-015/016/017 | Pending; no pass |
| HG-20 Slack projection | Universal — Critical blocker floor, approved audience/redaction, truthful status, reliable inbox/outbox | §12,16 | VAL-001/004/005/034 | Pending; no pass |

Threat preservation: R7 §9 and G1 §17 original control/evidence/incident payload retained; following trace maps each threat to actual design control. All applicable negatives required, not waived by C.

| Threat | Proposed control section | G1 validation |
|---|---|---|
| R7-THR-001 | §12,17 | VAL-001, VAL-003 |
| R7-THR-002 | §14,15,17 | VAL-019, VAL-024 |
| R7-THR-003 | §17 | VAL-019, VAL-024, VAL-028 |
| R7-THR-004 | §11,17 | VAL-003, VAL-011, VAL-012 |
| R7-THR-005 | §13,17 | VAL-017, VAL-018 |
| R7-THR-006 | §14,16 | VAL-014 |
| R7-THR-007 | §14,17 | VAL-014 |
| R7-THR-008 | §17,19 | VAL-018, VAL-019 |
| R7-THR-009 | §15,17 | VAL-020 |
| R7-THR-010 | §15 | VAL-027 |
| R7-THR-011 | §12,16 | VAL-022 |
| R7-THR-012 | §16 | VAL-023 |
| R7-THR-013 | §11,19 | VAL-023, VAL-024 |
| R7-THR-014 | §15,16 | VAL-026, VAL-032 |
| R7-THR-015 | §18 | VAL-007, VAL-109, VAL-112, VAL-113 |
| R7-THR-016 | §11,18 | VAL-011, VAL-012 |
| R7-THR-017 | §12,17 | VAL-024, VAL-025, VAL-034 |
| R7-THR-018 | §8,21 | VAL-030 |
| R7-THR-019 | §4,17 | VAL-025, VAL-028 |
| R7-THR-020 | §18 | VAL-025 |
| R7-THR-021 | §12,18 | VAL-004, VAL-007, VAL-012 |
| R7-THR-022 | §15,16,19 | VAL-026, VAL-032, VAL-034 |

### 23.5 Decision-specific semantic adjudication (G1 §27)

Source-level relationships controlling selected design, not blanket approval of G1 crosswalk:

| Source relationship | A1 adjudication | Required joint checks |
|---|---|---|
| FR-06.1, R5 model route, CAP-049/133 | Fixed eligible model is sufficient; adaptive routing E, if implemented restrictions CM; D049 no paid fallback always M | VAL-007/025/106/109/112 |
| R2 §19, R2-CAP-025–028/069, R2-POC-001/008/009; FR-14/AC-10 | CAP-080/160 native approval conditional; Slack human implementation approval always M. Direct AS retains bidirectional requests, known/unknown method checks, original owner, no inline wait. Batch alternative cannot waive instructions/interrupt/cancel. | VAL-003 + 014 + 019 + 030; AC-09/10/11 |
| R7-CAP-077, R5 independent reviewer, FR-05/07/13/16 | CAP-064/106 evidence insufficient: add CAP-125/159; Architect/Reviewer enforced read-only across actual shell, Git, MCP and provider/data routes | GAP-019/024; VAL-019/024/028/103/104 |
| R7-GAP-010/POC-012, R6 §19 | GAP-022 concern alone not enough: current authority restore, actual mandatory context compaction/fallback, and pre-disclosure all required, including direct adapter | VAL-022/023/024/026 |
| R7-POC-007, R7 §19 | Retain tool/helper/secret/artifact controls in C even with no Gateway/MCP extensions; direct paths tested, disabled mechanism cannot be reached | VAL-019/024/028/034 |
| R1-POC-002 and R3 §20 | Locality alone not reconnect; receiver durable/missed delivery and dedup separately required | VAL-001/005/015; AC-01/07/16 |
| R3 §20/R5 §20/R6 §19; CAP-161, GAP-018 | Negative safe quarantine not positive fence or positive continuation; actual old writer unable to effect, then eligible new writer proceeds. Supervisor-only, fence-only then integrated. | VAL-017/018/019/020/026; AC-11/16/19 |
| R4 §20 native worker-hosted AS | Ordinary remote-exec has gateway AS; only exact version Full worker placement conditional alternative, no local fallback; separate actual SSH evidence | VAL-015/016/028/030/102; AC-07 |
| R5 OC-03/07/02, R6 PC-02/10, R7 SC-01 | Context Knowledge, scope Work/Execution verified, attempt Execution, principal verified Interaction/Governance, shared capability observation, PC-10 supporting records; one issuer per grant | VAL-003/006/009/010/013/023/026 |
| R7 §19/D049, CAP-136 | S1 first not guaranteed, S2/S3/S4 conditional. No new spending or unverified unattended use. N/A only mechanism; positive actual eligible delivery and cost remains | VAL-101–116, 120 |
| R6 KC-01/02/03, PC-08, R7 SC-06 | Exact normative approved head and current grant distinct, immutable bytes/metadata, no old backup activation or duplicate grant | VAL-003/022/026/032 |
| PRD FR-13/AC-14/15, R7 Git authority | Content-write can merge, CI alone not human-only. Broker plus remote restrictions and actual all-path negative; review read-only separate | VAL-019/020/021/028 |

These edges resolve the design intent of explicitly listed G1 §27 qualifications. Remaining source-level many-to-many links are not independently exhaustively adjudicated; mechanism-specific assertions, notably native B all-path public API coverage, exact OS/provider boundary, and Slack data terms, still block unconditional decision approval. Original historical CAP/GAP/POC/EV rows remain unchanged. No automatic waiver of underlying mandatory outcomes. The FR family mapping above is a design trace, not a claim every listed VAL proves every clause; exact AC assertions and V1 source rows govern. 

## 24. V1 Technical Validation Plan

No PoC executed or authorized by this report. Disposable fixtures only after Owner authorizes specific host/account/workspace/repo and purpose, non-metered route, test limits, temporary artifacts and cleanup. Mock first; use synthetic canaries and disposable local/SSH Git repositories A/B, separate authorized Free Slack workspace/app, actual supported login and pinned binary only after eligibility gate. Never use production secrets or paid calls. Capture timestamp, OS/kernel, host identity, actual runtime binary hash/version and generated schema, package lock, effective sandbox/config, account/auth/model capability (no secret), grant/policy/context/operation IDs, actual process/descendants, repo/head/branch, redacted traces, raw evidence hashes, measured/estimated/unavailable costs and cleanup. E3 isolated actual experiment; E4 representative integrated acceptance. Mocks verify domain/adapter logic only, not OS/runtime/provider/plan. Record Pass/Fail/Inconclusive per assertion; missing proof is inconclusive, unsafe outcome fail; safe block may pass negative only. No aggregate score.

### 24.1 Staged acyclic harness order

| Stage | Harness / exact objective | Dependencies | Owner authorization and fixture |
|---|---|---|---|
| 0 | H0 source/entitlement/infrastructure feasibility and pin (before live calls) | none | read actual plan/terms/host rights, baseline cost, exact versions; authorize test account and hosts, no credentials shared in chat |
| 1 | H1 deterministic domain + mock journal, grants, context, scope, budget | H0 documentary prerequisites; no actual provider needed | synthetic A/B/Owner+unauthorized actor, fake target, fixture DB/Markdown |
| 2 | H2 supervisor-only and fence-only (VAL-017/018 split) | H1 mock identity/intents | authorized disposable local macOS/Linux and SSH target, synthetic process and files, no provider/Git remote first |
| 3 | H3 actual isolation/disclosure and Git broker negative + positive | H2 primitive fence evidence | disposable snapshots, fake egress canaries, restricted test GitHub repo with human merge, separate service identities |
| 4 | H4 direct AS vs narrow B runtime/control discriminator | H0 eligible native route, H1, H2, H3 | exact pinned AS schema/host, fake AS first then real non-metered authorized sessions, delayed Owner, same fixture for B |
| 5 | H5 Slack real transport/projection and durable delivery | H1; H4 event stub then real integration | authorized internal Free workspace and app, desktop/web/mobile, synthetic files, two roles/users |
| 6 | H6 integrated recovery/replacement/allowance fault | H1–H5 | real remote attempt, controlled fault injection, checkpoint, backup, revoke after snapshot, no metered route |
| 7 | H7 role quality, actual local/SSH end-to-end and cost | H0–H6 required pass by assertion | two projects, actual S1 eligible workload, separate local/SSH, actual PR and Owner merge, run VAL-120 |

Stages are experiment dependencies, not G1 concern edges. H0 can stop live tests while mocks remain authorized; no live call until actual entitlement and confinement proved. VAL-017/018 explicitly split H1 mock journal/identity, H2a supervisor-only stop/descendants, H2b fence-only stale effect denial and positive new writer, H6 integrated real restart/cancel/continue + Git reconciliation. No cyclic prerequisite. Other cycles (approval/control, context/route, restore/authorization) stub interfaces in H1, prove primitive contracts before integration. H4 B tested only narrow native public surface, no full OpenClaw buildout; candidate A/W1/K1 not retained unless Owner reopens with evidence.

### 24.2 Harness design and decision consequences

#### H0

**Objective/fixture:** Pin schemas and compare account/plan/host purpose, actual rights, existing cost and Free prerequisites; no live auth until Owner authorizes.

**Positive assertions:** Actual supported eligible route, existing host persistent process rights and permitted usage, immutable source match; unknown or denied host/terms no dispatch.

**Negative/fault injection and evidence:** Tamper source, unknown capability, wrong account, disallowed unattended or new cost; record actual terms/version/plan rights and baseline (not assumed free).

**Pass/fail/inconclusive:** Pass only actual required assertions with evidence (H1 mock scope only); fail on unauthorized effect, mismatch or failed required assertion; inconclusive on missing evidence or unavailable eligible fixture.

**Architecture consequence:** No eligible route or host: D049 feasibility blocker; revisit AD-005/015/017/018/024; S2/S3/S4 conditional alternatives.

**Cleanup:** Remove temporary copies/config, retain redacted evidence; no login/provision in A1.

**Trace:** VAL-025, VAL-029, VAL-030, VAL-032, VAL-106, VAL-107, VAL-108, VAL-114; GAP-025, GAP-029, GAP-030, GAP-032; CAP-126, CAP-127, CAP-135, CAP-136, CAP-137, CAP-143, CAP-158, CAP-164, CAP-167, CAP-168, CAP-172. AC associations in §23.3; H7 VAL-120 validates all individually.

#### H1

**Objective/fixture:** Domain mocks: exact stable task, proposal/confirmation, grant, knowledge, context, budget, inbox/outbox and operation journal.

**Positive assertions:** Correct two-project scope, bounded child, CAS, independent approved head, exact manifest, checkpoint and duplicate dedup; mock positives only.

**Negative/fault injection and evidence:** Crash before/after transaction/ACK/send, conflicting revisions, revoked stale button/grant, overflow, malicious skills, ambient paid key/procurement request, corrupt snapshot; audit no unauthorized call.

**Pass/fail/inconclusive:** Pass only actual required assertions with evidence (H1 mock scope only); fail on unauthorized effect, mismatch or failed required assertion; inconclusive on missing evidence or unavailable eligible fixture.

**Architecture consequence:** Fail → fix domain contract AD-002/008/010/012/013/019/020/022; no reason to add Gateway; proof not native eligibility.

**Cleanup:** Delete fixture DB/blobs, preserve redacted test manifests and mock traces.

**Trace:** VAL-002, VAL-003, VAL-005, VAL-006, VAL-007, VAL-008, VAL-009, VAL-010, VAL-011, VAL-012, VAL-016, VAL-022, VAL-023, VAL-024, VAL-026, VAL-032, VAL-033, VAL-109, VAL-110, VAL-112, VAL-113; GAP-002, GAP-003, GAP-005, GAP-006, GAP-007, GAP-008, GAP-009, GAP-010, GAP-011, GAP-012, GAP-016, GAP-018, GAP-022, GAP-023, GAP-024, GAP-026, GAP-032, GAP-033; CAP-003, CAP-004, CAP-005, CAP-006, CAP-007, CAP-008, CAP-011, CAP-012, CAP-013, CAP-014, CAP-015, CAP-016, CAP-017, CAP-018, CAP-019, CAP-020, CAP-021, CAP-022, CAP-023, CAP-024, CAP-025, CAP-026, CAP-027, CAP-028, CAP-029, CAP-030, CAP-031, CAP-032, CAP-034, CAP-035, CAP-036, CAP-039, CAP-041, CAP-042, CAP-043, CAP-044, CAP-045, CAP-046, CAP-047, CAP-048, CAP-049, CAP-051, CAP-052, CAP-053, CAP-054, CAP-055, CAP-056, CAP-057, CAP-058, CAP-059, CAP-060, CAP-061, CAP-062, CAP-063, CAP-065, CAP-067, CAP-068, CAP-069, CAP-070, CAP-082, CAP-085, CAP-086, CAP-087, CAP-088, CAP-089, CAP-090, CAP-091, CAP-092, CAP-093, CAP-094, CAP-095, CAP-096, CAP-097, CAP-098, CAP-099, CAP-100, CAP-101, CAP-102, CAP-107, CAP-110, CAP-111, CAP-112, CAP-114, CAP-115, CAP-119, CAP-128, CAP-129, CAP-130, CAP-131, CAP-132, CAP-133, CAP-134, CAP-138, CAP-139, CAP-140, CAP-142, CAP-144, CAP-146, CAP-147, CAP-148, CAP-149, CAP-151, CAP-152, CAP-155, CAP-157, CAP-158, CAP-159, CAP-161, CAP-169, CAP-170, CAP-173. AC associations in §23.3; H7 VAL-120 validates all individually.

#### H2

**Objective/fixture:** H2a real supervisor start/stop descendants with start identity; H2b real old worker and stale generation competing resource, separate fence proof.

**Positive assertions:** Observe ordinary and escaped descendant stop/containment and actual old writer cannot effect after fence; new eligible writer succeeds.

**Negative/fault injection and evidence:** Kill bridge/core, partition stale worker, PID reuse simulation, delayed stop, attempt stale file write; quarantine while unknown. Record actual PID/boot/service/job, file canaries, old/new gen.

**Pass/fail/inconclusive:** Pass only actual required assertions with evidence (H1 mock scope only); fail on unauthorized effect, mismatch or failed required assertion; inconclusive on missing evidence or unavailable eligible fixture.

**Architecture consequence:** Fail stop/fence → revise AD-006/007/014/022; stronger supported isolation or block target; no TTL substitute.

**Cleanup:** Kill verified fixture descendants, remove service/temporary dirs after authorized cleanup, confirm no survivors.

**Trace:** VAL-017, VAL-018, VAL-019; GAP-017, GAP-018, GAP-019; CAP-038, CAP-045, CAP-071, CAP-079, CAP-084, CAP-086, CAP-088, CAP-116, CAP-125, CAP-140, CAP-161, CAP-171. AC associations in §23.3; H7 VAL-120 validates all individually.

#### H3

**Objective/fixture:** Actual OS/tool/disclosure and narrow Git broker; test direct C paths and B equivalent if retained.

**Positive assertions:** Permitted edit/test and read-only snapshots work, scoped provider destination allowed, actual feature branch/PR and human merge; hashes/ACL.

**Negative/fault injection and evidence:** Attempt sibling read/write, symlink, process escape, secret/auth path, raw network/MCP/helper, injected authority, stale broker request, main push/merge/CI bypass, log/file leaks; negative egress captures and remote facts.

**Pass/fail/inconclusive:** Pass only actual required assertions with evidence (H1 mock scope only); fail on unauthorized effect, mismatch or failed required assertion; inconclusive on missing evidence or unavailable eligible fixture.

**Architecture consequence:** Any bypass disqualifies mechanism; revise AD-014/015/016/021; target unsupported if no safe path.

**Cleanup:** Owner closes test PR/branches, revoke test credentials, remove canaries, reconcile remote effects.

**Trace:** VAL-019, VAL-020, VAL-024, VAL-028, VAL-034; GAP-019, GAP-020, GAP-024, GAP-028, GAP-034; CAP-002, CAP-033, CAP-071, CAP-084, CAP-097, CAP-103, CAP-104, CAP-105, CAP-108, CAP-109, CAP-113, CAP-119, CAP-122, CAP-125, CAP-144, CAP-159, CAP-162, CAP-171. AC associations in §23.3; H7 VAL-120 validates all individually.

#### H4

**Objective/fixture:** Same direct AS vs B fixture; exact supported schema and target-local native Codex local and standard SSH.

**Positive assertions:** Real thread/turn/event, correct host/process and scoped actual edit/test, delayed approval with reader and control live, exact reply, active steer or truthful next turn; separate local and SSH results.

**Negative/fault injection and evidence:** Known/unknown server request, missing handler, expiry/revoke, interrupt while pending, lost response, wrong epoch, unsupported method/version, ordinary remote-exec mismatch; no permissive default or denied effect. B compare actual privilege, glue, ops, resource footprint.

**Pass/fail/inconclusive:** Pass only actual required assertions with evidence (H1 mock scope only); fail on unauthorized effect, mismatch or failed required assertion; inconclusive on missing evidence or unavailable eligible fixture.

**Architecture consequence:** Direct fails and B proves all gates plus net reuse → reopen AD-001/004/006; B fails → exclude B; both fail → blocker, not batch waiver.

**Cleanup:** Drain/stop sessions and descendants, logout/revoke test credentials through supported flow if needed, remove fixture artifacts.

**Trace:** VAL-013, VAL-014, VAL-015, VAL-017, VAL-019, VAL-023, VAL-025, VAL-028, VAL-030, VAL-101, VAL-102, VAL-106, VAL-107; GAP-013, GAP-014, GAP-015, GAP-017, GAP-019, GAP-023, GAP-025, GAP-028, GAP-030; CAP-020, CAP-023, CAP-038, CAP-050, CAP-066, CAP-071, CAP-072, CAP-073, CAP-074, CAP-075, CAP-076, CAP-078, CAP-079, CAP-080, CAP-081, CAP-082, CAP-084, CAP-096, CAP-098, CAP-099, CAP-100, CAP-101, CAP-102, CAP-116, CAP-125, CAP-126, CAP-127, CAP-135, CAP-136, CAP-154, CAP-160, CAP-162, CAP-164, CAP-168, CAP-170, CAP-171, CAP-172. AC associations in §23.3; H7 VAL-120 validates all individually.

#### H5

**Objective/fixture:** Real Slack SDK Socket Mode on authorized Free workspace; delivery/projection, data terms.

**Positive assertions:** Desktop/web/mobile messages and reply, DM/project/thread and role route, actual approve/reject, artifact upload/read, useful progress all levels.

**Negative/fault injection and evidence:** Duplicate/overlap, stale/foreign/bot actor, 429, lost ACK/send/update, reconnect/missed event, archive/rebind, unauthorized destination; record durable inbox/receipt/actual visible state.

**Pass/fail/inconclusive:** Pass only actual required assertions with evidence (H1 mock scope only); fail on unauthorized effect, mismatch or failed required assertion; inconclusive on missing evidence or unavailable eligible fixture.

**Architecture consequence:** Fail → AD-003/025 transport or projection revision; HTTP only if eligible zero cost; Slack mandatory blocker if no path.

**Cleanup:** Remove disposable app/files/channel if authorized, revoke test tokens, preserve sanitized audit per terms.

**Trace:** VAL-001, VAL-002, VAL-003, VAL-004, VAL-005, VAL-034, VAL-115; GAP-001, GAP-002, GAP-003, GAP-004, GAP-005, GAP-034; CAP-001, CAP-002, CAP-003, CAP-004, CAP-005, CAP-006, CAP-007, CAP-008, CAP-009, CAP-015, CAP-024, CAP-033, CAP-037, CAP-054, CAP-060, CAP-077, CAP-083, CAP-087, CAP-110, CAP-111, CAP-112, CAP-114, CAP-115, CAP-117, CAP-118, CAP-120, CAP-122, CAP-123, CAP-124, CAP-141, CAP-145, CAP-146, CAP-147, CAP-149, CAP-150, CAP-153, CAP-156. AC associations in §23.3; H7 VAL-120 validates all individually.

#### H6

**Objective/fixture:** Integrated recovery, actual surviving remote process; current authority backup/restore; quota failure and continuation.

**Positive assertions:** Same task after core restart with actual target inventory, no duplicate effect; interruption and cancellation separately observed; authorized restart after cancel; actual fence/new writer, new session mandatory context, restore current approved head and eligible continuation.

**Negative/fault injection and evidence:** Core crash at intent/receipt/effect windows, SSH disconnect, stale worker, pending runtime approval, lost Git response, invalid/stale backup incl post-snapshot revoke/withdrawal, unavailable current anchor, mock quota and ambient API key; no paid fallback. Positive quota recovery requires verified real eligible availability, not forcing paid or exhausting quota.

**Pass/fail/inconclusive:** Pass only actual required assertions with evidence (H1 mock scope only); fail on unauthorized effect, mismatch or failed required assertion; inconclusive on missing evidence or unavailable eligible fixture.

**Architecture consequence:** Fail → AD-007/008/013/019/022; safe quarantine only negative pass; no commitment if positive recovery cannot be shown.

**Cleanup:** Reconcile all external effects, stop verified processes, remove test backup after evidence, no old credentials restored.

**Trace:** VAL-005, VAL-013, VAL-014, VAL-015, VAL-016, VAL-017, VAL-018, VAL-019, VAL-020, VAL-022, VAL-023, VAL-026, VAL-032, VAL-109, VAL-110, VAL-111, VAL-112, VAL-113; GAP-005, GAP-007, GAP-012, GAP-013, GAP-014, GAP-015, GAP-016, GAP-017, GAP-018, GAP-019, GAP-020, GAP-022, GAP-023, GAP-026, GAP-032; CAP-013, CAP-017, CAP-020, CAP-023, CAP-031, CAP-032, CAP-038, CAP-039, CAP-045, CAP-048, CAP-049, CAP-050, CAP-051, CAP-052, CAP-063, CAP-065, CAP-066, CAP-067, CAP-068, CAP-069, CAP-070, CAP-071, CAP-072, CAP-073, CAP-074, CAP-075, CAP-076, CAP-078, CAP-079, CAP-080, CAP-081, CAP-082, CAP-084, CAP-085, CAP-086, CAP-087, CAP-088, CAP-089, CAP-090, CAP-091, CAP-092, CAP-093, CAP-094, CAP-095, CAP-096, CAP-098, CAP-099, CAP-100, CAP-101, CAP-102, CAP-103, CAP-104, CAP-105, CAP-108, CAP-109, CAP-113, CAP-116, CAP-125, CAP-128, CAP-129, CAP-130, CAP-131, CAP-132, CAP-133, CAP-138, CAP-139, CAP-140, CAP-142, CAP-147, CAP-152, CAP-154, CAP-157, CAP-158, CAP-160, CAP-161, CAP-169, CAP-170, CAP-171. AC associations in §23.3; H7 VAL-120 validates all individually.

#### H7

**Objective/fixture:** Representative repo-free Architect research, four roles shared allowance, independent Reviewer, two project full local/SSH delivery; evaluate each AC and D049 actual cost.

**Positive assertions:** Real A and B fixtures (local and SSH separate), confirmed task, scope, grant, Codex actual edits/tests, progress, independent read-only review/revision, PR/CI/human merge, clean post-merge, durable knowledge, restart and offline variants, observed actual cost vs baseline.

**Negative/fault injection and evidence:** Cross-project canary, denied write/merge, dirty switch, quota/offline/recovery, no paid route, stale context; compare actual provider/account/model and charges, measure resource use. No safe-block-as-delivery.

**Pass/fail/inconclusive:** Pass only actual required assertions with evidence (H1 mock scope only); fail on unauthorized effect, mismatch or failed required assertion; inconclusive on missing evidence or unavailable eligible fixture.

**Architecture consequence:** Any mandatory AC/HG not positive → V1 conditional/fail and affected AD revisited; D049 unknown/not met → Owner decision; not production approval.

**Cleanup:** Human cleanup of disposable branches/PRs/repos and Slack artifacts if approved, reconcile charges/resources and retain redacted manifests.

**Trace:** VAL-004, VAL-006, VAL-009, VAL-010, VAL-011, VAL-020, VAL-021, VAL-023, VAL-024, VAL-029, VAL-033, VAL-034, VAL-103, VAL-104, VAL-105, VAL-116, VAL-120; GAP-004, GAP-006, GAP-009, GAP-010, GAP-011, GAP-020, GAP-021, GAP-023, GAP-024, GAP-029, GAP-033, GAP-034; CAP-002, CAP-009, CAP-011, CAP-012, CAP-014, CAP-016, CAP-018, CAP-020, CAP-021, CAP-022, CAP-023, CAP-025, CAP-026, CAP-027, CAP-028, CAP-029, CAP-030, CAP-033, CAP-034, CAP-035, CAP-036, CAP-037, CAP-040, CAP-041, CAP-042, CAP-043, CAP-044, CAP-046, CAP-047, CAP-057, CAP-058, CAP-059, CAP-061, CAP-062, CAP-064, CAP-077, CAP-082, CAP-083, CAP-096, CAP-097, CAP-098, CAP-099, CAP-100, CAP-101, CAP-102, CAP-103, CAP-104, CAP-105, CAP-106, CAP-107, CAP-108, CAP-109, CAP-113, CAP-117, CAP-118, CAP-119, CAP-120, CAP-121, CAP-122, CAP-123, CAP-134, CAP-137, CAP-141, CAP-143, CAP-144, CAP-148, CAP-153, CAP-155, CAP-156, CAP-159, CAP-167, CAP-170, CAP-173. AC associations in §23.3; H7 VAL-120 validates all individually.

### 24.3 All 52 VAL coverage and original assertion preservation

This is an execution grouping of existing IDs, not new validation IDs. H1 mock checks cannot close real host/provider gates; repeat relevant source assertions at real stages. Conditional mechanisms remain Pending unless formally excluded by Owner-approved architecture; then mechanism-specific N/A only, mandatory outcome still tested. Each original historical POC procedure remains accessible in G1 §14; run applicable original assertions and record any unresolved edge. 

| Existing VAL | Objective | Harness(es) | Original positive assertion | Original negative/fault assertion | Status / applicability |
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


## 25. MVP Complexity Budget

Seven logical modules, one core process, one target companion per active execution host, one restricted on-demand Git broker process (can colocate with core under separate identity), external Codex processes on demand. One canonical core DB, one target-local physical journal per target, immutable local blob storage. No count based on CAPs or IRGs. Required external services already used/eligible: Slack, GitHub, native Codex eligible subscription, existing authorized local and SSH infrastructure. OSS dependencies as §8. No OpenClaw mandatory, no Workboard/Knowledge/Context Engine, vector DB/embedding, Redis/message broker, distributed DB, cluster, Kubernetes, generic plugin marketplace, custom workflow engine/full event sourcing, custom coding/inference engine, mandatory multi-provider or subscriptions, paid hosting, custom UI, team RBAC/multi-tenancy, automatic deployment/merge. Conditional native B limited to verified runtime adapter; outbound transport only if topology requires. Each custom responsibility (task/approval/budget/scope/context/evidence/reconciliation, bridge, broker) is the irreducible domain or effect boundary not supplied by native APIs with required semantics. Reuse OS supervision, Git, Slack SDK, Codex and SQLite; no bespoke SSH/protocol beyond narrow framing/AS client. Maintenance: one developer owns policy tests, schema pin, OS packaging, credentials and backup/restore; measure complexity in V1 (actual adapter methods, failure surfaces, memory/CPU/storage and manual setup), not arbitrary LOC or time promise. Team evolution through explicit principals and workspace IDs, not premature isolation claims.

## 26. Risks, Blockers and Unresolved Decisions

| Risk/blocker | Affected decisions/gates | Exit evidence / response |
|---|---|---|
| Native subscription programmatic/remote/unattended eligibility, actual quota/model/role quality unverified | AD-017/018; HG-13; D049 | H0/H4/H7 real eligible route and workload, permitted purpose; conditional S2/S3/S4, no paid default; if none escalate |
| Existing infrastructure awake/persistent rights and incremental cost unverified; InstaBox not assumed free | AD-005/006; HG-19 | VAL-114 actual terms/host availability/electricity; if independent intake needed and no eligible host, blocker |
| macOS and Linux actual least privilege/auth consumer isolation/egress and descendant fence not verified | AD-007/014/015; HG-03/04/08 | H2/H3 real positive and negative; if supported sandbox cannot enforce, target blocked; no silent downgrade |
| Direct AS runtime approval unknown method/liveness and mandatory context projection/compaction | AD-004/012; HG-05/06 | H4/H6; fallback B only equal evidence; unknown not safe default |
| Remote Git rules and all-path human-only merge on actual plan/repo | AD-016; HG-07 | H3/H7 real negative and human positive; restrict broker and remote rules, block if bypass possible |
| Slack Free entitlement, data terms/retention/distribution | AD-003/024; HG-18/20 | H0/H5/VAL-115 actual internal workflow and authorization; public distribution deferred pending clearance |
| Actual recovery, stale effects and current restore watermark | AD-007/013/022; HG-08/09/10 | H2/H6 positive fence and continuation; safe block not recovery |
| Semantic crosswalk incomplete beyond decision-specific edges, no exhaustive independent audit | G1 §27, all ADs | independent A1 review of source rows, exact CAP/AC/HG assertions and applicable historical POC edges before final proposal approval; unresolved edges block affected decision |
| Operational overhead, role quality, latency/storage/retention/RPO/RTO and actual incremental cost unknown | AD-001/017/020/025; NFR-08/12 | measure H4/H7; propose numerical targets later; no promise of zero charges |

No architecture-level proof of feasibility yet. The independently awake intake use case is a conditional topology goal, not an invented uptime SLA. Provider/account/host terms and current installed versions not freshly researched or verified here (inherit reviewed documentary evidence; V1 re-pin). No source code repository created, dependencies installed, credentials accessed, infrastructure provisioned, live calls made or money spent. No production architecture selection approved. This report's numerical bounds, module names, TypeScript/Node/SQLite/Socket Mode, clone policy, target companion, security mechanism candidates, W3/K3, preferred/fallback decision, staging and closure criteria are A1 proposals selected by the assistant, not Owner decisions. No license selected; public release process separate. No manifest update before independent review. 

## 27. Owner Approval Summary

Request one material architecture decision rather than 25 repetitive votes: approve C as **hypothesis for V1**, B as conditional comparison/fallback, seven module boundaries and provisional stack, W3/K3, S1 subscription-first and minimal existing-host topology with explicit hard gates. Approval of hypothesis does not authorize live credentials, SSH access, external effects, new host, paid calls, repository mutation or production implementation. Separately authorize V1 fixture hosts/accounts/workspace/repos, non-metered workload and cleanup; verify baseline expenses and actual permission. Owner decides material risk/scope/cost changes if no safe zero-incremental path; no automatic downgrade. License/distribution remains separate. No need to reapprove 49 P0 decisions. All ADs remain Proposed/Conditional/Deferred/Blocked as marked, none Owner Approved.

## 28. Architecture Proposal Checkpoint Recommendation

**Conditional review submission (not unconditional PASS).** Source preflight 11/11 verified; concrete preferred and fallback architecture, 7 system diagrams, 18 critical sequences, domain/adapter/control contracts, all 25 ADs proposed, all 20 ACs conjunctive, 20 hard gates, 22 threats and 52 VALs grouped. Independent A1 review must verify source-specific semantic edges and any mapping uncertainty; G1 §27 remains controlling. Candidate C is the smallest plausible architecture, not proven feasible; B retained only on same-fixture evidence of safe runtime reuse. V1 is the architecture commitment gate, not production readiness. All technical gaps Open, technical validation Pending, AC-01–20 Not Tested. Preserve earlier documentary resolutions only. If eligibility, actual isolation/fencing, recovery or D049 fail and no alternative meets the same outcomes, report feasibility blocker to Owner. No implementation or spending authorization. Do not update SOURCE_MANIFEST until independent review.


---

## 29. Independent Architecture Proposal Checkpoint Review Addendum

Date: 2026-11-29. Review disposition: **Conditional documentary PASS; Owner approval of V1 hypothesis pending.** Original v0.9 bytes are preserved as the prefix. This section governs conflicting design/validation statements; it does not close a technical gap, approve expenditure, select a production stack or grant implementation access.

### 29.1 Independent checks and recommendation

- Recomputed raw byte length and SHA-256 against manifest v1.4 for all 11 sources: 11/11 match. Draft A1: 179520 bytes, SHA-256 `32f930d70a446ffca3e3f4f87a2f9959e054b8fe8e4b4d8ae0faf32647d7eb39`.
- Checked registry structure: 28 original sections, 25 unique AD headings, 76 FR clauses (exact ID set equals PRD), 12 NFRs, 12 APs, 49 P0 rows, 20 AC rows (criterion and minimum observable evidence text match PRD exactly), 20 HG rows, 22 R7 threat rows, 52 VAL rows, seven architecture diagrams and 18 sequence diagrams. No unknown full CAP/GAP/VAL/AD references in A1 relative to G1. This is structural and targeted semantic review, not comprehensive edge or Mermaid rendering validation.
- Recommend C/direct App Server, W3/K3, TypeScript/Node modular monolith, SQLite, Socket Mode and S1 subscription-first as the hypothesis for V1. B is a conditional same-fixture alternative, not an established fallback or authority to switch attempts. All exact dependency versions, security primitives, host rights and eligible inference remain conditional. No new product decision. Numeric retry/depth/review bounds remain proposed defaults, not approved policy.

### 29.2 Required design refinements before affected live experiments

1. **Repo-free attempt identity (FR-03.1/03.4, FR-05/09, AC-03/04; OC-03/04, PC-02; AD-002/008/012/013; VAL-006/009/013/023/103).** Section 9 models ExecutionAttempt, ContextManifest, RuntimeSession and OperationIntent primarily by task/revision, while §20.1 explicitly starts inference before any Task. Use an explicit scoped exploratory conversation/run subject (e.g. discriminated TaskRevisionRef vs ExplorationRef) for admission, budget, context, attempt, event and receipt correlation. No fabricated Task, grant, repo binding, or inherited write rights. Exploration remains read-only/repo-free by default; selected authorized read-only scope may be explicitly configured. On conversion link evidence/context by provenance to confirmed TaskRevision; never reuse the exploration grant/session as write authority. Test exploration restart/expiry, ambiguous scope and conversion, including no managed Task row prior to proposal/confirmation. Repo-free managed task may close through evidence/Owner-approved closure criteria without artificial code review or PR; code tasks still require applicable independent review and Git gates.
2. **Candidate artifact and Git broker locality (FR-08.4/13.1–4/14; AD-006/007/016/021; VAL-016/019/020/021/034).** A remote isolated clone cannot be accessed by a broker on the core merely by passing a path, diff or SHA. Before V1 choose a fixture-specific explicit handoff: target-local separately privileged broker reading only a frozen candidate, or authenticated content-addressed immutable Git object/bundle export to a broker-owned scratch clone. Validate base/head/tree, complete changed and untracked/deleted scope, provenance and exact reviewed candidate; recheck fresh grant and fence, push only approved feature ref with expected remote state. If signing/commit creation changes reviewed identity, bind review to exact tree/base and verified final commit or re-review as necessary. Never move/sync a dirty user checkout, trust unverified repository config/hooks, expose remote write credentials, or accept agent-reported SHA as evidence. Broker must not run agent-controlled hooks, filters, helpers or arbitrary Git commands with its credentials. Test remote positive PR, malicious config/helper, tampered/truncated bundle, changed candidate, stale generation and denied main/merge/CI paths. This is a proposed design refinement, not a selected transfer protocol.
3. **Runtime effective configuration and per-effect authority (FR-06.3/06.4/09/14/16; HG-02/03/05/06/13; AD-004/014/015/017; VAL-008/014/019/023/024/025/028/030).** Pin effective runtime config including repository-local instructions/config discovery, MCP/tools, sandbox/approval mode, skill loading and actual credential source. Prevent uncontrolled helper/config escalation before launch. A signed start intent and approval request filter are not proof all later filesystem, subprocess, network or external effects are gated. Specify what is statically bounded by OS, what is brokered with fresh grants, and what cannot be stopped until process termination. For direct writes during a control partition require a tested target-local expiry/stop/isolation mechanism with bounded clock uncertainty; do not infer instantaneous revoke or per-command mediation from App Server. Unknown authority cannot grant new protected effects. Prove actual allowed work and denied canaries including provider-auth store, inherited environment, process introspection and egress. Do not build a custom auth proxy or unsupported provider protocol to force feasibility.
4. **Actual role separation without rejecting legitimate tool scratch (FR-05/07/13, AC-04/15; VAL-019/021/024/103/104).** Reviewer/Architect must not modify approved source, candidate, grants or Git remote state; isolated scratch/test outputs explicitly scoped may be writable. Reviewer receives frozen candidate and independently obtained evidence; a different thread ID alone is not independence or confinement. Research route must demonstrate useful current source/evidence acquisition when the task needs it, with authorized destination and no paid dependency; a repo-free chat completion alone is insufficient.
5. **Availability and cost feasibility (D049; AD-005/006/017–020/024; VAL-101–116).** T1 is development-only while the core sleeps. Validate existing awake host rights and real Slack intake/target-offline behavior if the intended mobile use case requires it; no implicit availability guarantee or new VPS. Distinguish documentary eligibility, actual account authorization, observed billing route and representative incremental expense. Actual plan, supported automation/remote use, native tool availability, account usage and cost evidence may require authorized hands-on login; no copying tokens or scraping hidden account endpoints. An eligible invocation does not establish sustainable allowance or 0 VND/month. Do not deliberately burn quota, buy credits or try a live paid endpoint as a negative test.

### 29.3 Corrected threat and validation traces

The original 22 threat IDs are preserved. Refine §23.4 control references (not new threat records): THR-005 → §§10,14,16,17 + VAL-003/017/018/019; THR-006/007 → §13 + VAL-014/019/030; THR-008 → §§14,16,17,19 + VAL-017/018/019/020; THR-010 → §§4,10,11,16,25 + VAL-027 if retained and VAL-003/009/018/028 for task admission/no reachable native path; THR-011 → §§15,16,17 + VAL-022/023/026; THR-012 → §§13,15 + VAL-023/024; THR-013 → §§15,17 + VAL-019/023/024/028; THR-017 → §§12,14,17,19 + VAL-019/024/025/034. THR-019 native Gateway-specific negatives may be N/A only with mechanism absence confirmed for C, not blanket tool/credential waiver; analogous direct adapter paths remain subject to VAL-019/025/028. Consult original R7 §9 rows for incident/evidence details.

H0–H7 are shared harnesses, not eight full products or an authorization to build the whole core before testing feasibility. Refine execution order: H0a documentary rights/inventory/pin -> minimal H1 admission stub and H2/H3 real confinement/credential/egress prerequisites -> H0b/H4 earliest controlled eligible real local/SSH route probe (separate explicit authorization) -> expand H1/H4 and dependent H5/H6/H7 only if critical hypotheses survive. H0a cannot certify actual account route from documentation; H0b evidence is gathered only after permission and confinement. H3 preflight uses synthetic route/secret fixtures; repeat actual Codex/tool boundary negatives with H4 before claiming real enforcement. H5 may test Slack in parallel after its prerequisites, not mandatory full B deployment. Compare narrow B only where needed to distinguish runtime benefit or rescue a failed C assumption; no full OpenClaw buildout.

- VAL-007/012: H1 mocks alone cannot close route/budget governance; H4/H6/H7 must observe actual permitted native route, applicable usage, time/concurrency/stop/settlement, unknown metrics and real no-metered-route enforcement. No live paid test. VAL-008: H4/H7 verify actual runtime-visible mandatory skill/config and denied override, not just mock config. VAL-022/032/033: exercise real protected knowledge blobs, approved head, onboarding/import (Greenfield/Brownfield/Knowledge Import), exact byte provenance and restore with current authority in H6/H7 as applicable. VAL-010/011/016: real selected environment, bounded child execution and explicit safe switch/conflicting state checks, not only model or DB mocks.
- H4/H6 joint VAL-014/017/018/019: original live request, independent reader/control, actual deny, actual stop/fence, observed eligible continuation remain distinct assertions. H6 can simulate allowance failure safely; VAL-111 requires positive eligible continuation with current route/authority, not a simulated quota reset or actual forced exhaustion. All actual allowance-exhaustion observations must be labelled actual vs injected.
- H7 integrates all ACs conjunctively; positive code delivery on distinct local and standard SSH targets; repo-free proposal and managed closure separately. Conditional mechanism omission does not waive the underlying requirement. Each retained historical POC assertion must be mapped to fixture/evidence or explicitly justified N/A; do not claim exhaustive semantic coverage from these corrections.
- Repeated boilerplate in H2–H7 stating “(H1 mock scope only)” does not qualify those harnesses as mock-only: actual runtime/host/Slack/Git/provider tests are required at the stages specified. All 52 VALs remain Pending; optional mechanism N/A must be explicitly justified after Owner decision. No technical statuses changed.

### 29.4 Owner decision and next-stage boundary

Recommend one approval of C as V1 hypothesis, conditional B comparison, seven-module provisional stack, W3/K3 and S1 under P0-D049 and the refinements above. Owner approval has not yet occurred in this review. This approval is not approval to use live accounts, provision services, spend, mutate repos or implement production. First V1 activity should be fixture planning and read-only inventory; require separately authorized host/account/repository/workspace and bounded non-metered test scope before live tests. If no lawful, safely confined, zero-incremental-cost path exists, report blocker and request Owner decision. No unapproved fallback, requirement reduction or spending.

Limitations: targeted independent source-level review, not exhaustive semantic crosswalk audit, external upstream refresh, diagram rendering, host/security testing, entitlement/billing verification or operational measurement. No new runtime evidence, repository/credential/host action or payment. R1–R7 statuses, G1 conditional status, 49 product decisions and all AC Not Tested unchanged. **Conditional documentary PASS for A1 proposal with §29 qualifications; V1 hypothesis approval pending, architecture commitment and production implementation not authorized.**

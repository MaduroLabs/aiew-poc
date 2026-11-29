# AIEW — R4: OpenClaw Capability Research

| Field | Value |
|---|---|
| Version | 1.0 — documentary research + independent review |
| Research date | 2026-11-28 (Asia/Bangkok) |
| Status | Documentary checkpoint recommended after §20 reconciliation; Owner acceptance and technical validation Pending |
| Author role | Principal Software Architect / AI Agent Systems Engineer / Open-source Runtime Research Lead |
| Product baseline | Project Knowledge v1.0, PRD v1.0, P0-D001–048 |
| Upstream release anchor | OpenClaw v2026.11.10 release notes observed; latest stable and immutable source pin not established |
| Next stage | R5, subject to source reconciliation and owner checkpoint review |

> Review note: §§1–19 retain the original v0.9 research perspective; §20 supersedes the original source-integrity HOLD and records the new evidence and corrected registry dispositions.

## 1. Executive assessment

OpenClaw is a materially relevant runtime candidate, not a preselected AIEW platform. Current upstream documents describe a Gateway with authenticated channel connectors, agent/session routing, provider and harness selection, a native Codex App Server plugin, paired nodes, SSH-backed placement, extensible tools and policy hooks, managed worktrees, and optional domain-like Workboard and Knowledge plugins. These are stronger reuse candidates than treating OpenClaw as a generic chatbot or a shell launcher. Nevertheless, the required AIEW engineering lifecycle and authority model have not been demonstrated end to end.

**Material findings**

1. Native Slack transport covers ordinary chat, thread routing, interactivity, files and progress. The current English documentation also describes Agent View and agent-session status. A Slack session key is not an AIEW task binding. Slack Code and the native Slack Agent Tasks Tab remain unverified; an OpenClaw task card or sidebar is not evidence of either.
2. The official `codex` harness uses a bidirectional App Server client; ACP/acpx is a distinct path, not the same protocol. Static client code supports concurrent server-request dispatch, typed denial defaults for known unanswered approvals, and process-local connection generations. This is significant reuse potential, but neither the complete approval routing implementation nor externally visible event coverage was verified against the current release.
3. In the inspected Codex client, a server request is dispatched asynchronously rather than awaited by the message parser; known unhandled command/file approvals are denied and permission grants are empty. The generic timeout branch applies to dynamic tool calls, **not all approval categories**. Human approval liveness, settlement ownership and restart handling remain gating risks. This is evidence about OpenClaw's client, not the missing R2 Section 19 or Python SDK implementation.
4. Distinguish remote Gateway access over SSH, SSH-backed worker provisioning, paired-node command execution, Codex remote-exec placement and a target-local App Server. In documented Codex remote-exec placement, the App Server and inference stay at the Gateway; commands/filesystem operate remotely. This does not by itself satisfy FR-09.1's target-local Codex run or R3 persistent execution requirements. Whether this distinction requires a product-approved equivalence determination belongs to A1/owner, not R4.
5. The old shared Tasks/TaskFlow ledger was removed in v2026.9.7. Do not design against stale TaskFlow pages. The current Workboard plugin has its own durable cards, run attempts, claims, proof, dependency links and reconciliation; evaluate that supported surface separately. The Knowledge plugin in current release notes has scoped/versioned Markdown, evidence and correction workflows; this materially changes reuse analysis, without making native memory authoritative by default.
6. The strongest architectural question is not how many features can be checked off, but whether the native paths expose enforceable, supported integration contracts for AIEW's per-task grants, repository/environment binding, Codex control, durable evidence and failure reconciliation. Candidate A must prove those contracts without hidden custom authority; B may isolate AIEW policy/domain responsibilities around reusable adapters; C may avoid Gateway/plugin coupling at the price of more integrations. No candidate is selected or eliminated categorically.

**Checkpoint blocker:** the accessible project baseline has four files rather than five; R2 ends at Section 18, and R3 is inaccessible. The owner's stated R3 documentary integrity resolution is accepted as status information only, not independently re-verified. The report therefore has a substantive research body and provisional R1/R2 crosswalk, but cannot qualify as a complete five-source R4 checkpoint. All AC-01–20 remain Not Tested. No OpenClaw installation, repository mutation, authentication, live provider call, test execution, spending or implementation occurred.

## 2. Research baseline and source integrity

### 2.1 Input identities

SHA-256 was computed on the mounted raw bytes, before upstream research. No input was edited. The first three hashes match the R2 §2 baseline exactly. The fourth is a fingerprint of the available R2 version, **not** a verification of an approved amended R2 hash.

| Project source | Observed identity and SHA-256 | Verification |
|---|---|---|
| `00_PROJECT_KNOWLEDGE.md` | v1.0; `d8e272626ff94db33982c036d3330d75d5e976bb52b30bfdb5c6ccece1b042b8` | Match to R1/R2 baseline |
| `01_PRODUCT_REQUIREMENTS.md` | v1.0; `ee755fd79fb46357f3628f6ee3173b6570def4da9587a3ec8a84e9f04fbf0e21` | Match to R1/R2 baseline |
| `02_R1_SLACK_COMMUNICATION.md` | v1.0; `23bf8405c614fd23d4fb0c815e05394703304f61c00ed9ec92dff1325c2c4e95` | Match to R2 baseline |
| `03_R2_CODEX_INTEGRATION.md` | v1.0, 696 newline characters / final section 18; `f781e71eb9aec1395d27bee6fec6b0984d4e98230481ba95a1d32f6f3d3163fa` | Observed older content; Section 19 absent in mounted and indexed copies; no expected amended hash available |
| `04_R3_EXECUTION_ENVIRONMENTS.md` | No accessible bytes | Project/Library exact filename and shortened filename searches returned no matching source; Section 20 and SHA unavailable |

All four accessible sources reviewed; R2 tail checked independently using file retrieval, confirming no Section 19. The user expressly states R1–R3 documentary checkpoint eligibility and R3-GAP-001 / R3-Q-001 documentary resolution. Preserve that status without creating substitute records or reopening those two solely because this conversation lacks the source. The R4 input-access gap is separate. Before acceptance, obtain the exact amended R2 and R3, compute both hashes, compare against R3 §20 recorded expected values, reconcile their full registries and append evidence without renumbering R4 IDs.

### 2.2 Inherited rules

- E0 HYP: proposal, unknown or inference. E1 DOC: official documented/release/API contract. E2 SRC: inspected implementation/schema/test source. E3 EXP: reproducible isolated experiment with actual evidence. E4 ACCEPT: integrated representative acceptance. No E3/E4 here. E2-branch denotes a mutable/cached source snapshot, not a verified immutable release. Test names and source are not execution results.
- N native; C configuration; E extension; I integration; D domain implementation/responsibility; L limitation; Pending insufficient evidence. Refine E as E:S (skill), E:T (custom tool), E:P (plugin), E:H (lifecycle hook), E:R (Gateway RPC). E:S is generally guidance, not a control boundary. Bundled plugins count as native reusable functionality only when available/enabled; external plugins require trust/compatibility. AIEW domain ownership may use existing components and does not imply writing everything anew.
- Phase M/E/Opt is independent of taxonomy. `*` means conditional by release, platform, runtime, model, provider, transport, feature flag, configuration or entitlement. All runtime verification Pending. Stable IDs have R4 prefix; shortened references in tables retain that prefix. Previous IDs are read-only. No mandatory AC weakened to fit a runtime.
- Contextual authority, AP-01–12, 16 Explicit and 32 Delegated decisions remain binding. Human-only merge, explicit repository selection, no mandatory VPN, no unapproved dirty-tree transfer, no self-grant, and evidence-based closure remain non-negotiable.

### 2.3 Upstream reproducibility and evidence limits

Official release notes for v2026.11.10 and indexed November release listings were retrieved. The direct GitHub release index opened an older July/August snapshot, the direct v2026.11.10 tag fetch failed, and the available code snapshots were months older than current documentation. Treat v2026.11.10 as a **documentary anchor**, not a verified latest or a selected release. No immutable SHA for that release was recovered. For example, an older `version.ts` snapshot describes a supported Codex range 0.143.0–0.144.6; a different cached `client.ts` uses an exact-version check. Do not combine these into a fictional compatible build. Current docs require the matched Codex pin. V1 must obtain release/tag SHA, package digest, plugin versions/lock, generated Gateway and Codex schemas, effective capabilities and exact binary versions on each host. Recheck the inspected code paths and upstream tests at that same revision.

Official documentation was often available as indexed excerpts only; several full-page and raw source fetches failed. The report records E1 where only documentation was observed, E2 only for inspected code/schema, and Pending for actual coverage not established. No source/test filename is taken as evidence of an assertion. In particular, complete Slack ingress ACK, node invocation enforcement, Workboard/Knowledge implementation, and Codex approval handler/control dispatch were not fully inspected. Upstream tests were located but relevant test bodies were unavailable. These are material documentary limitations, not PoC results.

## 3. Core architecture and runtime boundaries (scope A)

### 3.1 Component responsibility

| Component | Observed reusable contract | AIEW authority boundary |
|---|---|---|
| Gateway | Long-running process coordinating channels, sessions, agents, nodes, plugin registrations, RPC and automation; WebSocket clients | Transport/runtime coordinator, not logical engineering Orchestrator; cannot derive product approval or task completion from Gateway run |
| Channel plugin | Ingress normalization, session routing, outbound projection and channel policy | Project/task/thread mapping, human intent and domain authorization independent |
| Agent definition | Per-agent workspace, state directory, model, skills, tool policy, identity and routing | Logical identity, definition versions, role responsibilities, project overrides and instance generations survive runtime replacement |
| Session/runtime | Conversation/session state, model/tool execution, compaction, runs and native harness binding | Stable task may have multiple sessions/runs/attempts; no session reset deletes task |
| Native Codex plugin | App Server client, thread binding, tool/policy and authentication bridge | Codex remains specialized harness; AIEW must own effective per-task grant and actual result evidence |
| Node/worker | Authenticated remote capabilities, command/worker placements | Environment registry, repo bindings, target-local supervision and execution reconciliation remain distinct |
| Workboard/Knowledge | Optional existing stateful domain primitives | Reuse conditioned on preserving AIEW-owned semantics, identifiers, data authority and policy |

Conceptual contract boundary (not deployment selection):

```text
Slack ingress / external interface
  -> authenticated AIEW intent and project/task resolution
  -> scoped operation + domain authorization + budget + checkpoint
  -> selected runtime/placement adapter (OpenClaw or direct)
  -> Codex or other agent + execution target
  -> observed events, real artifacts and external-effect reconciliation
  -> durable task state and authorized communication projection
```

A candidate may host domain responsibilities inside a supported plugin, in an external service or via verified existing component APIs. The logical authority chain must not change. Do not expose arbitrary Gateway methods or shell commands as user/agent dispatch. [EV-002–005, 010, 022, 028]

### 3.2 Gateway and sessions

Gateway transport frames distinguish requests, responses and events. Handshake negotiates protocol/identity/scopes; discovery is not exhaustive. Current docs describe per-connection sequences and per-run event sequences with reconnect/snapshot recovery. The inspected `packages/gateway-protocol/src/version.ts` snapshot has protocol 4, client minimum 4, node/probe minimum 3; it is **not** the November release pin. `seq` gap detection is useful but not durable replay of arbitrary effects. Gateways can be operated locally or remotely, with SSH tunneling as a client access mode, authentication and restricted exposure. No HA or SLA is established. A laptop Gateway can disappear while another host remains alive; availability is a deployment question. [EV-002–004]

Agent routing associates channel/account/peer with agent, then session scope and thread. Each agent can have a distinct workspace/state directory and configured tools. Current docs describe per-agent SQLite-backed history; this is runtime implementation detail, not a decision to use SQLite for AIEW. Separate workspaces alone do not constrain unrestricted shell reads. An OpenClaw `agentId` is reusable as a routing alias for a logical role, while AIEW retains durable role identity/definition and execution-attempt mapping. Use separate sessions for independent Reviewer assessment and tasks with distinct scope. Prohibit cross-project history/credential visibility by policy and tests. [EV-005, 017, 025]

### 3.3 Provider routing and authentication

Current docs distinguish built-in OpenClaw embedded harness, native Codex, and external ACP harness. Model refs, runtime selection, per-agent primary/fallback and thinking defaults can be configured. Explicit selections may be strict; provider-profile rotation and fallback can occur when configured. A permitted model is not necessarily a permitted runtime or billing route. Enforce a tuple `(provider, account, auth mode, model, harness, environment)` at admission and recheck actual selected route; reject unapproved fallback, cost tier change or mid-turn model swap. No hot-switch guarantee. Ollama provider is documented; local inference does not imply local execution and native Codex parity is not established. [EV-005–007, 010]

OpenClaw documents subscription-style OpenAI OAuth profiles and separate native Codex user-home/daemon login. API-key profiles are distinct; separate Codex login does not automatically provide credentials to OpenClaw tools. In documented managed subscription mode, API-key environment variables are removed from spawned Codex child; confirm effective actual environment and no leakage. AIEW must not assume ChatGPT Plus supplies general API credits, that SIWC eligibility is inherited from OpenClaw, or that unattended/shared remote subscription use is permitted. R7 verifies supported flow, consent, terms, quotas, refresh/revocation, local target credentials and cost. No token copying or private backend reliance. [EV-007; R2-CAP-057–064]

## 4. Slack reuse and gaps (scope B)

### 4.1 Ingress, routing and presentation

Current connector docs describe Socket Mode, HTTP request URLs and relay. Socket/HTTP ordinary messaging and interactivity are documented; configure exact bot/app tokens, signing secret and allowlists with no broad user-token escalation. R1 Marketplace/rate/plan restrictions still apply. Multiple Slack accounts and agent bindings may help distinct bot identities but a bot mention addresses a Slack entity, not the internal role. Agent mentions, per-channel policy and role selection need deterministic AIEW routing before tool dispatch. Restrict ambient messages and bot loops, validate workspace/installation/actor, and keep exploratory chat separate from task creation. [EV-008–009; R1-CAP-001–010]

Native thread routing can seed a top-level channel root into an agent/channel/thread-derived session key. This is a good transport binding primitive but lacks the product-level primary-thread generation/rebinding contract, projectless task transition, project repository selection and independent task history. Store authoritative mapping and validate it even on direct-agent interactions. Channel rename/archive or root loss must not destroy task. [EV-009; R1-GAP-004/005]

### 4.2 Actual ingress source observation

`extensions/slack/src/monitor/message-handler.ts` (cached main, E2-branch) checks delivery-state helper and an in-memory seen marker; has a special one-shot overlap path for `message` vs `app_mention`; resolves thread and debounces/batches eligible input; records delivery after successful dispatch, and on certain non-retryable failures; releases seen markers on a particular retryable initialization conflict and bounds retry. Relay dispatch completion is distinguished from local retry. This is useful native dedup logic but not proof of an atomic durable inbox before ACK, cross-process transactional dedup, or exactly-once operation. In particular, a crash after external dispatch before recording delivery can be ambiguous. The actual persistence helper and overlap test bodies could not be fetched. Verify receiver ACK timing under normal/duplicate/crash paths and whether supported ingress hooks can enforce domain admission. If not, use an external Slack adapter or a supported custom channel plugin rather than patching the native connector. [EV-011; R1-GAP-011, R1-POC-014]

### 4.3 Approvals, progress and artifacts

Native Slack exec/plugin approval buttons, reviewer configuration, modal interactions and agent progress cards can be reused. AIEW grant requests are a different object: issuer, immutable scope digest, repository/environment, policy generation, action, expiry and revocation. A native command approval may be a child runtime decision under a domain grant, never authority to widen the grant. Avoid duplicate interactive approval owners. Validate identity and current state again when settling; ACK only receipt. Use opaque request/version identifiers, not bearer grant contents. [EV-012, 015]

Current docs cover threaded streaming, work/plan cards and approval rows, and file scopes. Native cards represent runtime activity or model-declared plans; they do not constitute measured task percentage or independent test evidence. Project a domain event ledger using Minimal/Standard/Detailed, enforce critical blocker floor, coalesce updates, redact logs, control destination and artifact access. Validate file upload modern flow, inbound attachment provenance and retry, rather than treating `files:write` in manifest as proof of correctness. [EV-008, 012; R1-GAP-009/010/012]

### 4.4 Agent Sessions, Slack Code and Agent Tasks Tab

| Feature | Evidence | R4 disposition |
|---|---|---|
| Agent View and session roots | Current Slack connector docs describe Agent View discovery and thread-based routing; current manifest includes `agent_session_stopped`, `agent_session_title_changed` | N/C* + I/D; optional projection; verify actual APIs and client behavior, user stop vs runtime stop |
| Session status | Docs describe processing/suspended/active status and threaded card UI | N/C*; exact method implementation and migration from older assistant methods Pending |
| Slack Code | R1-EV-015 proves Slack platform capability, not OpenClaw connector; no verified OpenClaw use of code-channel create/diff/view APIs | Pending; external Slack API extension candidate; D009 primary-thread constraint remains |
| Slack Agent Tasks Tab | No verified official OpenClaw contract for this specific Slack surface | Pending; distinguish Slack UI from native OpenClaw Workboard and retired Tasks, and from plan card rendering |

No mandatory paid plan, extra Slack feature or alternative channel topology selected. Conventional thread UI remains adequate hypothesis; R1's optional POC-017 retains its ID.

## 5. Codex integration (scope C)

### 5.1 Interface comparison

| Surface | Native integration observed | AIEW use boundary |
|---|---|---|
| Native `codex` harness | Official plugin launches/connects App Server; `/codex bind`, `threads`, `resume`, `steer`, `stop`; thread/session supervision, native compaction and tool continuation | Strongest OpenClaw-specific candidate for interactive Codex; matched binary, ownership, raw event and approval access need verification |
| ACP/acpx | Separate backend session, persistent/oneshot modes, coding-agent routing | Conditional alternative; not full App Server API; approval/input/child coverage tested independently |
| Generic exec / CLI | Shell/command invocation and background process tools | Batch only unless external structured adapter built; terminal log is not App Server protocol |
| Direct App Server / Python SDK | R2 separately evaluated; no evidence OpenClaw native plugin delegates to Python or TS SDK | External integration in B/C or replace native adapter if policy or contract fails |
| TypeScript SDK / CLI exec | R2 observed batch process interfaces | No claim of active steering / external runtime request parity |

Official docs describe local managed stdio App Server and remote connection options; direct native thread catalogs and transcript paging require compatible version. Native plugin commands do not guarantee every R2 method exposed as supported external Gateway/plugin RPC. Do not call private plugin internals or assume raw provider thread access. Bind one live attempt owner, prohibit simultaneous direct and OpenClaw control of the same turn, use explicit adapter capability manifest. [EV-010, 013–016]

### 5.2 Static source inspection: bidirectional client and schema

`extensions/codex/src/app-server/client.ts` (cached main; E2-branch):

- Client tracks pending outgoing requests by ID, has request and notification handlers, and a distinct instance identity. Parsed messages branch into response resolution, asynchronous server request handling, or notification fan-out. Incoming requests can await asynchronous handlers without blocking the parser's immediate call chain. This is static architectural evidence of a liveness-friendly shape, **not** proof of liveness under concurrent requests or Slack delay.
- Handler list is traversed until a non-undefined result; otherwise a method-specific default is returned. Known command/file approval defaults are decline, permission approval returns no permissions with turn scope, MCP elicitation declines, tool user input returns empty answers, unknown method returns empty object. Dynamic tool missing-handler path returns unsuccessful result. A handler exception produces RPC error. Unknown-method handling needs deny/compatibility review; a generic empty result is not proof of fail-closed semantics across all future methods.
- The generic timeout helper specifically identifies dynamic tool calls and imposes a 660-second outer guard in that snapshot. Other server-request types rely on their handler's own lifetime policy. Close rejects pending outgoing requests. Timeout after a write attempt can be marked indeterminate. These details help reconciliation but do not establish durable generation fencing or approval deadline behavior at the adapter boundary.
- `protocol.ts` cached snapshot declares thread/start/resume/list/read, turns/list, compact/injection, turn/steer/interrupt, goal, environment, review and auth/model contracts. Item shapes contain cwd, command, exit status, duration, output, changes; child metadata contains parent thread and role. Several methods return generic JSON or are loosely typed. Schema presence does not establish public forwarding, full native event coverage or stable version support.

Source age and version mismatch mean the static results must be rechecked on the exact chosen tag. Upstream `client.test.ts` was listed, but its assertions were not retrieved. [EV-013, 014, 018]

### 5.3 Approval ownership and protocol liveness (R2 §19 dependency)

The user requires assessment against R2 §19 concerning Python defaults, asynchronous/deferred decisions and liveness. That section is missing. The accessible R2 §6 and CAP-025–028/069 establish the requirement to inspect exact server requests, narrow grants and correlate one connection/epoch. Do not guess the Section 19 findings or additional IDs. The following is an independent OpenClaw assessment and proposed test contract, pending crosswalk reconciliation.

Current documentation describes native command/file prompts routed through a two-phase operator approval path in `tools.exec.mode: "ask"` with user reviewer. Native plugin approvals and standalone hook-authored approvals have distinct ownership; receipts can express allow-once, allow-always, deny, no route, expiry or cancel. `auto` is guardian review, not human Project Owner approval. Documentation describes `deny`/`allowlist` as blocking local Codex App Server execution; native execution does not necessarily pass through generic shell allowlist. Restrictive modes and sandbox behavior can disable native capabilities; preview sandbox exec-server should not become mandatory absent proof. [EV-015, 016]

Required integration contract (E0):

```text
runtime request -> durable intent (attempt, connection generation, request ID,
                   thread/turn/item, request kind, action/scope digest, deadline)
 -> reject prohibited / unknown / stale
 -> check domain grant and exact runtime policy
 -> persist pending decision -> authenticated Slack approval or denial
 -> validate live original requester and current policy at settlement
 -> reply once through owner of original protocol request
 -> observe runtime resolution and actual effects
```

Protocol reader and outbound command processing must continue while a request waits. No long blocking callback on reader, no default silent accept, no premature deny followed by late accept, no second reply, no grant escalation by sticky accept, no expired request resurrection after restart. Test simultaneous pending approval with unrelated notification/response, steering/interrupt, another approval and reconnect. Distinguish RPC request ID from logical approval ID and runtime generation. For direct Python SDK path, recover missing R2 §19 and inspect the exact SDK defaults and responder behavior before scoring; an OpenClaw native client code path does not resolve Python SDK limitations. A native bridge may reduce custom code if its public extension surfaces permit domain checks and typed settlements; otherwise use direct App Server or supported adapter, not monkey-patching.

### 5.4 Lifecycle, children, actual engineering evidence

Native `/codex steer` and `/codex stop` and runtime resume are documented; queue fallback when no steerable turn is a domain requirement. Accepted request is not observed incorporation; stop request is not descendant cleanup. Native Codex children have separate scheduler and control rules from OpenClaw subagents. Current docs describe native child visibility/control ownership by Codex, including restrictive-turn disabling of native delegation. Preserve R2's parent-owned child caveat. Require actual child IDs/status/output with generation, missing telemetry flags, and parent-routed input where direct control is unavailable. Do not equate Slack logical agent role with a native Codex child. [EV-016, 019]

App Server item/diff/command shapes are useful evidence inputs; native chat may collapse or omit fields. Verify exact event access via supported Gateway RPC/subscriptions or hooks; do not parse presentation cards as canonical. AIEW independent evidence collection checks canonical cwd, repository remote, branch/HEAD, changes including untracked files, exit codes/test results and GitHub PR/CI response. Reconcile lost push/PR response, ensure no forbidden merge or protected main mutation, maintain artifact hash and provenance. OpenClaw GitHub plugin and Workboard PR facts are reuse candidates for verified read/reporting, not automatic authority to mutate. [EV-014, 020, 030]

## 6. Execution environments (scope D)

R3 file and §20 unavailable: this section cross-references PRD FR-08/09/10 and R2 placement/recovery CAPs, not invented R3 technical records. The owner's R3 documentary status is preserved. Exact R3 CAP/GAP/POC crosswalk remains a source gate.

### 6.1 Placement alternatives and execution locality

| Placement | What runs where | Fit / boundary |
|---|---|---|
| Local Gateway + managed local native Codex | Gateway and Codex App Server on same machine; inference provider may be remote | Local MVP candidate; verify actual repo/cwd, runtime home and OS restrictions |
| Remote Gateway access via SSH | Operator/client tunnels to a Gateway on another machine | Remote control of Gateway, not per-task environment selection or remote process ownership |
| Paired node `system.run` / `system.run.prepare` | Gateway sends approved command to target node | Generic remote execution; not structured Codex turn/request stream; validate target-side supervision |
| Static SSH worker profile | Gateway-owned launcher uses SSH and pinned host key; mode/capability-specific | Standard SSH reuse candidate; SSH-only profile lacks managed-node repository-session preparation |
| Codex remote-exec | Native App Server/inference/auth/transcript at Gateway; command/filesystem/discovery/HTTP on eligible paired device or worker | Remote tool execution is not target-local App Server. May conflict with strict FR-09.1 or target-local supervision; explicit owner assessment if proposed |
| Remote App Server connection / target-local adapter | Codex App Server runs on target and control transport crosses authenticated boundary | Candidate for target-local persistent runtime; exact support, auth, SSH tunnel and reconnect are Pending |
| Outbound enrolled node | Target initiates authenticated connection to reachable Gateway | Can avoid target inbound NAT problem; requires reachable Gateway, egress and authenticated enrollment; no mandatory VPN |

No architecture topology, cloud provider or mandatory additional service chosen. Native cloud workers are an optional capability, not a requirement to provision new infrastructure. Repository sessions require a managed node per docs; SSH-only is not equivalent. [EV-021–024]

### 6.2 Identity, permissions, process and failure semantics

Gateway device handshake supports pairing, role/scoped tokens, metadata/signature and revocation. Current docs distinguish node command surface approval from device pairing and node-local approval. `node.invoke` policy must check both command ID and actual prepared action, cwd and target. Docs describe a prepared system-run plan and cwd revalidation. Pairing is not per-task permission or attestation of repository identity. Inspect target-local OS identity, path, remote, branch and dirty state before dispatch/resume; never trust a display name or client-supplied path alone. The inspected `nodes.ts` merely composes handler registries; `nodes.invoke.ts` fetch failed, so invocation enforcement remains E1 only. [EV-022–023, 025]

Current worker docs distinguish same-process WebSocket reconnect from Gateway restart: a pending inference turn is terminated with provider error on Gateway process restart. Persistence of some admission/completion or transcript state does not preserve all in-memory execution. Node `system.run`, remote-exec and worker-turn have distinct lifetimes. No evidence that an arbitrary SSH-launched App Server survives transport failure, that worker restart adopts every live subprocess, or that a stale worker cannot write after logical ownership changes. Required target-side journal, generation/lease/fence, supervisor identity and descendant/process verification remain domain/integration candidates. Avoid blind replay and silent fallback. [EV-024; R2-CAP-018–021,056,070]

Recovery contract (E0, not selected design): persist desired operation before launch; identify target process by host + supervisor generation + process start identity rather than PID alone; after disconnect distinguish known running/stopped/completed/unknown; reconcile working tree, Git remote, outstanding runtime requests and operation receipts; only resume the same validated attempt or create an authorized replacement with checkpoint. Revocation must block new work and reconcile already-running effects. Stale worker generation must not mutate newer task. A node heartbeat is not proof of task process liveness. If target offline, report Blocked/Waiting; no automatic transfer of dirty tree.

### 6.3 Project registry, worktrees and confinement

Current docs describe a native registered project registry with `projects.list`, project/session association, managed worktrees, branch picker and role-based project access. Managed worktree lifecycle and GC are relevant to independent writes; inspect exact cleanup rules and retain user data. A native project may be repository-centric; no evidence of full AIEW hierarchy, zero-to-many repositories, task-selected subsets, per-environment path binding, approved onboarding/controlled inheritance or multi-repo scope enforcement. Prefer reuse as a projection or underlying checkout manager when contract fits. `session-project` move creates/uses managed checkout; must not be allowed as automatic dirty-tree movement or scope expansion. [EV-025, 026]

Tool policy, sandbox and elevated controls are different. Configure deny paths, narrow OS filesystem roots, restricted network, minimized environment, no elevated bypass, restricted MCP/plugin access, and native harness-specific policy. Denying file-edit tools while allowing unrestricted exec is not read-only. Native Codex sandbox placement has independent limitations and preview opt-ins. Managed worktree isolates branch/working tree, not arbitrary reads, shared Git metadata, credentials, external side effects or simultaneous writes to same checkout. Prove negative tests on local and SSH/remote paths before selecting any candidate. [EV-016, 027]

## 7. Extensibility without a fork (scope E)

| Extension | Reuse opportunity | Required limit |
|---|---|---|
| Skills (`SKILL.md`) | Role instructions, report templates, engineering process and reference guides; discovery/precedence/allowlist | Skills do not enforce authorization or mandatory inheritance; validate version/hash, precedence, relevance and trust |
| Custom tools / MCP | Typed AIEW operations, restricted Git/evidence/context lookup, explicit handoffs | Tool schema is not permission; runtime verifies actor, scope, environment, budget; no generic unbounded tool |
| Plugin | Supported registration of tools, hooks, providers, channels, services, context engines and RPC | Native plugin executes trusted code in Gateway process; manifest is not isolation against malicious native plugin |
| Hook | Prompt/context injection, tool preflight/observe, lifecycle and native Codex hook relay where exposed | Check coverage, timeout, fail-open behavior, harness-specific availability and bypasses; not sole reference monitor |
| Gateway RPC | Namespaced `registerGatewayMethod`, scoped routes, authenticated method dispatch, gateway events | Validate external actor/task/authority inside each method; no operator-admin/raw RPC delegation to model; idempotent response and compatibility tests |
| External integration | Direct Slack SDK, Codex App Server or target-local supervisor via documented protocol | Retains independent ownership and portable domain contract; may be preferable to internal monkey patches |

Skill precedence and per-agent replacement differ from AIEW controlled inheritance. Workspace/project skills may override shared or bundled versions. AIEW needs independent mandatory skill set and version resolution; deny untrusted external install, stale skill/hash and child weakening. MCP tool execution may be on another host and outside local sandbox; enforce independently. [EV-028–029]

Current SDK docs describe `before_tool_call` blocking, trusted tool policy, context engine assembly/compaction, service lifecycle, node-invoke policy and authenticated request authority. Native Codex hooks may be relayed per turn for certain native tool/permission events; other native tools or MCP routes may not be intercepted. A context engine may be quarantined and downgraded to legacy on failure according to docs, so an external mandatory context gate must fail closed rather than silently continue. A plugin may expose typed domain methods and custom events without core modification; actual public SDK export availability and stable version test required. No direct import of private core modules, no monkey-patch of approval handlers, no database writes to internal tables, no dependency on retired TaskFlow. External clients use public Gateway protocol, not in-process plugin SDK. [EV-028–029, 031]

## 8. Collaboration, knowledge, governance and production (scope F)

### 8.1 Delegation, workflow and task ownership

OpenClaw subagents and cross-session tools enable delegation, send/history and bounded queues; per-agent allowlists, session visibility and native child depth/concurrency controls are useful. Codex children use separate scheduler, so global domain counters cannot be inferred from one runtime's queue. AIEW must retain parent/child intent, grant subset, budget reservation, scope digest, expected evidence, independent Reviewer and escalation. Agent role labels or skill instructions are not termination enforcement. [EV-019, 032]

**TaskFlow removal:** current release notes v2026.9.7 remove shared Tasks and TaskFlow runtime/API/UI; older docs and translations still describe them. Treat those interfaces as L for current candidate, not as reuse inventory. Lobster can supply typed pipeline steps, conditions and resumable approval envelopes, but its documented possession-based resume token is not itself bound to a user/session; wrap with AIEW authorization and never equate pipeline approval with human grant. Cron/automation is useful for scheduled work, not a complete task state machine. [EV-033–034]

**Workboard:** optional bundled plugin, disabled by default per docs. It offers board/card IDs, dependencies, templates, assigned agents, run claims/heartbeat, attempts, lifecycle events, evidence/proof and artifacts; documented success moves run to review, failure/cancel/timeout to blocked; session linkage supports some restart reconciliation. CLI local data-only fallback cannot launch workers. These are substantive reuse candidates, not a generic to-do label. Evaluate a stable mapping from domain task ID to card/run ID, API-based transitions, actor/claim fencing, parent/subtask/milestone semantics, repository binding, independent review gates, mandatory grant rechecks and prohibited mutations. Worker claim token is not domain authorization. Evidence supplied by worker is not necessarily independently validated. Workboard's stored state and GitHub facts can help reporting only if source version, freshness and authority are preserved. No direct modification of its internal database. [EV-030, 035]

### 8.2 Durable knowledge and context

Default Memory Core uses durable files and derived index, memory flush and compaction; recall and summaries are helpful but not approved requirements or security policy. Agent/session transcript and project knowledge must remain independent. Current Knowledge plugin is notably richer: linked evidence-backed Markdown, revisions/hashes, assertion origin, scoped stores, journaled mutation with revision preconditions, correction/withdrawal and retrieval scope filtering. Release v2026.11.10 includes new knowledge and research functionality. This may cover part of FR-11, but AIEW requires type-specific authority, normative human approval, priority/criticality ranking, freshness/mandatory context, controlled inheritance, project isolation and durable checkpoints across runtime replacement. Verify whether plugin permits strict policy interception on every mutation and retrieval, whether owner approval is granular enough, how shared stores partition by project, and whether source records can be exported/imported without hidden authority changes. [EV-036–038]

Required context assembly remains: scope/identity filter -> authority check -> mandatory constraints -> eligible retrieval -> relevance, P+C/freshness ranking -> fit token budget -> record context digest and versions. If mandatory items do not fit, split, choose permitted model or block. Context plugin fallback, compaction and replacement must not omit constraints. Preserve actual observed behavior vs approved desired behavior and flag conflicts. Do not let generated memory, Dreams, automatic recall or a research report update normative documents implicitly. Optional Decision-model recall may disclose message/excerpts to provider; classify and authorize. [EV-031, 036–038]

### 8.3 Events, recovery and audit

Gateway event sequencing, snapshots, transcript history and Workboard/Knowledge journals may be reused in their documented domains; no universal durable replay or transactional atomicity across Slack, runtime, domain grant, repository and external Git effects proven. Persist AIEW operation intent, stable task/attempt IDs, correlation, source epoch and sequence, event schema, redacted evidence and projection intent. Reconcile after gap/disconnect from authoritative sources; no blind repeat of a command or push. Workboard and Knowledge may be canonical for compatible records only after A1 confirms domain authority and APIs; avoid dual writers and undocumented DB coupling. [EV-004, 011, 013, 024, 035–038]

### 8.4 Human governance, budgets and security

Native exec/plugin approvals, standing grants, per-role scopes and device pairing are valuable primitives. AIEW requires scoped durable implementation authorization and sensitive operation approvals, with hierarchical containment, expiration/versioning, revocation and audit. Native approval response and owner identity must bind to exact request and current task scope. Prevent all alternate paths (native Codex tools, exec, MCP, GitHub tool, elevated, plugin RPC, node invocation) from bypassing mandatory controls. Plugins and host administrators are trusted code/operators; untrusted repo/chat/file contents are never authority. A missing hook, context-engine downgrade, unavailable storage or unrecognized method must block protected operation. [EV-012, 015–016, 022, 027–029]

Runtime usage/provider rate-limit status and configured concurrency/retry limits may help budgets. Codex protocol snapshot includes goals/token budget fields; no proof of exact money cap or hierarchical admission, and no proof those fields are publicly forwarded. Model fallback and account rotation can change billing; record measured/estimated/unavailable units and reserve before dispatch. Enforce hard time/retry/concurrency budgets where observable; verify overshoot and descendant cleanup. If strict cost bound cannot be enforced, do not accept work requiring that guarantee. R7 assesses account terms and actual economics. [EV-006–007, 014, 039]

### 8.5 Production readiness, upgrade and license

Observed upstream root LICENSE is MIT (cached main); copyright and permission notice retention applies, third-party notices and plugin/runtime/provider licenses still require review. This does not choose AIEW's license. OpenClaw has documented updates, version compatibility and rollback/repair mechanisms, but rapidly changing surfaces (TaskFlow removal, provider route changes, protocol pin changes) create maintenance risk. Pin release/plugin/Codex matrix, test supported APIs and migrations in synthetic state copy; back up before upgrades; freeze active task upgrades; verify recovery and rollback separately. Avoid relying on stale translations or internal DB schemas. [EV-001, 003, 033, 040]

Cost categories: Gateway always-on compute, worker/target compute, storage and backup, Slack plan, provider subscriptions/API usage, optional cloud worker services, maintenance/security updates. Candidate A/B incur Gateway footprint and plugin compatibility burden; C incurs custom adapter, supervision and channel integration maintenance. Measure actual memory/CPU, latency, reconnect, queue pressure, per-task resource and usage costs before comparing. No numerical SLO, account entitlement or provider cost verified, no spending decision.

## 9. Evidence Registry

All accessed/search-indexed 2026-11-28. URLs below are the research record; mutable main and indexed snapshots are not immutable pins. E1 indicates documentary observation, E2-branch inspected code, E0 proposal or unresolved evidence. All runtime verification Pending. Each row states the evidence's scope rather than awarding a vendor-wide level. Access failures are recorded in EV-041/042. The source registry below uses direct URLs so the Markdown is portable outside ChatGPT.

| ID | Level / kind | Observation and qualification | Official source or inspected implementation |
|---|---|---|---|
| R4-EV-001 | E1 DOC | November release anchor v2026.11.10; inconsistent release cache; not latest verification | [Release notes](https://docs.openclaw.ai/releases/2026.11.10), [releases](https://github.com/openclaw/openclaw/releases) |
| R4-EV-002 | E1 DOC | Gateway components, RPC framing, local/remote configuration and handshake | [Architecture](https://docs.openclaw.ai/architecture), [protocol](https://docs.openclaw.ai/gateway/protocol), [Gateway config](https://docs.openclaw.ai/gateway/config-gateway) |
| R4-EV-003 | E2-branch SRC + E1 DOC | Cached source protocol constants 4/4/3/3; not November release pin | [version.ts](https://raw.githubusercontent.com/openclaw/openclaw/main/packages/gateway-protocol/src/version.ts) lines 1–8; [versioning](https://docs.openclaw.ai/gateway/protocol/versioning) |
| R4-EV-004 | E1 DOC | Per-connection/per-run sequencing, reconnect snapshots and subscribed events; discovery not exhaustive | [Transport](https://docs.openclaw.ai/gateway/protocol/transport), [client](https://docs.openclaw.ai/gateway/clients), [events](https://docs.openclaw.ai/gateway/protocol/rpc-bootstrap-and-events), [RPC methods](https://docs.openclaw.ai/gateway/protocol/rpc-methods) |
| R4-EV-005 | E1 DOC | Agent workspace/state/session, account/peer bindings, per-agent defaults/skill policy | [Multi-agent](https://docs.openclaw.ai/concepts/multi-agent), [agent entries](https://docs.openclaw.ai/gateway/config-agents/entries-and-multi-agent), [sessions](https://docs.openclaw.ai/concepts/session) |
| R4-EV-006 | E1 DOC | Model fallback and explicit selections, Ollama native provider; no active model swap proof | [Failover](https://docs.openclaw.ai/concepts/model-failover), [Ollama](https://docs.openclaw.ai/providers/ollama), [agent entries](https://docs.openclaw.ai/gateway/config-agents/entries-and-multi-agent) |
| R4-EV-007 | E1 DOC | OpenAI subscription/API-key/native login routes and credential ownership; entitlement Pending | [OpenAI runtimes](https://docs.openclaw.ai/providers/openai/runtimes), [auth](https://docs.openclaw.ai/plugins/codex-harness-reference/auth), [OpenAI auth](https://docs.openclaw.ai/providers/openai/authentication), [OAuth](https://docs.openclaw.ai/concepts/oauth) |
| R4-EV-008 | E1 DOC | Slack transport modes, token/scopes, HTTP setup, manifest | [Slack](https://docs.openclaw.ai/channels/slack), [transport](https://docs.openclaw.ai/channels/slack/transports), [setup](https://docs.openclaw.ai/channels/slack/setup), [manifest](https://docs.openclaw.ai/channels/slack/manifest-and-scopes) |
| R4-EV-009 | E1 DOC | Thread session-key seeding, Agent View detection, session status and stop subscription | [Threads](https://docs.openclaw.ai/channels/slack/threads-and-sessions), [manifest](https://docs.openclaw.ai/channels/slack/manifest-and-scopes) |
| R4-EV-010 | E1 DOC | Native Codex App Server is separate from ACP and built-in runtime | [Runtimes](https://docs.openclaw.ai/concepts/agent-runtimes), [Codex harness](https://docs.openclaw.ai/plugins/codex-harness), [ACP](https://docs.openclaw.ai/tools/acp-agents), [commands](https://docs.openclaw.ai/plugins/codex-harness/commands) |
| R4-EV-011 | E2-branch SRC | Slack message handler seen/delivery gate, mention overlap, debounce, bounded conflict retry; records delivery after dispatch in observed path, ACK/storage internals unknown | [message-handler.ts](https://raw.githubusercontent.com/openclaw/openclaw/main/extensions/slack/src/monitor/message-handler.ts), `createSlackMessageHandler`, `enqueueSlackMessage`, `onFlush`, cached compressed lines 1–17 |
| R4-EV-012 | E1 DOC | Native Slack buttons, modal handler registration, reviewer routing, streamed progress/card and file scope | [Rich messages](https://docs.openclaw.ai/channels/slack/rich-messages), [message behavior](https://docs.openclaw.ai/channels/slack/messaging), [config](https://docs.openclaw.ai/gateway/config-channels/workplace-chat) |
| R4-EV-013 | E2-branch SRC | RPC client: instance ID, handler sets, parser dispatches server requests asynchronously, pending response routing, close, uncertain post-write state | [client.ts](https://raw.githubusercontent.com/openclaw/openclaw/main/extensions/codex/src/app-server/client.ts) lines 49–62, 78–155, 211–217, 628–665, 779–924 |
| R4-EV-014 | E2-branch SRC | Handwritten protocol types include thread/turn/goal/environment/review/usage-related methods, item/child fields; not proof all publicly forwarded | [protocol.ts](https://raw.githubusercontent.com/openclaw/openclaw/main/extensions/codex/src/app-server/protocol.ts), cached compressed lines 1–5; `CodexThreadItem`, `CodexAppServerRequestResultMap` |
| R4-EV-015 | E1 DOC | Native command/file two-phase approval routing, plugin request ownership distinction and receipt types | [App Server policy](https://docs.openclaw.ai/plugins/codex-harness/app-server), [plugin permission requests](https://docs.openclaw.ai/plugins/plugin-permission-requests), [exec approvals](https://docs.openclaw.ai/tools/exec-approvals-advanced) |
| R4-EV-016 | E1 DOC | Codex policy modes, native execution block on deny/allowlist, guardian vs user, sandbox limitations and preview remote/sandbox features | [Approval/sandbox](https://docs.openclaw.ai/plugins/codex-harness-reference/approval-and-sandbox), [permission modes](https://docs.openclaw.ai/tools/permission-modes), [restricted turns](https://docs.openclaw.ai/plugins/codex-harness-reference/restricted-turns), [config fields](https://docs.openclaw.ai/plugins/codex-harness/config-fields) |
| R4-EV-017 | E1 DOC | Native thread state and catalog history paging, isolated user-home/daemon mode; exact live binding coverage unknown | [Native features](https://docs.openclaw.ai/plugins/codex-harness/native-features), [plugin README](https://github.com/openclaw/openclaw/blob/main/extensions/codex/README.md), [commands](https://docs.openclaw.ai/plugins/codex-harness/commands) |
| R4-EV-018 | E2-branch SRC | Known unhandled approval defaults deny/empty; generic timeout dynamic-tool-only; old range version file vs newer exact check conflict | [client.ts](https://raw.githubusercontent.com/openclaw/openclaw/main/extensions/codex/src/app-server/client.ts) lines 816–887, 926–1004; [version.ts](https://raw.githubusercontent.com/openclaw/openclaw/main/extensions/codex/src/app-server/version.ts) compressed lines 1–2 |
| R4-EV-019 | E1 DOC | Native Codex children separate controls/scheduler; restrictions can disable delegation; native visibility docs and release fixes | [Codex harness](https://docs.openclaw.ai/plugins/codex-harness), [subagents operations](https://docs.openclaw.ai/tools/subagents/operations), [restricted turns](https://docs.openclaw.ai/plugins/codex-harness-reference/restricted-turns), [v2026.11.7](https://docs.openclaw.ai/releases/2026.11.7) |
| R4-EV-020 | E1 DOC | Codex App Server transport and workspace mapping; steering queue implementation differs per harness | [Transport](https://docs.openclaw.ai/plugins/codex-harness-reference/app-server-transport), [steering](https://docs.openclaw.ai/concepts/queue-steering) |
| R4-EV-021 | E1 DOC | SSH-backed worker profiles, managed node repository preparation, distinct Codex remote-exec placement | [Placement](https://docs.openclaw.ai/plugins/codex-harness/placement), [cloud sessions](https://docs.openclaw.ai/gateway/cloud-sessions), [worker config](https://docs.openclaw.ai/gateway/config-cloud-workers) |
| R4-EV-022 | E1 DOC | Device auth, pairing, tokens/roles, node surface permissions and removal/revocation | [Auth](https://docs.openclaw.ai/gateway/protocol/auth), [pairing](https://docs.openclaw.ai/gateway/pairing), [node status](https://docs.openclaw.ai/nodes/pairing-and-status), [device/node RPC](https://docs.openclaw.ai/gateway/protocol/rpc-devices-nodes-and-approvals) |
| R4-EV-023 | E1 DOC | Node command policy + local exec approvals, prepared action, cwd validation, approved exec-server command | [Node host](https://docs.openclaw.ai/nodes/node-host), [security](https://docs.openclaw.ai/gateway/security/tool-permissions), [worker security](https://docs.openclaw.ai/gateway/cloud-workers/security-model) |
| R4-EV-024 | E1 DOC | Worker reconnect vs Gateway restart, durable inference admission/completion, closed worker protocol, host-key-pinned SSH | [Worker CLI](https://docs.openclaw.ai/cli/worker), [handshake](https://docs.openclaw.ai/gateway/protocol/handshake), [worker troubleshooting](https://docs.openclaw.ai/gateway/cloud-workers/troubleshooting) |
| R4-EV-025 | E1 DOC + narrow E2-branch SRC | Registered project/worktree access documented; cached node registry only composes handlers, no enforcement inspection | [Sidebar/projects](https://docs.openclaw.ai/web/control-ui/sessions-and-sidebar), [scopes](https://docs.openclaw.ai/gateway/operator-scopes), [nodes.ts](https://raw.githubusercontent.com/openclaw/openclaw/main/src/gateway/server-methods/nodes.ts) lines 1–20 |
| R4-EV-026 | E1 DOC | Managed worktrees, session project move, cleanup/lease-related DB ownership | [Worktrees](https://docs.openclaw.ai/concepts/managed-worktrees), [session project](https://docs.openclaw.ai/tools/session-project), [worker DB access](https://docs.openclaw.ai/reference/database-schemas/worker-access) |
| R4-EV-027 | E1 DOC | Tool/sandbox/elevated independent; deny filesystem tools does not constrain shell; remote/plugin paths need independent enforcement | [Sandbox](https://docs.openclaw.ai/gateway/sandboxing), [policy vs elevated](https://docs.openclaw.ai/gateway/sandbox-vs-tool-policy-vs-elevated), [tool policy](https://docs.openclaw.ai/gateway/config-tools/tool-policy), [exec](https://docs.openclaw.ai/tools/exec/index.html) |
| R4-EV-028 | E1 DOC | Skill scopes/precedence/allowlists and plugin/tool/MCP registration and install config | [Skills](https://docs.openclaw.ai/tools/skills), [skills config](https://docs.openclaw.ai/tools/skills-config), [extensions config](https://docs.openclaw.ai/gateway/config-extensions), [plugin entries](https://docs.openclaw.ai/plugins/sdk-entrypoints), [agent tools](https://docs.openclaw.ai/plugins/agent-tools) |
| R4-EV-029 | E1 DOC | Hooks, trusted policy, namespaced RPC, authenticated dispatch, node-invoke policy, service events; manifests not sandbox | [Hooks](https://docs.openclaw.ai/plugins/hooks), [tool policy hooks](https://docs.openclaw.ai/plugins/hooks/tool-policy), [host hooks](https://docs.openclaw.ai/plugins/sdk-overview/host-hooks), [Gateway SDK](https://docs.openclaw.ai/plugins/sdk-runtime/gateway-and-nodes), [infrastructure](https://docs.openclaw.ai/plugins/sdk-overview/infrastructure), [manifest](https://docs.openclaw.ai/plugins/manifest/capabilities), [ACP hook relay](https://docs.openclaw.ai/tools/acp-agents/runbook) |
| R4-EV-030 | E1 DOC | GitHub plugin/read surface and Workboard PR selected facts; no scoped mutation proof | [GitHub plugin](https://docs.openclaw.ai/plugins/github), [Workboard](https://docs.openclaw.ai/plugins/workboard) |
| R4-EV-031 | E1 DOC | Context engine ingest/assemble/compaction extension and legacy fallback/quarantine; external mandatory gate needed | [Context engine](https://docs.openclaw.ai/context-engine), [SDK context engines](https://docs.openclaw.ai/plugins/architecture-internals/context-engines), [hook semantics](https://docs.openclaw.ai/plugins/sdk-overview/events-and-hooks) |
| R4-EV-032 | E1 DOC | Native subagents, cross-agent config and limits; Codex scheduler separate | [Subagents](https://docs.openclaw.ai/subagents), [operations](https://docs.openclaw.ai/tools/subagents/operations), [agent entries](https://docs.openclaw.ai/gateway/config-agents/entries-and-multi-agent) |
| R4-EV-033 | E1 DOC | Tasks/TaskFlow removed in 2026.9.7, unused old rows; older pages inconsistent | [v2026.9.7](https://docs.openclaw.ai/releases/2026.9.7), [automation](https://docs.openclaw.ai/automation), [removed surfaces](https://docs.openclaw.ai/plugins/sdk-migration/removed-surfaces), [DB layout](https://docs.openclaw.ai/reference/database-schemas/layout) |
| R4-EV-034 | E1 DOC | Lobster typed pipelines and approval resume token possession boundary; cron scheduling | [Lobster](https://docs.openclaw.ai/tools/lobster), [reference](https://docs.openclaw.ai/plugins/reference/lobster), [cron](https://docs.openclaw.ai/automation/cron-jobs/how-it-works) |
| R4-EV-035 | E1 DOC | Workboard card/run/claim/proof/artifact/dependency persistence, restart reconcile, enabled opt-in | [Workboard](https://docs.openclaw.ai/plugins/workboard), [CLI](https://docs.openclaw.ai/cli/workboard), [reference](https://docs.openclaw.ai/plugins/reference/workboard), [settings](https://docs.openclaw.ai/web/control-ui/settings) |
| R4-EV-036 | E1 DOC | Memory Core files/index, compaction and memory flush; session runtime ownership | [Memory architecture](https://docs.openclaw.ai/concepts/memory-architecture), [compaction](https://docs.openclaw.ai/concepts/compaction), [sessions](https://docs.openclaw.ai/concepts/session) |
| R4-EV-037 | E1 DOC | Knowledge evidence-backed Markdown, scope, assertion origin, revisions, mutation receipts and corrections | [Knowledge](https://docs.openclaw.ai/plugins/knowledge), [tools](https://docs.openclaw.ai/plugins/knowledge/tools), [stores/access](https://docs.openclaw.ai/plugins/knowledge/stores-and-access), [ontology](https://docs.openclaw.ai/plugins/knowledge/records-and-ontology), [corrections](https://docs.openclaw.ai/plugins/knowledge/corrections) |
| R4-EV-038 | E1 DOC | Knowledge retrieval applies scope filters before statistics, observed SHA/revision, optional model recall disclosure; v2026.11.10 feature | [Retrieval](https://docs.openclaw.ai/plugins/knowledge/retrieval), [Knowledge](https://docs.openclaw.ai/plugins/knowledge), [release](https://docs.openclaw.ai/releases/2026.11.10) |
| R4-EV-039 | E1 DOC + E0 HYP | Runtime usage/account limits and configurable ceilings are candidates; hierarchical ledger and hard monetary limit not established | [OpenAI runtimes](https://docs.openclaw.ai/providers/openai/runtimes), [release](https://docs.openclaw.ai/releases/2026.11.10), [subagent operations](https://docs.openclaw.ai/tools/subagents/operations); R2 §8.3 |
| R4-EV-040 | E2-branch SRC + E1 DOC | Root MIT license inspected; update/repair docs, no compatibility guarantees | [LICENSE](https://raw.githubusercontent.com/openclaw/openclaw/main/LICENSE) lines 1–21, [updating](https://docs.openclaw.ai/install/updating), [update recovery](https://docs.openclaw.ai/cli/update/repair-and-recovery) |
| R4-EV-041 | E0 HYP / access limit | R2 §19 and R3 §20 absent; approved expected amended hashes and stable R3 registries unavailable | Local hashes §2.1 and Project/Library searches; owner checkpoint instruction |
| R4-EV-042 | E0 HYP / access limit | Critical upstream tests and source bodies inaccessible in this run; paths discovered only, no assertion-level credit | [Codex app-server directory](https://github.com/openclaw/openclaw/tree/main/extensions/codex/src/app-server) (`client.test.ts`); [Slack monitor directory](https://github.com/openclaw/openclaw/tree/main/extensions/slack/src/monitor) (`inbound-delivery-state.ts`, `inbound-delivery-state.test.ts`, `message-handler.app-mention-race.test.ts`); [nodes.invoke.ts](https://raw.githubusercontent.com/openclaw/openclaw/main/src/gateway/server-methods/nodes.invoke.ts) fetch failed |
| R4-EV-043 | E0 HYP | Domain identity, scoped grants, recovery/operation journal, evidence projection, extension contracts and comparison are proposals | PRD, P0 and §§3–8; no implementation |
| R4-EV-044 | E0 Pending | Slack Code and specific Slack Agent Tasks Tab native connector support not established; current docs support Agent View only as described | R1-EV-015; EV-008/009/012; no unsupported-in-all-versions claim |

## 10. Atomic Capability Matrix

Each record is an atomic evaluation of OpenClaw relative to AIEW, not a claim of integrated support. N/C with EV refers only to the supported primitive and documented conditions. D/I/E refers to remaining work (E0 unless supported extension registration is cited). P = Pending in the compact table. The `Gap/PoC` column refers to R4-GAP and R4-POC. In the compact prior CAP column, R1-nnn and R2-nnn mean R1-CAP-nnn and R2-CAP-nnn respectively; a subsequent bare number in the same group inherits that prefix; all R3 trace columns are blocked by EV-041 and must be populated later from the actual source. Phase follows PRD M/E split; Opt is an optional candidate, not an MVP addition. All tests Pending.

| ID | Atomic capability / availability boundary | Phase | Taxonomy | EV | FR | NFR | AC | P0-D | Gap / PoC | Prior CAP refs |
|---|---|---|---|---|---|---|---|---|---|---|
| R4-CAP-001 | Gateway deployment and long-running service; local/remote, authenticated endpoint | M | N/C | 002 | 01,08,10 | 03,05,10 | 01,16 | 001,025,046 | 002/002 | R1-002–003 |
| R4-CAP-002 | Gateway protocol, handshake and method discovery; version dependent | M | N/C/I | 002–004 | 09,10,15 | 05,09,11 | 08,16 | 023,039,048 | 002/002 | R2-003,067 |
| R4-CAP-003 | Gateway event subscriptions and sequence-gap recovery; not universal replay | M | N/I/D | 004,043 | 10.2–4,15.1 | 03,09 | 08,16 | 032,039 | 013/013 | R1-018–019,R2-014 |
| R4-CAP-004 | Configured agent identity and workspace/state directories | M | N/C/D | 005 | 05.1–4 | 04,05 | 04,15,18 | 010,013,014 | 003/003 | R2-036 |
| R4-CAP-005 | Replaceable instance/session with durable domain role and task mapping | M | N/I/D | 005,017,043 | 04,05.2–3,09.2 | 03,05 | 03,16,17 | 014,021–023 | 003/003 | R2-009,024 |
| R4-CAP-006 | Provider/model defaults and reasoning settings, per-agent | M | N/C | 005–006 | 06.1 | 05,08 | 04 | 015 | 004/004 | R2-042 |
| R4-CAP-007 | Governed model/account fallback and fixed selection | M/E | N/C/D | 006–007,043 | 06.1,16.4 | 01,08 | 12,17 | 015,044,045 | 004/004 | R2-043–045 |
| R4-CAP-008 | Local model provider e.g. Ollama; separate from Codex locality | E | N/C/P | 006 | 06.2 | 05,08 | 04 | 015 | 004/004 | R2-045 |
| R4-CAP-009 | OpenAI subscription OAuth profile; actual owner entitlement unknown | M* | N/C/P | 007 | 16.1,16.5 | 01,08 | 06,07 | 045 | 004/004 | R2-057,059–060 |
| R4-CAP-010 | Native Codex login vs API-key BYOK and refresh ownership | M* | N/C/I/P | 007,017 | 16.1,16.5 | 01,08 | 06,07,12 | 042,045 | 004/004 | R2-057–059 |
| R4-CAP-011 | Socket Mode inbound Slack messaging; configured app/bot tokens | Opt | N/C | 008 | 01.1,01.5 | 06,10 | 01 | 009,046 | 005/005 | R1-001–002,004 |
| R4-CAP-012 | HTTP Slack ingress and signature path; configured receiver | Opt | N/C/P | 008,042 | 01.1,14.3 | 01,10 | 01,10 | 009,037,042 | 005/005 | R1-003 |
| R4-CAP-013 | Slack relay mode optional; installation/actor isolation to verify | Opt | N/C/P | 008,011 | 01.1,16.1 | 01,06 | 01,12 | 009,041,042 | 005/005 | R1-001–003 |
| R4-CAP-014 | Channels and DMs; client UX and access allowlists | M | N/C/P | 008–009 | 01.1–2 | 04,06 | 01,02 | 009,046 | 005/005 | R1-004,007 |
| R4-CAP-015 | Thread routing and session key generation | M | N/C | 009 | 01.3 | 06 | 03 | 009,023 | 006/006 | R1-006 |
| R4-CAP-016 | Durable project/channel/task/thread binding and verified rebind | M | E:P/I/D | 009,043 | 01.2–3,02,04 | 03,04,05 | 02,03,16,18 | 006,009,021,032 | 006/006 | R1-005–007 |
| R4-CAP-017 | Direct logical-role routing, attribution, explicit agent intent | M | N/C/E:P/D | 005,009,043 | 01.4,05 | 01,05,06 | 04,09,15 | 010,013,014 | 006/006 | R1-008–010 |
| R4-CAP-018 | Slack actor verification, bot loop and overlap dedup | M | N/C/I/D | 008,011 | 01.4–5,10.4,14.3 | 01,02,03 | 10,12,16 | 010,037,042 | 005/005 | R1-018,022 |
| R4-CAP-019 | Slack ACK-before/after-durable admission, semantic idempotency | M | D/I/P | 011,042,043 | 10.2–4 | 02,03,09 | 12,16 | 023,032,039 | 007/007 | R1-018–020 |
| R4-CAP-020 | Interactive exec/plugin approval buttons and modal routing | M | N/C/E:P | 012,015 | 01.5,14.3 | 02,06 | 10 | 036,037 | 008/008 | R1-011–012 |
| R4-CAP-021 | Status/streamed message updates and plan cards | M | N/C | 012 | 15.1–3 | 06,09 | 08 | 012,039 | 009/009 | R1-014 |
| R4-CAP-022 | Adaptive visibility and typed reports, mandatory blockers | M | E:S/E:P/D/I | 012,043 | 15.2–4 | 06,09 | 08,13 | 012,034,039,040 | 009/009 | R1-014–015 |
| R4-CAP-023 | Slack attachments, authorized artifacts, modern upload/reconcile | M | N/C/I/D/P | 008,012,043 | 01.1,15.5 | 01,04,09 | 13,20 | 040,042 | 009/009 | R1-016–017,026 |
| R4-CAP-024 | Agent View/Agent Sessions status/title/stop; client/version conditional | Opt | N/C/I/P | 009,012 | 01.5,04.4 | 06,09 | 08,11 | 009,038 | 010/010 | R1-024 |
| R4-CAP-025 | Slack Code code channels and Agent Tasks Tab connector support | Opt | P/I | 044 | 01.3,15.4–5 | 05,06 | 08,13,14 | 009,012,040 | 010/010 | R1-025 |
| R4-CAP-026 | Native Codex App Server harness; matching binary/runtime required | M* | N/C | 010,013–014 | 09.1 | 05,11 | 06,07 | 014,023,046 | 011/011 | R2-001–003 |
| R4-CAP-027 | ACP external coding agent; distinct persistent/oneshot contract | Opt | N/C/I/P | 010 | 09.1–4 | 05,11 | 06,09 | 014,023 | 011/011 | R2-002,015,025 |
| R4-CAP-028 | CLI/SDK batch invocation; no full AS parity from generic exec | Opt | N/I/L | 010,027 | 09.1–4 | 05,09 | 06,09 | 023,046 | 011/011 | R2-002,015,025–027 |
| R4-CAP-029 | Native thread start/bind/read/resume and catalog pagination | M* | N/C/P | 014,017 | 09.2,09.5 | 03,07 | 06,11,17 | 023,032 | 011/011 | R2-004–008 |
| R4-CAP-030 | Structured native command/item/diff/turn/error event access; external completeness unverified | M | N/I/P | 013–014 | 09.2,15.1 | 09 | 08,13 | 034,039 | 012/012 | R2-010–014 |
| R4-CAP-031 | Active steering in regular turn; queued fallback and truthful delivery | M | N/I/D | 010,020,043 | 09.3,04.4 | 06,09 | 09 | 023,046 | 012/012 | R2-015–016 |
| R4-CAP-032 | Runtime interrupt, cancel/pause logical task, descendant cleanup | M | N/I/D/P | 010,013,043 | 04.4,09.4–5,14.5 | 02,03 | 11 | 022,038 | 012/012 | R2-017–021 |
| R4-CAP-033 | Native Codex child observation; separate scheduler and conditional policy | M* | N/C/I/P | 014,019 | 07,09.2 | 08,09 | 08,15 | 014,017–020 | 014/014 | R2-032–034 |
| R4-CAP-034 | Child direct control/parent-owned limitation and handoff | M/E | I/D/L/P | 019,043 | 07.1,09.3 | 02,06 | 09,15 | 010,017,019 | 014/014 | R2-034–035 |
| R4-CAP-035 | Native command/file approval bridge; ask/user configuration | M* | N/C/I/P | 015–016,018 | 09.4,14.3–4 | 01,02 | 10,12 | 036–038 | 008/008 | R2-025–026 |
| R4-CAP-036 | Permission subset/MCP/user-input request handling and typed defaults | M* | N/I/P | 015,018 | 09.3–4,14.4 | 01,02 | 09,10,12 | 036–038,043 | 008/008 | R2-027,069 |
| R4-CAP-037 | Async/deferred approval settlement, request ownership, reader liveness | M | N/E:P/I/D/P | 013,018,041,043 | 09.4,10.3–4,14 | 01,02,03 | 10–12,16 | 023,037,038 | 008/008 | R2-025–028,069 |
| R4-CAP-038 | Actual repo/diff/test evidence versus generated report | M | N/I/D | 014,030,043 | 13.1,13.3,15.4 | 04,09 | 13,15 | 033,034,040 | 015/015 | R2-047–049,053 |
| R4-CAP-039 | GitHub PR/CI read facts, controlled branch/commit/push and no auto-merge | M | N/C/E:T/I/D | 030,043 | 13.1–4 | 01,02,09 | 12,14,15 | 033–035,047 | 015/015 | R2-050–052 |
| R4-CAP-040 | Artifact collection and verified output schema/provenance | M | E:S/E:T/I/D | 012,014,043 | 15.4–5 | 01,09 | 13,20 | 034,040 | 009/009 | R2-053–055 |
| R4-CAP-041 | Local execution placement in verified workspace | M | N/C/I/D | 010,021,027 | 08.1–2,09.1 | 04,10 | 05,06 | 025,046 | 016/016 | R2-001,047 |
| R4-CAP-042 | Standard SSH worker/profile and host-key pin; no mandatory VPN | M | N/C/I/P | 021,024 | 08.1,08.5,09.1 | 01,10 | 07 | 025,046 | 016/016 | R2-056 |
| R4-CAP-043 | Outbound paired node connectivity for behind-NAT host | M* | N/C/I | 021–023 | 08.3,08.5 | 01,03,10 | 07,19 | 025,026 | 016/016 | R2-056,070 |
| R4-CAP-044 | Node pairing, role scopes, token rotation/revocation and capability enrollment | M* | N/C/I/P | 022–023 | 08.2,14.5,16.1 | 01,02 | 12,19 | 025,038,042 | 017/017 | R2-059 |
| R4-CAP-045 | Generic remote command execution vs native Codex remote-exec | M* | N/C/I/L | 021–023 | 08,09.1 | 05,10 | 07 | 025,046 | 016/016 | R2-056 |
| R4-CAP-046 | Target-local persistent App Server, authenticated reconnect/control | M | I/D/P | 017,020–024,041 | 08,09.1,09.5 | 03,10 | 07,11,16 | 023,025–027 | 018/018 | R2-021,056 |
| R4-CAP-047 | Process supervision and actual descendant termination on each OS | M | I/D/P | 013,024,043 | 09.4,10.3 | 01,03 | 11,12 | 038,043 | 018/018 | R2-018–021 |
| R4-CAP-048 | Disconnect/restart reconciliation and stale generation fencing | M | I/D/L/P | 004,024,043 | 10.2–4 | 03,09 | 11,16,19 | 023,032 | 018/018 | R2-014,021 |
| R4-CAP-049 | Environment registry, explicit binding, target availability and safe switch | M | N/C/E:P/I/D | 021–026,043 | 08.1–5 | 03,04,10 | 05,07,19 | 025–027 | 019/019 | R2-070 |
| R4-CAP-050 | Project registry with optional hierarchy, zero/multi-repo and selected scope | M | N/E:P/D | 025–026,043 | 02.1–3 | 04,05 | 02,05,18 | 006,007 | 019/019 | R1-005,R2-066 |
| R4-CAP-051 | Assisted onboarding, approved baseline and repo-free work | M/E | E:S/E:T/I/D | 025,037,043 | 02.4,03.1–4 | 04,07 | 03,04,20 | 003,005,008 | 019/019 | R2-046 |
| R4-CAP-052 | Managed worktree isolation and conflict-safe concurrent writes | M | N/C/I/D | 026–027 | 10.1,13.4 | 04,12 | 12,18 | 024,035 | 020/020 | R2-065–066 |
| R4-CAP-053 | No dirty-tree automatic move, revalidate repo/path/HEAD and dependencies | M | I/D | 026,043 | 08.2–4 | 03,04 | 05,11,19 | 025–027 | 019/019 | R2-001,070 |
| R4-CAP-054 | Filesystem/network/credentials confinement and elevated denial | M | N/C/I/D/P | 016,023,027 | 10.1,14.4,16.1 | 01,04 | 12,18 | 042,043 | 020/020 | R2-029–031,066 |
| R4-CAP-055 | Skill discovery, progressive loading and agent allowlists | M/E | N/C/E:S | 028 | 06.3–4 | 07,11 | 04,17 | 016 | 021/021 | R2-037–038 |
| R4-CAP-056 | Controlled inheritance, mandatory skills, provenance/version/installation trust | M | E:S/E:P/D | 028,043 | 02.5,06.3–4 | 01,07 | 12,17,18 | 007,016 | 021/021 | R2-037–038 |
| R4-CAP-057 | Custom tool/MCP typed contract and external execution policy | M/E | N/C/E:T/E:P/I | 028–029 | 05.2,06.4,14.4 | 01,05,11 | 12,13 | 013,016,043 | 022/022 | R2-039,041 |
| R4-CAP-058 | Plugin registration/lifecycle/services and supported runtime surfaces | M/E | N/E:P | 028–029 | 05.4,06.4 | 05,11 | 04,15 | 013,016 | 022/022 | R2-039–041 |
| R4-CAP-059 | Lifecycle context/model/tool hooks, native-harness coverage | M* | E:H/E:P/I/P | 029,031 | 06,12,14.4,15.1 | 01,07,09 | 08,12,17 | 016,039,043 | 022/022 | R2-040 |
| R4-CAP-060 | Custom Gateway RPC/events with scope and request authority | M* | E:R/E:P/D | 004,029 | 04,14,15 | 01,02,05,11 | 10,12,16 | 037,039,043 | 022/022 | R2-031,041 |
| R4-CAP-061 | Native subagent spawn/send and bounded scheduling | M/E | N/C | 032 | 07.1,07.4 | 05,08,12 | 04,15 | 017,020 | 014/014 | R2-032,035 |
| R4-CAP-062 | Typed governed handoff, subgrant/budget containment and independent review | M | E:S/E:T/E:P/D | 019,032,043 | 07.1–5,05.1 | 01,02,08 | 04,12,15 | 017–020 | 014/014 | R1-010,R2-035,048 |
| R4-CAP-063 | Task creation from exploration, explicit consent, no implicit implementation grant | M | E:P/E:R/D | 035,043 | 03.1–3,04.1 | 02,06 | 03,10 | 003–005,021 | 023/023 | R1-005–007 |
| R4-CAP-064 | Task lifecycle/dependencies/claims/review via Workboard, opt-in | M* | N/C/E:P/D/P | 035 | 04.1–5,07.4 | 03,05,09 | 03,11,15,16 | 020–024,032 | 023/023 | R2-009,020 |
| R4-CAP-065 | Optional milestones/subtasks, durable owner and artifact criteria | M | N/E:P/D/P | 035,043 | 04.1–5 | 03,05 | 03,16,20 | 021,022 | 023/023 | R2-009 |
| R4-CAP-066 | Adaptive workflow and mandatory gates, no reliance on retired TaskFlow | M | N/C/E:S/E:P/D/L | 033–035 | 03.3–4,14 | 02,05,11 | 04,10,15 | 004,018,036 | 023/023 | R2-028 |
| R4-CAP-067 | Scheduled execution and resumable Lobster pipeline; grant wrapping | Opt | N/C/E:P/D | 034 | 03.3,07,16 | 02,08 | 10,12 | 004,020,037 | 023/023 | R2-028,064 |
| R4-CAP-068 | Default memory and transcript/compaction; not authoritative project state | M | N/C/I/D | 036 | 11.1,12.4–5 | 03,07 | 17,20 | 011,028,032 | 024/024 | R2-022–024 |
| R4-CAP-069 | Knowledge versioned Markdown, evidence, assertion origin, revisions/scopes | M* | N/C/E:P/I/P | 037–038 | 11.1–2,11.5 | 04,07 | 17,18,20 | 028,030,032 | 024/024 | R2-024 |
| R4-CAP-070 | Normative human approval, contextual authority, conflicting/stale knowledge | M | N/E:P/D/P | 037–038,043 | 11.2–4 | 02,07 | 17,20 | 030,031 | 024/024 | R2-024 |
| R4-CAP-071 | Context selection scope/mandatory P+C/rank and budget overflow | M | N/E:H/E:P/D | 031,037–038,043 | 12.1–4 | 04,07 | 17,18 | 007,011,029 | 024/024 | R2-022–024 |
| R4-CAP-072 | Session replacement with decision/context checkpoint and no silent fallback | M | N/I/D | 017,031,036,043 | 09.5–6,11.5,12.5 | 03,07 | 16,17 | 023,032 | 024/024 | R2-004,007,024 |
| R4-CAP-073 | Durable task operation/event journal, replay dedup and uncertain-effect recovery | M | N/I/D/P | 004,011,024,035,043 | 10.2–4,15.1 | 03,09,12 | 08,16,19 | 023,032,039 | 013/013 | R1-018–019,R2-014 |
| R4-CAP-074 | Human scoped grants, expiry/revision/revocation, deny bypass, audit | M | N/C/E:P/E:T/D | 015–016,022,027,043 | 14.1–5,16.1 | 01,02,04 | 10–12 | 036–038,041–043 | 008/008 | R1-012,R2-028,031 |
| R4-CAP-075 | Owner credentials, secret redaction, provider/Slack data policy | M | N/C/I/D/P | 007,008,027,038 | 16.1,11,12 | 01,04,07 | 12,18 | 041–043,045 | 025/025 | R1-022,026,R2-059 |
| R4-CAP-076 | Hierarchical time/concurrency/retry/review/depth/compute budgets | M | N/C/E:P/D | 032,039,043 | 07.4,16.2–4 | 08,12 | 12,16 | 020,044 | 026/026 | R2-064–065 |
| R4-CAP-077 | Usage/cost accounting and hard monetary limit; provider-specific | M/E | N/I/D/P | 007,014,039 | 16.2–4 | 08,09 | 08,12 | 044,045 | 026/026 | R2-061–063 |
| R4-CAP-078 | Upgrade and version compatibility across plugin/Gateway/Codex/OS | M | N/C/I/P | 001,003,018,040,042 | 09.6,16 | 05,10,11 | 06,07,16 | 001,023,048 | 002/002 | R2-067 |
| R4-CAP-079 | Licensing, operational cost and self-deployability; no AIEW license choice | M | N/I/P | 001,040 | 16.5 | 08,10,11 | 01,07 | 001,002,045 | 027/027 | R1-023,R2-057–064 |
| R4-CAP-080 | Cross-source identity/Section 19/20 reconciliation | M gate | P | 041 | 08–10,14 | 03,05,11 | 07,10,11,16 | 023,025–027,037,048 | 001/001 | R2-025–028; R3 IDs Pending |

### 10.1 Availability and maturity profile

All native rows require a compatible installed release and configuration. No selected package/build or host matrix. For a later capability manifest, keep `(OpenClaw version/SHA, plugin version, Gateway protocol, Codex binary/schema, OS/kernel/architecture, runtime, provider/model/account mode, transport, enabled features, effective policies)` and test only that tuple. Changes in any element invalidate affected assumptions.

| Surface | Conditional availability / failure behavior |
|---|---|
| Slack | Correct workspace installation, event subscriptions, scoped tokens, transport, channel membership, plan and client rollout; signed HTTP vs authenticated socket; no broad admin assumption |
| Native Codex | Enabled official harness, matched App Server binary, supported transport/runtime/auth route, compatible model; ask/user vs guardian/full/deny modes change behavior; native restrictions can disable features |
| ACP | Enabled backend/plugin and compatible installed coding harness; separate session/control/approval contract; no native App Server parity assumption |
| Nodes/workers | Platform support, role/scoped enrollment, available command surface, host-local execution policy, egress/reachable Gateway or pinned SSH; repository preparation differs from SSH-only |
| Managed worktrees/project registry | Git repository and valid local/managed node placement, supported branch/lease/cleanup lifecycle; cannot assume multiple repositories or repository-free projects are native |
| Workboard | Included but disabled by default in documented settings; plugin version/availability and live service required for worker dispatch; local data-only CLI is not worker execution |
| Knowledge/context engine | Correct plugin selection/enablement and configured stores; scope/authority policy, version/hash and model-disclosure checks; context fallback not permitted to defeat mandatory constraints |
| Local models | Provider connectivity, tool/structured-output compatibility, adequate memory/compute; not interchangeable with native Codex runtime |
| Extensions | Installed reviewed package, supported public SDK version/export/manifest; hooks vary by harness; native plugins privileged; no internal imports |

## 11. R1–R3 capability crosswalk and traceability

### 11.1 R1 crosswalk (all 26 prior CAPs retained)

The table relates Slack platform/SDK evidence to OpenClaw connector evidence. A relation never closes a prior gap. All R1-GAP-001–015 and R1-POC-001–018 remain Open/Pending.

| Prior capability | Related R4 CAP | Prior gaps / PoCs | Disposition |
|---|---|---|---|
| R1-CAP-001–004 | 001,011–014,018 | R1-GAP-001–003; R1-POC-001–004 | Transport/config reuse, workspace/client proof pending |
| R1-CAP-005–007 | 015–016,050,063 | R1-GAP-004; R1-POC-005–006 | Native session routing, independent project/task mappings and recovery still domain-owned |
| R1-CAP-008–010 | 004–005,017–018,061–062 | R1-GAP-005–006; R1-POC-007–008 | Role attribution, routing and governed delegation not equivalent to bot identity |
| R1-CAP-011–013 | 020,031–032,035–037,074 | R1-GAP-007–008; R1-POC-009–011 | Native approvals/stop control candidates; domain grant and observed stop separate |
| R1-CAP-014–015 | 021–022,030,038,073 | R1-GAP-009; R1-POC-012 | Streaming and cards can be reused; visibility/evidence projection not native task truth |
| R1-CAP-016–017 | 023,040 | R1-GAP-010; R1-POC-013 | File and artifact evidence/authorization still tested |
| R1-CAP-018–020 | 003,018–019,073,076–077 | R1-GAP-011–012; R1-POC-014–015 | Dedup code exists; no durable inbox/exactly-once or end-to-end quota proof |
| R1-CAP-021–023 | 009–010,016,068–070,075,079 | R1-GAP-001,007,013; R1-POC-001,003,006,010,016 | Retention independent; credential, installation and distribution constraints remain |
| R1-CAP-024–025 | 024–025 | R1-GAP-014; R1-POC-017 | Agent View documented; Slack Code/Agent Tasks Tab unresolved, optional |
| R1-CAP-026 | 023,069–072,075 | R1-GAP-015; R1-POC-018 | Data policy, retention and authorized external model disclosure remain open |

### 11.2 R2 crosswalk (available v1.0, Sections 1–18)

R2-CAP-001–070, R2-GAP-001–023 and R2-POC-001–024 preserved. The requested Section 19 may add or qualify records not available here. The following is limited to the existing file; no inferred new R2 IDs. All prior technical statuses unchanged.

| Prior capabilities | R4 CAP | Prior gaps / PoC | OpenClaw-specific assessment |
|---|---|---|---|
| R2-CAP-001–003 | 002,026–028,041,078 | R2-GAP-001,002,021; R2-POC-001,002,009,019 | Native App Server different from ACP/CLI; exact compatible schema/target validation |
| R2-CAP-004–009 | 005,029,046,073 | R2-GAP-003,004; R2-POC-002–004,006 | Thread/history reuse; task/attempt mapping independent |
| R2-CAP-010–014 | 003,030,038,073 | R2-GAP-005; R2-POC-003,006,024 | Raw native types observed; actual external event access and correlation/replay pending |
| R2-CAP-015–021 | 031–032,046–048 | R2-GAP-004,006,007; R2-POC-004–007 | Active steering and interrupt documented; queue, stop proof, session vs process survival |
| R2-CAP-022–024 | 068,072–073 | R2-GAP-008; R2-POC-010 | Compaction/memory/context extension candidate; mandatory knowledge external |
| R2-CAP-025–028,069 | 020,035–037,074,080 | R2-GAP-009; R2-POC-008,009 | Async native RPC handling/defaults E2-branch; full handler and exact amended §19 missing |
| R2-CAP-029–031 | 045,054,060,074–075 | R2-GAP-010; R2-POC-009 | Native policy modes differ from generic exec, need all-path enforcement |
| R2-CAP-032–035 | 033–034,061–062 | R2-GAP-011; R2-POC-011,015 | Native Codex children separate from OpenClaw children and AIEW tasks |
| R2-CAP-036–038 | 004,055–056 | R2-GAP-012; R2-POC-012 | Role and skill reuse; policy inheritance independent |
| R2-CAP-039–041 | 057–060 | R2-GAP-013; R2-POC-013 | Tools/MCP/hooks/RPC extension conditional; no blanket native coverage |
| R2-CAP-042–045 | 006–008 | R2-GAP-014; R2-POC-014 | Model/fallback selection; no hot-switch or cost bypass |
| R2-CAP-046–049 | 038,041,051,062 | R2-GAP-015–016; R2-POC-015–016 | Architect read-only/repo-free and Reviewer distinct context; validate actual diff/test |
| R2-CAP-050–052 | 039,052,074–075 | R2-GAP-017; R2-POC-017 | GitHub plugin facts/managed checkout help; mutation grants/no merge enforce externally |
| R2-CAP-053–055 | 023,038,040 | R2-GAP-018; R2-POC-018 | Native items/schema + verified report/artifact layer |
| R2-CAP-056,070 | 041–049,053 | R2-GAP-019; R2-POC-019 | Remote execution placement is not target-local native App Server |
| R2-CAP-057–060 | 009–010,075,079 | R2-GAP-020; R2-POC-020–021 | Native login/profile/key route separate; actual account/SIWC eligibility remains unknown |
| R2-CAP-061–064 | 066–067,076–077 | R2-GAP-022; R2-POC-022–023 | Usage/limits primitive vs hierarchical budgets/actual costs |
| R2-CAP-065–066 | 052,054,061,076 | R2-GAP-023; R2-POC-009,023 | Worktree/queue reuse vs enforced writer and credential isolation |
| R2-CAP-067–068 | 002,022,078 | R2-GAP-005,021; R2-POC-001,003,024 | Versioned adapter and adaptive visibility |

### 11.3 R3 crosswalk — blocked, not substituted

The actual R3 source and its Section 20 are not accessible; consequently no R3 CAP/GAP/POC/EV identifiers other than the two supplied by the owner are asserted. The R3-GAP-001 and R3-Q-001 documentary resolution is preserved as owner-stated status; it is not a technical verification. Map each topic below to exact R3 records after raw-byte reconciliation. This table is a pending join key, not a replacement R3 registry.

| R3 topic named in request | R4 CAP | R4 gap / PoC | Required join after source restored |
|---|---|---|---|
| Local/SSH transport and execution placement | 041–046 | 016,018 / 016,018 | Native vs direct target-local and outbound worker contracts |
| NAT, pairing, enrollment, rotation/revocation | 042–044 | 016–017 / 016–017 | Identity, outbound connectivity, host verification, revoke semantics |
| Target-local persistent execution and supervision | 046–047 | 018 / 018 | Process ownership, disconnect, descendants and actual state |
| Worker restart and stale generation | 048,073 | 013,018 / 013,018 | Durable operations, reconcile, fencing and retry rules |
| Environment registry, repo binding, safe switch | 049–053 | 019–020 / 019–020 | Explicit authorized target, path/HEAD/dirty checkpoint and locks |
| Permission enforcement | 054,060,074–075 | 020,022,025 / 020,022,025 | Filesystem/network/credentials/tools/command/Git boundaries |
| Documentary source identity | 080 | 001 / 001 | Recompute expected/actual hashes; confirm owner-stated status without renumbering |

### 11.4 PRD coverage closure (documentary mapping, not acceptance)

| Requirement | R4 CAP | Primary remaining responsibility |
|---|---|---|
| FR-01.1–5 | 011–025 | Slack channel reuse, binding/role/grant projection and negative tests |
| FR-02.1–5 | 016,049–051,056 | Project/worktree/knowledge primitives vs hierarchy, onboarding, inheritance and scope |
| FR-03.1–4 | 051,063–067 | Human task confirmation and adaptive workflow domain policy |
| FR-04.1–5 | 005,016,032,063–065,073 | Stable task state, Workboard mapping and recovery, actual completion |
| FR-05.1–4 | 004–005,017,058,061–062 | Logical roles/instances, independent review, project policy |
| FR-06.1–4 | 006–010,055–059 | Provider/skill governance and mandatory context |
| FR-07.1–5 | 033–034,061–067,076 | Parent scope/limits, handoff, termination and review |
| FR-08.1–5 | 041–054 | Explicit local/SSH placement, availability, safe switch and preflight |
| FR-09.1–6 | 026–037,041–048,073,078 | Native Codex vs direct adapter; request/turn/child/replacement evidence |
| FR-10.1–4 | 003,019,048,052–054,064,073 | Conflict prevention, durable operations/reconciliation and idempotency |
| FR-11.1–5 | 068–072,074–075 | Knowledge plugin reuse with contextual authority and governed versions |
| FR-12.1–5 | 005,056,059,068–073 | Scope, mandatory selection, P+C rank, overflow and replacement |
| FR-13.1–4 | 038–040,050,052,062,074–075 | Actual Git/test/PR evidence, bounded mutation and human merge |
| FR-14.1–5 | 020,035–037,044,054,060,066–067,074 | Domain scoped grants and runtime settlement, interrupt/revocation |
| FR-15.1–5 | 003,021–025,030,038–040,073 | Structured events and verified adaptive projection |
| FR-16.1–5 | 007–010,044,054,074–079 | Credentials, budget/cost/entitlement, future sharing |

| NFR | R4 CAP | Verification emphasis |
|---|---|---|
| NFR-01 | 018,035–037,044,054,057–060,074–075 | Reject unauthorized alternate tool/runtime/RPC/path/provider/actor |
| NFR-02 | 020,037,044,063–067,074 | Attributable grant, version, denial, replay, revocation and no merge |
| NFR-03 | 003,005,019,032,046–048,064,072–073 | Restart/disconnect, pending approval and uncertain external effects |
| NFR-04 | 004,016,049–054,070–072 | Context isolation, path/dirty switch and conflicting writer |
| NFR-05 | 001–005,026–028,058–060,078 | Domain/runtime/interface replaceability |
| NFR-06 | 011–025,031 | Slack desktop/mobile journey and meaningful bounded notifications |
| NFR-07 | 055–056,059,068–073 | Mandatory context, stale conflict, overflow, replacement and scope |
| NFR-08 | 006–010,061–062,067,076–077,079 | Hard controllable bounds, provider unknowns and fallback policy |
| NFR-09 | 003,021–023,030,038–040,073 | Correlated raw and verified external evidence |
| NFR-10 | 001–002,041–049,078–079 | Local/SSH, no mandatory VPN, reproducible setup |
| NFR-11 | 002,055–060,064–071,078 | Public extensions, no fork/internal DB reliance, migration and compatibility |
| NFR-12 | 003,019,021,052,061,064,073,076 | Bounded queues/concurrency, latency and resource metrics |

All AC-01–20 remain Not Tested:

| AC | R4 PoC | Observable integrated requirement (E4 later) |
|---|---|---|
| AC-01 | 005,027 | Authenticated owner Slack Desktop/Mobile interaction; no manual relay |
| AC-02 | 006,019,024 | Correct project/context and safe ambiguous mapping |
| AC-03 | 006,023 | Confirm task, same stable identity/thread, no implicit writes |
| AC-04 | 003,014,021,023 | Evidence-backed proposal, constraints and validation plan |
| AC-05 | 016,019–020 | Explicit repo and environment preflight, unselected excluded |
| AC-06 | 011–012,015–016 | Actual local Codex at authorized repo and observed evidence |
| AC-07 | 011–012,016–018 | Actual SSH target execution, structured control and verified locality |
| AC-08 | 009,012–014 | Correlated progress/approval/critical blockers on Slack |
| AC-09 | 012,014 | Runtime input acknowledged or explicitly queued, no false delivery |
| AC-10 | 008,025 | Authenticated scoped decision; denial prevents effects |
| AC-11 | 012–013,017–018,023 | Interrupt vs cancel separately, safe continuation/reconcile |
| AC-12 | 008,017,020–022,025–026 | Negative test denies unauthorized scope/path/actor/grant/model and forbidden action |
| AC-13 | 009,015 | Actual command/test/diff artifacts, limitations truthful |
| AC-14 | 015 | Real PR and URL, configured base, no agent merge |
| AC-15 | 003,014–015,023 | Independent Reviewer context and traceable findings |
| AC-16 | 007,013,018,023 | Stable task ID after orchestrator restart and no blind repeat |
| AC-17 | 003,011,021,024 | Replacement context contains applicable approved decisions |
| AC-18 | 003,006,019–021,024–025 | Two projects isolated in context and execution |
| AC-19 | 016–019 | Offline target blocked/waiting, no silent fallback |
| AC-20 | 009,015,023–024 | Durable evidence and authorized knowledge updates |

### 11.5 All 48 P0 decisions: R4 disposition

| Decisions | Retained intent and R4 implications |
|---|---|
| P0-D001–002 | Self-deployable open-source personal-first, team-ready; Gateway scopes useful, no platform/provider lock-in or mandatory advanced RBAC; license open |
| P0-D003–005 | Full lifecycle and exploration distinct from managed task; Workboard/Lobster possible reuse, mandatory gates and consent independent |
| P0-D006–008 | AIEW project hierarchy, zero/multi-repo selected scope, controlled inheritance, assisted onboarding beyond native checkout registry |
| P0-D009–012 | Slack project channels/one task thread, logical roles, layered context and adaptive visibility remain domain semantics |
| P0-D013–016 | Extensible durable role definitions, replaceable instances, allowed models/skills; configured agents and fallback do not replace policy |
| P0-D017–020 | Governed delegation, autonomy/handoff and termination; native schedulers/claims bounded by domain grants/counters |
| P0-D021–024 | Stable hierarchy/lifecycle independent of session; native Workboard and worktrees may implement subcontracts, concurrency verified |
| P0-D025–027 | Explicit independent environments, offline block and checkpoint switch; no silent relocation or dirty-tree movement |
| P0-D028–032 | Versioned knowledge, contextual authority, P+C and freshness, governed updates and durable checkpoints; Knowledge plugin evaluated not assumed |
| P0-D033–035 | Configurable Git, actual evidence and controlled cross-repo; no automatic merge or protected main bypass |
| P0-D036–038 | Human scoped grant, risk approval, revocation/stop; native approval or guardian not human authority |
| P0-D039–040 | Correlated events and evidence-based typed reports independent of chat cards |
| P0-D041–043 | Verified actor, trust separation and least privilege at actual execution boundary; plugin/skill/hook not automatic security perimeter |
| P0-D044–045 | Hierarchical budgets and user-owned credential/entitlement; native fallback and unknown cost constrained |
| P0-D046–048 | Vertical slice four roles, local/SSH, evidence; no advanced features imposed, all AC Not Tested |

## 12. Native Reuse Inventory

This inventory identifies reusable components without maintaining a fork. Native/official bundled components may still require configuration, compatible release, and integration. No component is accepted for production by appearing here. Reuse must occur through supported external APIs or public SDK; internal implementation details are evidence, not extension contracts.

| Candidate | Reuse surface | CAP / evidence | Do not outsource |
|---|---|---|---|
| Gateway | Process/service, RPC, auth, channels, subscriptions and routing | 001–003; EV-002–004 | Logical task authority, durable operation ledger |
| Agent definitions/session runtime | Workspace/state, identities, session isolation controls, session bindings | 004–005; EV-005 | Stable role lifecycle, task instances and project policy |
| Model providers/auth | Primary/fallback, per-agent settings, OAuth/API-key/native auth | 006–010; EV-006–007 | Cost/entitlement/route admission and fixed policy |
| Slack connector | Socket/HTTP, DMs/threads, access filters, interactive messages/files, progress | 011–025; EV-008–012 | Task mapping/rebinding, scoped human decision, semantic dedup, evidence |
| Native Codex harness | App Server client, thread binding, typed requests, control, plugin approval | 026,029–037; EV-010,013–020 | Full external event/request ownership, target-local and security proof |
| ACP/acpx | External coding harness routing | 027; EV-010 | AS parity, conditional only |
| Paired node/worker | Device enrollment, command dispatch, approved surfaces, SSH profile | 041–045; EV-021–024 | Environment registry, persistent target supervision, runtime locality |
| Project registry/worktrees | Repository association, branch/checkout lifecycle, role visibility | 049–053; EV-025–026 | Hierarchy, scoped selected repos, isolation and no automatic move |
| Sandbox/tool policy | Tool allow/deny, sandbox and native Codex restrictions | 054; EV-016,027 | OS/credential/network/Git boundary and end-to-end bypass tests |
| Skill/Plugin SDK | Discovery, tool/MCP/provider/extension registration, hooks/RPC | 055–060; EV-028–031 | Mandatory skill inheritance, trusted code and policy |
| Subagent tools | Spawn/send/history/limits | 061–062; EV-032 | Cross-runtime grants/termination and independent review |
| Workboard | Optional durable task-like card/run/claim/evidence APIs | 063–066; EV-035 | Semantic mapping, grant checks, no auto-replay, task completion policy |
| Cron/Lobster | Scheduling and typed/resumable pipelines | 066–067; EV-034 | Human grant binding and adaptive workflow semantics |
| Memory Core | Files/index, summaries/compaction | 068; EV-036 | Authoritative project knowledge and mandatory context |
| Knowledge plugin | Evidence-backed Markdown, revision/claim scope/correction | 069–072; EV-037–038 | Contextual authority and normative approval, P+C rank, partition isolation |
| GitHub plugin / PR facts | Scoped repository/PR reads and report evidence candidates | 039; EV-030 | Controlled mutation, actual Git/test evidence, no auto-merge |
| Usage and update tooling | Runtime usage/rate signals, upgrade/repair | 076–079; EV-039–040 | Hard budget guarantee, selected upgrade plan, cost/terms |

## 13. Extension Candidate Inventory (no fork assumption)

Each entry is a research candidate, not an implementation work order or approved module split. The placement can be in OpenClaw plugin or external service depending on A1. Required bypass and contract checks are part of its PoC, not optional hardening.

| Extension | Mechanism | Domain contract and minimum validation | CAP / Gap |
|---|---|---|---|
| Role instruction and report skills | E:S | Versioned role/workflow guidance, schema examples and evidence requirements; demonstrate no authority via skill | 022,055–056,062 / 009,021 |
| Task/role routing ingress | E:P/E:H/E:R or I | Normalize trusted actor and thread, resolve project/role, persist intent before dispatch; prove interception on all inbound paths; otherwise external channel adapter | 016–019 / 006–007 |
| Approval projection and settlement | E:P/E:R/I | Persistent approval request + CAS + original runtime ownership; exact deny/expire/revoke; verify native prompt interception or direct AS adapter | 020,035–037,074 / 008 |
| Codex bridge/event collector | E:P/E:H/I | Supported event/control exposure and exact session mapping, retain raw restricted evidence and normalized terminal events; no private client monkey patch | 026–037 / 011–012,014 |
| Execution placement and preflight broker | E:T/E:P/I | Typed target/repo/path and operation intent; OS permission, verified host, target-local supervisor where needed; no generic raw remote command | 041–054 / 016–020 |
| Git and artifact evidence broker | E:T/E:P/I | Narrow branch/push/PR/CI read/write operations, actual observed state, content hash and policy; no agent merge | 038–040 / 015 |
| Workboard mapping/adapter | E:P/E:R/I/D | Domain task IDs and lifecycle/grants mapped to card/claim/run; validate supported API, owner, fencing, recovery and review; no dual writes/internal SQL | 063–067 / 023 |
| Context selection/Knowledge adapter | E:H/E:P/E:T/I/D | Versioned authoritative scope/mandatory selection, governed writes, revision digest and token checks; block if context engine fails or falls back unsafely | 056,059,068–073 / 021,024 |
| Domain events/report projection | E:P/E:R/I/D | Durable operation journal and monotonic projection, redaction, visibility floor; prove retries don't repeat effects | 003,021–023,073 / 007,009,013 |
| Policy/budget enforcement | E:P/E:T/E:H/I/D | Trusted reference monitor and explicit deny defaults; scoped grants, budget admission/recheck, alternate path prevention, no plugin-only assumption | 054,060,074–077 / 008,020,022,025–026 |
| Gateway client / standalone adapters | I | External Slack SDK, App Server, SSH worker, repo provider adapters under transport-neutral contracts | 001–003,026–028,046 / 002,011,018 |

A supported extension path is plausible for many AIEW capabilities. It is **not** established that every native connector/harness path exposes a safe interception point. If a critical enforcement or request ownership boundary is unavailable without private internals, treat that candidate path as incompatible or use an external adapter. A fork is neither selected nor an assumed solution.


## 14. Comparative architecture candidate analysis (no selection)

### 14.1 Comparison dimensions

A = maximize reuse via existing OpenClaw native and official plugin components; add only minimal supported extensions to preserve domain semantics. B = OpenClaw as replaceable runtime/communication/placement components plus an explicit AIEW engineering domain layer. C = lightweight custom orchestrator with direct Slack SDK and Codex App Server/SDK, independent of OpenClaw. All three must satisfy identical FR/NFR/AC and cannot waive safety or recovery. These are analytical boundaries, not service topology, stack or license choices.

| Dimension | A — maximum reuse | B — runtime + domain layer | C — custom orchestrator/direct adapters |
|---|---|---|---|
| Slack ingress/UI | Strong documented reuse; native routing may constrain pre-dispatch domain admission | Can retain native projection/ingress where verified or use separate supported adapter | Direct SDK control and UI tailored; more receiver, rate/reconnect and file handling work |
| Codex interface | Native AS client and plugin controls significantly reduce protocol work if full exposed contract and policy proven | Native AS where sufficient, direct target-local AS adapter where required; avoid dual owners | Rich direct AS control as in R2; build exact protocol, approval and event lifecycle; Python/TS conditional |
| Agent collaboration/model | Native roles, bindings, model/skill/provider policy and subagents reusable | Domain controls delegation and grants around reusable runtimes | Implement orchestration, model and skill integration or reuse specialized libs; native Codex children conditional |
| Local/SSH and NAT | Strong node/worker/worktree candidates; remote-exec locality mismatch and SSH-only constraints material | Select documented native placement where equivalent; separate persistent target adapter for gaps | Explicit target-local design and transport control; need enrollment/supervision/reconciliation, no automatic NAT solution |
| Task lifecycle | Workboard credible native substrate; retired TaskFlow unavailable; prove lifecycle/grant compatibility | AIEW domain task semantics, may reuse Workboard via API as substrate/projection if no dual writes | Full task/operation ownership with bespoke or reusable workflow components; no Workboard dependency |
| Knowledge/context | Knowledge plugin materially improves reuse; prove authority/inheritance/mandatory policy fit | Reuse native retrieval/versioning where safe; own authoritative policy and checkpoint semantics | Build/integrate knowledge store/retrieval/authority and versioning; no preselected engine |
| Security | Native policies/approval controls help; broad native surfaces and privileged plugins complicate all-path proof | Explicit reference-monitor/domain broker plus narrow native interfaces; test escape routes and duplicated authority | Smaller chosen surface possible, but still must implement correct auth/SSH/Codex/Git sandbox and revocation |
| Recovery | Native session/workboard/worker mechanisms partial; no universal logical recovery | Domain reconciliation with native evidence and runtime generation mapping | Full control of journal/reconcile design, more engineering and verification burden |
| Extensibility/upgrade | Maximum dependency on upstream schema/plugin/migration churn | Moderate/high adapter maintenance, domain independent of upstream changes | Less Gateway coupling, still Slack/Codex upstream churn plus own maintenance |
| Operability/cost | Larger runtime footprint, fewer bespoke components if fit; optional plugins/config overhead | Gateway plus domain process/module burden; could be same process or separate, not selected | Potential smaller footprint but custom operations/tooling overhead; measurements needed |
| Evidence maturity | E1 + targeted E2-branch, no tested native composition | E0 integration architecture; underlying E1/E2 components | E0 integrated architecture; R1/R2 primitives E1/E2, R3 evidence not accessible here |

### 14.2 Suitability gates (pass/fail evidence, not score)

| Gate | A | B | C |
|---|---|---|---|
| GATE-1: task grant enforced before all protected effects | Must prove native plugin/hook/runtime boundaries permit it without fork; otherwise fail maximum-reuse hypothesis | Prove domain adapter is exclusive path and native runtime cannot bypass | Prove direct adapter, OS, MCP/Git and Slack actor enforcement |
| GATE-2: interactive Codex protocol + deferred approval liveness | Native bridge and external control exposure must pass | Native bridge or direct AS; single attempt owner | Direct AS or qualified SDK, R2 §19 constraints mandatory |
| GATE-3: local and standard SSH target locality/recovery | Must show native target-local semantics or approved equivalent; remote-exec alone insufficient | Native and/or target-local adapter with explicit binding | Direct target-local adapter plus safe supervisor and reachability |
| GATE-4: durable independent task, context and knowledge | Workboard/Knowledge APIs must preserve AIEW IDs and policy; no private DB coupling | Domain owns semantics; reuse optional verified components | Domain owns semantics; integrate selected components later |
| GATE-5: replaceability without unsupported internals | Verify release/public SDK/migration; no fork | Explicit adapter interface and integration compatibility | Slack/Codex protocol versioning and custom component maintenance |
| GATE-6: measurable economics and daily usability | Real resource/plan/cost and Slack mobile journey | Compare actual overhead of domain+runtime and user flow | Compare cost of direct provider/worker/channel service and user flow |

A can only be considered suitable if native substrate and supported extensions demonstrably implement all mandatory governance semantics. If the supposed minimal extensions actually become a substantial custom authority layer, classify that design honestly as B rather than claiming A. B is not automatically safer or simpler: duplicate state owners, inconsistent authorization and conflicting retries are its characteristic risks. C is not automatically small: it inherits all direct R1–R3 adapter and operational work and must account for role/model/skill/workflow capabilities that OpenClaw could supply. No numerical scoring or weighted winner because performance, costs, exact extension coverage, input sources and integrated tests are missing. G1 consolidates effort/risk after R5–R7; A1 makes a proposal for owner approval.

## 15. Gap Registry

All R4 gaps are Open (001 is a documentary blocker). Severity is provisional, not an approved risk tolerance. One primary PoC per gap; overlapping prior PoCs remain separate stable records. CAP references generated from the atomic matrix are included to enable G1 joins. No absence claim extends beyond the inspected surface and revision.

| Gap ID | Severity | Missing evidence / risk | Resolution candidate / next owner | Primary PoC |
|---|---|---|---|---|
| R4-GAP-001 | Critical | R2 §19 and R3 source/§20 unavailable; cross-source identity not independently verified | Retrieve exact revised files, compare hashes and amendments; R4 reviewer | R4-POC-001 |
| R4-GAP-002 | High | No immutable OpenClaw revision, matching Codex binary/schema and plugin compatibility proof | Pin release, package, schema and dependency checksums; R4/G1/A1 | R4-POC-002 |
| R4-GAP-003 | High | Native agent/session identifiers do not establish durable AIEW roles and attempts | Domain mapping and versioned identity; R5/R6 | R4-POC-003 |
| R4-GAP-004 | High | Provider configuration, fallback and subscription entitlement may violate model/credential policy | Allowlist and capability negotiation, supported login and provider terms; R5/R7 | R4-POC-004 |
| R4-GAP-005 | High | Slack transport/actor/client behavior and receiver placement not tested | Native or external receiver with actual owner and client fixtures; R7/V1 | R4-POC-005 |
| R4-GAP-006 | High | Conversation/session routing lacks verified task-thread rebind and governed role dispatch | Typed project/task/role registry with admission checks; R5/R6 | R4-POC-006 |
| R4-GAP-007 | Critical | ACK timing, dedup and durable command intent across crash not established | Durable inbox, CAS, reconciliation or external ingress; R6 | R4-POC-007 |
| R4-GAP-008 | Critical | Native approval and Codex request settlement may bypass scoped grant or block protocol reader | Single approval owner, deferred nonblocking response, fail closed; R7/R6 | R4-POC-008 |
| R4-GAP-009 | High | Status/report/artifact projection lacks verified visibility floor and provenance | Durable projection, redaction and staged artifact publication; R6/R7 | R4-POC-009 |
| R4-GAP-010 | Medium | New Slack Agent Sessions, Slack Code and Agent Tasks Tab support unclear | Optional compatibility test; no mandatory primary binding change; G1 | R4-POC-010 |
| R4-GAP-011 | High | Native AS/ACP interface and selected Codex schema coverage differ by release | Pin and inspect/test actual adapter and public extension contract; A1/V1 | R4-POC-011 |
| R4-GAP-012 | High | Native events, steering and stop may omit runtime IDs or terminal evidence | Compare native adapter vs direct AS; normalize queued/observed states; R5/R6 | R4-POC-012 |
| R4-GAP-013 | Critical | No verified domain event persistence/replay, epoch fencing or uncertainty reconciliation | Durable intent/event journal and monotonic projection; R6 | R4-POC-013 |
| R4-GAP-014 | High | Native child visibility/control and cross-role grant containment not established | Governed handoff, child evidence, bounded recursion; R5/R7 | R4-POC-014 |
| R4-GAP-015 | Critical | Generated report not proof of actual test/diff/PR; potential Git policy bypass | Independent evidence broker and narrow Git privileges; R7 | R4-POC-015 |
| R4-GAP-016 | Critical | Local/SSH/NAT placement not equivalent to target-local persistent Codex | Verify runtime versus tool host, SSH adapter and approved fallback; A1/V1 | R4-POC-016 |
| R4-GAP-017 | Critical | Node/worker pairing, rotation and revocation not verified end-to-end | Identity and credential lifecycle, stale-node rejection; R7 | R4-POC-017 |
| R4-GAP-018 | Critical | Disconnect survival, process ownership, restart and stale-worker handling not proven | Target supervisor, lease/fencing, query/reconcile, orphan checks; R6 | R4-POC-018 |
| R4-GAP-019 | High | Environment/project registry, baseline onboarding, path/branch and safe switch semantics incomplete | Authoritative binding and preflight, human baseline activation; R5/R6 | R4-POC-019 |
| R4-GAP-020 | Critical | Sandbox, worktrees, tool policies and hooks not proven comprehensive | OS/resource boundary, symlink/network/credential tests, deny bypass; R7 | R4-POC-020 |
| R4-GAP-021 | High | Skill precedence and discovery not equivalent to mandatory inherited authority | Versioned skill allowlist and controlled inheritance; R5/R6/R7 | R4-POC-021 |
| R4-GAP-022 | Critical | Public plugin/hook/RPC coverage and fail-closed admission not established | Inspect exact contracts; trusted extensions or separate broker; R7/A1 | R4-POC-022 |
| R4-GAP-023 | High | Workboard/Lobster do not establish AIEW task and adaptive workflow semantics | Evaluate native state/claim APIs, grant binding, lifecycle and review; R5/R6 | R4-POC-023 |
| R4-GAP-024 | Critical | Knowledge/memory do not establish authority, scoped context and replacement continuity | Authority rules, mandatory context and controlled normative changes; R6 | R4-POC-024 |
| R4-GAP-025 | Critical | Credentials, Slack-origin data and provider disclosure/terms unresolved | Credential isolation, minimization, supported auth and data retention review; R7 | R4-POC-025 |
| R4-GAP-026 | High | Native usage/limits not hierarchical task budgets or hard monetary cap | Budget ledger and admission/checkpoint enforcement; R7 | R4-POC-026 |
| R4-GAP-027 | High | Operational footprint, production lifecycle, licensing/dependency terms and upgrade burden unmeasured | Measure actual setup, resources, failure recovery and dependency obligations; R7/G1 | R4-POC-027 |

### 15.1 Reverse capability index

| Gap | Related CAP IDs (R4-CAP prefix) |
|---|---|
| R4-GAP-001 | 080 |
| R4-GAP-002 | 001, 002, 078 |
| R4-GAP-003 | 004, 005 |
| R4-GAP-004 | 006, 007, 008, 009, 010 |
| R4-GAP-005 | 011, 012, 013, 014, 018 |
| R4-GAP-006 | 015, 016, 017 |
| R4-GAP-007 | 019 |
| R4-GAP-008 | 020, 035, 036, 037, 074 |
| R4-GAP-009 | 021, 022, 023, 040 |
| R4-GAP-010 | 024, 025 |
| R4-GAP-011 | 026, 027, 028, 029 |
| R4-GAP-012 | 030, 031, 032 |
| R4-GAP-013 | 003, 073 |
| R4-GAP-014 | 033, 034, 061, 062 |
| R4-GAP-015 | 038, 039 |
| R4-GAP-016 | 041, 042, 043, 045 |
| R4-GAP-017 | 044 |
| R4-GAP-018 | 046, 047, 048 |
| R4-GAP-019 | 049, 050, 051, 053 |
| R4-GAP-020 | 052, 054 |
| R4-GAP-021 | 055, 056 |
| R4-GAP-022 | 057, 058, 059, 060 |
| R4-GAP-023 | 063, 064, 065, 066, 067 |
| R4-GAP-024 | 068, 069, 070, 071, 072 |
| R4-GAP-025 | 075 |
| R4-GAP-026 | 076, 077 |
| R4-GAP-027 | 079 |

## 16. PoC Registry

All scenarios Pending; no implementation authorized. 001 is documentary verification only. P0 = gate for applicable mandatory candidate; P2 = optional UX. A candidate-specific test may be N/A only with recorded reason and equivalent mandatory behavior tested elsewhere. Before any technical experiment obtain A1/owner authorization; use disposable owner-controlled projects, two repositories, local and SSH fixtures, synthetic credentials/data and authorized/unauthorized Slack identities. Record exact versions/commit, OS, config hashes and effective permissions, operation IDs/epochs, actual event traces with redaction, command outcomes, timestamps and observed side effects. Do not intentionally mutate production resources. Expected outcomes are pass criteria, not results.

| ID | Priority | Procedure and failure injection | Minimum pass evidence |
|---|---|---|---|
| R4-POC-001 | Documentary | Retrieve revised R2 and R3, inspect sections 19/20 and their recorded hashes, compare exact bytes and registry deltas | Source identities reconciled, amendments crosswalked without renumbering, owner status preserved; regenerate affected rows |
| R4-POC-002 | P0 | Pin OpenClaw, plugin and Codex release; inspect public schemas/SDK and matching test source; connect with correct/wrong version; test upgrade with active attempt | Exact SHA/package lock, compatible handshake/feature manifest; reject incompatible privileged methods; no silent runtime replacement |
| R4-POC-003 | P0 | Two projects, four logical roles, multiple sessions and replacement instances; restart and rebind | Same logical task/role IDs, distinct attempt/session IDs and scoped contexts; no mistaken role or lost decisions |
| R4-POC-004 | P0 | Configure permitted models/providers and reasoning, fixed selection, simulated quota and auth failure; local-model and subscription paths where approved | Actual model/auth mode and usage observed; disallowed fallback rejected; no paid fallback or implicit subscription entitlement |
| R4-POC-005 | P0 | Socket/HTTP where selected; authorized DM, channel and thread from desktop/web/mobile; tampered actor and wrong installation; reconnect | Verified actor, destination and observed messages; invalid interactions rejected; actual transport coverage and disconnect gaps recorded |
| R4-POC-006 | P0 | Map two projects, projectless DM, explicit role request, task creation, channel rename/rebind and ambiguous route | Durable task mapping independent of session and channel; owner confirms scope; no implicit write grant; correct attribution |
| R4-POC-007 | P0 | Duplicate/overlap events, delayed ACK and crashes before/after intent persistence and dispatch | Unique business command; no blind duplicate action; missed events and uncertainty observable; ACK measured separately |
| R4-POC-008 | P0 | Native command/file/permission and user input requests; delayed Slack approval while unrelated RPC/events flow; rejection, expiry, revocation, duplicated/stale/cross-epoch reply and disconnect | Reader remains live; exactly one correctly correlated response, narrow grant, no unauthorized effects; unknown request fails closed; R2 §19 exact scenarios to be added after source retrieval |
| R4-POC-009 | P0 | Generate actual events/reports/artifacts; change visibility; inject stale updates, upload timeout and secret-bearing artifact | Full evidence unchanged by projection; blocker/approval visible when transport available; no leak; staged upload reconciled; no invented percent |
| R4-POC-010 | P2 | Test Agent Sessions status/title/stop, Slack Code and Agent Tasks Tab on intended client and plan if available | Actual feature availability and payloads; no native task/session conflation; N/A allowed if conventional interface satisfies requirements |
| R4-POC-011 | P0 | Compare pinned native AS and conditional ACP with direct AS contract; enumerate request/event support and external API exposure, reject unsupported request | Capability manifest includes exact version, method and unsupported/experimental status; no assumption of CLI/SDK parity |
| R4-POC-012 | P0 | Start real coding turn, steer active and non-steerable turn, queue next input, interrupt and cancel; inspect process tree and actual state | Receipt versus application distinguished; correlated terminal result; surviving effects/processes reported; no silent rerun |
| R4-POC-013 | P0 | Drop/reorder/duplicate events, lose terminal response and restart Gateway/domain; restore from journal and query actual runtime | Durable intent and stable task identity; sequence gaps and unknown outcomes explicit; no duplicate external effects |
| R4-POC-014 | P0 | Spawn native/ACP/Codex children where supported, direct child input and parent-owned restriction; attempt unauthorized delegation and cycle | Actual child IDs/status/control limits; scope/budget containment and termination; independent reviewer context |
| R4-POC-015 | P0 | Implement in disposable branch, run one passing/failing/skipped check, verify diff/commit/push/PR/CI; attempt prohibited merge and out-of-scope write | Actual test exit evidence, SHA/PR/CI status, rejected prohibited effects; human-only merge verified |
| R4-POC-016 | P0 | Run real local and SSH Codex; record App Server PID/host, command host, workspace and credentials; test unavailable/NAT target and remote-exec placement | Actual target identity and runtime/tool locality distinguished; no mandatory VPN, no silent fallback; target-local claims supported by actual host observations |
| R4-POC-017 | P0 | Enroll allowed device, reject wrong/unpaired identity; rotate/revoke credential while connected and after reconnect | Verified owner/target binding; old/revoked credentials cannot authorize new work; connection state not confused with task state |
| R4-POC-018 | P0 | Drop SSH/Gateway mid-run, terminate worker and restart, inject stale lease and lost response | Runtime/process state observed separately; old worker fenced or blocked; same task ID with safe recovery/replacement; no duplicate mutation |
| R4-POC-019 | P0 | Onboard greenfield/brownfield/import; select repo subset, wrong path/remote/branch and dirty switch | Human-confirmed baseline; exact target preflight, wrong target denied, dirty workspace not moved or overwritten |
| R4-POC-020 | P0 | Concurrent writers and read-only tasks, path traversal/symlink, unselected repo, env secrets, network, raw RPC/tool bypass | Zero unauthorized access/effects; actual OS/tool restrictions and conflict lock; no broad fallback; audit reasons |
| R4-POC-021 | P0 | Versioned parent/child skills, conflicting overrides, untrusted third-party skill, context loading | Mandatory constraints cannot be weakened; untrusted install denied; actual loaded version/hash and scope recorded |
| R4-POC-022 | P0 | Inspect exact public plugin/hook/RPC signatures, invoke supported extension with denied/allowed input and injected failure/timeout, exercise alternate ingress/tools | Complete enforcement path or explicit unsupported path blocked; no fail-open authorization, private module patch or fork dependency |
| R4-POC-023 | P0 | Workboard claims/leases/transitions and workflow resume where selected; confirm proposal, deny implementation, review revision, concurrent claims and crash after side effect | One authoritative state owner, valid transitions, bounded iteration, stale claim denied and no blind replay; alternative domain workflow if native insufficient |
| R4-POC-024 | P0 | Two knowledge partitions with stale/conflicting facts and approved ADR; attempt normative update, compaction and replacement; mandatory overflow | Scoped eligible context, authority/provenance retained, prohibited update denied; overflow blocks or splits; same approved decisions after replacement |
| R4-POC-025 | P0 | Supported BYOK/login, expiry/revocation, secret injection into error/log/prompt; unauthorized Slack-origin file disclosure | No secret or cross-project disclosure, supported auth lifecycle and reviewed terms; raw evidence restricted |
| R4-POC-026 | P0 | Exhaust time/concurrency/retries/depth, simulate unknown provider usage and quota fallback; stop within observed boundary | Admission blocked/reapproval requested, no budget widening; measured/estimated/unavailable labeled, actual overshoot documented |
| R4-POC-027 | P0 | Reproduce deployment on selected OS/local/SSH fixtures; measure resource footprint, queue/dispatch/recovery and cost; inspect dependency licenses and upgrade/rollback | Recorded reproducible setup, actual metrics and license obligations, documented limitations; no invented SLO or guaranteed spend |

## 17. Open Question Registry

All Open; not owner decision requests unless indicated. Answers must cite new evidence and preserve existing registry IDs.

| ID | Question | Resolution owner |
|---|---|---|
| R4-Q-001 | What are the exact revised R2/R3 bytes, Section 19/20 content and crosswalk amendments? | R4 documentary re-review |
| R4-Q-002 | Which immutable OpenClaw release, package and Codex runtime/schema are compatible with the selected plugins? | A1/V1 |
| R4-Q-003 | Can native Slack ingress admit all managed commands through a supported pre-dispatch policy boundary before side effects? | R5/R7 |
| R4-Q-004 | Can native Slack interactions render and settle AIEW and external runtime approvals without stale or duplicate request responses? | R7/V1 |
| R4-Q-005 | Which native Codex event, steer, interrupt, resume and child-control contracts are exposed to external clients on the pinned version? | A1/V1 |
| R4-Q-006 | Can deferred external approvals keep RPC reader and unrelated turns live, including all permission/input families? | R7/V1; R2 §19 |
| R4-Q-007 | Is target-local persistent Codex available over standard SSH without installing an OpenClaw node; what does native remote-exec actually place remotely? | R3 crosswalk/A1/V1 |
| R4-Q-008 | Which worker/node identity, credential rotation/revocation and NAT topology satisfy the threat model without mandatory private network? | R7/A1 |
| R4-Q-009 | What supervisor ownership/fencing and reconciliation contract survives orchestrator, Gateway, worker and target restarts? | R6 |
| R4-Q-010 | Can Workboard own durable task storage through a supported contract while AIEW owns semantic authority and avoids dual writes? | R5/R6 |
| R4-Q-011 | Which native subagent and workflow contracts can enforce scope, review independence and termination? | R5 |
| R4-Q-012 | Can Knowledge satisfy authority, inheritance, provenance and partition rules without model-controlled normative edits? | R6/R7 |
| R4-Q-013 | Can mandatory skills/context and model policy be enforced through public extension contracts across native and external runtimes? | R5/R6/R7 |
| R4-Q-014 | Which plugin/RPC surfaces require privileged trust, how are they versioned, and what bypass paths remain? | R7/A1 |
| R4-Q-015 | Which owner account entitlements and provider terms apply to OpenClaw native Codex, model OAuth, BYOK and local models? | R7; owner input when needed |
| R4-Q-016 | What budget dimensions are enforceable rather than estimated, and at what checkpoints? | R7/V1 |
| R4-Q-017 | Do new Slack UX APIs add sufficient value without changing the primary task-thread model? | G1/A1 |
| R4-Q-018 | What is actual deployment/maintenance burden and dependency license exposure for each candidate? | G1/A1/V1 |

## 18. Scope completion, research decisions and handoff

### 18.1 Required scope coverage (36 items)

Coverage indicates documentary treatment, not verification. Pending cases are explicit.

| Scope | Subject | Primary CAP (R4-CAP prefix) | Status |
|---|---|---|---|
| A1 | Core architecture and responsibilities | 001–005 | Documentary |
| A2 | Gateway, RPC, lifecycle and deployment | 001–003,060 | Documentary; pin pending |
| A3 | Agent identity, instances, sessions | 004–005 | Documentary/domain gap |
| A4 | Model routing, reasoning, fallback | 006–008 | Documentary/conditional |
| A5 | Subscription, BYOK and local model auth | 008–010,075 | Entitlement pending |
| B6 | Slack integration and extension | 011–013,058–060 | Documentary |
| B7 | Socket, HTTP, channels, thread, DM | 011–015 | Documentary |
| B8 | Multi-agent routing and attribution | 016–018 | Domain gap |
| B9 | Approvals, update, progress, files | 020–023 | Documentary/conditional |
| B10 | Task-thread, adaptive visibility, reports | 016,021–023 | Domain gap |
| B11 | Agent Sessions, Slack Code, Tasks Tab | 024–025 | Partial/Pending |
| C12 | Native Codex interfaces | 026–028 | Documentary |
| C13 | AS, SDK, CLI, ACP | 026–029 | Documentary; parity pending |
| C14 | Events, steer, stop, resume | 029–032 | Documentary/conditional |
| C15 | Native subagents visibility/control | 033–034 | Partial/Pending |
| C16 | External approvals and ownership | 035–037,074 | Critical gap |
| C17 | Python defaults, deferred approvals and liveness | 037,080 | Partial; R2 §19 unavailable |
| C18 | Implementation, tests, Git, PR evidence | 038–040 | Domain/integration gap |
| D19 | Local, remote, nodes and hosts | 041,043–046 | Documentary |
| D20 | SSH, NAT and outbound connectivity | 042–045 | Documentary; R3 unavailable |
| D21 | Pairing, enrollment, rotation/revocation | 044,075 | Partial/Pending |
| D22 | Target-local persistent process and survival | 046–047 | Critical gap |
| D23 | Restart, reconciliation, stale worker | 048,073 | Critical gap |
| D24 | Environment/repo binding and concurrency | 049–053 | Domain/integration gap |
| D25 | Filesystem/network/credential/tool enforcement | 054,074–075 | Critical gap |
| E26 | Skills discovery/scope/inheritance | 055–056 | Documentary/domain gap |
| E27 | Native/custom tools, MCP, plugins | 057–058 | Documentary |
| E28 | Hooks and context/execution interception | 059,071 | Partial/Pending |
| E29 | Custom RPC/events/domain operations | 060,073 | Documentary/conditional |
| E30 | Extension without fork | 055–060 | Hypothesis; bypass gates |
| F31 | Delegation, handoff and termination | 061–062,065 | Documentary/domain gap |
| F32 | Task lifecycle, scheduling and concurrency | 063–067 | Documentary/domain gap |
| F33 | Knowledge, memory, compaction and replacement | 068–072 | Documentary/domain gap |
| F34 | Durable event correlation/replay/recovery | 003,048,073 | Critical gap |
| F35 | Approvals, grants, revocation and budgets | 074–077 | Critical/high gaps |
| F36 | Production readiness, updates, economics, license | 078–079 | Documentary/measurement pending |

### 18.2 Research decisions and limitations

Routine research decisions under delegated authority: retain English source convention; refine E into skill/tool/plugin/hook/RPC subtypes without changing prior records; evaluate native Codex App Server, ACP, remote-exec, Workboard and Knowledge as distinct candidates; treat retired TaskFlow as a version boundary; compare candidates qualitatively without numerical scores; classify optional new Slack UX separately; use one primary gap/PoC pairing plus overlapping cross-references; preserve R3 IDs as Pending rather than synthesizing them. None is an accepted architecture ADR, stack decision, storage engine choice, new product requirement or expenditure. No OpenClaw installation, repo mutation, provider authentication, live execution or experiment occurred.

Material limitations: missing revised R2 §19 and all of R3 including §20; unavailable immutable source SHA and exact stable release pin; cached documentation/source/release ages differ; targeted source inspection only, relevant upstream test bodies not verified exhaustively; native Codex events/approval interception and public external control contract not fully audited; provider entitlement and actual platform behavior not tested. The report distinguishes published behavior from E0 hypotheses and does not claim E3/E4. R3-GAP-001 and R3-Q-001 remain resolved at documentary level per owner's instruction; no R3 technical gap or PoC closed or renumbered here. R1/R2 prior technical registries remain Open/Pending. Every AC-01–20 remains Not Tested. A missing source is not evidence of unsupported native capability.

### 18.3 Handoff

| Next stage | Required input from R4 |
|---|---|
| R5 — Collaboration & Orchestration | Agent/session mappings, role admission, native subagents, bounded delegation and workflow/Workboard comparison; CAP-004–007,016–017,033–034,055–067; GAP-003,006,014,021,023 |
| R6 — Knowledge, Persistence & Recovery | Authoritative task/event state, mapping/rebind, worker reconciliation, Workboard/Knowledge integration and context replacement; CAP-003,019,029–032,047–053,063–073; GAP-007,013,018,019,023,024 |
| R7 — Security, Authentication & Cost | Trusted reference monitor, external request ownership/liveness, pairing, sandbox, plugin/RPC authority, Git and credentials, budget/entitlements; CAP-009–010,018–020,035–037,039,044,054,057–060,074–079; GAP-004,008,015,017,020,022,025–027 |
| G1 — Capability & Gap Analysis | Consolidate all stable IDs, classify native/config/extension/integration/domain/limitation/Pending at atomic level; reconcile exact R2/R3 amendments and measure overlap without silently closing gaps |
| A1/V1 | Compare all three candidates against same gates, obtain owner approval, pin versions and run selected negative/positive experiments; no architecture selected by R4 |

## 19. Research Checkpoint Recommendation

**HOLD — documentary source-integrity reconciliation required.** The R4 investigation provides a substantial research draft across the 36 scope items, with 80 atomic capabilities, 44 evidence records, 27 open gaps, 27 pending verification scenarios (one documentary), and 18 open questions. OpenClaw has materially relevant reuse candidates, including native Codex App Server, Slack, nodes/workers, extensibility, Workboard and Knowledge, but no architecture candidate has passed the acceptance or critical enforcement gates. A, B and C remain open. The available four inputs have been inspected; the fifth and requested revised sections cannot be verified. Retrieve the exact revised `03_R2_CODEX_INTEGRATION.md` and `04_R3_EXECUTION_ENVIRONMENTS.md`, verify source identity and SHA-256, read Sections 19 and 20, and update the affected evidence/traceability records before recommending R4 documentary acceptance. Then review the stated upstream version/source limitations and preserve all technical PoC gates. R5–R7 may use independently supported findings as provisional inputs, but must not treat R4 as an accepted checkpoint or freeze any architecture. No production work is authorized.


## 20. Independent Research Checkpoint Review and R2/R3 Reconciliation — 2026-11-28

**Disposition:** PASS recommended at documentary level, subject to Owner acceptance. This section supersedes the source-integrity HOLD in §§1–19. Those sections describe the original research run and remain preserved; do not retroactively claim that run accessed the amended sources. The reviewed file is v1.0. No architecture, stack, runtime, spending, implementation or security exception is approved.

### 20.1 Source identity and integrity

Original R4 v0.9 SHA-256: `08409382ca5c5fab44878d7d939aed2e05083a960422472bdb001689977e5416`.

The review opened all five mounted Project Sources and computed SHA-256 on actual bytes.

| Source | SHA-256 | Verification |
|---|---|---|
| `00_PROJECT_KNOWLEDGE.md` | `d8e272626ff94db33982c036d3330d75d5e976bb52b30bfdb5c6ccece1b042b8` | Matches R4 original baseline and R3 §20 |
| `01_PRODUCT_REQUIREMENTS.md` | `ee755fd79fb46357f3628f6ee3173b6570def4da9587a3ec8a84e9f04fbf0e21` | Matches R4 original baseline and R3 §20 |
| `02_R1_SLACK_COMMUNICATION.md` | `23bf8405c614fd23d4fb0c815e05394703304f61c00ed9ec92dff1325c2c4e95` | Matches R4 original baseline and R3 §20 |
| `03_R2_CODEX_INTEGRATION.md` | `1dcf171a707c39ccc78c289dac04220da1f5548414220d3f3f029ea9d23e4a49` | Matches R3 §20; §19 present |
| `04_R3_EXECUTION_ENVIRONMENTS.md` | `8ddd401a6db9632581759cdb181d975687a808ed1d3f8a406eb34a99ed2b64ad` | Reviewed v1.0; §20 present; new observed fingerprint |

Reviewed R2 has the pre-addendum file as a byte-identical prefix; the original SHA recorded by R2 §19 and R4 §2.1 matches the mounted original. R3 §20 contains the reviewed R2 hash, not a self-hash of the final R3 file. The R3 fingerprint above is therefore a newly observed fingerprint, not an independently published expected final hash. Its original rc.1 fingerprint recorded in §20 matches the mounted original rc.1. R3 §20 explicitly supersedes its old source hold and resolves R3-GAP-001 and R3-Q-001 only.

Registry checks: 80 unique contiguous R4 CAP, 44 original EV, 27 GAP, 27 POC and 18 Q IDs; §15.1 intentionally repeats GAP IDs as a reverse index. Original 36 scope items are covered at documentary or explicitly Pending level. One new E1-partial evidence record (EV-045) below supplements existing capability and test IDs.

### 20.2 R2 §19 and R3 §20 delta reconciliation

| Inherited qualification | R4 affected records | Required disposition |
|---|---|---|
| R2-EV-013/014; CAP-025–028/069; GAP-009/010/021; Q-002; POC-001/008/009; R1-GAP-007: Python SDK default command/file approval acceptance and synchronous stdout reader callback in inspected mutable snapshot | EV-013,018,041; CAP-035–037,074,078,080; GAP-008,011,022; POC-002,008,011,022; Q-004–006 | OpenClaw native client observations suggest a different async shape and deny/empty defaults for known request types. No proof for pinned release, all request kinds, unknown methods, handler deadlines or public hook authority. Python remains separately gated; no default auto-accept and no blocked reader. |
| R3 §20.2–3: priority queues cannot repair a blocked SDK reader; interrupt while pending, stale correlation, timeout, deny and effect evidence | R3-CAP-005/011/012/034/049/059/060; R3-POC-005/006/010/017/018/023/024; R4-CAP-037,046,054,074,076,078 | Test actual unrelated RPC responses/notifications and interrupt during delayed human approval, deny absent/misconfigured handlers, test every request family, no late reply or duplicate settlement. Unknown or unsupported paths fail closed. |
| R2-GAP-020, Q-011/012, POC-020/021; R3-CAP-053, GAP-020/021, POC-019/020, Q-016: conditional SIWC self-hosted VM path | R4-CAP-009–010,044,046,075,079; GAP-004,017,018,025; POC-004,017,018,025; Q-015 | Distinct host identity and protected provisioning only through eligible documented flow. R7 verifies consent, eligibility, terms, rotation/revoke and remote topology. No implication that OpenClaw subscription profile grants SIWC eligibility. |
| R1 optional Slack Agent Tasks Tab follow-up preserved in R2 §19 and R3 §20 | R4-CAP-024–025, GAP-010, POC-010, Q-017 | Already addressed as Pending optional UX; no mandatory MVP dependency and no conflation with Workboard. |
| R3 §20.4 scope clarification | R4-CAP-001,041–049; GATE-3 | Mobile intake while target sleeps is conditional on awake ingress, not an additional uptime SLO. Logical separation does not require separate hosts or distributed cluster. No automatic relocation or silent equivalence of remote-exec to target-local runtime. |

### 20.3 Restored R3 capability crosswalk

All R3-CAP-001–064 are mapped below. R3 GAP/POC columns reproduce the original per-capability references from R3 §14; R4 joins are review judgments (E0 mapping, not new native evidence). All numbers in the two reference columns inherit their respective R3-GAP/POC or R4-CAP/GAP/POC prefix. Overlapping references are deliberate; they do not add or close technical records. This replaces the pending join in §11.3 and provides a reverse trace index for the R4 matrix.

| R3 capability | R3 GAP / POC | Related R4 CAP | Related R4 GAP / POC | Review boundary |
|---|---|---|---|---|
| R3-CAP-001 Independent ingress while target sleeps | 002 / 001 | 001,041–043,049 | 016,019 / 016,019 | Independent awake ingress is conditional on deployment; no new uptime guarantee. |
| R3-CAP-002 Local gateway + local process placement | 002 / 001,003 | 001,041–043,049 | 016,019 / 016,019 | Independent awake ingress is conditional on deployment; no new uptime guarantee. |
| R3-CAP-003 Remote gateway + direct SSH target | 002,003 / 001,004 | 001,041–043,049 | 016,019 / 016,019 | Independent awake ingress is conditional on deployment; no new uptime guarantee. |
| R3-CAP-004 Local native process launch with argv/cwd | 003 / 003 | 030,041,047,073,076 | 012,013,016,018,026 / 012,013,016,018,026 | Local launch and bounded streams require actual process and backpressure evidence. |
| R3-CAP-005 Bounded stdout/stderr and EOF handling | 004 / 003,005,023 | 030,041,047,073,076 | 012,013,016,018,026 / 012,013,016,018,026 | Local launch and bounded streams require actual process and backpressure evidence. |
| R3-CAP-006 SSH host trust enrollment/rotation | 005 / 004 | 042–045,054,075 | 016,017,020,025 / 016,017,020,025 | SSH host trust, typed parameters and multiplex/library behavior require exact target tests. |
| R3-CAP-007 SSH client auth, restricted non-PTY exec | 005 / 004 | 042–045,054,075 | 016,017,020,025 / 016,017,020,025 | SSH host trust, typed parameters and multiplex/library behavior require exact target tests. |
| R3-CAP-008 Remote command parameter/argv boundary | 005 / 004,017 | 042–045,054,075 | 016,017,020,025 / 016,017,020,025 | SSH host trust, typed parameters and multiplex/library behavior require exact target tests. |
| R3-CAP-009 OpenSSH client multiplexed transport | 006 / 005 | 042–045,054,075 | 016,017,020,025 / 016,017,020,025 | SSH host trust, typed parameters and multiplex/library behavior require exact target tests. |
| R3-CAP-010 Library SSH implementation parity | 006 / 004,005 | 042–045,054,075 | 016,017,020,025 / 016,017,020,025 | SSH host trust, typed parameters and multiplex/library behavior require exact target tests. |
| R3-CAP-011 Full-duplex AS stdio over non-PTY SSH | 004 / 005 | 026,037,046–048,060 | 008,011,018,022 / 008,011,018,022 | Native AS protocol does not prove target-local stdio, durable ownership or restricted IPC. |
| R3-CAP-012 Target-local protocol adapter ownership | 007 / 006,007 | 026,037,046–048,060 | 008,011,018,022 / 008,011,018,022 | Native AS protocol does not prove target-local stdio, durable ownership or restricted IPC. |
| R3-CAP-013 Local IPC auth and restricted method access | 007,015 / 006,017 | 026,037,046–048,060 | 008,011,018,022 / 008,011,018,022 | Native AS protocol does not prove target-local stdio, durable ownership or restricted IPC. |
| R3-CAP-014 Outbound NAT worker connectivity | 008 / 002 | 043–044,075 | 016,017,025 / 016,017,025 | Outbound node is a candidate; enrollment, egress, rotation and revoke require proof. |
| R3-CAP-015 Worker enrollment and credential rotation | 008 / 002,019 | 043–044,075 | 016,017,025 / 016,017,025 | Outbound node is a candidate; enrollment, egress, rotation and revoke require proof. |
| R3-CAP-016 Versioned environment registry / target identity | 009 / 016 | 002,041–044,049,053,078 | 002,016,017,019 / 002,016,017,019 | Native placement and health are not authoritative environment registry, freshness or fallback consent. |
| R3-CAP-017 Target-local capability negotiation | 009,022 / 003,024 | 002,041–044,049,053,078 | 002,016,017,019 / 002,016,017,019 | Native placement and health are not authoritative environment registry, freshness or fallback consent. |
| R3-CAP-018 Multi-dimensional health/freshness | 008,009 / 002,008 | 002,041–044,049,053,078 | 002,016,017,019 / 002,016,017,019 | Native placement and health are not authoritative environment registry, freshness or fallback consent. |
| R3-CAP-019 Explicit wait/block vs fallback | 010 / 001,013 | 002,041–044,049,053,078 | 002,016,017,019 / 002,016,017,019 | Native placement and health are not authoritative environment registry, freshness or fallback consent. |
| R3-CAP-020 Canonical target workspace path binding | 011 / 016,017 | 049–051,053–054 | 019,020 / 019,020 | Verify canonical target, remote/ref, clean/dirty baseline and selected roots; no implicit repo grant. |
| R3-CAP-021 Verify Git remote identity incl. push URL | 011 / 016 | 049–051,053–054 | 019,020 / 019,020 | Verify canonical target, remote/ref, clean/dirty baseline and selected roots; no implicit repo grant. |
| R3-CAP-022 Verify branch/HEAD and dirty baseline | 011,014 / 013,016 | 049–051,053–054 | 019,020 / 019,020 | Verify canonical target, remote/ref, clean/dirty baseline and selected roots; no implicit repo grant. |
| R3-CAP-023 Repo-free workspace and selected multi-repo roots | 011,015 / 016–017 | 049–051,053–054 | 019,020 / 019,020 | Verify canonical target, remote/ref, clean/dirty baseline and selected roots; no implicit repo grant. |
| R3-CAP-024 Stable process identity, PID reuse defense | 012 / 014 | 029,032,046–048,073 | 012,013,018 / 012,013,018 | Process identity, supervisor, descendants and protocol attach are separate; no inference from session history. |
| R3-CAP-025 Process group and descendant stop | 012 / 014 | 029,032,046–048,073 | 012,013,018 / 012,013,018 | Process identity, supervisor, descendants and protocol attach are separate; no inference from session history. |
| R3-CAP-026 Linux service/cgroup supervision | 012 / 006,014 | 029,032,046–048,073 | 012,013,018 / 012,013,018 | Process identity, supervisor, descendants and protocol attach are separate; no inference from session history. |
| R3-CAP-027 macOS background supervisor and cleanup | 012 / 003,014 | 029,032,046–048,073 | 012,013,018 / 012,013,018 | Process identity, supervisor, descendants and protocol attach are separate; no inference from session history. |
| R3-CAP-028 Separate supervisor restart and runtime lifetime | 007,013 / 006–008 | 029,032,046–048,073 | 012,013,018 / 012,013,018 | Process identity, supervisor, descendants and protocol attach are separate; no inference from session history. |
| R3-CAP-029 Detect disconnect without claiming process stopped | 010,013 / 005,008 | 029,032,046–048,073 | 012,013,018 / 012,013,018 | Process identity, supervisor, descendants and protocol attach are separate; no inference from session history. |
| R3-CAP-030 Target process survival across controller disconnect | 007,013 / 006–008 | 029,032,046–048,073 | 012,013,018 / 012,013,018 | Process identity, supervisor, descendants and protocol attach are separate; no inference from session history. |
| R3-CAP-031 Durable session history vs live runtime reattach | 013 / 006–008 | 029,032,046–048,073 | 012,013,018 / 012,013,018 | Process identity, supervisor, descendants and protocol attach are separate; no inference from session history. |
| R3-CAP-032 Interrupt, cancel, checkpoint pause and resume | 012,013 / 009,014 | 032,044,048,073–074 | 008,012,017,018 / 008,012,017,018 | Stop intent and observed effect separated; unreachable target is unknown, not stopped. |
| R3-CAP-033 Unreachable interrupt/revoke intent and observed result | 010 / 009 | 032,044,048,073–074 | 008,012,017,018 / 008,012,017,018 | Stop intent and observed effect separated; unreachable target is unknown, not stopped. |
| R3-CAP-034 Pending runtime approval correlation/deadline | 016 / 010 | 020,035–037,074 | 008 / 008 | Original requester epoch, deadline, liveness and fail-closed settlement remain gating. |
| R3-CAP-035 Persist launch intent before effect | 013,017 / 007,008 | 003,019,048,064,073–074 | 007,008,013,018,023 / 007,008,013,018,023 | Persist operation identity before effect; claim/lease cannot fence unmediated writes. |
| R3-CAP-036 Semantic operation dedup and unknown outcome | 017 / 007,015 | 003,019,048,064,073–074 | 007,008,013,018,023 / 007,008,013,018,023 | Persist operation identity before effect; claim/lease cannot fence unmediated writes. |
| R3-CAP-037 Lease renewal and ownership generation | 017 / 015 | 003,019,048,064,073–074 | 007,008,013,018,023 / 007,008,013,018,023 | Persist operation identity before effect; claim/lease cannot fence unmediated writes. |
| R3-CAP-038 Effect-boundary fencing / safe replacement | 017 / 015,021 | 003,019,048,064,073–074 | 007,008,013,018,023 / 007,008,013,018,023 | Persist operation identity before effect; claim/lease cannot fence unmediated writes. |
| R3-CAP-039 Read-only admission and pinned read snapshot | 018 / 011,017 | 038–039,052,054,062 | 015,020,014 / 015,020,014 | Pinned reads and conflict-aware writer admission; worktree is not security isolation. |
| R3-CAP-040 Conflict-aware writer admission | 018 / 011,015 | 038–039,052,054,062 | 015,020,014 / 015,020,014 | Pinned reads and conflict-aware writer admission; worktree is not security isolation. |
| R3-CAP-041 Linked worktree per task/branch | 018 / 012 | 038–039,052,054,062 | 015,020,014 / 015,020,014 | Pinned reads and conflict-aware writer admission; worktree is not security isolation. |
| R3-CAP-042 Separate clone/snapshot workspace | 018 / 012 | 038–039,052,054,062 | 015,020,014 / 015,020,014 | Pinned reads and conflict-aware writer admission; worktree is not security isolation. |
| R3-CAP-043 Shared Git metadata/cache/remote ref conflict control | 018,019 / 012,021 | 038–039,052,054,062 | 015,020,014 / 015,020,014 | Pinned reads and conflict-aware writer admission; worktree is not security isolation. |
| R3-CAP-044 Dirty-tree checkpoint and no auto transfer | 014 / 013 | 048–049,053,074 | 018,019 / 018,019 | Dirty tree never automatically transferred; new binding/grant and dependency reconciliation. |
| R3-CAP-045 New target grant and dependency reconciliation | 014 / 013 | 048–049,053,074 | 018,019 / 018,019 | Dirty tree never automatically transferred; new binding/grant and dependency reconciliation. |
| R3-CAP-046 Linux filesystem/process/network isolation | 015 / 017–018 | 035–037,047,054,060,074–075,078 | 008,018,020,022,025,002 / 008,018,020,022,025,002 | Per-OS isolation and effective authorization; Windows/WSL remains evolution/optional. |
| R3-CAP-047 macOS filesystem/process/network isolation | 015 / 017–018 | 035–037,047,054,060,074–075,078 | 008,018,020,022,025,002 / 008,018,020,022,025,002 | Per-OS isolation and effective authorization; Windows/WSL remains evolution/optional. |
| R3-CAP-048 Windows native/WSL compatibility | 023 / 025 | 035–037,047,054,060,074–075,078 | 008,018,020,022,025,002 / 008,018,020,022,025,002 | Per-OS isolation and effective authorization; Windows/WSL remains evolution/optional. |
| R3-CAP-049 Codex sandbox + external authorization composition | 015,016 / 017–018 | 035–037,047,054,060,074–075,078 | 008,018,020,022,025,002 / 008,018,020,022,025,002 | Per-OS isolation and effective authorization; Windows/WSL remains evolution/optional. |
| R3-CAP-050 Controlled Git commit/push/PR and no merge | 019 / 021 | 039,042,044,054,074–075 | 015,016,017,020,025 / 015,016,017,020,025 | Controlled Git and separate credentials; no agent merge or protected write. |
| R3-CAP-051 Scoped Git/SSH/provider credential separation | 005,020 / 004,019,021 | 039,042,044,054,074–075 | 015,016,017,020,025 / 015,016,017,020,025 | Controlled Git and separate credentials; no agent merge or protected write. |
| R3-CAP-052 Native Codex remote auth expiry/relogin | 020 / 019 | 009–010,044,046,075 | 004,017,018,025 / 004,017,018,025 | Native remote login and optional SIWC distinct; eligibility, VM scope and refresh pending. |
| R3-CAP-053 Conditional SIWC self-hosted VM path | 021 / 020 | 009–010,044,046,075 | 004,017,018,025 / 004,017,018,025 | Native remote login and optional SIWC distinct; eligibility, VM scope and refresh pending. |
| R3-CAP-054 Artifact bytes/checksum/producer/transfer | 024 / 022 | 023,030,038–040,073,075 | 009,012,015,025 / 009,012,015,025 | Verified bytes, classification, display capability and independent test/remote evidence. |
| R3-CAP-055 Screenshot/headless display capability discovery | 024 / 022 | 023,030,038–040,073,075 | 009,012,015,025 / 009,012,015,025 | Verified bytes, classification, display capability and independent test/remote evidence. |
| R3-CAP-056 Independent test/diff/external evidence reconciliation | 024 / 021–022 | 023,030,038–040,073,075 | 009,012,015,025 / 009,012,015,025 | Verified bytes, classification, display capability and independent test/remote evidence. |
| R3-CAP-057 CPU/memory/process accounting and limit | 025 / 023 | 021–022,047,073,076–077 | 009,013,018,026 / 009,013,018,026 | Measure OS/resource caps, deadline and reader/control liveness; no monetary hard-cap inference. |
| R3-CAP-058 Wall time, output, disk and retry budget | 025 / 023 | 021–022,047,073,076–077 | 009,013,018,026 / 009,013,018,026 | Measure OS/resource caps, deadline and reader/control liveness; no monetary hard-cap inference. |
| R3-CAP-059 Resource starvation control and critical event priority | 025 / 023 | 021–022,047,073,076–077 | 009,013,018,026 / 009,013,018,026 | Measure OS/resource caps, deadline and reader/control liveness; no monetary hard-cap inference. |
| R3-CAP-060 Install/config/version negotiation/upgrade drain | 022 / 024 | 002,078–079 | 002,027 / 002,027 | Pin exact release, runtime and schema; drain and reconcile before upgrades. |
| R3-CAP-061 OSS batch runner and supervisor reuse | 026 / 026 | 028,046–048,064,067,073,079 | 011,018,023,027 / 011,018,023,027 | OSS supervision/batch/scheduler options remain conditional; no mandatory distributed cluster. |
| R3-CAP-062 Distributed scheduler/broker reuse | 026 / 026 | 028,046–048,064,067,073,079 | 011,018,023,027 / 011,018,023,027 | OSS supervision/batch/scheduler options remain conditional; no mandatory distributed cluster. |
| R3-CAP-063 Logical task recovery across runtime/target | 013,014,017 / 007,013,015 | 005,029,048,053,072–073 | 003,013,018,019,024 / 003,013,018,019,024 | Logical recovery spans sessions and targets only after effects and context are reconciled. |
| R3-CAP-064 Actual usage/cost reporting without hard-cap fiction | 025 / 023 | 007,076–079 | 004,026,027 / 004,026,027 | Measured/estimated/unavailable usage and cost, no silent paid fallback. |

R3-GAP-001 and R3-Q-001 remain resolved documentary only. R3-GAP-002–026 open; R3-POC-001–026 pending; R3-Q-002–020 open. R3-EV-001–028 retain original levels; R3 §20 supplies additional inherited qualifications without new IDs. No R1/R2/R3 technical record is superseded or closed.

### 20.4 New documentary finding — worker-hosted Codex App Server

| Evidence ID | Level | Observation | Source |
|---|---|---|---|
| R4-EV-045 | E1 DOC (partial indexed official excerpts) | OpenClaw v2026.11.10 release notes and troubleshooting describe opt-in worker-hosted cloud inference: `plugins.entries.codex.config.appServer.workerHostedCloud` runs the pinned App Server on an enrolled worker; requires Full remote-exec placement and exact versioned `codex.app-server.stdio.v1.<version>` node command. Release notes state no local fallback if worker cannot start. | [Release v2026.11.10](https://docs.openclaw.ai/releases/2026.11.10); [Codex troubleshooting](https://docs.openclaw.ai/plugins/codex-harness/troubleshooting) |

Indexed official excerpts were available; full-page fetch of these pages failed in this review. No source implementation, exact current stable release, runtime test, standard SSH compatibility or account authorization verified. Ordinary remote-exec remains as described in §6.1: App Server and model connection at Gateway, execution off Gateway. Worker-hosted cloud mode is a **distinct conditional candidate**, not equivalent to ordinary remote-exec and not proven to be supported on an arbitrary SSH host or paired local node. External remote App Server WebSocket is another distinct candidate.

Implication: refine CAP-026,041–046,048,078, GAP-016/018/025, Q-005/007/009/015, POC-002/011/016–018/025, and candidate A/B GATE-3. Candidate A has an additional native locality path worth testing; B can retain it behind a capability manifest; C retains independent direct App Server baseline. No selection or numerical effort reduction is justified. R4's blanket ordinary-remote-exec limitations do not eliminate the new conditional mode. FR-09.1 and AC-07 remain unchanged.

V1 if retained: pin OpenClaw/plugin/worker/Codex version; verify provider/placement eligibility (including existing InstaBox vs arbitrary standard SSH), actual App Server PID/host, tool host, cwd, auth/credential origin, transcript location, worker startup failure/no fallback, deferred approvals, structured control, disconnect/restart/descendant effects, safe recovery and resource limits. If unavailable or incompatible with AIEW, compare supported direct target-local adapter. Do not require Crabbox, paid worker provisioning, Full mode or privileged command without actual policy review.

Additional review corroboration: current indexed official [Workboard docs](https://docs.openclaw.ai/plugins/workboard) explicitly describe a single-Gateway local operating-work scope, plugin-owned SQLite and durable card/run/claim/evidence state; retain CAP-064/065 and GAP-023, no AIEW storage engine selected. [v2026.9.7 release notes](https://docs.openclaw.ai/releases/2026.9.7) confirm Tasks/TaskFlow removal; [release index](https://docs.openclaw.ai/releases) describes Knowledge bundled in v2026.11.10; [ordinary placement](https://docs.openclaw.ai/plugins/codex-harness/placement) confirms Gateway-owned App Server distinction. These corroborate existing EV-021/033/035/037–038 rather than claiming runtime success.

### 20.5 Registry dispositions

| Record | Corrected status | Basis |
|---|---|---|
| R4-GAP-001 | Resolved — documentary only | Exact amended sources accessed, hashes checked/recorded, R2/R3 delta and crosswalk restored |
| R4-POC-001 | Pass — documentary only, not E3/E4 | §20.1–3 |
| R4-Q-001 | Resolved — documentary only | §20.1–3 |
| R4-CAP-080 | Documentary reconciliation complete | No technical acceptance |
| R4-EV-041 | Historical access limitation, resolved at review | Original run's limitation remains valid |
| R4-EV-045 | E1 partial; runtime Pending | §20.4 |
| R4-GAP-002–027 | Open | No runtime/security validation |
| R4-POC-002–027 | Pending | No runtime tests |
| R4-Q-002–018 | Open | Technical and design uncertainties remain |
| AC-01–20 | Not Tested | Zero E3/E4 |

Totals: 80 CAP, 45 EV, 27 GAP (26 open + one resolved documentary), 27 verification scenarios (26 pending technical + one passed documentary), 18 Q (17 open + one resolved documentary).

### 20.6 Handoff and final recommendation

R5 should compare the actual native Workboard lifecycle, claims, review, workflow and public policy admission contracts against an AIEW-owned task domain, and separately compare native OpenClaw subagents, native Codex children and external agent handoffs. R6 should evaluate Workboard and Knowledge storage authority, context selection and journals without assuming native canonical state, and preserve the R3 recovery/fencing requirements. R7 should investigate native approval routing, all-path enforcement, actual supported account/credential flows including SIWC, and cost/limits; assess the worker-hosted variant if eligible. G1 consolidates all stable IDs and comparable capability/effort/risk units without counting multiple mechanism variants as completed business outcomes. A1/V1 compare A/B/C against identical gates, with no fork or hidden authority assumption.

Review limitations: no exhaustive independent audit of the 44 original upstream evidence records, no immutable pin, full fetch of the new evidence pages failed, no installation, no target access, no live account or provider check, no runtime experiments. The 64 restored crosswalk rows and candidate refinements are reviewer judgments, not new architecture decisions. The initial R4 technical limitations remain. Source accessibility has recurred across research chats: before starting R5 verify actual mounted bytes and sections, not just filenames; directly attach reviewed files if the Project source resolver returns a stale or absent version.

**Research checkpoint recommendation: PASS at documentary level, subject to Owner acceptance.** Proceed to R5 using the reviewed R4, R2 §19 and R3 §20. All technical gaps and verification gates remain open/pending. No architecture selected, no acceptance criterion passed.

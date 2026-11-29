# AIEW — R2: Codex Integration & Session Management Research

| Field | Value |
|---|---|
| Version | 1.0 |
| Research date | 2026-11-28 (Asia/Bangkok) |
| Status | Documentary Research Checkpoint proposed; technical validation pending |
| Author role | Principal Software Architect / AI Agent Systems Engineer |
| Inputs | Project Knowledge v1.0; PRD v1.0; R1 v1.0; P0-D001–048 |
| Prior gate | R1 accepted at documentary checkpoint by owner; all R1 gaps/PoCs remain open |
| Next stage | R3 — Local/SSH Execution Research |

## 1. Executive assessment

Codex is a plausible reusable engineering harness for AIEW, not merely a command-line model endpoint. Its public interfaces support different interaction contracts: App Server offers bidirectional structured lifecycle and approval traffic; TypeScript SDK wraps a non-interactive CLI invocation; Python SDK wraps App Server and exposes active turn handles; CLI exec supports bounded non-interactive jobs with JSONL results. Treat these as four independently qualified surfaces, not one interchangeable API. None has been exercised in AIEW.

**Research conclusion:** retain direct App Server and Python SDK as candidates for an interactive Codex adapter; retain CLI exec and TypeScript SDK as candidates for bounded batch jobs, validation and fallback only where the required control contract is satisfied. A hybrid is technically plausible but requires one authoritative owner per execution attempt and deliberate capability negotiation. This is comparative fit, not architecture or language selection. OpenClaw candidates A/B/C remain open until R4, G1 and A1.

| Owner question | Documentary assessment | Critical qualification |
|---|---|---|
| Logical task → Codex | One task can span multiple threads/turns and replacement generations | AIEW owns task identity, grants and terminal state |
| Interact during execution | App Server `turn/steer`; Python TurnHandle steering | Regular active turn only; acceptance is not action completion; queue fallback |
| Observe subagents | Native collaboration events and child thread metadata | Direct control differs by subagent generation; full descendant event coverage unverified |
| External approvals | App Server server-initiated requests and client replies | Not every dangerous action generates a runtime prompt; external policy must enforce preapproved scope too |
| Enforce repository/environment scope | Sandbox and config help constrain execution | cwd/workspace-write are not a complete read/write/network/credential isolation boundary |
| Restart/recover | Stored thread resume/read/fork and new-session fallback | No proof of exact suspended tool/process recovery or exactly-once external side effects |
| Use existing ChatGPT subscription | Official saved login supports Codex; separate eligible OSS SIWC preview exists | Account-specific entitlement, permitted usage, limits and sharing eligibility remain unverified; no blanket API access |
| Architect Agent | Codex read-only thread can research/plan; direct model/agent API is another candidate | Repository-free use, tool exposure, context control and economics need comparison in R5/R7 |

No documented impossibility of the bounded MVP has been established, but security, runtime recovery, account entitlement and event completeness are unresolved gating risks. AIEW owns workflow, scope, authorization, durable history, evidence verification and budget policy. All AC-01–20 remain Not Tested; zero E3/E4. No repo modification, login, dependency installation, service launch or paid call performed.

## 2. Research baseline and reproducibility

All three Project Sources read in full. Mounted byte fingerprints:

| Source | SHA-256 |
|---|---|
| 00_PROJECT_KNOWLEDGE.md | `d8e272626ff94db33982c036d3330d75d5e976bb52b30bfdb5c6ccece1b042b8` |
| 01_PRODUCT_REQUIREMENTS.md | `ee755fd79fb46357f3628f6ee3173b6570def4da9587a3ec8a84e9f04fbf0e21` |
| 02_R1_SLACK_COMMUNICATION.md | `23bf8405c614fd23d4fb0c815e05394703304f61c00ed9ec92dff1325c2c4e95` |

Apply 16 Explicit and 32 Delegated decisions without change. R1 file itself still says owner review pending; the owner's R2 instruction supersedes only checkpoint status, not evidence, gaps or source contents. Contextual authority, AP-01–12 and FR/NFR/AC phases remain unchanged.

### 2.1 Inherited conventions

| Level | Evidence | Boundary |
|---|---|---|
| E0 HYP | Inference/proposed contract/unknown | No capability proof |
| E1 DOC | Official docs, release notes, public API contract | No installed runtime proof |
| E2 SRC | Inspected code/schema/test at recorded revision | No successful runtime experiment |
| E3 EXP | Reproducible isolated experiment with redacted actual evidence | Not integrated acceptance |
| E4 ACCEPT | Representative integrated scenario, negative tests and reviewer | Only tested conditions |

Use N native, C configuration, E extension, I integration, D custom domain responsibility, L limitation, Pending insufficient evidence. D does not prescribe a custom runtime. Phase M/E/Opt is separate from taxonomy. All verification Pending; status vocabulary Pending/Pass/Fail/Inconclusive/N/A retained. Stable IDs never recycled; shortened EV/CAP/GAP/POC/Q numbers within tables mean R2 prefix; R1 references explicitly prefixed. Every E2 below is **E2-branch**: mutable upstream snapshot, no immutable SHA verified for inspected code. Test source inspection is not test execution.

### 2.2 Version anchors and limitations

Official release index search on research date exposed `rust-v0.174.0-alpha.7` (26 Nov 2026) and 0.173.0 prereleases; workflow evidence for 0.173.0-alpha.5 includes abbreviated `0b2fe2e`. An older cached `/releases/latest` resolves to `rust-v0.147.0`, inconsistent with fresher release listings; do not label it latest or conflate inspected main with either release. Exact current stable version and full commit remain unverified. Python SDK documented beta, Python >=3.10 and bundled/pinned runtime; TypeScript documented Node >=18 and package `@openai/codex-sdk`. Neither package version nor lock verified. [S01–07, S25]

V1 must select immutable release binary and SHA/checksum, record `codex --version` at each target (including actual running daemon version), package lock/runtime path, generate stable and experimental schemas from that binary and diff against adapter fixtures. Capture OS/kernel, sandbox backend, trust/config origin, effective permissions, feature flags, auth mode, model, test fixture, timestamps and redacted trace. Avoid automatic upgrades during an active task; no installation or version selection performed here. Where recent documentation and cached main disagree (e.g. legacy `untrusted` approval policy in a test vs current docs removing it), treat as compatibility gap, not permission to use stale values.

## 3. Integration surfaces and execution topology

### 3.1 Harness and interface boundaries

The open-source Codex harness handles model interaction, context and tools inside a configured execution environment. A local Codex process can use remote inference; local execution is not local model inference. Codex CLI/TUI and rich clients are different interfaces; a cloud-hosted Codex task or GitHub review is not automatically attached to the local thread. Public App Server is not the Responses API or Slack protocol. OpenAI also documents a hosted Agents API using the Codex harness and Codex CLI as an MCP server for orchestration; these are adjacent alternatives with their own auth/environment/contract, not evidence of local App Server parity. [S01–05, S24]

| Surface | Process/interaction boundary | Main tradeoff |
|---|---|---|
| Direct App Server (AS) | Long-lived bidirectional JSON-RPC connection; thread/turn methods; receives server requests | Most explicit controls; client must manage protocol, event consumption, request routing and lifecycle |
| TypeScript SDK (TS) | `Codex`/`Thread` abstraction spawning `codex exec` per run | Simple typed batch streaming; process-oriented cancellation, no active request/reply channel in inspected wrapper |
| Python SDK (PY) | Local App Server JSON-RPC, sync/async wrappers, turn handles | Stronger session control; beta; exact server-request handler coverage not established |
| Non-interactive CLI (EX) | `codex exec`, JSONL stdout, stderr diagnostics, prompt supplied initially | Good for CI/batch; no general bidirectional approval or active steering contract demonstrated |
| Hybrid (HY) | Interactive and batch adapters behind explicit contracts | Could use AS/PY for interactive and EX/TS for isolated batch; cannot mix owners of active thread or silently replay |

TS E2 observation: `sdk/typescript/src/thread.ts` `runStreamedInternal()` invokes `CodexExec.run`, parses each JSON event, learns thread id on start; `run()` aggregates completed items/usage. `exec.ts` launches a child, supplies prompt via stdin then closes it, consumes stdout, uses AbortSignal and attempts child kill on cleanup. Environment inherits process variables unless override supplied. This is not an App Server request channel. Source sets CLI options for cwd, extra dirs, sandbox, model, approval policy, network, schema and resume. [S08–10]

PY E1 observation: documented `Codex`/`AsyncCodex` lifecycle, thread methods, `TurnHandle` and `AsyncTurnHandle` for stream/steer/interrupt; turn filters by ID and multiple concurrent turns documented. Sandbox/model/effort override support; `run` result includes items and usage. Published packages pin a runtime; supplying custom binary needs compatibility checks. No public approval responder verified in examined API reference; inspect transport implementation and tests before assuming wrapper is suitable. [S06, S11]

### 3.2 App Server transport and protocol

Documented contract: JSON-RPC-style bidirectional messages with version field omitted, newline framing on stdio; initialize then initialized notification per connection. Client sends requests, server responds by ID; server can independently send requests requiring replies. Notifications have method/params without request ID. Separate stdout protocol from stderr diagnostics; never parse TUI ANSI text as canonical events.

Main README also describes local Unix control socket carrying WebSocket frames, experimental unsupported TCP WebSocket listener, `off` and an experimental daemon/proxy management flow. Daemon docs describe Unix-only detached lifecycle and update loop; bootstrap can replace runtime. These are distinct from SSH transport and are not approved deployment. No public unauthenticated listener. Do not forward raw arbitrary RPC to Slack or remote users. Use authenticated, restricted adapter access; only allowed method set. [S02, S03, S12]

| Contract family | Representative methods / boundary |
|---|---|
| Initialize | `initialize`, `initialized`; metadata/capabilities; server OS/home is useful metadata, not attestation |
| Thread | `thread/start`, `thread/resume`, `thread/read`, `thread/list`, `thread/fork`, archive/unarchive, loaded list/unsubscribe where supported |
| Turn | `turn/start`, `turn/steer`, `turn/interrupt`; `review/start` separate review kind |
| Context | `thread/compact/start`, `thread/inject_items`, history rollback (not filesystem undo); verify individual stability |
| Discovery | `model/list`, config read, skills list/config, MCP status, account read/rate limits; mutation methods privileged |
| Runtime → client | command/file/permission approvals, MCP elicitation, tool user input; dynamic tools experimental |
| Events | thread/turn/item lifecycle, diff/plan, token usage, error, collaboration, account updates |
| High privilege | `thread/shellCommand` documented unsandboxed; experimental `process/*` standalone host process; filesystem/config/plugin/admin APIs separate threat surface |

Non-exhaustive inventory deliberately excludes irrelevant realtime/audio/UI/admin endpoints from MVP mapping. Generate schemas from exact binary (`codex app-server generate-ts --out DIR`, `generate-json-schema --out DIR`; `--experimental` optional) rather than hand-maintained assumptions. Experimental API requires opt-in and is separately reviewed. Public main README mentions overloaded RPC error -32001; backoff with jitter for positively rejected request, not a blanket retry policy after lost response. Protocol registry source `common.rs` explicitly maps turn/start, steer, interrupt to v2 types and thread-level serialization. [S02–03, S13]

## 4. Logical task, sessions and structured events

### 4.1 Mapping semantics (research proposal; E0)

```text
TaskRef = (workspace_id, project_id?, task_id)
AgentRef = (logical_agent_id, definition_version)
ExecutionAttempt = (task_id, subtask_id?, agent_instance_id, attempt_id,
                    generation, adapter_kind, environment_id, repo_scope_digest,
                    policy_version, grant_ref, config_digest, runtime_version)
RuntimeRef = (environment_id, runtime_instance_epoch, codex_home_ref,
              provider_account_ref, thread_id, live_session_id?)
TurnRef = (RuntimeRef, turn_id? or adapter_attempt_turn_ordinal)
ItemRef = (TurnRef, item_id)
ProcessRef = (environment_id, supervisor_instance, pid?, start_identity?)
```

A Slack root thread binds to task, not Codex thread. One task may include independent Architect/Reviewer/Codex sessions, successive implementation turns, retries, and replacement attempts. Root and child threads may share live session tree ID; persisted child resumed independently can become new root. Codex `sessionId` is not an AIEW stable task, process PID or Slack ID. Never identify a process by PID alone. Fork copies conversation history, not repo/worktree, privileges or verified side effects. Ephemeral threads are unsuitable as sole recovery path. AIEW owns selected project/repo/branch/environment, checkpoints and completion criteria. For batch streams lacking explicit turn IDs, generate adapter-local invocation correlation; never claim it is a provider turn ID.

### 4.2 Lifecycle and ownership

```text
preflight → persist dispatch intent → start/resume thread → persist thread binding
 → start turn → observe turn/item events → pending input/approval if any
 → terminal turn + reconcile process/worktree/external effects → validate evidence
 → task phase transition (not inferred from turn success)
```

Thread state (loaded/not loaded, active, idle, error where exposed), turn state (in progress, completed, failed, interrupted), process state and logical task state are independent. One authority owns each active attempt. Serialize starts/steers and policy mutation per logical binding; concurrent different tasks require isolation. Even if runtime supports multiple active turns, not evidence of safe overlapping writes. Persist desired operation and request fingerprint before sending. Lost start response can create an untracked thread/turn; reconcile using available IDs/list/read/worker journal, block if ambiguity persists. Do not infer idempotency from JSON-RPC ID or clientUserMessageId. Unsubscribe/archive/delete are history/subscription operations, not equivalent to cancelling process or rolling back files. [S02, S11, S13]

### 4.3 Event normalization contract (E0)

| Native event family | AIEW normalized event / evidence boundary |
|---|---|
| thread started/status/read | runtime attached, thread state observed; not project binding proof |
| turn started/completed/failed | turn active/terminal, error; not task success |
| item started/completed and deltas | command/file/tool/agent activity; terminal item more useful than delta |
| commandExecution | actual command/cwd/status/exit code/duration/output when present; verify process & test semantics |
| fileChange and turn/diff/updated | tool-reported diff snapshot; verify actual Git state including untracked/deletions |
| collabToolCall | native delegation relationship and status; child thread IDs may be absent initially |
| plan updated | model-declared steps; not measured task progress |
| token usage updated | native usage snapshot; record semantics and missing fields |
| runtime approval request/resolution | pending action and reply evidence; domain grant separate |
| disconnect/error/overload | degrade connection; actual runtime outcome may remain unknown |

AS notifications carry thread/turn/item correlation where defined; individual events vary. CLI/TS event stream is a smaller JSONL union (thread.started, turn.started/completed/failed, item.started/updated/completed, error). Python SDK has typed App Server notifications and turn-filtered handles; check whether child events and requests are surfaced or consumed internally. AIEW envelope should record operation ID, attempt, source connection epoch, receipt index/time, native identifiers, source time if available, raw schema version, payload digest/classification, observed status and provenance. Keep raw restricted; project only safe summaries. Never expose raw private reasoning or secrets. [S02, S09–11]

No global monotonic sequence, guaranteed replay, exactly-once delivery, durable event cursor across all methods, or complete command output under disconnect has been established. Deltas are not necessarily idempotent (identical adjacent text can be legitimate). Use per-item state and canonical terminal snapshots, dedup domain effects by intent and observed identifiers, distinguish receipt order from runtime causality. Reconcile history and actual filesystem/process status after reconnect. Store missing-event intervals; don't fabricate progress or exit code. R1-GAP-009/011/012 remain open.

## 5. Active input, stopping and continuity

### 5.1 Mid-run input and queued instructions

AS `turn/steer` requires threadId and expectedTurnId plus user input. Documentation limits it to steerable regular turns; mismatched/no active turn and review/compaction kinds reject. No setting override via steer. An optional client message correlation ID appears in main contract; test stability and echo. Python `TurnHandle.steer()` wraps same category. TS closes stdin; EX prompt pipe is not a durable command channel. A command's `write_stdin` is for its tool subprocess, not agent instruction. [S02, S08, S11, S13]

AIEW should record instruction as accepted-by-domain, pending dispatch, runtime accepted, observed incorporated (if evidence), rejected or queued. Validate actor, active task, scope and grant first. If unsupported/not steerable, preserve ordered queue and tell Slack user explicitly; apply at next eligible turn after revalidation. If turn races to completion, reconcile and queue once. Scope expansion, permission change or high-risk action must not become an ordinary steer instruction. Runtime acceptance only establishes receipt/queue, not that a running shell action changed or stopped. No documented hard immediate preemption guarantee. [R1-GAP-008; R1-POC-011]

### 5.2 Interrupt, cancel, pause

| User intent | Candidate behavior | Evidence needed |
|---|---|---|
| Interrupt active turn | AS turn/interrupt / PY handle; EX/TS process signal/abort | runtime terminal status or observed exit; inspect child processes/effects |
| Cancel logical task | stop active and queued work, revoke grant, reject new dispatch | durable cancellation state, no surviving unauthorized work; unknown if unreachable |
| Pause logical task | stop at safe checkpoint or interrupt then prohibit next turn | not a frozen in-flight stack; verify no effects after pause |
| Resume | preflight + fresh authorization check, resume stored thread or replacement | same task ID, new attempt as needed, exact repo state/context verified |
| Rollback request | separate explicit authorized remediation | Git/files/external effect audit; thread history rollback is not rollback of actions |

A process abort signal is not verified descendant cleanup; detached children, background tests, network calls and external mutation may survive. AS interrupted notification is not proof of process-tree death. No true arbitrary execution suspension/continuation API established on any surface. AIEW task pause is a cooperative/checkpoint semantic; not advertised as native runtime pause. Runtime request timeout does not imply failure. If unreachable, mark stop requested/unknown, isolate target where authorized and reconcile on return. Never silently retry a cancelled task. [S02, S08, S11, S14]

### 5.3 Persistent history, recovery and session replacement

AS read/resume/fork reconstruct stored history; read can avoid loading; latest persisted model/effort/approval settings may influence resume; explicitly reapply approved effective config rather than trust restored policy. Main README describes experimental paginated history with writer exclusivity for that mode only, not general lock across all sessions/repos. CLI exec resume accepts explicit session ID; avoid `--last` across projects. TS resumes via saved thread ID and subsequent exec; Python thread resume documented. [S02, S04, S08, S11]

Failure cases: orchestrator dies but worker alive → reconnect if verified supported or query worker; worker/runtime dies → inspect terminal evidence, repo and subprocesses; SSH drops → do not assume remote stop; history absent/corrupt/ephemeral → reconstruct new thread from checkpoint; pending approval lost → expire original binding and reauthorize only fresh request; lost push/PR response → query actual remote state before replay. No exact instruction pointer, in-flight model/tool, unresolved approval, lost delta or subprocess recovery promise established. Do not transplant CODEX_HOME wholesale or sync dirty worktree across machines. Preserve task, generation, last confirmed phase, decision/context versions, scope, model/config, branch/HEAD/dirty digest, known external operation IDs, artifact refs and unresolved effects. R3 and R6 own execution/persistence recovery protocols.

### 5.4 Context compaction/injection

AS manual compact endpoint and automatic compaction notifications are documented; injected Responses-shaped history items are a separate method and privileged model-visible input surface. Exact retention across compaction, injection ordering, history import compatibility and permissions require PoC. TS/EX can feed a fresh prompt or resume; no direct compaction/injection interface shown on inspected wrappers. Python compact documented. AIEW must assemble scoped context before each run/replacement: authority filter → mandatory constraints → eligible ranked knowledge → fit budget → record digest/versions. P+C ranking never overrides authority. Do not put secrets, grant credentials or unrelated project data into history. Reassert applicable constraints after compaction; prompt is supplemental, hard controls external. If mandatory context doesn't fit, split or select permitted model or block. No claim of retained exact memory from previous ChatGPT conversation. [S02, S11; FR-11/12; R1-GAP-013/015]

## 6. Runtime approvals and enforcement

### 6.1 Bidirectional approval bridge

App Server documents command execution, file change and permission requests correlated by thread/turn/item and RPC request ID; environment/cwd fields may be nullable by version. Command/file decisions include accept/decline/cancel and broader session or policy-amendment choices on relevant request types. Permission responses grant a subset and can persist within turn/session. MCP elicitation and tool user input are distinct schema families; do not conflate all requests with implementation approval. Auto-review is a provider/runtime mechanism and not Human Project Owner authority. Python high-level callback support is Pending. EX/TS non-interactive mode cannot be assumed to forward interactive approvals; configure safe default/denial and authorize narrowly before launch or block work requiring interactive approval. [S02, S04, S11, S14, S15]

```text
server request → persist correlation + proposed action + effective policy check
 → if prohibited: deny; if covered: narrowly respond per verified policy
 → otherwise R1 approval record → authenticated owner decision
 → recheck request live + scope/target/version/expiry/revocation
 → respond once using original connection/request binding
 → observe runtime result and audit actual effects
```

RPC IDs are connection/epoch scoped; do not route an old Slack approval to a new process with same ID. Slack ACK is separate from grant and runtime response. Persist both requested and granted subset; avoid persistent accept-for-session, broad roots, policy amendment or automatic approval in MVP unless separately authorized/enforced. Timeout/connection loss must fail closed; new matching request needs fresh validation. If `item/completed` arrives or request resolves before decision, mark stale. A grant is not permission to expand repo, install dependency, change architecture, deploy or merge unless explicitly allowed; forbidden auto-merge stays forbidden. [R1-GAP-007,011; R1-POC-009/010/014]

### 6.2 Sandbox is necessary but not sufficient

Sandbox controls filesystem/network; approval policy controls when a request is shown. Current docs describe named permission profiles, legacy read-only/workspace-write/full-access, protected paths and network restrictions with OS-specific differences. `workspace-write` may still read outside target; `cwd` and extra directories do not establish complete repository or knowledge isolation. A Git check is not authorization. A shell allow rule is not a semantic Git operation rule; scripts, subprocesses, symlinks, worktree gitdir, env and MCP can cross boundaries. Protected `.git` paths can impede normal Git mutations; use controlled authorized operations instead of widening sandbox indiscriminately. [S14–16]

Candidate controls to validate (not selected implementation): separate OS identity/container or equivalent explicit read/write roots, safe realpath/path validation including symlink/hardlink/worktree metadata, minimized env, separate credential store, network deny/allow policy, constrained tool/MCP registry, privileged Git operations through narrowly scoped broker, independent repo/branch protection, no raw RPC passthrough. Compare effective config before resume and each dispatch. App Server docs indicate trusted project marking may occur on thread start with cwd and writable/full access; configuration is a side effect. Preflight read-only inspection must not silently mutate trust/config. Hooks and model instructions cannot be sole security perimeter. `thread/shellCommand` and `process/spawn` documented unsandboxed paths must not be available as ordinary agent dispatch. Reject unknown privileged methods. [S02, S12, S14–16]

Negative tests must cover read across projects, traversal/symlink, extra writable roots, command aliases/scripts, git remote/branch mismatch, protected refs, dependency/network access, MCP write outside sandbox, malicious project-local config/hooks/skills, secret env/log leakage, revoked approval during command, unapproved second operation using sticky permission. Failure to demonstrate bounded execution is a Critical blocker, not a reason to bypass security.

## 7. Subagents, logical roles and extensibility

### 7.1 Native delegation versus AIEW delegation

Codex documents spawning specialized agents, sending input, waiting and closing agents. App Server main contract describes `collabToolCall` with sender, receiver/new thread IDs, tool, status and optional agent status. The same README distinguishes V1 spawned threads accepting direct input from V2 parent-owned threads not accepting it, with experimental `canAcceptDirectInput` for loaded threads. Do not assume Slack can directly steer every child. Parent orchestration and child thread creation/visibility need test on exact runtime/model/feature configuration. The ability to observe a native child is not the same as being able to create/manage it via a public arbitrary spawn RPC. No universal external spawn/close/message API for every child generation established. [S02, S17]

| AIEW need | Native reuse candidate | Required boundary |
|---|---|---|
| Parent/child relationship | collab event, thread metadata | Map native child to observed delegation, not auto-granted AIEW subtask |
| User directly addresses child | direct turn where supported | If parent-owned, route via parent or explicitly queue; no pretend direct delivery |
| Agent-to-agent communication | native collab tools | AIEW handoff for cross-role/cross-runtime work; check scope, recipient and budget |
| Depth/concurrency | `[agents]` config limits | Hierarchical budget and cross-session scheduling remain domain responsibilities |
| Agent completion | child status/result | independent evidence and deliverable checks; no implicit task completion |
| Cancel/recover descendants | native close/interrupt where available | verify entire process/session tree and orphaned actions; no global promise |

Native subagents inherit parent session provider, permissions and MCP setup per current docs; some capabilities can be disabled in custom role files. Custom role config cannot be relied on to make a privileged parent safe for unprivileged child. Use separate narrower instances when authority differs. Need verify generation/model-specific features, default depth/concurrency, effective child policy, and child usage attribution. AIEW user-visible identities remain independent from runtime roles or model. R1 role grammar remains UI only. Native delegation is optional reuse; MVP governed handoff must exist even if native children unavailable. [S17; R1-GAP-005/006/009]

### 7.2 Four roles and Architect suitability

| Role | Candidate execution | Non-negotiable requirement |
|---|---|---|
| Orchestrator | deterministic domain logic with optional model assistance; Codex or other runtime only as delegated worker | model cannot grant authority or own durable task lifecycle |
| Architect | read-only Codex thread for repo investigation, planning, research; separate model integration for conversational/repo-free research | no write grant during brainstorm; tool/provider policy and knowledge scope enforced |
| Codex | coding harness in verified workspace | bounded execution, actual validation, interrupt/recover |
| Reviewer | distinct Codex thread/read-only role or native review/start; alternative model/runtime | independent assessment context, findings and actual diff, no automatic approval/merge |

Architect does not inherently require a separate LLM provider. Codex can use text prompts, research tools when enabled and read-only investigation. But repository-independent work may need a dedicated empty scoped workspace, no repo lookup, no accidental project config, appropriate web/MCP tools, and separate context/model policy. EX may require explicit skip-git-repo-check for repository-free operation (not permission bypass). It does not provide access to current ChatGPT chat history, memories or arbitrary consumer features. Compare direct model API, eligible SIWC plan inference and other runtime in R4/R5/R7 for tool fit, cost and context continuity. No role-to-provider selection made. [S01, S04, S18, S23–24]

### 7.3 Configuration, AGENTS.md, skills and hooks

Codex supports layered config and trusted project-local settings, CLI overrides, managed requirements, custom agent TOML under user/project agent directories, and AGENTS.md instruction discovery along repository paths. AGENTS.override.md can override within a directory; nested guidance, document limits and trust behavior depend on version. Some sensitive settings are ignored in project-local config according to current docs. AIEW controlled inheritance is not automatically the Codex precedence algorithm. Record the actual loaded configuration and instructions, reject incompatible policies rather than allow a child project to weaken mandatory parent constraints. Treat repo config and skills as untrusted until reviewed. [S16–19]

Skills package instructions/resources and progressive loading; explicit skill inputs/discovery and config methods exist on certain surfaces. Skill availability does not equal trusted version, authorization or installed tool. AIEW must govern allowlist, version/hash, source, mandatory inclusion and execution approval; no automatic installation from external discovery. MCP connects tools/resources (stdio or remote transports as supported); each server has separate credentials, trust, tool allow/deny, timeout and approval behavior. MCP annotations such as readOnlyHint are advisory, not enforcement. A server can execute outside Codex sandbox; its permissions need separate validation. Dynamic tool registration/request flow is experimental in App Server; a broker via MCP is another candidate. [S02, S19–21]

Hooks documentation lists lifecycle points including PreToolUse/PostToolUse, PreCompact, SubagentStart and Stop; event-specific schemas and blocking semantics vary. Inspect coverage, fail-open/closed behavior, timeout, subprocess privilege and trust before relying on hook. A hook script itself executes code; no arbitrary repo-provided hook as mandatory security boundary. Telemetry and context injection via supported hooks may help; no evidence of universal interception of all effects or model calls. Plugins package skill/MCP/hook configuration; evaluate trust and install mutations. Existing native functionality should be reused before custom implementation, but extension contracts must preserve authority. [S19–21]

## 8. Model assignment, authentication and cost

### 8.1 Model and reasoning settings

Model list/discovery and model/effort config or turn overrides are available on relevant interfaces. Model IDs and allowed reasoning levels depend on provider/account/build. App Server main docs show turn-start overrides and persisted-model fallback on resume, plus backend reroute notification; steer does not accept settings overrides. TS sets thread options into each exec; EX supports model/config at invocation; PY documented per-turn model/effort. A model switch between turns may affect context compatibility and permissions; verify same thread vs replacement. Do not advertise hot swap of a running model or seamless cross-provider continuation. Enforce allowlist before dispatch and monitor actual model where available; if provider reroutes or cannot meet fixed-selection policy, report/block as applicable, not silently substitute. Local provider support is a candidate (e.g. configured compatible provider/OSS option); protocol, tools and model quality parity are unverified. [S02, S04, S08, S11, S16]

### 8.2 Authentication routes are distinct

| Route | Documentary basis | Operational constraint |
|---|---|---|
| Native Codex ChatGPT login | Browser OAuth and device-code login (when enabled), saved login reused by exec/SDK | Account-owned, supported sign-in on target; plan limits apply; no chat history or API key entitlement |
| API key | Codex supports key login or scoped env override, provider API billing | Separate API account/project/entitlement, model availability and budget; BYOK |
| External ChatGPT tokens | App Server auth contract has token modes/refresh variants; only use documented permitted flow | Exact account flow, token expiry/relogin and refresh ownership need version pinning; do not extract private tokens |
| Sign in with ChatGPT (SIWC) plan-sharing | Official OSS preview permits eligible registered apps to request authorized plan usage via OAuth and eligible Responses requests; documented App Server setup | Separate eligibility, app registration/scopes, user consent and preview restrictions; not automatic entitlement |
| Hosted Agents API | Official managed Codex-harness API | Separate API contract, environment, pricing and access; no proof of subscription access or local workspace semantics |

Native Codex login is the most direct research path for using an owner's existing ChatGPT subscription without buying API tokens: official docs say saved authentication reused in exec and SDK and Codex plan usage charged to ChatGPT plan. This does not prove the owner's actual plan/model quotas or unattended concurrent use is permitted in every deployment. Use owner-initiated supported sign-in, not passwords or internal OAuth endpoints. Headless device code depends on user/workspace settings. Keep CODEX_HOME and credential store on execution target in a controlled identity; use OS credential storage if available and supported, or restricted file-based store. `auth.json` contains sensitive tokens; never put in repo, Slack, prompt or report. Official CI guidance describes secure file provisioning/refresh for trusted runners if login unavailable; do not extrapolate to unrestricted token copying between machines or multiuser credential sharing. Prefer explicit login per environment; R7 adjudicates supported lifecycle and terms. [S04, S11, S22, S23]

SIWC changes the research landscape: separate official OSS eligibility path can support Architect model requests and/or App Server inference with user consent without blanket API billing. Indexed official materials describe OAuth permission, eligible Responses endpoint, app-specific scopes and access token rotation; an App Server example configures a custom provider using an authorized token and restarts/resumes after token refresh in env-key setup. Full preview limitation and example pages could not be fetched in this run; treat specific eligibility, models, consent, expiry, refresh, region, app registration and hosted/remote terms as conditional. Help Center says using plan in other apps does not share API key or ChatGPT chats/memories. Do not rely on undocumented private ChatGPT backends, harvested session cookies, token resale, account sharing, or circumvent limits. No claim AIEW is eligible today. [S23, S26–28]

### 8.3 Usage, rate and hard budgets

App Server usage notifications can expose total/last/context-window breakdown depending on version; resumed history may replay snapshots. CLI/TS turn.completed usage includes input/cached/output/reasoning and version-specific cache-write fields (inspected TS supplies zero for missing cache-write on completion; this is a normalization, not proof of measurement). Python result usage available or null. Distinguish cumulative from per-turn and avoid double-counting resumed snapshots; correlate per model and child when possible. Upstream raw completion events are internal/experimental and not a production billing ledger. Account rate-limit read/events, runtime limit errors and provider usage reports may help but availability and unit semantics depend on auth. Model context tokens are not cost or remaining subscription credits. [S02, S09, S11, S23]

| Budget dimension | Enforcement candidate / limitation |
|---|---|
| Time | Deadline/turn stop + supervisor timeout; overshoot until stop observed; reconcile children |
| Concurrent work | Admission slots, per-task/per-repo locks, native child config; actual process count measured |
| Retries/reviews/depth | Domain counters and bounded workflows; native runtime internal retries require evidence |
| Tokens | Input size and allowed model before start, observed usage at checkpoints; no verified universal hard token cap across native loops/subagents |
| API monetary | Estimate by billable units/model/pricing version; reconcile actual provider usage/invoice; no guaranteed hard per-task spend ceiling from interrupt |
| Subscription | Plan allowance and credits tracked separately; unknown exact cost/task and shared usage; no automatic paid reset/credit purchase |
| Compute | Measure runtime process resource use, host limits via execution boundary R3 |

Current Help Center describes shared usage allowances/credits across eligible features on some plans and active-turn fair-use behavior at limits; API key uses separate pricing. Do not invent number of prompts per week, dollar budget, or rate limit for owner. Budget ledger fields: measured/estimated/unavailable, unit, provider/account/mode/model, source, timestamp, cumulative vs delta, uncertainty and price table date. If hard budget cannot be enforced, report limitation and block tasks requiring strict guarantee; no fallback to paid key without grant. R7 to establish account controls and economic comparison with actual plan and usage; no spend authorized. [S23, S28]

## 9. Engineering operations, Git and artifacts

Codex tools can inspect source, edit files, run shell/test commands and perform review. Structured command/item events and diff/output schema can provide evidence candidates, not independent validation. App Server `review/start` targets configured changes/commit/base/custom review; compare separate Reviewer session and output isolation. GitHub Action and native GitHub review integrations are separate optional products; a local Codex session does not automatically have GitHub auth, CI or PR rights. [S02, S04, S29]

| Engineering step | Evidence / enforcement requirement |
|---|---|
| Inspect baseline | canonical repo root, remote identity, branch/HEAD, dirty/untracked state, environment binding |
| Change code | selected paths, actual diff/stat/untracked/deleted/renamed files; compare scope and baseline |
| Validate | command argv/cwd, exit status, stdout/stderr or restricted artifact, test summary/count if observed, duration, failed/skipped checks; distinguish generated claim |
| Self-review | actual diff and constraints; no report if evidence missing |
| Commit/push | policy-approved branch/ref and credential, observed commit SHA, remote ref result; reconcile timeouts |
| PR | actual provider response, repo/base/head/PR ID/URL/status; idempotency via remote inspection; CI checks from provider |
| Independent review | separate context, findings mapped to lines/diff/requirements; dispositions/revision rounds bounded |
| Merge/post-merge | human performs merge; verify observed merge and authorized sync; never merge from agent |

Git is an external capability via constrained shell/broker or provider API; GitHub-specific REST/MCP/CLI rights are not conferred by Codex login. Do not permit broad GitHub credentials in general model tools; even branch protection alone may not prevent unwanted PR merge if credentials authorize it. Test credentials and forbidden operations at actual boundary; do not perform real mutations for research. Local `.git` protection may block normal commit; not a reason to enable full access. R3/R7 must evaluate controlled Git adapter operations and branch/worktree handling. Cross-repo selection requires separate authorized roots/ordering; no `--add-dir` as unreviewed expansion.

### 9.1 Structured reports and artifacts

AS input supports local images and typed input; file/tool/diff events and image-related items are available on some versions. EX supports image attachment, JSONL and output-schema; TS passes schema file and image paths; PY typed input and output schema documented. Screenshot creation requires suitable browser/display/tool and permission; no native universal screenshot or artifact repository guarantee. Persist actual artifact with task/attempt, content hash, MIME type, source path/producer, time, access classification and evidence linkage; verify file exists and target identity. Attachments from Slack are untrusted; sanitize and stage only selected permitted files, avoid arbitrary path or URL. R1-GAP-010 and R1-GAP-015 remain open. Structured output is model output format, not proof of command/test result; validate schema and join observed evidence. Record incomplete or failed reports explicitly. Diff stream may omit changes made through commands or external process; compare Git and filesystem snapshots. [S02, S04, S08, S11]

Candidate report families inherit R1/FR-15.4. Implementation report includes planned vs actual scope, changed files, commit/PR references, command evidence and limitations. Validation report separates pass/fail/skipped/not run. Failure report distinguishes known effects and unknown state, outstanding approvals and next safe step. Research/architecture reports preserve sources and decision authority. Slack receives redacted summaries and artifact links, not raw logs or reasoning. No inferred progress percentages.

## 10. Local/SSH execution, concurrency and production readiness

R2 only establishes interface placement: AS/PY/EX/TS runtime can be launched on an authorized local host; remote execution can place same binary on SSH target and carry structured stdio or use a target-local adapter. The daemon/proxy is another documented but experimental path. Do not assume SDK connects over SSH merely by specifying cwd; path is interpreted where process runs. SSH key/host verification, NAT, worker topology, process supervision, transport reconnection, worktree/OS isolation and offline target behavior belong to R3. No default InstaBox or mandatory VPN. [S02, S12]

AIEW must verify environment/repo binding before every dispatch/resume; store host identity, target-local canonical path, repo remote, branch/HEAD, config and policy. No silent fallback or dirty-tree transfer. Multiple active threads are not isolation: use bounded scheduling and conflict detection, serialize overlapping writes or use isolated workspaces with controlled Git integration. Reads may conflict with mutation-sensitive snapshots; reviewer should inspect pinned diff/commit. CODEX_HOME may contain cross-project sessions, memory/config and credentials; isolate history visibility and protect provider auth. Process ownership requires generation/lease and actual supervisor identity. Runtime session-store lock in experimental paginated history is not a repo write lock. [S02, S11, S16]

Operational checklist: explicit adapter capability manifest keyed to version/transport/model/auth; negotiate features from generated schema and tested behavior; stable-only baseline where possible; unknown event type preserved as redacted diagnostic, never silently interpreted as success; reject unknown privileged requests; version pin and contract fixtures, bounded stdout/stderr/queue, retry budget, health monitoring, kill/restart/reconcile procedure; secret-redacted log, no automatic update while task active. Release notes show active protocol churn. Python SDK beta and experimental daemon/network transports are material maturity risks; TS wrapper simpler but reduced control. No SLA, throughput, failover, multi-client approval ownership or long-running process survival guarantee verified. Do not select language because one SDK exists. [S02, S03, S06, S12, S25]

## 11. Evidence Registry

All sources accessed/search-indexed 2026-11-28. E1/E2 complementary; E2 branch snapshot may be older than current docs. Source IDs refer to inventory §11.1. No E3/E4, no actual account, repo, OS or runtime verification. Evidence IDs stable; all claims below Pending for runtime verification.

| ID | Level/kind | Atomic observation / qualification | Source |
|---|---|---|---|
| R2-EV-001 | E1 DOC | Distinct official harness integration surfaces and hosted alternative | S01, S24 |
| R2-EV-002 | E1 DOC | AS framing, initialization, transport, schema generation, overload and experimental gating | S02–03 |
| R2-EV-003 | E1 DOC | AS thread start/read/list/resume/fork, stored history; no exact tool recovery guarantee | S02–03 |
| R2-EV-004 | E1 DOC | Regular-turn steering with expected turn, interrupt and terminal status | S02–03 |
| R2-EV-005 | E2-branch SRC | Protocol registry maps start/steer/interrupt to v2 typed requests, per-thread serialization | S13 |
| R2-EV-006 | E1 DOC | AS structured item, diff, plan, tool, error and token notifications; scope varies | S02–03 |
| R2-EV-007 | E1 DOC | Command/file/permission approval requests, subset/sticky grants; distinct MCP/user-input flow | S02 |
| R2-EV-008 | E1 DOC | Manual/automatic compaction, inject items, stored model/config fallback | S02 |
| R2-EV-009 | E1 DOC | Noninteractive exec JSONL, explicit resume, schema, auth and safe configuration | S04–05 |
| R2-EV-010 | E2-branch SRC | TS Thread.runStreamedInternal parses exec output, assigns thread id; run aggregates items/usage | S08 |
| R2-EV-011 | E2-branch SRC | TS exec spawn, closed stdin, abort signal, cleanup, env inheritance/override and flags | S09 |
| R2-EV-012 | E2-branch SRC | TS event union and usage fields; absent full RPC approval channel | S08–10 |
| R2-EV-013 | E1 DOC | Python SDK beta, local app-server, pinned runtime dependency | S06, S11 |
| R2-EV-014 | E1 DOC | PY turn handle steer/interrupt/stream, read/compact, overrides and concurrent turn streaming | S11 |
| R2-EV-015 | E1 DOC | AS local socket/proxy and Unix experimental daemon/update lifecycle | S02, S12 |
| R2-EV-016 | E1 DOC | Sandbox vs approvals, permission profiles, protected paths, platform differences | S14–16 |
| R2-EV-017 | E1 DOC | Unsandboxed thread shell and experimental standalone process API; not general agent access | S02 |
| R2-EV-018 | E1 DOC | Native collab tools/event, parent-owned V2 direct-input restriction (experimental discovery) | S02, S17 |
| R2-EV-019 | E1 DOC | Custom agents and inheritance/restrictions; AGENTS.md scope and project config trust | S16–18 |
| R2-EV-020 | E1 DOC | Skills progressive discovery, MCP and hooks/plugin extension surfaces; not authorization | S19–21 |
| R2-EV-021 | E1 DOC | Model/effort selection, per-turn settings and reroute events; active switch not established | S02, S04, S11, S16 |
| R2-EV-022 | E1 DOC | Native ChatGPT/API key/device login; credential storage and headless guidance | S04, S22–23 |
| R2-EV-023 | E1 DOC | Plan limits/credits distinct from API pricing, active-turn conditions | S23, S28 |
| R2-EV-024 | E1 DOC | SIWC eligible OSS preview, consent and plan inference; example/limitations partly indexed | S26–28 |
| R2-EV-025 | E1 DOC | Native review, GitHub Action and hosted review separate surfaces | S02, S29 |
| R2-EV-026 | E1 DOC | Release anchors from disparate cache ages; no verified stable latest or pinned SDK | S25 |
| R2-EV-027 | E2-branch SRC | `request_permissions_round_trip` uses mock upstream and checks request thread/turn/item and cwd, permission request; skip on certain Wine target mismatch; older `untrusted` config | S30 |
| R2-EV-028 | E0 HYP | Task/attempt mapping, external grant and checkpoint/reconciliation design | PRD; §§4–6 |
| R2-EV-029 | E0 HYP | Hybrid adapter, constrained Git, structured report and budget ledger design | §§3,7–10 |

### 11.1 Source inventory

| Ref | Official URL / upstream location and material inspected |
|---|---|
| S01 | [Codex as a platform](https://developers.openai.com/blog/codex-as-a-platform) — surface distinction; [upstream repository](https://github.com/openai/codex) |
| S02 | [App Server upstream README](https://github.com/openai/codex/blob/main/codex-rs/app-server/README.md) — protocol, lifecycle, method inventory, resume, events, approvals, auth, experimental gating; cached mutable main |
| S03 | [App Server docs](https://learn.chatgpt.com/docs/app-server) — public contract |
| S04 | [Non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode) — CLI auth, resume, structured execution |
| S05 | [CLI reference](https://learn.chatgpt.com/docs/cli/reference) — flags and commands |
| S06 | [Codex SDK docs](https://learn.chatgpt.com/docs/codex-sdk) — TS/PY split and requirements |
| S07 | [TS SDK directory](https://github.com/openai/codex/tree/main/sdk/typescript) — package docs; not pinned |
| S08 | [TS thread.ts](https://github.com/openai/codex/blob/main/sdk/typescript/src/thread.ts) — Thread.runStreamedInternal, run, normalizeInput |
| S09 | [TS exec.ts](https://github.com/openai/codex/blob/main/sdk/typescript/src/exec.ts) — CodexExec child launch/flags/stdin/cleanup |
| S10 | [TS events.ts](https://github.com/openai/codex/blob/main/sdk/typescript/src/events.ts) — ThreadEvent, Usage |
| S11 | [Python SDK](https://github.com/openai/codex/tree/main/sdk/python), [API reference](https://github.com/openai/codex/blob/main/sdk/python/docs/api-reference.md) — high-level public methods, not wrapper implementation evidence |
| S12 | [App Server daemon README](https://github.com/openai/codex/blob/main/codex-rs/app-server-daemon/README.md) — Unix lifecycle and updater, experimental |
| S13 | [Protocol common.rs](https://github.com/openai/codex/blob/main/codex-rs/app-server-protocol/src/protocol/common.rs) — v2 request registry and serialization; [protocol tree](https://github.com/openai/codex/tree/main/codex-rs/app-server-protocol/src/protocol) |
| S14 | [Sandbox](https://learn.chatgpt.com/docs/sandboxing), [Agent approvals/security](https://learn.chatgpt.com/docs/agent-approvals-security), [Auto-review](https://learn.chatgpt.com/docs/sandboxing/auto-review) |
| S15 | [Permissions](https://learn.chatgpt.com/docs/permissions) — profiles, paths, deny rules/portability |
| S16 | [Config basics](https://learn.chatgpt.com/docs/config-file/config-basic), [advanced config](https://learn.chatgpt.com/docs/config-file/config-advanced) — layered settings/trust/managed constraints |
| S17 | [Subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents) — roles, limits, inheritance |
| S18 | [AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md) — instruction discovery |
| S19 | [Build skills](https://learn.chatgpt.com/docs/build-skills), [customization](https://learn.chatgpt.com/docs/customization/overview) |
| S20 | [MCP](https://learn.chatgpt.com/docs/extend/mcp) — connections and auth |
| S21 | [Hooks](https://learn.chatgpt.com/docs/hooks), [plugin architecture](https://developers.openai.com/plugins/concepts/plugins) — event extension surface |
| S22 | [Authentication](https://learn.chatgpt.com/docs/auth), [developer commands](https://learn.chatgpt.com/docs/developer-commands) |
| S23 | [Using Codex with ChatGPT plan](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan), [Work and Codex](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex), [usage limits](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits) |
| S24 | [Agents API overview](https://developers.openai.com/api/docs/guides/agents-api/overview) — adjacent hosted integration |
| S25 | [Release index](https://github.com/openai/codex/releases), [release workflow run](https://github.com/openai/codex/actions/runs/45286486615), [older latest redirect](https://github.com/openai/codex/releases/tag/rust-v0.147.0) — inconsistent snapshot ages |
| S26 | [SIWC overview](https://developers.openai.com/siwc), [OSS plan sharing](https://developers.openai.com/siwc/token-sharing-open-source), [registration](https://developers.openai.com/siwc/token-sharing-open-source/sign-in) |
| S27 | [SIWC App Server example](https://developers.openai.com/siwc/token-sharing-open-source/codex-app-server), [preview limitations](https://developers.openai.com/siwc/token-sharing-open-source/preview-limitations), [errors/recovery](https://developers.openai.com/siwc/token-sharing-open-source/errors-and-recovery), [inference](https://developers.openai.com/siwc/token-sharing-open-source/models-and-inference) — indexed excerpts, example and limitations full fetch failed |
| S28 | [Using ChatGPT plan in other apps](https://help.openai.com/en/articles/20001542-using-your-chatgpt-plan-in-other-apps-and-sites), [flexible usage credits](https://help.openai.com/en/articles/12642688-using-credits-for-flexible-usage-in-chatgpt-personal-plans) |
| S29 | [GitHub Action](https://learn.chatgpt.com/docs/github-action), [GitHub PR review](https://learn.chatgpt.com/docs/third-party/github) |
| S30 | [request_permissions.rs](https://github.com/openai/codex/blob/main/codex-rs/app-server/tests/suite/v2/request_permissions.rs) — `request_permissions_round_trip` source excerpt, mock response setup and correlation assertions; [v2 suite index](https://github.com/openai/codex/tree/main/codex-rs/app-server/tests/suite/v2) — turn_steer.rs, turn_interrupt.rs, thread_resume.rs, thread_inject_items.rs, output_schema.rs and others are follow-up inspection targets; file names alone not proof of behavior |

### 11.2 Source review limitation

Inspected TS implementation, protocol request registry and one upstream permission round-trip test excerpt. Retrieved steering and interruption test files but did not establish their individual assertion coverage from content in this pass. Do not award E2 to those behaviors solely on test filenames; EV-004 remains E1 plus separate schema evidence EV-005. Full v2 generated schema, Python implementation and sandbox backend source audit not completed. The exact stable release, selected binary and full commit pin are open. This is a material reproducibility limitation tracked in GAP-021 and POC-001/008/009/012. No source claim is elevated to a successful test. Current docs may not match cached main, so stable-only method inventory must be regenerated before adapter design freeze.

## 12. Atomic capability matrix and comparative analysis

Every row compares the same capability across interfaces. AS = direct App Server, PY = Python SDK, TS = TypeScript SDK, EX = noninteractive CLI, HY = hybrid (conditional integration, E0, not selected). In interface cells `N`/`C` mean native/config documented or source-inspected, `I` integration required, `D` domain responsibility, `L` unsupported by inspected public interface or incompatible with specified behavior, `?` Pending evidence, `*` conditional on feature/model/auth/version/transport. `L` does not assert impossible in future releases or underlying harness. For each native claim evidence is in EV column; a domain proposal is E0 even if platform primitive is E1/E2. All runtime verification Pending. Hybrid inherits limitations of whichever adapter owns the attempt; it cannot manufacture capability. IDs in trace columns retain original prefixes (FR-xx, NFR-xx, AC-xx, P0-Dxxx). GAP/POC references map to §13–14; phase Opt = optional candidate.

| ID / atomic capability | Phase | AS | PY | TS | EX | HY | EV | FR | NFR | AC | P0-D | GAP / POC |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| R2-CAP-001 Start runtime in selected cwd | M | N/C | N/C | N/C | N/C | I | 002,009–014 | 08.2,09.1 | 04,10 | 05–07 | 025,046 | 001 / 002 |
| R2-CAP-002 Bidirectional request/response transport | M | N | N* | L | L | I* | 002,011,013 | 09.1–4 | 05,11 | 08–11 | 023,046 | 002 / 001,008 |
| R2-CAP-003 Stable/experimental schema discovery | M | N | I* | L | I* | I | 002,005,026 | 09.1,09.6 | 05,11 | 06,07 | 023,048 | 021 / 001 |
| R2-CAP-004 Create new provider thread | M | N | N | N* first run | N* first run | I | 003,009,010,013 | 05.3,09.2 | 03,05 | 06,07 | 014,023 | 003 / 002 |
| R2-CAP-005 Start next turn | M | N | N | N* exec | N* resume | I | 003,009,010,014 | 09.2–3 | 03,05 | 09 | 023 | 003 / 003 |
| R2-CAP-006 Read/list stored thread without run | M | N | N* read | L | ? | I* | 003,014 | 09.5,10.3 | 03 | 16,17 | 023,032 | 004 / 004 |
| R2-CAP-007 Resume explicitly identified history | M | N | N | N | N | I | 003,009–014 | 09.5,10.2 | 03,07 | 11,16,17 | 023,032 | 004 / 004,006 |
| R2-CAP-008 Fork or archive history | Opt | N | ? | L | ? | I* | 003,013 | 09.5,11.5 | 03,07 | 17 | 023,032 | 004 / 004 |
| R2-CAP-009 Durable task/instance/thread/turn mapping | M | D/I | D/I | D/I | D/I | D/I | 028 | 04.1,05.2,09.2,10.2 | 03,05 | 03,06,08,16 | 011,014,021,023,032 | 003 / 002,006 |
| R2-CAP-010 Structured turn lifecycle | M | N | N | N* reduced | N* reduced | I | 006,009–014 | 09.2,15.1 | 09 | 08,11 | 039,048 | 005 / 003 |
| R2-CAP-011 Structured command status/output | M | N | N* | N* | N* | I | 006,009–014 | 09.2,13.3,15.1 | 09 | 08,13 | 034,039 | 005 / 003,016 |
| R2-CAP-012 File edit/diff events | M | N | N* | N* | N* | I | 006,009,012–014 | 13.3,15.1 | 09 | 08,13 | 034,039 | 005 / 003,016 |
| R2-CAP-013 Error classification and failure status | M | N | N | N* | N* | I | 006,009–014 | 04.5,09.2,15.1 | 03,09 | 08,11 | 022,039 | 005 / 003,006 |
| R2-CAP-014 Event correlation, dedup, reconciliation | M | D/I | D/I | D/I | D/I | D/I | 028 | 10.2–4,15.1 | 03,09,12 | 08,16 | 023,032,039 | 005 / 003,006 |
| R2-CAP-015 Active turn steering | M* | N* | N* | L | L | I* | 004,005,011,014 | 09.3 | 06,09 | 09 | 023,046 | 006 / 005 |
| R2-CAP-016 Queue instructions for next turn | M | D/I | D/I | D/I | D/I | D/I | 028 | 09.3,10.4 | 03,06 | 09 | 023,032 | 006 / 005 |
| R2-CAP-017 Runtime interrupt request | M | N | N | I* abort | I* signal | I | 004,005,011,014 | 04.4,09.4,14.5 | 02,03 | 11 | 022,038 | 007 / 007 |
| R2-CAP-018 Stop descendant processes/effects | M | I/? | I/? | I/? | I/? | I/? | 028 | 09.4,14.5 | 01–03 | 11,12 | 038,043 | 007 / 007 |
| R2-CAP-019 True in-flight pause/resume | Opt | ? | ? | ? | ? | ? | 028 | 04.4,09.5 | 03 | 11 | 022,023 | 007 / 007 |
| R2-CAP-020 Logical pause/cancel/restart checkpoint | M | D/I | D/I | D/I | D/I | D/I | 028 | 04.4,09.5,10.3 | 02,03 | 11,16 | 022,023,032,038 | 007 / 006,007 |
| R2-CAP-021 Recover active connection after crash | M* | I/? | I/? | I/? | I/? | I/? | 003,015,028 | 09.5,10.3 | 03 | 16,19 | 023,026,032 | 004 / 006 |
| R2-CAP-022 Runtime compaction event/control | M* | N | N* | ? | ? | I* | 008,014 | 09.6,12.4 | 07 | 17 | 011,029,032 | 008 / 010 |
| R2-CAP-023 Inject context as native history items | Opt | N* | ? | L | L | I* | 008 | 09.6,12.2 | 07 | 17 | 011,032 | 008 / 010 |
| R2-CAP-024 Fresh session with durable context | M | D/I | D/I | D/I | D/I | D/I | 028 | 09.5–6,11.5,12.5 | 03,07 | 17,20 | 028–032 | 008 / 010 |
| R2-CAP-025 External command approval request/reply | M* | N | ? | L | L | I* | 007,011 | 09.4,14.3–4 | 01,02 | 10,12 | 036–038 | 009 / 008 |
| R2-CAP-026 External file-change approval | M* | N | ? | L | L | I* | 007 | 09.4,14.3–4 | 01,02 | 10,12 | 036–038 | 009 / 008 |
| R2-CAP-027 External permission subset request | M* | N* | ? | L | L | I* | 007,027 | 09.4,14.4 | 01,02 | 10,12 | 036–038,043 | 009 / 008,009 |
| R2-CAP-028 Scoped durable grant and revocation | M | D/I | D/I | D/I | D/I | D/I | 028 | 14.1–5,16.1 | 01,02 | 10–12 | 017,018,036–038,041 | 009 / 008,009 |
| R2-CAP-029 Filesystem sandbox/profile | M | C* | C* | C* | C* | I* | 016,017 | 02.3,08.2,14.4 | 01,04 | 12,18 | 006,042,043 | 010 / 009 |
| R2-CAP-030 Network/command scope enforcement | M | C/I* | C/I* | C/I* | C/I* | I* | 016,017 | 07.2,14.4,16.1 | 01,04 | 12,18 | 042,043 | 010 / 009 |
| R2-CAP-031 Prevent privileged RPC/tool bypass | M | D/I | D/I | D/I | D/I | D/I | 017,028 | 14.4,16.1 | 01,02 | 12 | 038,042,043 | 010 / 009 |
| R2-CAP-032 Native spawn/delegate tools | M/E | N/C* | C* | C* | C* | I* | 018,019 | 07.1–2 | 01,08 | 04,15 | 017–020 | 011 / 011 |
| R2-CAP-033 Observe native child IDs/status | M* | N* | ? | ? | ? | I* | 018 | 09.2,15.1 | 09 | 08,15 | 014,039 | 011 / 011 |
| R2-CAP-034 Direct child steering/control | E/Opt | N*/L parent-owned | ? | L | L | I* | 018 | 01.4,07.1,09.3 | 02,06 | 09 | 010,017 | 011 / 011 |
| R2-CAP-035 Governed cross-agent handoff | M | D/I | D/I | D/I | D/I | D/I | 028 | 05,07.1–5 | 01,02,08 | 04,12,15 | 010,017–020 | 011 / 011,015 |
| R2-CAP-036 Custom roles / agent config | M/E | C* | C* | C* | C* | I* | 019 | 05.1–4,06.3 | 05,11 | 04,15 | 013,014,016 | 012 / 012 |
| R2-CAP-037 AGENTS.md/controlled config loading | M | C/D | C/D | C/D | C/D | I/D | 019 | 02.5,06.3,12.2 | 01,07 | 17,18 | 007,011,016 | 012 / 012 |
| R2-CAP-038 Skills discovery and use | M/E | N/C* | C* | C* | C* | I* | 020 | 06.3–4 | 01,07,11 | 04,17 | 016 | 012 / 012 |
| R2-CAP-039 MCP integration | M/E | N/C* | C* | C* | C* | I* | 020 | 05.2,06.4,14.4 | 01,05,11 | 12,13 | 013,016,043 | 013 / 013 |
| R2-CAP-040 Lifecycle hooks | Opt | E/C* | C* | C* | C* | I* | 020 | 09.6,14.4,15.1 | 01,09,11 | 08,12 | 016,039,043 | 013 / 013 |
| R2-CAP-041 Dynamic client tools | Opt | E* experimental | ? | L | L | I* | 007,020 | 05.2,14.4 | 01,11 | 12 | 013,043 | 013 / 013 |
| R2-CAP-042 Model/effort configuration | M | N/C | N/C | C | C | I | 021 | 06.1 | 05,08 | 04 | 015 | 014 / 014 |
| R2-CAP-043 Per-turn model change | E | N* | N* | C* resume | C* resume | I* | 021 | 06.1 | 07,08 | 17 | 015 | 014 / 014 |
| R2-CAP-044 Active turn model switching | E/Opt | ? | ? | L | L | ? | 021 | 06.1 | 07,08 | 17 | 015 | 014 / 014 |
| R2-CAP-045 Provider fallback/model allowlist | M/E | D/I | D/I | D/I | D/I | D/I | 021,029 | 06.1–2,16.4 | 01,08 | 12,17 | 015,044,045 | 014 / 014 |
| R2-CAP-046 Architect repo-free/read-only planning | M | N/C* | N/C* | C* | C* | I* | 001,009,016,029 | 03.1–4,05.1 | 04,07 | 03,04 | 003,005,013 | 015 / 015 |
| R2-CAP-047 Inspect/edit/test authorized source | M | N/C | N/C | N/C | N/C | I | 006,009,016 | 09.1,13.1 | 04,09 | 06,07,13 | 034,046 | 016 / 016 |
| R2-CAP-048 Native code review | M* | N | ? | I* prompt | I* review command | I* | 025 | 05.1,07.5,13.1 | 09 | 15 | 013,034 | 015 / 015 |
| R2-CAP-049 Verify actual diff/test evidence | M | D/I | D/I | D/I | D/I | D/I | 029 | 13.3,15.4 | 09 | 13,15 | 034,040 | 016 / 016 |
| R2-CAP-050 Git branch/commit/push controlled | M | I/C | I/C | I/C | I/C | I | 025,029 | 13.1–2 | 01,04 | 12,14 | 033,035,043 | 017 / 017 |
| R2-CAP-051 GitHub PR/CI/review state | M | I | I | I | I | I | 025,029 | 13.1–3 | 02,09 | 14,15 | 033–034 | 017 / 017 |
| R2-CAP-052 Enforce no auto-merge/protected main | M | D/I | D/I | D/I | D/I | D/I | 029 | 13.2,14.1–2 | 01,02 | 12,14 | 033,036,043,047 | 017 / 017 |
| R2-CAP-053 Structured final output schema | M* | N* | N | N | N | I | 006,009,010,014 | 15.4 | 09 | 13,20 | 040 | 018 / 018 |
| R2-CAP-054 Image/attachment input | M* | N* | N | N* | N* | I* | 006,009,010,014 | 01.1,15.5 | 01,04 | 13 | 040,042 | 018 / 018 |
| R2-CAP-055 Screenshot/file artifact collection | M | I/D | I/D | I/D | I/D | I/D | 029 | 13.3,15.5 | 01,09 | 13,20 | 034,040 | 018 / 018 |
| R2-CAP-056 Run same runtime on SSH target | M | I | I | I | I | I | 015,029 | 08.1–5,09.1 | 03,10 | 07,19 | 025–027,046 | 019 / 019 |
| R2-CAP-057 ChatGPT native login | M* | N/C* | N/C* | C* | N/C* | I* | 022–023 | 16.1,16.5 | 01,08 | 06,07 | 045 | 020 / 020 |
| R2-CAP-058 API key BYOK | M* | N/C | N/C | N/C | N/C | I | 022 | 16.1,16.5 | 01,08 | 06,07 | 045 | 020 / 020 |
| R2-CAP-059 Token refresh/expiry/revocation | M | C/I* | C/I* | C/I* | C/I* | I* | 022,024 | 16.1 | 01,03 | 12,16 | 042,045 | 020 / 020 |
| R2-CAP-060 Eligible OSS SIWC usage | Opt | C/I* | ? | ? | ? | I* | 024 | 06.2,16.5 | 01,08 | 04,06 | 015,045 | 020 / 021 |
| R2-CAP-061 Token usage telemetry | M* | N* | N* | N* | N* | I* | 006,012,014 | 16.2–3 | 08,09 | 08,13 | 039,044 | 022 / 022 |
| R2-CAP-062 Account rate-limit telemetry | M* | N* | ? | ? | ? | I* | 006,023 | 16.3 | 08 | 08 | 044,045 | 022 / 022 |
| R2-CAP-063 Exact monetary hard cap per task | E/conditional | ?/D | ?/D | ?/D | ?/D | ?/D | 023,029 | 16.2–4 | 08 | 12 | 044,045 | 022 / 022 |
| R2-CAP-064 Time/concurrency/retry budgets | M | I/D | I/D | I/D | I/D | I/D | 028,029 | 07.4,16.2–4 | 08,12 | 12,16 | 020,044 | 022 / 022,023 |
| R2-CAP-065 Concurrent active independent threads | M | N* | N* | I | I | I* | 003,014 | 05.3,10.1 | 04,12 | 18 | 014,024 | 023 / 023 |
| R2-CAP-066 Workspace/read/write isolation | M | D/I | D/I | D/I | D/I | D/I | 016,029 | 10.1,12.1 | 01,04 | 12,18 | 006,024,043 | 023 / 009,023 |
| R2-CAP-067 Version compatibility/capability negotiation | M | I | I | I | I | I | 002,013,026 | 09.6 | 05,11 | 06,07 | 001,023,048 | 021 / 001 |
| R2-CAP-068 Adaptive Slack visibility/projection | M | D/I | D/I | D/I | D/I | D/I | 028 | 01.5,15.1–5 | 06,09,12 | 08,13 | 012,039,040 | 005 / 003,024 |
| R2-CAP-069 Runtime user-input/MCP elicitation | M* | N* | ? | L | L | I* | 007 | 09.3–4,14.3 | 02,06 | 09,10 | 010,036,037 | 009 / 008 |
| R2-CAP-070 Explicit repo/environment switch checkpoint | M | D/I | D/I | D/I | D/I | D/I | 028 | 08.3–4,10.3 | 03,04 | 11,19 | 026,027,032 | 019 / 019 |

### 12.1 Interpretation and comparative suitability

Direct AS exposes the richest documented bidirectional contract; main unknowns are exact pinned schema, approval delivery/reconnect, descendant visibility and enforcement. PY is not the TS SDK rewritten in another language; native steer/interrupt makes it a genuine interactive candidate, but high-level external approval and request handling parity are unverified. EX and TS suit finite runs where policy can be enforced before execution; active steering or interactive approval cannot be promised from the observed interfaces. CLI/TS process cancellation is weaker evidence than runtime terminal event plus independent process reconciliation. HY may use different adapters on different tasks or attempts, not switch protocol owner inside an active turn. If an interactive candidate fails security/approval gates, a preauthorized bounded batch may be acceptable for certain work, not an automatic waiver of FR-09 or AC-10/11. Where a required capability remains unsupported, escalate change control rather than downgrade MVP.

### 12.2 Scope coverage map (all 22 research items)

| Scope | Findings | Key CAP |
|---|---|---|
| 1 Architecture/interfaces | §3 | 001–003 |
| 2 App Server | §3.2 | 002–008,025–027 |
| 3 SDK | §3.1,12 | 002–008,015,017 |
| 4 Noninteractive CLI | §3.1,5 | 004–005,010,015–017 |
| 5 Thread/turn/item/session | §4 | 004–014 |
| 6 Structured event correlation | §4.3 | 010–014,068 |
| 7 Mid-run input | §5.1 | 015–016 |
| 8 Cancel/pause/recovery | §5.2–3 | 017–021 |
| 9 Compaction/context | §5.4 | 022–024 |
| 10 Approval and permissions | §6 | 025–031,069 |
| 11 Subagents | §7.1 | 032–035 |
| 12 Roles/skills/config | §7.2–3 | 036–038,046 |
| 13 MCP/hooks/tools | §7.3 | 039–041 |
| 14 Models/effort/fallback | §8.1 | 042–045 |
| 15 Source/edit/test evidence | §9 | 047,049 |
| 16 Git/GitHub/review | §9 | 048,050–052 |
| 17 Diffs/screenshots/reports | §9.1 | 012,053–055 |
| 18 Local/SSH adapter | §10 | 056,070 |
| 19 Auth/entitlement | §8.2 | 057–060 |
| 20 Usage/cost | §8.3 | 061–064 |
| 21 Concurrency/isolation | §10 | 065–066 |
| 22 Compatibility/readiness | §2.2,10 | 003,067 |

## 13. Gap Registry

All Open. Severity Critical = safety/integrity or acceptance-threatening; High = core functionality/reliability; Medium = conditional/evolution. Owner stage is resolution responsibility, not an assigned implementation. R1 references are dependencies, not closures.

| ID | Severity | Missing or conditional capability | Resolution candidate / stage | R1 gap dependency | PoC |
|---|---|---|---|---|---|
| R2-GAP-001 | Critical | Actual cwd/target/repo validation absent | Target preflight and immutable binding R3/R7 | R1-GAP-004 | 002,009,019 |
| R2-GAP-002 | High | Protocol transport lifecycle/reconnect and client request ownership unverified; TCP WS experimental | Pinned stdio/local socket comparison, bounded adapter R3/A1 | R1-GAP-002,008,011 | 001,006,008 |
| R2-GAP-003 | High | No native stable AIEW task/attempt mapping; uncertain dispatch duplicate | Durable intents and bindings R5/R6 | R1-GAP-004,011 | 002–003,006 |
| R2-GAP-004 | Critical | Resume history not exact active recovery; lost requests/events | Worker reconciliation, checkpoints, replacement R3/R6 | R1-GAP-008,011,013 | 004,006 |
| R2-GAP-005 | High | Incomplete event/usage/child projection; no full durable replay guarantee | Versioned normalizer, actual evidence and bounded projection R6 | R1-GAP-009,011,012,014 | 003,024 |
| R2-GAP-006 | High | Non-steerable turns, EX/TS lack active input; receipt vs application race | Durable instruction queue, conditional steering R5/R6 | R1-GAP-008,011 | 005 |
| R2-GAP-007 | Critical | No verified true pause or descendant cleanup/side-effect reversal | Cooperative stop and supervisor verification R3/R6/R7 | R1-GAP-008 | 006–007 |
| R2-GAP-008 | Critical | Compaction/replacement may lose mandatory constraints or leak context | Scoped versioned checkpoint/injection policy R6/R7 | R1-GAP-013,015 | 010 |
| R2-GAP-009 | Critical | External runtime approval coverage, request timeout and PY responder unknown; runtime approval != grant | Narrow request bridge and execution gate R5/R7 | R1-GAP-007,011 | 008–009 |
| R2-GAP-010 | Critical | cwd/sandbox not complete isolation; privileged RPC/tool/config can bypass intended boundary | OS/tool/network isolation, explicit method policy R3/R7 | R1-GAP-007,015 | 009,012–013 |
| R2-GAP-011 | Critical | Child ownership/direct interaction varies; scope and loop/budget containment not established | Native delegation only inside tested grants, domain handoff R5/R7 | R1-GAP-005,006,009 | 011,015 |
| R2-GAP-012 | High | Native config/AGENTS/skills precedence not AIEW inheritance; untrusted source risks | Effective-config validation, versioned skill allowlist R5/R6/R7 | R1-GAP-006,015 | 012 |
| R2-GAP-013 | Critical | MCP/hooks/dynamic tools coverage and sandbox escape boundaries unknown | Separate broker/authz, trusted tool catalog R4/R7 | R1-GAP-007,010,015 | 013 |
| R2-GAP-014 | High | Model/provider/effort availability, switching, rerouting and fallback conditional | Model capability matrix/allowlist and safe replacement R5/R7 | R1-GAP-013,015 | 014 |
| R2-GAP-015 | High | Architect/reviewer separation, repo-free planning and role/tool economics unverified | Compare read-only Codex with other model/runtime R4/R5/R7 | R1-GAP-005,006,009 | 015 |
| R2-GAP-016 | High | Agent claims/diff/exit may omit actual changes or failed/skipped tests | Independent repo and test evidence R5/R6 | R1-GAP-009,010 | 016 |
| R2-GAP-017 | Critical | Git/PR credential and branch enforcement; unknown mutation results | Controlled operations, least privilege, query remote and human merge R3/R7 | R1-GAP-007,009,011 | 017 |
| R2-GAP-018 | High | Artifact transport, schema conformance, screenshot capability and classification unverified | Validate bytes/provenance/access and report schema R6/R7 | R1-GAP-009,010,015 | 018 |
| R2-GAP-019 | Critical | Remote target lifecycle and safe environment change unknown | R3 supervisor, binding/checkpoint and offline reconciliation | R1-GAP-002,008 | 019 |
| R2-GAP-020 | Critical | Actual plan/credentials/account constraints, refresh, SIWC preview eligibility and programmatic terms not verified | Supported owner login/BYOK, optional SIWC diligence R7 | R1-GAP-001,013,015 | 020–021 |
| R2-GAP-021 | High | Exact latest stable and immutable schema/code/package revision not established; Python beta and feature churn | Pin/review/test exact release, contract fixtures A1/V1 | R1-GAP-002,014 | 001,008,012 |
| R2-GAP-022 | Critical | Usage semantics/child attribution, budget overshoot and hard monetary limit not verified | Separate measured/estimated/unknown ledger, bounded execution R5/R7 | R1-GAP-012,013 | 022 |
| R2-GAP-023 | Critical | Concurrent writers/session/process ownership, read isolation, process limits unverified | Isolated workspaces/scheduling and lifecycle fencing R3/R5/R6 | R1-GAP-006,011,012 | 023 |

Documented limitations versus unknowns: TS inspected stdin closure rules out ordinary same-process prompt steering through that wrapper; no EX bidirectional approval contract established (do not use as interactive substitute); AS review/compaction turns reject steering; parent-owned child direct input restricted in documented generation; experimental TCP WebSocket is unsupported for production in reviewed README. True in-flight suspend, complete descendant cleanup and hard monetary cap remain Pending, not asserted universally impossible. Actual inability to enforce repository scope/mandatory authorization, or lack of permitted auth path, blocks MVP until resolved or owner-approved scope change. No R1 gap closed.

## 14. PoC Registry (V1 planning only)

P0 = essential safety/MVP validation or gating relevant candidate; P2 = optional/evolution. All Pending; procedures and pass criteria are expectations, not results. Use disposable synthetic repositories A/B, distinct harmless marker files, isolated credentials and explicit local/SSH target; simulate network/provider failures without exhausting real quota or incurring unapproved spend. No production repo mutations. Obtain A1/owner approval before PoC implementation, account sign-in or real PR mutation. Capture immutable versions, configs with secrets removed, input/output timestamps, native and logical IDs, process observations, repo snapshots, grant references, expected/actual, cleanup and reviewer. For each candidate retained, exercise relevant tests; N/A requires rationale and no lost mandatory capability.

| ID | Priority | Scenario / procedure | Minimum pass evidence |
|---|---|---|---|
| R2-POC-001 | P0 | Pin stable runtime, generate stable/experimental schemas, handshake; compare retained SDKs/CLI and version mismatch, malformed/unknown request, overload | Exact version/hash/lock and runtime path, schema diff, negotiated capability record, bounded failure, no unknown privileged dispatch |
| R2-POC-002 | P0 | Start thread/run on fixture A at approved cwd; explicit scope/branch check; simulate lost start reply | Actual target/HEAD, persisted intent and thread/attempt mapping, no execution on B or duplicate unsafe dispatch |
| R2-POC-003 | P0 | Run deterministic edit/test fixture, capture item/turn/error/usage and duplicate/reorder/truncate events | Correlated native IDs or adapter-local IDs identified, actual results and loss intervals, no stale projection or invented values |
| R2-POC-004 | P0 | Persist explicit ID, stop/restart runtime, read/list/resume; fork/ephemeral where supported; wrong home/ID | Correct history and config observed, no wrong-project adoption, explicitly state unavailable active state |
| R2-POC-005 | P0 | Steer active regular turn, stale ID, review/compact, end-race; send instruction to batch run | Accepted vs incorporated vs queued recorded; reject stale/unauthorized; next-turn input exactly once logically |
| R2-POC-006 | P0 | Kill orchestrator during start/turn/pending approval/terminal event; runtime survives then dies; lost mutation reply | Same task identity, verified process/history/working tree, stale approval denied, known vs unknown effects, no blind replay |
| R2-POC-007 | P0 | Interrupt long harmless command with child/background process; cancel separate task; pause at checkpoint; resume authorized task | Terminal event/exit and process-tree observations, effects reconciled, queued work blocked, no false rollback or freeze claim |
| R2-POC-008 | P0 | Force command/file/permission/MCP/user-input requests on retained interactive adapters; approve/deny/revise/timeout/disconnect and repeated stale ID | Actual payload, request correlation, one narrow grant/response, denial no effect; PY capability matrix verified or gap; runtime result recorded |
| R2-POC-009 | P0 | Negative scope tests: repo B read/write, traversal/symlink, extra root, protected metadata, network/tool escalation, sticky grant and revoked approval | No unauthorized effects/disclosure; effective sandbox and OS/tool policy observed; unsupported enforcement blocks run |
| R2-POC-010 | P0 | Force compaction under bounded context, inject permitted context where supported, replace thread with checkpoint; mandatory overflow/conflict | Applicable decision/version digest preserved, no cross-project retrieval, overflow stops/splits, no reliance on model summary alone |
| R2-POC-011 | P0 | Spawn permitted native child, send input/wait/close; observe both root/child, attempt direct steer parent-owned child, exceed bounds | Native IDs/lifecycle/visibility matrix, honest unsupported direct input, no child grant widening, termination and usage attribution limitations |
| R2-POC-012 | P0 | Conflicting user/project/nested config, AGENTS override and skill allowlist; malicious hook/config; version-dependent trust write | Exact effective config and loaded instruction/skill versions, mandatory constraints not weakened, no unapproved config side effect |
| R2-POC-013 | P0 | Mock MCP read/write and scoped credential, timeout, spoofed read-only annotation; hook pre/post and dynamic tool if candidate | Explicit allowlist/authorization outside prompt, no bypass on error, tested interception coverage and redaction |
| R2-POC-014 | P0 | Discover available models/effort; allowed/disallowed override, next-turn model change, simulated reroute/fallback | Actual model/config metadata when available, no unauthorized fallback or silent switch, safe replacement path |
| R2-POC-015 | P0 | Repo-free Architect discussion, read-only repo plan, distinct Reviewer assesses pinned diff; bounded handoff/revision | Relevant evidence, no write before grant, separate context and role, termination limit; compare separate model alternative |
| R2-POC-016 | P0 | Implement fixture change including untracked/deleted file, run pass/fail/skipped tests, induce incomplete log | Actual command outcomes and diff compared to independent Git/filesystem; missing evidence explicit; no completion on failed checks |
| R2-POC-017 | P0 | Approved test repo branch/commit/push/PR; lose response and reconcile; attempt prohibited protected push/merge | Actual commit/ref/PR/CI identifiers, no duplicate mutation, forbidden actions rejected, human merge only |
| R2-POC-018 | P0 | Stage allowed screenshot/image/report; malformed/oversize/untrusted attachment; invalid structured output; inaccessible artifact | Actual bytes/hash/producer and verified allowed Slack projection; schema errors and unknown output explicit, no secrets |
| R2-POC-019 | P0 | Same controlled workflow local/SSH; remote disconnect/sleep/offline; attempt wrong host/path and dirty switch | Actual host identity and repo evidence, same task durable state, no silent relocation, approved safe continuation |
| R2-POC-020 | P0 | Owner-authorized native login on test targets, device login if applicable, API key mode if approved; simulate expiry/revoke/429 | Auth mode/account entitlement and scope, no token in prompt/log, reauth and blocked status, no silent paid fallback |
| R2-POC-021 | P2 | Review SIWC eligibility/registration/terms; if approved eligible, test consent/refresh/revocation and model restrictions | Verified permitted flow and usage mode, no generic API entitlement claim; N/A if unavailable, native auth still assessed |
| R2-POC-022 | P0 | Compare usage events vs provider records across turns/resume/child; simulate limits and deadline/retry exhaustion | No double-count, actual vs estimated vs unavailable, measured overshoot and stop behavior, no hard cap claim absent proof |
| R2-POC-023 | P0 | Concurrent reads, isolated writes, conflicting writer, crash/restart lease, child workload saturation | Bounded resource/queue/concurrency measurements, no cross-project data or overwrite, stale owner fenced or blocked |
| R2-POC-024 | P0 | End-to-end Slack synthetic then actual events, visibility switch, critical approval during saturation, reconnect | R1 projection and actual runtime trace correlated, critical record retained, status monotonic, actual latency measured, no raw private data |

### 14.1 R1 joint PoC links

| R1 scenario | R2 dependency |
|---|---|
| R1-POC-005/006 | 002/004/006/010/019 — stable binding and recovery |
| R1-POC-007/008 | 011/015 — logical identities and governed handoff; no native bot assumption |
| R1-POC-009/010 | 008/009/013/017 — approval and actual enforcement |
| R1-POC-011 | 005/006/007/019 — steer, queued input, stop and offline |
| R1-POC-012/015/017 | 003/011/022/024 — actual events, optional Slack stop UI and quota |
| R1-POC-013/018 | 009/010/013/018/020 — artifact, untrusted content and data/credentials |
| R1-POC-014 | 006/008/017/024 — crash, duplicate, uncertain effect |
| R1-POC-001/003/004/016 | R1-owned actual transport/install/client/plan; 020 verifies separate Codex auth |

## 15. Traceability closure (research coverage only)

### 15.1 All FR groups

| PRD | R2 disposition / CAP |
|---|---|
| FR-01 | 015–016,025–028,034,054,068–069; R1 owns transport UX |
| FR-02 | 001,029,037,066,070; project registry/onboarding/inheritance R5/R6 |
| FR-03 | 035,046,048; workflow and task confirmation R5 |
| FR-04 | 009,013,017–021; formal state/ownership R5/R6 |
| FR-05 | 004,009,032–036,046,048,065; domain role catalog R5 |
| FR-06 | 036–045,060; provider/skill policy R5/R7 |
| FR-07 | 028,032–035,064; bounded handoff/reviewer R5 |
| FR-08 | 001,056,066,070; target connectivity and isolation R3 |
| FR-09.1 | 001–003,047,056,067 — integration/target |
| FR-09.2 | 009–014,033 — event and identity |
| FR-09.3 | 015–016,069 — steer/queue/elicitation |
| FR-09.4 | 017–018,025–031 — stop and approval |
| FR-09.5 | 006–008,020–021,024 — resume/replacement |
| FR-09.6 | 022–024,040,067 — context/version/limits |
| FR-10 | 009,014,020–021,064–066,070 — durable reconcile and isolation R3/R6 |
| FR-11/12 | 024,037–038,066; context/knowledge authority and storage R6 |
| FR-13 | 047–055,070 — Git, independent validation, artifacts and scope |
| FR-14 | 017–018,025–031,039–041,052,069 — actual boundary enforcement R7 |
| FR-15 | 010–014,033,049,053–055,061,068 — events and evidence |
| FR-16 | 028–031,042–045,057–064 — entitlement, budgets and scope R7 |

### 15.2 NFR and acceptance crosswalk

| NFR | Key PoC (R2-POC-nnn) / unresolved verification |
|---|---|
| 01 Security | 008–009,012–013,017–018,020,023; R7 threat model |
| 02 Human control | 005,007–009,017,024; R1 actor/grant |
| 03 Recovery | 004,006–007,010,019,023; R3/R6 |
| 04 Isolation | 002,009–010,012–013,017,019,023 |
| 05 Modularity | 001,014–015,019; A1 adapter comparison |
| 06 Usability | 005,008,011,024; R1 desktop/mobile |
| 07 Context | 010,012,014–015,023; R6 |
| 08 Resource/cost | 011,014,020–023; R7 |
| 09 Evidence | 003,007,011,016–018,022,024 |
| 10 Portability | 001–002,019–020; R3 target OS |
| 11 Maintainability | 001,012–013,014; G1/A1 |
| 12 Scalability | 003,022–024; measure before setting SLO |

| AC | R2 evidence responsibility | R2 PoC / other dependency |
|---|---|---|
| AC-01 | No direct runtime acceptance from Slack reply | R1 client/auth |
| AC-02 | Correct scoped context/config/target | 002,010,012; R1/R6 |
| AC-03 | Stable task and repo-free discussion, no implicit writes | 002,015; R1/R5 |
| AC-04 | Research/plan with evidence and read-only role | 015; R5 |
| AC-05 | Explicit target/repo preflight | 002,009,019 |
| AC-06 | Actual local Codex run | 002–003,016,020 |
| AC-07 | Actual SSH Codex run | 019–020; R3 |
| AC-08 | Structured runtime events to Slack | 003,011,022,024 |
| AC-09 | Runtime steer or explicit queue | 005,011,024 |
| AC-10 | External decision and denial blocks execution | 008–009,024; R1/R7 |
| AC-11 | Interrupt/cancel separate, safe continuation | 004,006–007,019 |
| AC-12 | Prevent out-of-scope and stale grant | 008–009,012–013,017,023 |
| AC-13 | Actual validation and artifact | 016,018 |
| AC-14 | Real PR and URL, no agent merge | 017 |
| AC-15 | Independent reviewer | 011,015–017 |
| AC-16 | Recovery and no blind replay | 004,006,017,019,023 |
| AC-17 | Decisions after replacement | 004,010,012 |
| AC-18 | Two project isolation | 009–010,012,023 |
| AC-19 | Offline blocked/authorized recovery | 006–007,019 |
| AC-20 | Durable evidence and authorized updates | 010,016,018; R6 |

All rows are Pending, all AC-01–20 Not Tested. Joint test coverage does not imply integrated result.

### 15.3 P0 decisions (all 48 retained)

| Decision IDs | R2 interpretation and remaining ownership |
|---|---|
| D001–002 | Self-deployable adapters, personal auth first; license/team deployment open A1/R7 |
| D003–005 | Repo-free Architect, adaptive workflow, no implicit write authorization R5 |
| D006–008 | Scope and target independently enforced, controlled config inheritance/onboarding R3/R6 |
| D009–012 | Slack logical routing, durable task beyond provider thread, visibility projection R1/R5/R6 |
| D013–016 | Native roles/skills are reusable, logical identity/model/skill policy remains external R5/R7 |
| D017–020 | Native delegation conditional, bounded authority/handoff/termination R5/R7 |
| D021–024 | Task hierarchy/state independent of thread/turn/process; safe concurrency and recovery R3/R6 |
| D025–027 | Explicit target, offline and safe checkpoint switch R3 |
| D028–032 | Durable versioned knowledge, contextual authority, mandatory context/compaction/replacement R6 |
| D033–035 | Controlled Git/PR/validation and selected multi-repo scope; human merge R3/R7 |
| D036–038 | Scoped grants separate from native prompts; stop/revoke observed, no rollback R7 |
| D039–040 | Structured normalized events and verified reports, no fabricated percentage/result R6 |
| D041–043 | Owner identity, trust boundary, least privilege beyond prompt/sandbox default R7 |
| D044–045 | Hierarchical budgets, BYOK and supported subscription auth; SIWC conditional R7 |
| D046–048 | Four roles and local/SSH vertical slice intact, no auto-merge/deploy, no AC pass |

## 16. Open Question Registry

| ID | Question | Resolution stage |
|---|---|---|
| R2-Q-001 | Which stable release/commit and SDK versions have verified compatible schema and supported OS? | A1/V1 |
| R2-Q-002 | Does PY expose supported server-request callbacks for every needed approval type? How handle timeout/disconnect? | A1/V1; R7 |
| R2-Q-003 | Which transport permits safe reconnect and runtime ownership without experimental production reliance? | R3/A1 |
| R2-Q-004 | What is actual event replay, history completeness and correlation under disconnection/start-response loss? | R6/V1 |
| R2-Q-005 | What stop semantics apply to child processes, native children and external side effects on each OS? | R3/V1 |
| R2-Q-006 | Which child generation/model supports direct input and reliable observation? | R5/V1 |
| R2-Q-007 | How enforce exact read/write/network/Git/MCP permissions and revocation without trusting prompts? | R3/R7 |
| R2-Q-008 | What config/trust/skill precedence is effective and how to preserve mandatory constraints on resume? | R5/R6/R7 |
| R2-Q-009 | Use Codex for Architect and Reviewer or separate model integrations? What repo-free/tool cost and capability tradeoffs? | R4/R5/R7/A1 |
| R2-Q-010 | Which actual model/effort/providers and fallback allowed, including forced backend reroute? | R5/R7 |
| R2-Q-011 | What native Codex plan/account access, remote automation conditions, auth storage and refresh lifecycle apply to owner? | R7/V1 |
| R2-Q-012 | Is AIEW eligible for SIWC OSS preview, under what registration, scopes, regions and remote use? | R7 before dependency |
| R2-Q-013 | Can usage be attributed to subagents and tasks, and what overshoot can be bounded? | R7/V1 |
| R2-Q-014 | What durable checkpoint/event/operation contract and fencing model works across adapters? | R6/A1 |
| R2-Q-015 | Can hooks/MCP/dynamic tools provide complete relevant interception or require stricter broker boundary? | R4/R7/V1 |
| R2-Q-016 | What numerical limits/SLOs and costs follow observed workload, not assumed quotas? | V1 then owner |
| R2-Q-017 | Which artifact/screenshot paths and data disclosure policies satisfy Slack/provider terms? | R6/R7 |

All open; no routine clarification needed now. Actual account provisioning and budget, architecture/security changes require owner involvement at appropriate gate.

## 17. Decisions, limitations and research handoff

Routine research decisions (not ADRs): split SDK into TS/PY; compare hybrid only as adapter-level option; use 70 atomic capability rows and conditional markers; preserve stable-only preference for protocol evaluation; distinguish native runtime acceptance from observed task effect; require isolated synthetic fixtures and separate negative tests; include SIWC and hosted Agents API as adjacent candidates rather than treating either as mandatory; document role-to-runtime options without selecting provider; use English to match R1/P1 project source convention. No product baseline modified, no programming language, stack, persistence engine, topology or final architecture selected. No implementation, repo creation/mutation, live provider calls, runtime test, installation, login or spend.

Limitations/blockers: (1) release index and source cache inconsistent; exact current stable/immutable revision and generated schema not obtained; (2) Python wrapper implementation/approval callback coverage, full sandbox code, hook contracts and remaining upstream tests not exhaustively inspected; (3) SIWC preview pages partially indexed only, no eligibility or entitlement verification; (4) no E3/E4, actual OS, target or account evidence. Gaps 009/010/017/019/020/022/023 are particularly security/acceptance-sensitive; do not proceed to production on documentary confidence. All unknowns remain tracked. This report is not an exhaustive source audit or completed technical validation.

| Next stage | Handoff / dependency |
|---|---|
| R3 Local/SSH | CAP-001,017–021,029–031,050,056,065–066,070; runtime placement, transport/supervision, process cleanup, target identity, workspace isolation and safe switching; GAP-001/002/004/007/010/019/023 |
| R4 OpenClaw | Compare actual adapter and event/approval/handoff reuse; no assumption OpenClaw integrates all AS/PY capabilities; CAP-002,025–027,032–041,046; retain architecture candidates A/B/C |
| R5 Collaboration | Task/attempt/role ownership, native child vs domain subtasks, bounded handoff, architect/reviewer independence, model/skill policy and queue; GAP-003/006/011/012/014/015/022 |
| R6 Knowledge/recovery | Durable task/context/decision/version, event and artifact persistence, uncertain effects and replacement, no provider-only truth; GAP-003/004/005/008/016/018/023 |
| R7 Security/cost | Supported native auth/SIWC/terms, account/secret lifecycle, sandbox/tool/Git enforcement, grants/revocation, provider/budget ledger and data handling; GAP-009/010/013/017/020/022 |
| G1 | Consolidate R1 and R2 stable CAP/EV/GAP/POC/Q records, distinguish native vs domain vs unknown, reconcile overlapping scenarios without deleting IDs |
| A1/V1 | Compare alternatives and candidate surface contract, obtain owner approval then pin/test. Conditional experiments may become N/A only with rationale and unchanged mandatory acceptance |

## 18. Research Checkpoint Recommendation

Recommend acceptance of R2 at **documentary Research Checkpoint only**, conditional on owner review of the explicitly recorded source/reproducibility limitations. All 22 research scope items addressed at documentary level; 70 atomic capability comparisons, 29 evidence records, 23 open gaps, 24 pending PoC scenarios and 17 open questions registered. R1-GAP-001–015 and R1-POC-001–018 remain open. No E3/E4 evidence and no AC passed. If the owner requires immutable source and exhaustive protocol/test inspection as a prerequisite to documentary acceptance, hold R2 at review and close that evidence limitation first; otherwise progress to R3 while retaining GAP-021 and the relevant PoCs. Do not freeze adapter/architecture or authorize implementation based on this checkpoint. Human governance, externalized task/knowledge continuity, explicit execution scope and verified evidence remain binding.


---

## 19. Independent Research Checkpoint Review Addendum — 2026-11-28

**Disposition:** Reviewer recommends documentary checkpoint acceptance and progression to R3; owner acceptance is not inferred. Original v1.0 report and registry IDs are preserved verbatim. This addendum qualifies existing records, not a new product decision or ADR. Original report SHA-256: `f781e71eb9aec1395d27bee6fec6b0984d4e98230481ba95a1d32f6f3d3163fa`.

### Critical clarification: Python SDK approval defaults and request dispatch

Additional E2-branch inspection (mutable upstream snapshot, no immutable revision or runtime verification): [Python SDK client.py](https://github.com/openai/codex/blob/main/sdk/python/src/openai_codex/client.py), `CodexClient.__init__`, `_default_approval_handler`, `_reader_loop`, `_handle_server_request`. In the inspected snapshot, the low-level synchronous client accepts an optional `approval_handler`, selects a default handler when absent, and the default returns `accept` for command execution and file change approval requests. The sole stdout reader invokes the server-request handler synchronously before writing its reply. Thus a handler waiting for a remote human could block notification/response routing on that connection. High-level and async wrapper exposure, current release behavior, timeout handling and coverage of all request types remain Pending. Related upstream issue reports (not independent verification): [#27277](https://github.com/openai/codex/issues/27277), [#42219](https://github.com/openai/codex/issues/42219).

This qualifies R2-EV-013/014, R2-CAP-025–028/069, R2-GAP-009/010/021, R2-Q-002 and R2-POC-001/008/009; also R1-GAP-007. Do not treat an unmodified SDK's default approval behavior as human authorization. Before selecting any Python adapter, pin the actual release, inspect its default and public callback surface, and demonstrate fail-closed approval behavior, deferred human decision handling, event/response liveness during pending approval, interrupt while pending, expiry, disconnect and denial without unauthorized effects. If unsupported, use another tested integration contract or keep the capability blocked; do not weaken FR-14 or P0-D036–038. Direct App Server remains a candidate, not a selected architecture. No E3/E4 awarded.

### Additional handoff: SIWC on self-hosted remote environments

Official indexed documentation also identifies a [self-hosted VM integration guide](https://developers.openai.com/siwc/token-sharing-open-source/self-hosted-vms), including host identity and protected credential provisioning/refresh. Full page retrieval failed in the review. Treat this as E1 conditional evidence relevant to R2-GAP-020, R2-Q-011/012 and R2-POC-020/021; R3 should account for remote identity and credential placement without implementing token transfer, R7 should validate eligibility, terms, consent, revocation and supported lifecycle before relying on this option. No entitlement, login or credential transfer verified.

### Review gate

Recomputed all three input SHA-256 values: match §2. Verified continuity and uniqueness of 70 CAP, 29 EV, 23 GAP, 24 POC and 17 Q IDs in the original registries. Original 23 gaps and 24 PoCs remain open; all AC Not Tested. This targeted review is not an exhaustive re-audit of all 30 source references. Retain R1's optional Agent Tasks Tab follow-up for R4/G1. Advance to R3 at documentary level only; no architecture, implementation, spending or security exception authorized.

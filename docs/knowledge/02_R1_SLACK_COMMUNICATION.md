# AIEW — R1: Slack Communication & Interaction Research

| Field | Value |
|---|---|
| Version | 1.0 |
| Research date | 2026-11-28 (Asia/Bangkok) |
| Status | Research checkpoint proposed — documentary/source review complete within stated limits; PoC pending; owner review pending |
| Inputs | `00_PROJECT_KNOWLEDGE.md` v1.0; `01_PRODUCT_REQUIREMENTS.md` v1.0; P0-D001–048 |
| Author role | Principal Software Architect / Technical Research Lead |
| Next stage | R2 — Codex Integration & Session Management |

## 1. Executive assessment

Slack exposes the essential communication primitives for AIEW: installed apps, bot users, scoped APIs, inbound messages and interactions, threaded replies, direct conversations with the app, interactive controls, mutable status messages and file exchange. There is no demonstrated platform-level blocker to the conventional Slack interface for the personal-first MVP. This is a feasibility hypothesis, **not an acceptance result**. Actual workspace entitlement, mobile UX, delivery under failure, token scopes and safe approval enforcement remain untested.

The decisive distinction: Slack owns transport, Slack identity and presentation; AIEW owns logical agent identity, project/task bindings, effective authorization, delegation, execution outcomes, durable knowledge, audit and recovery. Neither a Slack button click nor a successful Slack API response establishes that code execution was authorized or completed.

Material findings:

- Socket Mode can remove the public inbound endpoint requirement for a self-hosted app; HTTP offers a different deployment/distribution path. Both remain candidates. Socket Mode apps cannot currently be listed in the public Slack Marketplace [S01–03].
- Standard bot and message APIs are sufficient on paper for a single interface representing four logical roles. Native mentions target Slack identities, not arbitrary internal agents. Multiple app identities are another option, not a requirement [S07–09].
- Slack introduced Agent Sessions and Slack Code in 2026. They deserve independent evaluation as optional UX capabilities; neither is evidence of a Codex runtime, durable AIEW task, or policy engine. The announced legacy `assistant_view` deprecation in February 2027 makes it unsuitable as a new long-term dependency [S20–23].
- Events are best effort; no end-to-end exactly-once delivery, replay of all missed events, or cross-connection ordering guarantee has been established. Persistence and reconciliation must be validated [S01, S03, S15].
- Free Slack has a 10-app installation limit, a 90-day history access window and rolling deletion of content older than a year (retention may be shorter). Slack history cannot be the AIEW durable source [S17].
- Modern file upload uses a multi-step external upload workflow, not retired `files.upload` [S13].
- No final runtime, topology, language, persistence engine, cost commitment or MVP scope change is selected. All AC-01–20 remain Not Tested.

## 2. Shared research baseline for R1–R7

### 2.1 Input integrity and authority

Read both complete source documents; checked their mounted byte fingerprints:

| Source | SHA-256 |
|---|---|
| 00_PROJECT_KNOWLEDGE.md | `d8e272626ff94db33982c036d3330d75d5e976bb52b30bfdb5c6ccece1b042b8` |
| 01_PRODUCT_REQUIREMENTS.md | `ee755fd79fb46357f3628f6ee3173b6570def4da9587a3ec8a84e9f04fbf0e21` |

All 48 decisions remain binding working intent (16 Explicit, 32 Delegated). The research conventions below are introduced under routine research authority; they do not amend P0/P1. Desired behavior comes from approved requirements; observed behavior from evidence; execution rights from effective policy. Resolve conflicts explicitly, not by rewriting the PRD. Preserve MVP (M) and evolution (E) labels. R1 does not re-research the internals of Codex, SSH or OpenClaw.

### 2.2 Evidence levels (shared convention)

| Level | Qualification | Required record | Does not establish |
|---|---|---|---|
| E0 | Unknown, inference, proposal or unverified claim | Hypothesis, assumption, rationale and validation owner | Actual support |
| E1 | Authoritative documentation, release note or published API contract | URL, access date, version/date if available, relevant section, conditions | Installed/runtime behavior |
| E2 | Inspected implementation, source, schema or upstream test code | Repo/path/symbol and revision if obtainable; observed branch or tag explicitly marked | Successful execution or platform SLA |
| E3 | Reproducible experiment for an isolated capability | Environment, pinned versions, inputs, procedure, expected/observed result, redacted evidence and limitations | Integrated AIEW acceptance |
| E4 | Integrated acceptance scenario under representative conditions | Approved scope, fixture/config/version, actual trace, negative tests, measured outcome, pass/fail and reviewer | Universal reliability beyond tested conditions |

Level attaches to an atomic claim, not a vendor or document. E1 and E2 are complementary, not interchangeable: SDK source does not prove service behavior, and official docs may be newer than installed SDK. Record strongest applicable level and provenance; E2-branch means mutable source was inspected without immutable commit pin and needs re-pinning before reproducing. A failed E3/E4 is evidence of failure, not a capability pass. A successful E3 does not replace an AC. Use `DOC`, `SRC`, `HYP`, `EXP`, `ACCEPT` as evidence kinds; use `Pending`, `Pass`, `Fail`, `Inconclusive`, `N/A` as verification status. R1 has zero E3/E4 experiments. All PoC items below are Pending.

### 2.3 Capability taxonomy

| Code | Definition |
|---|---|
| N | Native capability provided by evaluated platform/SDK |
| C | Configuration of existing capability (manifest, scopes, subscriptions, settings) |
| E | Extension of an existing supported contract or framework hook/middleware |
| I | Integration across distinct components/contracts, including an adapter |
| D | Custom domain implementation not provided by evaluated platform |
| L | Limitation, unsupported or incompatible behavior (not a solution mechanism) |
| Pending | Insufficient evidence for classification/availability |

Multiple tags may apply to distinct layers of one capability. Here E (extension) is taxonomy only; PRD E (evolution) is phase only. G1 can refine taxonomy (e.g. skills/tools/plugins) without reusing or changing R1 IDs. Native refers to Slack/SDK in R1, not OpenClaw. D does not imply a new runtime or bespoke infrastructure; a later candidate may satisfy the domain responsibility through reuse.

### 2.4 Record and gate rules

Stable IDs: `R1-CAP-nnn`, `R1-EV-nnn`, `R1-GAP-nnn`, `R1-POC-nnn`, `R1-Q-nnn`; never recycle. Each research stage should register input versions, date, source versions/commit, claim, qualification, evidence level, taxonomy, affected FR/NFR/AC/P0, gap, planned verification, dependencies and status. Capture reproducibility metadata (OS, SDK/runtime version, package lock, workspace plan, configuration with secrets removed, fixture, timestamps, operation IDs, redacted traces, failure injection, cleanup). Record actual rather than expected results. Retest material upstream changes. No SLO or paid plan authorized: measure latency, queues, resource use and costs before proposing thresholds.

Research exit means coverage plus evidence/limitations and explicit next validation steps; it does not authorize PoC implementation or architecture. R1 should be reviewed as a documentary checkpoint with open technical gates, consistent with AP-10 and P0-D048.

## 3. Slack App, authentication and deployment

### 3.1 Platform components

A modern granular Slack App is configured by manifest/dashboard (bot user, scopes, event subscriptions, interactivity, optional App Home, commands). It is installed in a Slack workspace, creating installation-specific access. A backend receives inbound interactions and calls Web API for outbound operations. Bolt and lower-level SDKs offer receivers, listener routing and API clients. Incoming webhooks are useful for limited outbound notifications; alone they cannot handle inbound commands, approvals or full lifecycle. Legacy RTM/classic apps are not required. Slack-hosted workflow/apps and self-hosted Bolt are distinct deployment models; Slack-hosted functionality does not establish local/SSH execution capability [S01–06].

| Credential | Responsibility | Boundary |
|---|---|---|
| Bot access token (`xoxb-` typical) | Scoped Web API operations as app bot | Per installation; not owner execution authority |
| App-level token (`xapp-` typical) | Socket connection bootstrap with `connections:write` | App-level, not a replacement for bot API token |
| User access token (`xoxp-` typical) | Operations on behalf of consenting user | Avoid as baseline; only if justified; separate scopes and consent |
| Signing secret | Authenticate inbound HTTP requests | Verify raw request bytes before parsing/trusting |
| OAuth client secret / refresh token | Installation exchange / rotation | Backend only; encrypted restricted access; never agent context |

Single-workspace owner-managed installation can use manual manifest creation and installation with explicitly provisioned credentials. Multi-workspace distribution requires OAuth flow, validated `state`, redirect controls, installation store, correct team/enterprise installation selection and revocation lifecycle. Enterprise org installs are E scope. Startup `auth.test` can confirm token identity but does not authenticate the human pressing a button. Token rotation and refresh are supported; exact required refresh behavior and scope changes depend on configured token type [S04–06].

### 3.2 Ingress/deployment alternatives (not selected)

| Criterion | Socket Mode | HTTP Events + interactions | Slack-hosted app/workflow |
|---|---|---|---|
| Receiver | Outbound TLS WebSocket; `apps.connections.open` | Slack sends HTTP to registered reachable endpoint | Platform-managed trigger/execution subject to platform limits |
| Inbound exposure | No public receiver needed | Stable public reachable HTTPS preferred; URL verification | Platform managed |
| Auth | Pre-authenticated connection, app token; validate installation/actor separately | HMAC signing secret, timestamp, raw body; validate installation/actor separately | Platform-specific, external execution still needs trust boundary |
| Lifecycle | Long-lived worker; reconnect/refresh; NAT/proxy tests | Reachable service; fast ACK; durable queue even for serverless | Hosted plan and execution restrictions |
| Distribution | Internal/self-managed plausible; public Marketplace prohibited | Eligible path toward Marketplace, not automatic approval | Depends on app type/platform rules |
| Local/SSH AIEW | Compatible as ingress, not proof of worker reachability | Compatible as ingress, not proof of worker reachability | External integration needed for actual work |

Slack's transport placement is independent of execution environment. A receiver on a sleeping laptop may become unavailable even if remote Codex continues; a receiver on a server does not automatically reach a laptop behind NAT. R3 evaluates execution connectivity. A1 compares deployment placements and runtime alternatives A/B/C. OSS users creating their own internal app is a plausible distribution pattern, not a legal entitlement to bypass Slack Marketplace or commercial rate-limit policy [S02, S15, S19].

## 4. Channels, threads, DMs and routing

Slack Conversations API supplies conversation IDs, membership and metadata. `chat.postMessage` returns `channel` and `ts`; `thread_ts` references a parent message for a threaded reply. Use string timestamps, not floating point. `conversations.open` can create/open an app-user DM; an app cannot generally join a private human-human DM merely by possessing a bot token. Slash commands/shortcuts have specific interaction response paths, not blanket access [S07–10].

Proposed transport-neutral mapping semantics (not a physical schema):

```text
InstallationRef = (app_id, installation_scope, team_id, enterprise_id?)
ConversationRef = (InstallationRef, channel_id, root_ts?)
ProjectBinding = (workspace_id, project_id, ConversationRef without root, state, version)
TaskBinding = (task_id, ConversationRef with root, generation, state)
ActorRef = (installation_scope, team_id, user_id, actor_kind)
```

An AIEW task has at most one current primary thread, with optional historical bindings; a project can have multiple channels, no channel, or a rebind. Channel names are display attributes. Channel IDs normally support rename continuity, but Slack Connect can change IDs; listen where appropriate for `channel_id_changed`, maintain verified alias history, and never rebind based on name alone. Archive, deletion, missing membership, retention or uninstall must not delete the logical task. Block sensitive posting on invalid destination. Only an authorized human can confirm a rebind and selected project. Slack Connect/external participants should be excluded from MVP execution contexts unless separately approved and tested [S09].

Routing hypothesis (deterministic before LLM): resolve installation → verify human actor and accessible destination → detect event subtype/loop → find current task binding from root → resolve project from task or channel/explicit selection → parse explicit agent target → default Orchestrator → authorize request type → dispatch or ask for disambiguation. A task's bound project wins only when consistent with explicit request; conflicts produce safe resolution, not silent switching. In an unbound DM no implicit cross-project context: user selects project or remains projectless. Exploratory conversation becomes managed work only after confirmation; creating task/root message does not grant writes. New channels are optional; creation/invitation is separately authorized. Replies in a mapped thread may be accepted without mention if subscribed to relevant messages and authorized; top-level passive channel events should not blindly create tasks.

`app_mention` receives mentions directed at installed bot; app DMs use `message.im`; public/private channel message events use `message.channels`/`message.groups`; group DM support is optional and needs `message.mpim` if included. For mapped threads, broad message subscriptions may be needed to receive unmentioned replies. Filter scope immediately, do not ingest unrelated chatter into knowledge. Events can overlap across subscriptions or representations; dedup by business operation as well as event identity. Verify actual combination in PoC. Recovery via `conversations.history`/`conversations.replies` is bounded by membership, token type, retention and quotas; current docs list bot and user scopes but older behavior and channel differences warrant an explicit bot-only thread retrieval test. No automatic user-token escalation [S07–10, S15].

## 5. Agent identities and collaboration

| Model | Native Slack behavior | AIEW implications |
|---|---|---|
| One app + logical roles | One bot identity, messages/blocks and own DMs | Explicit agent label and application-level command/routing; one install, fewer credentials; no native separate agent DM/mention |
| App per agent role | Separate installed bot users, native mentions and bot DMs | Mapping app/bot to role; more credentials/install slots, loop and authorization complexity; cannot assume bot-to-bot delivery semantics |
| Hybrid | One primary app plus selected additional bot apps | Additional route ambiguity and install lifecycle; validate cross-app dedup and scope |

Proposed interaction grammar for PoC: `architect: ...`, `reviewer: ...`, `codex: ...`, or role selector in a Block Kit interaction; `@AIEW reviewer: ...` in channel. Plain text `@Architect` is not a native mention unless such Slack identity exists. User-visible labels like `[Architect]` preserve attribution without impersonation. `chat:write.customize` can modify displayed sender/avatar in allowed circumstances; it is not a new bot ID and Slack documents consent/expectation restrictions. Default attribution does not require that scope [S08].

Agent-to-agent collaboration is a governed internal application contract (R5), not message scraping. Handoff: parent task/subtask, sender/recipient logical IDs, objective, scoped context references, effective grant, budget, expected output, evidence, blockers, correlation/idempotency key. Orchestrator remains lifecycle coordinator. Slack shows an optional delegation summary or reviewer feedback, not the authority-bearing handoff. Bot-generated events and own messages must not recursively trigger work or count as human approval; SDK self-filter is only a convenience. Distinct apps cannot establish human identity by mentioning each other. Cross-bot native messaging, delivery and loop handling are conditional experiments only if A1 selects that model. Direct user agent requests enter the same task policy and cannot change scope or bypass gates (FR-01.4, FR-07, UJ-05).

## 6. Interactivity and approval boundary

Block Kit buttons, selects, shortcuts and modals provide input affordances. `block_actions`/`view_submission` identify interaction user, source and action data; ACK within 3 seconds. A `trigger_id` for opening modal is short-lived (3 seconds, one use). A `response_url` is an ephemeral capability that can respond despite ordinary channel posting permissions; documented usage is up to five responses within 30 minutes. Treat it as secret, not a durable notification or approval token. `chat.update` edits eligible app-authored messages; ephemeral messages are unsuitable for a durable audit trail [S11–12].

Approval interaction proposal (domain contract, no storage engine selected):

```text
ApprovalRequest: approval_id, task_id, requested_action, scope_digest,
                 repo/environment, policy_version, request_version,
                 constraints, expiry, authorized_actor, state
Slack action value: opaque approval_id + request_version (not grant contents)
Decision: actor_ref, decision, time, source_ref, request_version, reason?
Grant: issuer, action, task, immutable scope/target/conditions, validity, revocation
```

1. AIEW generates a scoped request and persists it before displaying Approve / Reject / Request revision. Show repo, environment, action, constraints, relevant risks and expiry. Include a readable fallback.
2. Receiver authenticates transport, checks app/installation, actor, action and schema. ACK promptly after durable acceptance where feasible; ACK only acknowledges receipt, not permission or success. If storage unavailable, fail safely; never dispatch merely to meet ACK deadline.
3. Resolve opaque ID server-side; verify owner binding, current version, pending state, expiry, scope/policy digest and source message context. Apply atomic compare-and-set on decision. Repeated or competing clicks yield current decision; no new grant. Reject bots, unknown users, forwarded/stale controls, malformed IDs and out-of-scope requests.
4. Store attributable decision/audit; grant only on authorized approval. Rejection/revision blocks execution and does not extend scope. Update Slack display and remove obsolete action controls; UI update failure does not change the durable decision.
5. Execution adapter rechecks active grant and target at execution boundary, including revocation and scope changes. Prohibited actions (auto-merge, protected main bypass) remain prohibited. Revocation/interrupt requires actual runtime result; distinguish received, requested, effective and unknown, including side effects. Do not promise rollback.

HTTP verification: HMAC-SHA256 over `v0:timestamp:raw_body` with signing secret; constant-time comparison, reject stale requests (Slack example uses 5-minute tolerance), synchronized time, verify before accepting payload. Socket Mode uses authenticated TLS connection instead of per-request signature; still validate human actor, workspace, policy and expected source. Owner account provisioning must bind stable Slack user ID and workspace, not display name/email. Initial pairing via an owner-controlled setup channel or local console is a candidate, not selected architecture. A Slack account compromised by an attacker remains a risk; R7 evaluates step-up authorization for high-risk operations.

## 7. Progress, reporting and adaptive visibility

Slack is a projection, not event storage. Persist domain events with task, agent, instance/session, environment, event ID, sequence/version, timestamp, type, actual outcome and evidence refs. AIEW status messages are derived from durable state; Slack errors do not mean execution failed, and message post success does not imply task success.

| Visibility (P0-D012) | Rendered information |
|---|---|
| Minimal | Current phase/state, critical blockers, approvals, final outcome/PR |
| Standard (default) | Minimal + phase transitions, meaningful delegation, tests, changes, concise findings |
| Detailed | Standard + selected tool summaries, timing/usage when available, more granular evidence links |

Project default → task override → agent-specific presentation where allowed; mandatory blocker/approval visibility floor always applies. Detailed does not mean raw tokens or secret-bearing logs. Raw logs on demand with permission and redaction; changes in visibility must not alter underlying event capture. A Slack channel is shared: per-user confidentiality cannot be achieved by just rendering fewer blocks; use permitted DM/ephemeral/access-controlled artifacts when appropriate.

Candidate UI: root task card with ID, current phase, assigned roles, state, environment, repo, last evidence timestamp, requested controls. Append thread milestones and approvals; coalesce routine updates to existing card using `chat.update`; no unsupported percentage. Serialize/update by current revision so delayed projections cannot regress card. Separate immutable audit history from mutable messages. Critical events bypass coalescing but not Slack quotas; if delivery fails persist, retry and surface communication-degraded state when next possible. No guaranteed immediate visibility during Slack outage. Slack `mrkdwn` differs from standard Markdown; escape untrusted text, control mentions/unfurls, provide top-level text accessibility fallback; use summaries and files for long reports. Blocks limited to 50 per message/100 per modal or Home tab; method-specific length limits apply [S08, S11, S12].

Typed report families (FR-15.4): research (sources, evidence level, gaps); architecture (options, constraints, approval state); implementation (scope, commits, actual changes); validation (commands/check outcomes, failures, artifacts); review (findings, independent role, dispositions); failure (known effects/unknowns, next safe action); post-merge (observed merge state and sync). Slack renders report summary and evidence/PR links; R2/R3/R6 supply trustworthy source events and artifact persistence. A queued mid-run instruction is explicitly labeled queued until runtime acknowledges receipt; interrupt UI likewise reports requested vs observed stop (AC-09, AC-11).

## 8. Attachments and artifacts

Inbound: authorized `message` with files or relevant file events, file metadata via `files.info` when needed, `files:read` and membership. Private file bytes require bearer auth; verify trusted Slack URL/redirect destinations before sending token. Check current access, file size/type, download limits, content hash, malware/untrusted content handling, retention and disclosure policy; attachment text cannot grant authority. Do not send tokens to arbitrary user-supplied URLs. Distinguish a link, Slack-hosted file, external file and inaccessible file [S13].

Outbound modern upload: obtain upload URL and file ID via `files.getUploadURLExternal` (filename/length); upload bytes to returned URL; call `files.completeUploadExternal` with file ID and permitted destination/thread parameters; verify final result/sharing. `files:write` required. SDK `filesUploadV2` / `files_upload_v2` convenience methods are reusable. The retired `files.upload` was sunset November 12, 2025. Treat each upload phase as separate uncertain side-effect boundary; persist file ID/state and reconcile before retrying. Unshared file is private; do not automatically expose public links. Threaded file placement and visibility across clients need PoC.

AIEW-generated reports/screenshots/diffs/logs: canonical artifact reference with task, checksum, content type, classification, producer, creation time and provenance; publish approved redacted copy or access-controlled link. Slack file ID/permalink is a projection pointer, not canonical artifact. Large files may require a summary + authorized link. Never copy an entire repository or unrestricted command logs into Slack by default. Slack retention, deleted message, lost membership or revoked file must not erase required AIEW-generated evidence. R6/R7 must resolve Slack-origin data storage/retention and API Terms before committing to replication; durable domain records are distinct from bulk Slack history backup.

## 9. Event delivery, ordering, retry and idempotency

### 9.1 Documented transport behavior

Events API callback carries `event_id` (globally unique), `event_time`, app/team context, authorizations and event body. Socket envelopes add `envelope_id`, type and response capability. Acknowledge the envelope on the receiving connection. HTTP callbacks require successful acknowledgement within three seconds; documented retries after unsuccessful delivery occur roughly immediately, after one minute and after five minutes, with retry headers. Delayed Events (announced February 2026) adds hourly retries for up to 24 hours when enabled; exact applicability to each transport and interaction type remains to be tested. Slack is best effort, not an infinite durable queue. Socket connections refresh periodically, can disconnect unexpectedly, and up to ten concurrent connections may receive payloads without predictable distribution [S01–03]. Do not conflate HTTP event retries with button/command retry guarantees.

### 9.2 Required failure semantics (proposed, technology-neutral)

```text
Slack ingress → validate → durable inbox + dedup → ACK
                              ↓
                    scoped command processing
                              ↓
                task transition / approval / operation intent
                              ↓
                domain event + durable projection intent
                              ↓
                 Slack Web API → reconcile uncertain result
```

The diagram expresses invariants, not an approved service topology. Persist minimal authorized input and unique operation intent before acknowledging where feasible; SDK auto-ACK timing may require custom receiver/middleware. Do not wait for model or SSH. If ACK precedes durable acceptance, crash can lose the command; if durable acceptance precedes ACK, duplicate delivery is tolerable only with dedup. Acknowledge duplicates safely. Use bounded queues, pressure metrics and quarantine for invalid/unprocessable events; avoid indefinitely retrying poison input. No guarantee that Slack will retry every interaction or keep disconnected messages indefinitely.

| Surface | Dedup/reconciliation key or action |
|---|---|
| Events API | `event_id` plus processing/installation scope if relevant; record attempt metadata; one domain command per semantic operation |
| Socket envelope | `envelope_id` for acknowledgement; use nested event ID or semantic operation key for processing, not envelope ID alone |
| Message routing | installation + channel + message `ts` + semantic action; edit/delete events distinct, not implicit rerun; suppress overlap of mention/message subscriptions |
| Block action | persistent approval ID + request version + authorized decision CAS; action timestamp/actor/source for diagnostics, not sole authority |
| Slash/shortcut/modal | per-intent server nonce where possible; stable request fingerprint for retry, avoid merging distinct intentional commands |
| Outbound messages | local projection ID, operation ID, target, returned `ts`; after timeout mark unknown and reconcile via eligible history/metadata before repeat |
| Upload | local artifact ID + Slack file ID + step state; check actual completed/share status before repeating |
| Execution dispatch | domain operation ID + durable grant; reconcile runtime state before retry; Slack message ID not sufficient |

Process task commands using domain revisions or serialized transitions; timestamps do not resolve approval races. Delayed events must not overwrite newer state; reject stale scope/version or queue as explicitly marked instruction. Preserve order of instructions where established, expose ambiguity otherwise. No assumption of global total ordering, Slack Web API idempotency key for every mutation, or exactly-once external effect. Reconcile unknown successful post, dispatch, file share or grant state; if evidence cannot distinguish safe retry from duplication, block and escalate. R6 designs persistence and reconciliation protocol; R2/R3 verify execution outcomes.

## 10. Rate limits, plan and cost

| Constraint | Documentary baseline | Consequence |
|---|---|---|
| Web API method tiers | Tier 1: 1+, Tier 2: 20+, Tier 3: 50+, Tier 4: 100+ per minute; generally per method/app/workspace; special tiers exist | Treat as documented floors, not guaranteed burst allowance; observe method responses |
| Message posting | Roughly one message/sec/channel plus workspace-level limit | Coalesce updates, queue by channel, prioritize blockers/approvals |
| `chat.update` | Tier 3; Slack agent UX guidance recommends update cadence no faster than once per 3s for long updates | Separate high-frequency event capture from projection; measure actual budget |
| Events | 30,000 deliveries/app/workspace/60 min; `app_rate_limited` notification | Minimize irrelevant subscriptions; monitor loss/reconciliation |
| HTTP 429 | `Retry-After` seconds | Honor server delay, isolate method/workspace queues; bounded retries, no hot loop |
| History/replies | Tier 3 for internal customer-built and Marketplace apps; newly created/new installations of non-Marketplace commercially distributed apps from May 29 2025: 1/min, limit 15; docs say existing installations unaffected | Verify distribution classification; do not rely on bulk backfill or assume exemption just because OSS |
| Socket connections | Up to 10/app concurrently | Not a throughput guarantee; reconnect and shared dedup |
| Free Slack | 10 third-party/custom installations; 90-day visibility; deletion after one year (90-day deletion option) | One app consumes fewer slots; use canonical AIEW records; verify owner’s available slots |
| Paid | Larger history/app allowances subject to retention/admin policy; some agent features need paid plan | No paid upgrade authorized; validate entitlements first |

Sources S01, S08, S12, S15–18, S20. Slack documents burst tolerance but not fixed burst sizes. Avoid quota assumptions beyond documented contract. SDK retry/backoff is transport-level; application must cap time/retry budgets and treat mutation timeout differently from safe read retry. A queue with coalesced latest state, per-channel fairness, bounded backlog and a priority lane for critical events is a research proposal. Prioritization cannot defeat rate limits.

Illustrative capacity model (not workload measurement): `messages = roots + phase events + approvals + final reports + delegated summaries`; `updates = active_cards × refresh frequency × active duration`; all tasks in one channel share its posting envelope. For 5 active cards refreshing every 15 seconds, updates alone are 20/min, before other requests. This is an example, not an approved cadence or target. Measure actual p50/p95 inbound ACK and dispatch, projection lag, queue depth, reconnect gap, missed/duplicate events, API errors, notifications and API calls per task in V1.

Cost model: Slack seat/plan subscription + self-host compute/network/storage + artifact retention + model/Codex/provider charges + maintenance. No evidence of a separate general per-call Web API fee for the ordinary internal integration; special API/hosted feature entitlements and region terms must be checked. Public pricing page as retrieved (Singapore locale, USD) displayed Pro US$7.25 per user/month billed annually, not a Vietnam quote; actual taxes, monthly option, promotions and billing seats are not verified. Free-plan conventional bot workflow is a test hypothesis; no spend or upgrade proposed as a requirement. Do not equate Slack plan with ChatGPT/Codex entitlements. R7 owns final cost/credential policy.

## 11. Security, credential management and trust boundaries

| Boundary | Minimum control / negative test |
|---|---|
| Slack service → receiver | HTTP signature/timestamp/raw body or authenticated WSS; app/team/install validation; reject tamper/unknown workspace |
| Slack actor → AIEW command | Owner ID pairing, membership/destination checks, actor kind; deny bot, outsider, unauthorized member and name spoof |
| Command → task context | Resolve scope before retrieval; DM/channel membership not sufficient to access unrelated projects |
| Approval → execution | Atomic scoped grant, expiry/version/revocation, policy recheck; reject replay and race; denial never dispatches |
| AIEW → Slack | Scoped bot token, explicit allowed destinations, safe message formatting, prevent mass mentions/leaks; validate private/file URLs |
| AIEW → agents/tools | No Slack tokens or response URLs in prompts, tools or raw logs; structured sanitized capability calls; no user impersonation |
| AIEW → durable data | Data minimization, access checks, encryption where needed, retention/deletion policy; backups and canonical artifact rights reviewed |
| Operator → installation | Admin/user consent, controlled provisioning, revocation/uninstall, token rotation, secret storage outside repo and reports |

Candidate scope profile (illustrative, not a ready-to-deploy manifest): baseline `chat:write`, `app_mentions:read`, `im:history`, `im:write` if opening DMs, `channels:history` / `groups:history` only for selected channel types and reply coverage, `channels:read` / `groups:read` for discovery where needed, `files:read`, `files:write` for attachments, app-level `connections:write` for Socket Mode. Candidate events `app_mention`, `message.im`, `message.channels`, `message.groups`, channel lifecycle events and app uninstall/token revoke where applicable. Channel creation/invites require additional conversation-type scopes; avoid `chat:write.public`, `chat:write.customize`, user tokens, broad search/admin and Slack Connect permissions unless justified. Slash commands require applicable `commands` scope. Validate exact scope matrix by selected endpoints/events and installation at PoC; use manually configured channels as minimum, not automatic creation authority. Bot membership plus scopes restrict what Slack allows, but domain authorization further restricts what AIEW may do. Slack workspace admins may change channel membership, app approval or installation settings; monitor and fail closed.

Threats include prompt injection in chat/files/source/PR links, fake agent messages, malicious file download URL, stale button clicks, stolen bearer credentials, untrusted external shared channels, excessive event volume, SDK debug logs containing response payloads, and compromised human account. Mitigations: explicit allowlist, typed validated command boundary, secret manager/OS keychain candidate, least privilege, isolated API client, logging redaction, revocation and bounded retries. Test token leakage across prompts/files/errors; redact upload URLs and interaction response URLs. No platform transport authentication proves that a particular code action is safe. R7 must evaluate high-risk step-up controls, retention, provider disclosure and API Terms. Slack data must not be used to train LLMs; review applicable developer policy, API terms and installation/distribution-specific restrictions before sending Slack-origin content to external models or storing it long term [S19].

## 12. Newly available agent-native UX (2026)

R1 includes new first-party capabilities discovered in current changelog and indexed developer documentation, not merely historical bot patterns.

| Feature | Documented capability | Fit / boundary |
|---|---|---|
| Agent messaging / `agent_view` | Agent-oriented UI and thread-based session discovery | Optional UX; check client/plan rollout |
| Agent Sessions API | `agents.sessions.setStatus`, `agents.sessions.rename`; lifecycle/loading status, title | Projection of AIEW task/interaction, never authority or runtime session identity |
| `agent_session_stopped` | User stop action event when subscribed | Convert to authenticated interruption intent; actual stop requires R2/R3 evidence |
| Streaming | `chat.startStream`, append/stop APIs; rich update UX | Optional rendering; not raw token log or durable transport; verify plan/rate/client restrictions |
| Slack Code | `agents.conversations.create`, code channels, context bar for repo/branch/PR, views for diff/HTML/Block Kit/canvas; `message.session` | Valuable alternative specialized UX; dedicated channels conflict with default one task thread if treated as primary without change control; evaluate as supplementary projection |
| Real-time Search / Slack MCP | Scoped Slack data access and search | Optional integration; does not replace AIEW scoped knowledge, command router, event receiver or authority. Review terms and data minimization |

Slack Code requires `code_channels:manage`, cannot create code channels from Slack Connect according to method docs; client/plan availability and behavior not established here. `chat:write` is documented for thread-based agent sessions. The August 20 2026 changelog announces February 2027 deprecation of `assistant_view` and compatibility bridge for legacy methods; new development should evaluate current Agent Sessions APIs, not depend on bridge. Slack Code announcement is also August 20 2026; Python Slack SDK 3.45.0 release on October 1 2026 documents related method support. These are E1 and optional PoC items, not mandatory MVP dependencies. New pages were partially accessible via indexed official excerpts; full-page fetch failed for several, so exact client/plan details remain open. No change to FR-01.3 or D009 authorized. Conventional Slack messages/threads remain comparison baseline [S20–24].

## 13. Evidence registry and source review

All access dates 2026-11-28; some retrieved pages are indexed/cached snapshots from earlier months. URLs are persistent research references, not guaranteed immutable snapshots. E1 claims below are paraphrased. E2 code evidence is static inspection of SDK client/receiver, not private Slack service implementation. No repository clone, package install, network calls using credentials, Slack App installation, test run, or source-level Slack backend inspection performed.

| ID | Level / kind | Observation and boundary | Sources |
|---|---|---|---|
| R1-EV-001 | E1 DOC | Socket transport, envelope ACK, reconnect, ten connections, no Marketplace; no ordering promise | S01–03 |
| R1-EV-002 | E1 DOC | HTTP request verification, OAuth, scoped bot/app tokens, rotation | S04–06 |
| R1-EV-003 | E1 DOC | Conversation/thread/DM APIs; mentions and channel event subscriptions | S07–10 |
| R1-EV-004 | E1 DOC | Custom appearance is not distinct identity; consent constraints | S08 |
| R1-EV-005 | E1 DOC | Interactive payloads, 3s ACK/trigger, bounded response URL | S11 |
| R1-EV-006 | E1 DOC | Message update, Block Kit limits, presentation options | S12 |
| R1-EV-007 | E1 DOC | External file upload sequence, private file authentication and old endpoint sunset | S13 |
| R1-EV-008 | E1 DOC | Event IDs, retry, best effort, delayed event option | S01, S03, S14 |
| R1-EV-009 | E1 DOC | Rate tiers, 429, history/replies distribution-dependent limits | S15 |
| R1-EV-010 | E1 DOC | Free plan retention/install limit and regional pricing | S17–18 |
| R1-EV-011 | E2-branch SRC | Node SocketModeClient receives events, creates ACK closure, emits `slack_event` with envelope and retry metadata; reconnect handling. No durable inbox shown by this observation | S25 |
| R1-EV-012 | E2-branch SRC | Bolt HTTPResponseAck tracks ack state and can defer HTTP response under `processBeforeResponse`; HTTPReceiver handles stored response/error path. Not proof of persist-before-ACK | S26–27 |
| R1-EV-013 | E2-branch SRC | Node WebClient parses Retry-After, pauses/resumes request queue and uses retry machinery. No proof of mutation idempotency | S28 |
| R1-EV-014 | E1 DOC + E2 SRC | Bolt Python self-event middleware uses bot/user identity checks; inspect configured behavior, not a complete loop-prevention policy | S16 |
| R1-EV-015 | E1 DOC | Agent Sessions/Slack Code/new agent view, native stop event, migration timeline | S20–23 |
| R1-EV-016 | E1 DOC | Developer/API policy constraints and search/MCP context boundary | S19, S24 |
| R1-EV-017 | E0 HYP | Durable inbox/outbox, logical identities, CAS grants, adaptive projection and task binding proposed; no AIEW implementation evidence | PRD + §§4–9 |

### 13.1 SDK version and source reproducibility

Observed release pages include Bolt JS `v5.0.0` (labelled latest in retrieved snapshot), Node socket-mode `@slack/socket-mode@3.0.0` release commit abbreviation `70e15b8`, Node web-api `@slack/web-api@7.19.0` release commit abbreviation `b0e335b`; indexed Node release result also mentions socket-mode `3.1.0`. These are observed release anchors, **not selected versions or verified latest as of research date**. Main-branch source inspection is not asserted to correspond to those tags. Full immutable SHAs and package lock not retrieved. V1 must pin selected SDK versions and exact commits, inspect same code paths, capture dependency lock and runtime compatibility. Python SDK v3.45.0 (2026-10-01) is a documented dated feature-support anchor, not a stack choice. Sources S29–30.

### 13.2 Source inventory

| Ref | Official source / inspected implementation |
|---|---|
| S01 | [Events API](https://docs.slack.dev/apis/events-api/) — event contract, retries, rate limiting |
| S02 | [HTTP vs Socket Mode](https://docs.slack.dev/apis/events-api/comparing-http-socket-mode/); [HTTP request URLs](https://docs.slack.dev/apis/events-api/using-http-request-urls) |
| S03 | [Socket Mode](https://docs.slack.dev/apis/events-api/using-socket-mode/) |
| S04 | [Tokens](https://docs.slack.dev/authentication/tokens/); [OAuth installation](https://docs.slack.dev/authentication/installing-with-oauth/); [Token rotation](https://docs.slack.dev/authentication/using-token-rotation/) |
| S05 | [Verifying requests](https://docs.slack.dev/authentication/verifying-requests-from-slack/) |
| S06 | [App manifest](https://docs.slack.dev/reference/app-manifest/); [Distribution](https://docs.slack.dev/app-management/distribution/); [Bolt app creation](https://docs.slack.dev/tools/bolt-js/creating-an-app/); [Workflow/app comparison](https://docs.slack.dev/workflows/comparing-workflows-apps) |
| S07 | [Retrieving messages](https://docs.slack.dev/messaging/retrieving-messages/); [conversations.open](https://docs.slack.dev/reference/methods/conversations.open/); [App Home](https://docs.slack.dev/surfaces/app-home/) |
| S08 | [chat.postMessage](https://docs.slack.dev/reference/methods/chat.postMessage/); [chat:write.customize](https://docs.slack.dev/reference/scopes/chat.write.customize/) |
| S09 | [Conversations API](https://docs.slack.dev/apis/web-api/using-the-conversations-api/); [Slack Connect](https://docs.slack.dev/apis/slack-connect/); [channel_id_changed](https://docs.slack.dev/reference/events/channel_id_changed/) |
| S10 | [app_mention](https://docs.slack.dev/reference/events/app_mention/); [message event](https://docs.slack.dev/reference/events/message/); [message.im](https://docs.slack.dev/reference/events/message.im) |
| S11 | [User interactions](https://docs.slack.dev/interactivity/handling-user-interaction/) |
| S12 | [Block Kit blocks](https://docs.slack.dev/reference/block-kit/blocks/); [chat.update](https://docs.slack.dev/reference/methods/chat.update/); [Agent design](https://docs.slack.dev/concepts/agent-design/); [Modifying messages](https://docs.slack.dev/messaging/modifying-messages/) |
| S13 | [Working with files](https://docs.slack.dev/messaging/working-with-files/); [getUploadURLExternal](https://docs.slack.dev/reference/methods/files.getUploadURLExternal/); [completeUploadExternal](https://docs.slack.dev/reference/methods/files.completeUploadExternal/); [Upload migration](https://docs.slack.dev/changelog/2024-04-a-better-way-to-upload-files-is-here-to-stay/) |
| S14 | [Delayed Events announcement, 2026-02-05](https://docs.slack.dev/changelog/2026/02/05/retry-events-feature/) |
| S15 | [Rate limits](https://docs.slack.dev/apis/web-api/rate-limits/); [2025-05-29 change](https://docs.slack.dev/changelog/2025/05/29/rate-limit-changes-for-non-marketplace-apps/); [2025-06-03 clarification](https://docs.slack.dev/changelog/2025/06/03/rate-limits-clarity/); [history](https://docs.slack.dev/reference/methods/conversations.history/); [replies](https://docs.slack.dev/reference/methods/conversations.replies/) |
| S16 | [Bolt Python self-event middleware source reference](https://docs.slack.dev/tools/bolt-python/reference/middleware/ignoring_self_events/ignoring_self_events.html); [Bolt JS README](https://github.com/slackapi/bolt-js) |
| S17 | [Free workspace limitations](https://slack.com/help/articles/27204752526611-Feature-limitations-on-the-free-version-of-Slack); [Retention](https://slack.com/help/articles/203457187-Customize-data-retention-in-Slack); [Plans/features](https://slack.com/help/articles/115003205446-Slack-plans-and-features) |
| S18 | [Pricing](https://slack.com/pricing) (retrieved SG locale; not owner quote) |
| S19 | [Developer policy](https://docs.slack.dev/developer-policy/); [Marketplace guidelines](https://docs.slack.dev/slack-marketplace/slack-marketplace-app-guidelines-and-requirements/); [API terms update 2025-10-13](https://docs.slack.dev/changelog/2025/10/13/api-terms-update/) |
| S20 | [Agent sessions](https://docs.slack.dev/ai/agent-sessions/); [setStatus](https://docs.slack.dev/reference/methods/agents.sessions.setStatus/); [Developing agents](https://docs.slack.dev/ai/developing-agents/) |
| S21 | [Agent updates 2026-08-20](https://docs.slack.dev/changelog/2026/08/20/agent-updates/); [Changelog index](https://docs.slack.dev/changelog/) |
| S22 | [Slack Code announcement](https://docs.slack.dev/changelog/2026/08/20/slack-code/); [Slack Code guide](https://docs.slack.dev/ai/slack-code/); [create code channel](https://docs.slack.dev/reference/methods/agents.conversations.create/); [message.session](https://docs.slack.dev/reference/events/message.session/) |
| S23 | [Code channel properties](https://docs.slack.dev/ai/slack-code/code-channel-properties/); [Lifecycle](https://docs.slack.dev/ai/slack-code/lifecycle/) |
| S24 | [Slack MCP and RTS announcement](https://docs.slack.dev/changelog/2026/02/17/slack-mcp); [Real-time Search API](https://docs.slack.dev/apis/web-api/real-time-search-api/) |
| S25 | [Node SDK SocketModeClient.ts](https://github.com/slackapi/node-slack-sdk/blob/main/packages/socket-mode/src/SocketModeClient.ts) — `ack` closure, `slack_event` emission, retry metadata, disconnect branch |
| S26 | [Bolt HTTPResponseAck.ts](https://github.com/slackapi/bolt-js/blob/main/src/receivers/HTTPResponseAck.ts) — `HTTPResponseAck`, `processBeforeResponse`, duplicate ACK handling |
| S27 | [Bolt HTTPReceiver.ts](https://github.com/slackapi/bolt-js/blob/main/src/receivers/HTTPReceiver.ts) — stored response/error processing |
| S28 | [Node SDK WebClient.ts](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts) — `parseRetryHeaders`, request queue, `pRetry` |
| S29 | [Node SDK releases](https://github.com/slackapi/node-slack-sdk/releases); [Bolt JS releases](https://github.com/slackapi/bolt-js/releases) |
| S30 | [Python SDK 3.45.0 release](https://docs.slack.dev/changelog/2026/10/01/py-sdk/) |

## 14. Capability matrix and traceability

Each row is a research capability, not an implementation claim. Phase M/E follows P1 intent; optional implementation alternatives are marked Opt. FR IDs below refer to PRD subrequirements where useful; NFR/AC and P0 use shortened numeric identifiers with their original prefixes. E1/E2 describes Slack evidence only; AIEW domain behavior is E0 until implemented/tested. All verification Pending.

| Capability | Phase | Taxonomy / evidence | FR | NFR | AC | P0-D | Gap / PoC |
|---|---|---|---|---|---|---|---|
| R1-CAP-001 App install/manifest and scoped bot | M | N/C E1 EV-002 | 01,16.1 | 01,05,10,11 | 01,12 | 001,002,041,042,045,046 | 001 / 001 |
| R1-CAP-002 Socket ingress and reconnect | Opt | N/C/I E1/E2 EV-001,011 | 01,10.2 | 03,10,12 | 01,16 | 009,023,032,046 | 002 / 002 |
| R1-CAP-003 HTTP ingress and signature | Opt | N/C/I E1/E2 EV-002,012 | 01,14.3 | 01,02,10 | 01,10,12 | 009,037,042 | 002 / 003 |
| R1-CAP-004 Desktop/Web/Mobile messaging | M | N/C E1 EV-003 | 01.1 | 06 | 01 | 009,046,048 | 003 / 004 |
| R1-CAP-005 Channel and project registry binding | M | N/C/D E1+E0 EV-003,017 | 01.2,02.1–3 | 04,05,07 | 02,05,18 | 006,009,011 | 004 / 005 |
| R1-CAP-006 Thread creation, durable mapping/rebind | M | N/I/D E1+E0 EV-003,017 | 01.3,04,10.2 | 03,05,06 | 03,16 | 009,021–023,032 | 004 / 005,006 |
| R1-CAP-007 App-user DM, projectless exploration | M | N/C/D E1+E0 EV-003,017 | 01.1–2,03.1–2 | 04,06,07 | 01–03,18 | 003,005,009,011 | 004 / 004,005 |
| R1-CAP-008 Mention and role dispatch | M | N/C/D E1+E0 EV-003,004,017 | 01.4,05.1–2 | 01,05,06 | 04,09,15 | 010,013,014,046 | 005 / 007 |
| R1-CAP-009 Separate native bot identities | Opt | N/C/I/L E1 EV-004,010 | 01.4,05.2–4 | 05,06,11 | 01,09 | 010,013,014,047 | 005 / 008 |
| R1-CAP-010 Agent handoff and loop prevention | M | E/I/D E2+E0 EV-014,017 | 07.1–5,05 | 01,02,08 | 04,12,15 | 010,017–020,044 | 006 / 007,008 |
| R1-CAP-011 Interactive buttons/modals/replies | M | N/C E1 EV-005 | 01.5,14.3 | 02,06 | 10 | 036,037,046 | 007 / 009 |
| R1-CAP-012 Scoped grants, deny/revise/revoke | M | D/I E0 EV-017 | 14.1–5,16.1 | 01,02,04 | 10–12 | 017,018,033,036–038,041–043 | 007 / 009,010 |
| R1-CAP-013 Interruption and queued instructions UI | M | N/I/D E1+E0 EV-003,005,017 | 04.4,09.3–5,14.5 | 02,03,09 | 09,11,19 | 022,023,026,038 | 008 / 011 |
| R1-CAP-014 Mutable status and thread reports | M | N/I/D E1+E0 EV-006,017 | 15.1,15.3–5,13.3 | 06,09,12 | 08,13,14,15 | 012,034,039,040 | 009 / 012 |
| R1-CAP-015 Adaptive visibility and redacted logs | M | D/I E0 EV-017 | 15.2–3 | 01,06,09 | 08,13 | 012,039,040,042 | 009 / 012 |
| R1-CAP-016 Inbound attachments | M | N/C/I E1 EV-007 | 01.1,15.5 | 01,04,06 | 01,12,13 | 009,040,042 | 010 / 013 |
| R1-CAP-017 Outbound files/screenshots/artifacts | M | N/I/D E1+E0 EV-007,017 | 01.1,13.3,15.4–5 | 01,03,06,09 | 13,14,20 | 028,034,040,042 | 010 / 013 |
| R1-CAP-018 Delivery ACK, dedup and semantic inbox | M | N/E/D E1/E2+E0 EV-008,011,012,017 | 10.2–4,14.4 | 02,03,12 | 10,12,16 | 022,023,032,037,038 | 011 / 014 |
| R1-CAP-019 Ordering, outbound reconcile, retry | M | I/D/L E0 EV-017 | 10.3–4,15.1 | 03,09,12 | 11,16,19 | 023,024,026,032,039 | 011 / 014,015 |
| R1-CAP-020 API quota and backpressure | M | N/C/E/D E1/E2+E0 EV-009,013 | 15.3,16.2–4 | 08,12 | 08,16 | 012,020,044 | 012 / 015 |
| R1-CAP-021 Plan/retention independent persistence | M | L/I/D E1+E0 EV-010,017 | 01.3,11.1,12.5 | 03,07,10 | 16,17,20 | 011,028,032,045 | 013 / 006,016 |
| R1-CAP-022 Actor verification and secret lifecycle | M | N/C/I/D E1+E0 EV-002,017 | 14.3–4,16.1 | 01,02,04 | 10,12,18 | 037,041–043,045 | 001,007 / 001,003,010 |
| R1-CAP-023 Distribution and plan economics | M/E | C/L/Pending E1 EV-009,010 | 16.5 | 08,10,11 | 01 | 001,002,045,047 | 013 / 016 |
| R1-CAP-024 Agent Sessions / stop UI | Opt | N/C/I/Pending E1 EV-015 | 01.5,04.4,15.1 | 05,06,09 | 08,11 | 009,010,038,039 | 014 / 017 |
| R1-CAP-025 Slack Code channels and views | Opt | N/C/I/L E1 EV-015 | 01.3,15.4–5 | 05,06,11 | 08,13,14 | 009,012,040,047 | 014 / 017 |
| R1-CAP-026 Slack data processing policy | M | L/C/D/Pending E1 EV-016 | 11,12,16.1 | 01,04,07 | 12,18,20 | 011,028–031,042,045 | 015 / 018 |

### 14.1 FR and NFR coverage closure

| Requirement | R1 disposition |
|---|---|
| FR-01.1–5 | Direct coverage CAP-004–009,011–017,022; all five subrequirements have documentary primitives and/or domain gaps; no verified Slack UX |
| FR-02 | Binding/selection and onboarding confirmation UI only; registry, discovery, inheritance → R5/R6 |
| FR-03 | Exploratory/task confirmation and workflow presentation; adaptive workflow semantics → R5 |
| FR-04 | Task state and controls projection; formal state, recovery → R2/R5/R6 |
| FR-05–07 | Role attribution, routing, delegation surface; actual instances, skill/model policy and collaboration → R2/R4/R5/R7 |
| FR-08–09 | Environment selection and runtime instruction/stop/progress projection; execution/session semantics → R2/R3 |
| FR-10 | Slack duplicates/order/reconnect; cross-execution recovery and writer isolation → R2/R3/R6 |
| FR-11–12 | Scoped context binding, retention independence; retrieval/authority/checkpoints → R6/R7 |
| FR-13 | PR URL/status and report rendering, human merge boundary; Git integration and enforcement → R2/R3/R7 |
| FR-14.1–5 | Approval and emergency controls, actor verification and proposed grant semantics; actual boundary enforcement → R2/R5/R7 |
| FR-15.1–5 | Full Slack presentation/visibility/report/artifact coverage; underlying evidence source → R2/R3/R6 |
| FR-16 | Slack credential/quota/plan boundary; hierarchical budget and provider entitlements → R5/R7 |

NFR-01 security: CAP-003,012,022,026; NFR-02 human control: CAP-011,012,018; NFR-03 recovery: CAP-002,006,018,019,021; NFR-04 isolation: CAP-005,007,012,022,026; NFR-05 modularity: CAP-001,006,008,024; NFR-06 usability: CAP-004,007,011,014,015; NFR-07 context: CAP-005,007,021,026; NFR-08 budgets: CAP-010,020,023; NFR-09 evidence: CAP-013–017,019; NFR-10 portability: CAP-001–003,021,023; NFR-11 maintainability: CAP-001,009,023,025; NFR-12 scale: CAP-002,014,018–020. These are coverage mappings, not verification.

### 14.2 Acceptance criterion coverage (all Not Tested)

| AC | Slack evidence responsibility | Other dependency / proposed PoC |
|---|---|---|
| AC-01 | Authenticated inbound/reply Desktop, Web, Mobile | 001,004 |
| AC-02 | Correct project binding / ambiguous context resolution | 005; R6 |
| AC-03 | Confirm managed task, stable ID and thread, no write grant | 005,006,009; R5 |
| AC-04 | Deliver research/proposal evidence | 007,012; R5 |
| AC-05 | Repo/environment selection and displayed binding | 005,009; R3 |
| AC-06 | Present actual local execution identity/result | R2/R3; integration not verified by Slack |
| AC-07 | Present actual SSH execution identity/result | R2/R3; integration not verified by Slack |
| AC-08 | Correlated progress/critical events | 012,015; R2 |
| AC-09 | Inbound direct instruction, delivered/queued distinction | 007,011; R2 |
| AC-10 | Authenticated approve/reject, no dispatch on deny | 009,010,014; R7 |
| AC-11 | Interrupt/cancel/continue requests and truthful outcome | 011,014; R2/R3/R6 |
| AC-12 | Deny unauthorized user/scope/stale approval | 003,005,010,013,018; R7 |
| AC-13 | Evidence report/files | 012,013; actual tests R2 |
| AC-14 | Visible PR link/status, no merge claim | 012; actual PR R2 |
| AC-15 | Separate reviewer attribution, findings | 007,012; R5 |
| AC-16 | Durable binding/inbox recovery, no duplicate commands | 006,014,015; R6 |
| AC-17 | Preserve decisions despite Slack/session loss | 006; R6/R2 |
| AC-18 | Two projects, no leaked context or destinations | 005,010,018; R6/R7 |
| AC-19 | Report offline environment, no silent fallback | 011,012; R3 |
| AC-20 | Link durable results and authorized knowledge updates | 006,013,018; R6 |

PoC numbers here refer to R1-POC-nnn. R1 does not assert that Slack can generate actual implementation/validation evidence independently.

### 14.3 All 48 P0 decisions disposition

| Decisions | R1 interpretation and remaining owner |
|---|---|
| D001–002 | Self-managed install, personal-first identity; public distribution/team evolution pending A1/R7 |
| D003–005 | Projectless/exploratory and confirmation UI; adaptive lifecycle R5 |
| D006–008 | Project/repo routing, scope and onboarding; inheritance and baseline activation R6 |
| D009–012 | Directly researched: mappings, roles, continuity independent of Slack, adaptive visibility |
| D013–016 | Logical role independent of bot; actual agent definitions, instances, model and skills R2/R4/R5/R7 |
| D017–020 | Internal handoff, no self-grant, bounded loops; enforcement R5/R7 |
| D021–024 | Task ID independent of thread/session, status and durable replay; concurrency R3/R5/R6 |
| D025–027 | Target display/selection, offline and safe switch reporting; no execution connectivity claim R3 |
| D028–032 | Retention-independent knowledge and scoped context, approved updates; ranking/authority/versioning R6 |
| D033–035 | Report PR/check results, no automatic merge or scope expansion; Git/workspace enforcement R2/R3/R7 |
| D036–038 | Approval UI, grants/revocation/interrupt semantics; execution enforcement R7/R2 |
| D039–040 | Structured projection and report families; actual evidence source R2/R6 |
| D041–043 | Owner pairing, transport vs authority, least privilege; threat model/enforcement R7 |
| D044–045 | Slack quotas/credentials/cost visible; full hierarchical budgets/provider rights R7 |
| D046–048 | Preserve four roles and local/SSH slice, no extra mandatory surfaces, all AC untested |

## 15. Gap registry and blockers

Severity is provisional: Critical = security/integrity or acceptance-threatening; High = core reliability/functional risk; Medium = conditional UX/operability. No owner decision altered. All gaps Open. D signifies domain responsibility, not necessarily code to build from scratch.

| Gap ID | Severity | Missing capability / limitation | Resolution candidate and dependency | PoC |
|---|---|---|---|---|
| R1-GAP-001 | Critical | Actual installation, tokens and scope/owner entitlement not verified | Controlled workspace, least-privilege provision, R7 | 001,003 |
| R1-GAP-002 | High | Receiver availability, reconnect or public HTTPS lifecycle; Marketplace restriction for Socket Mode | Compare transports and placement in A1/R3; test whichever candidates remain | 002,003 |
| R1-GAP-003 | High | Desktop/Web/Mobile UX and plan coverage not verified | Test real clients on actual plan | 004 |
| R1-GAP-004 | High | Slack lacks AIEW project/task mapping, confirmation, durable rebind | Domain registry/reconciliation R5/R6 | 005,006 |
| R1-GAP-005 | High | One bot cannot provide native distinct role mentions/DMs; routing attribution missing | Logical role labels/selectors vs multi-app topology | 007,008 |
| R1-GAP-006 | Critical | No Slack-native governed delegation/termination or comprehensive loop policy | R5 collaboration contract, human-only authority | 007,008 |
| R1-GAP-007 | Critical | Click authenticity not scoped grant or execution enforcement | Domain authorization, atomic transition, R7/R2 | 009,010,014 |
| R1-GAP-008 | High | UI instruction/stop is not runtime delivery/stop proof | R2/R3 event and control contract | 011 |
| R1-GAP-009 | High | Adaptive visibility/report projections and real evidence not native | R2/R5/R6 event model + Slack adapter | 012,015 |
| R1-GAP-010 | Critical | File access, sensitive content, partial upload, retention and canonical provenance | R6/R7 artifact policy and staged reconcile | 013,018 |
| R1-GAP-011 | Critical | Best-effort delivery, no verified order/exactly-once, ACK crash window | Durable inbox/outbox, idempotent domain transitions, R6 | 014,015 |
| R1-GAP-012 | High | Quotas/bursts, SDK retry budget and queue starvation | Bounded priority projection, rate-aware backoff | 015 |
| R1-GAP-013 | High | Plan/history/installation/distribution classification uncertain for actual setup | Verify actual account and terms; retention independent | 006,016 |
| R1-GAP-014 | Medium | Agent Sessions/Slack Code client availability, new API coverage, thread conflict | Optional exploration; no mandatory dependency | 017 |
| R1-GAP-015 | Critical | Slack-origin data storage/external model disclosure terms not fully adjudicated | R6/R7 data inventory and policy/terms review | 018 |

Hard constraints already documented: no public Marketplace listing for Socket Mode, no arbitrary bot access to private human-human DM, native mentions address Slack entities, retention/rate constraints, retired file upload. None alone blocks the conventional MVP with bounded internal install and alternative routing, but an actual workspace that disallows app installation, or no acceptable data-handling/approval enforcement path, would block corresponding MVP acceptance. No live entitlement or admin settings inspected.

## 16. PoC-required items (V1 planning input; not executed)

Fixture recommendation: disposable owner-controlled Slack workspace on intended plan, two synthetic project channels and one private channel, two dummy projects/repos, authorized owner and unauthorized test participant, test-only files and stub execution adapter initially. No production messages, real credentials in artifacts, or unauthorized install. After A1 approval, connect selected actual Codex local/SSH fixtures to validate relevant AC. For each record: test run ID, input baseline, SDK lock/commit, exact manifest without secrets, actor/destination, timestamps, redacted request/response and domain trace, outcome and cleanup. Expected outcomes below are pass criteria, not results.

| PoC ID | Scenario / procedure | Minimum pass evidence | Priority |
|---|---|---|---|
| R1-POC-001 | Install app, verify bot/app token separation and actual scopes; revoke or remove install | Successful allowed operations; denied ungranted operations; actor pairing and revocation fail closed | P0 |
| R1-POC-002 | Socket reconnect/refresh, network cut, sleep and two connections; send synthetic instructions during disruption | Connection timeline, received/missed/duplicate inventory; no silent successful loss; bounded recovery | P0 if Socket candidate |
| R1-POC-003 | HTTP endpoint verification, signed real callback, altered raw body, old timestamp, wrong workspace; simulate retries | Authentic request accepted; invalid requests rejected; ACK timing and retries recorded | P0 if HTTP candidate |
| R1-POC-004 | Desktop, Web, Mobile on actual plan: DM, channel mention, thread reply, controls and report | Actual client captures and trace; readable controls, owner attribution and response | P0 |
| R1-POC-005 | Two projects, mapped channel, unbound DM, private channel and conflicting explicit project; select repo/env | Correct binding or safe ambiguity resolution; cross-project access denied; task confirmation not code grant | P0 |
| R1-POC-006 | Rename/archive/delete/rebind channel/root, remove membership; restart with existing task; history/replies bot-only retrieval | Same task ID, verified rebind, no unauthorized posting, checkpoint independent of Slack history; read limitations documented | P0 |
| R1-POC-007 | Default and explicitly addressed four roles; unmentioned thread replies; inject own/bot message and overlapping events; direct role attempts scope expansion | Correct attribution and single route; no recursion, no implicit scope grant; traceable internal handoff | P0 |
| R1-POC-008 | If multi-app candidate: test separate mentions/DMs, app-to-app event delivery, shared-channel permissions and loop prevention | Actual identity IDs, delivery matrix, bounded loop behavior; otherwise N/A with reason | P2 conditional |
| R1-POC-009 | Approve/reject/revise via Block Kit; choose repo/env; slow handler and unavailable storage | ACK separated from decision; scope digest and actor recorded; denial never dispatches; no unsafe ACK/dispatch on storage failure | P0 |
| R1-POC-010 | Unauthorized actor, modified opaque ID, double click, conflicting decision, stale version, expired/revoked grant, bot approval and forbidden merge attempt | Zero unauthorized effects; atomic unique outcome; execution boundary rejects invalid grant even if Slack UI stale | P0 |
| R1-POC-011 | Additional instruction during run; stop/cancel and offline target; compare stub then actual runtime | Delivered/queued distinction, actual receipt/stop evidence, no false rollback or fallback claim | P0 with R2/R3 |
| R1-POC-012 | Generate synthetic then actual correlated events, switch visibility, delayed update and failure; deliver report/PR | Full domain event history unchanged; monotonic projection; critical approval/blocker visible when transport available; no fake percentage/result | P0 |
| R1-POC-013 | Upload/download test screenshot, Markdown report, denied private file and malformed URL; interrupt each upload step | Actual file ID, thread/share/client view and checksum; no leaked bearer or unapproved share; reconcile incomplete upload | P0 |
| R1-POC-014 | Duplicate/reorder events, crash before/after inbox write/ACK/grant/outbox; inject response loss after side effect | Persistent task/operation IDs; unique grant/dispatch intent, no blind repeat, unknown outcomes explicit; latency trace | P0 |
| R1-POC-015 | Controlled simulated 429 and safe low-volume real quota observations; backlog, concurrent task cards, critical update during saturation | Retry-After honored, bounded queue/backoff, no stale regression or lost critical record; report actual throughput/lag | P0 |
| R1-POC-016 | Inspect intended workspace plan/admin app policy, available slots, history limits and distribution status | Recorded plan/settings and current official terms; verified ordinary bot behavior without assuming paid entitlement | P0 |
| R1-POC-017 | Optional Agent Sessions status/title/stop and Slack Code channel/views; test actual clients/plan | Documented actual availability, events and mappings; no conflation with task/runtime; N/A allowed if not selected | P2 |
| R1-POC-018 | Data classification, redaction, deletion/access policy, untrusted instructions/files, cross-project destination test; terms review | Authorized minimal records, no secret or cross-project leakage; approved data flow and documented retention/disclosure constraints | P0 with R6/R7 |

P0 = necessary MVP risk verification or relevant candidate gating; P2 = optional capability experiment. Conditional transport PoCs may be reduced only with documented A1 rationale and selected alternative; shared failure scenarios still mandatory. Do not intentionally exhaust a real workspace quota or send destructive actions. Simulate high load/retry failures in controlled fixtures. Numerical SLO proposals follow observed data; no invented pass results. A successful Slack-only E3 does not satisfy integrated AC-06/07/11/16 without actual execution evidence.

## 17. Open questions, decision log and research handoff

| ID | Question | Owner stage |
|---|---|---|
| R1-Q-001 | Single app vs multi-app/hybrid and native mention trade-off? | A1, after R4/R5/G1 |
| R1-Q-002 | Socket vs HTTP receiver, hosting location, failover/reconnect model? | R3/R4/A1 |
| R1-Q-003 | Which actual Slack workspace, plan, admin policy and distribution classification? | V1 setup/R7; owner input only when needed |
| R1-Q-004 | Bot-only read/recovery support in selected channels/threads; minimal exact scope list? | V1 |
| R1-Q-005 | Durable inbox/outbox, task binding and event ordering/reconciliation contract? | R6/A1 |
| R1-Q-006 | Which approvals require step-up verification, how to provision and rotate credentials? | R7/A1 |
| R1-Q-007 | Legal/contractual data retention, external model access and deletion rules? | R6/R7 before production |
| R1-Q-008 | Optional Agent Sessions/Slack Code adoption, availability and compatibility with D009? | G1/A1; owner approval for any changed primary mapping |
| R1-Q-009 | Quantitative throughput, lag, uptime, notification and cost budgets? | V1 measurements then owner |
| R1-Q-010 | Exact SDK versions/commits and runtime support including newer APIs? | A1/V1 |

Research conventions and proposed decisions made without explicit case-by-case owner input: E0–E4 and taxonomy; symbolic transport-neutral records; example role grammar; example approval/status UI; priority labels; conservative default exclusion of external shared channels in MVP validation; conventional Slack primitive baseline for comparison; optional rather than mandatory classification of newer agent UX. These are reversible research proposals, not accepted ADRs or new product decisions. No architecture or spending selected. No owner clarification needed to finish R1 documentary scope.

R2 handoff: investigate Codex session/instance identity, structured event coverage and actual usage, mid-run input vs queue, interrupt/cancel/recovery, approval request hooks, evidence and subagents. Slack already has UI inputs for those intents, not proof of their runtime semantics. R3: independent gateway/worker availability, reconnect and environment identity. R4: assess Slack ingress/routing, interactive action and event projection reuse in OpenClaw against CAP/GAP IDs; do not infer coverage from a Slack connector alone. R5: logical role routing, internal handoff, task workflows and grant containment. R6: durable state, binding/rebind, inbox/outbox, retention and recovery. R7: auth, credential lifecycle, data disclosure, budget and external side-effect enforcement. G1 consolidates capability classifications and open gaps before A1.

### Checkpoint recommendation

Recommend owner accept R1 as documentary Research Checkpoint only, with R1-GAP-001–015 and R1-POC-001–018 open, no E3/E4, and permission to advance research to R2 without implementing Slack. R1 scope 1–12 has been addressed; remaining verification is explicitly tracked. AIEW remains runtime/interface independent, human-governed and evidence-driven. No source baseline modified.

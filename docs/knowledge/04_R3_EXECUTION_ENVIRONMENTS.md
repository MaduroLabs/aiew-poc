# AIEW — R3: Local/SSH Execution Environments Research

| Field | Value |
|---|---|
| Version | 1.0 (documentary research + independent inheritance review) |
| Research date | 2026-11-28 (Asia/Bangkok) |
| Author role | Principal Software Architect / Distributed Systems Engineer / Execution Infrastructure Research Lead |
| Baseline | Project Knowledge v1.0; PRD v1.0; P0-D001–048; R1 v1.0; reviewed R2 v1.0 + Section 19 (reconciled in §20) |
| Prior gates | R1/R2 documentary checkpoints accepted per Owner instruction; all existing gaps and PoCs remain open |
| Status | Documentary checkpoint recommended after §20 reconciliation; owner acceptance pending; no technical validation |
| Next stage | R4 — OpenClaw Capability Research, subject to checkpoint recommendation |

> Review note: §§1–19 preserve the original research findings and historical limitations of the rc.1 research run. Section 20 supersedes only the missing-source status, adds binding review qualifications for subsequent research, and records the corrected registry dispositions. No technical gap or PoC is closed by this correction.

## 1. Executive assessment

AIEW can plausibly combine existing local process APIs, standard SSH, OS supervisors and an authenticated outbound control channel without requiring a private network, a custom coding runtime or a particular infrastructure provider. No impossibility of the PRD's bounded local/SSH vertical slice was identified. That is a feasibility assessment, not demonstrated production readiness. Security, active-run recovery and credential eligibility remain gating uncertainties.

The decisive distinction is between **availability of the control plane, availability of the target, survival of a process, persistence of a runtime session, and recovery of a logical task**. None implies another. An always-on receiver can accept work while the selected laptop sleeps; it cannot execute on a sleeping laptop. An SSH channel can carry a full-duplex Codex protocol; it is not a durable execution service. A supervisor can keep a process alive after a controller disconnects; it does not necessarily preserve the application protocol or enforce AIEW's authorization. Codex can recover stored conversation history; it does not establish recovery of a suspended tool call. AIEW must reconcile all of these before deciding the logical task state.

| Question | Documentary finding | Required qualification |
|---|---|---|
| Slack Mobile while Mac sleeps | An independently reachable control plane can accept and persist the request | Actual execution waits for target availability or expressly authorized fallback; no wake guarantee |
| Local and standard SSH execution | Mature process and SSH primitives exist | Actual target, OS, credentials, repo and effective permissions must be verified |
| Interactive remote Codex | Non-PTY SSH exec can carry target-local App Server stdin/stdout and stderr separately | No guarantee of reattaching an existing stdio stream or replaying events; protocol/ownership tests mandatory |
| Remote work survives disconnect | Target-owned service/supervision can decouple lifetime from SSH client | Codex client lifetime, approvals, pipes, session history and process descendants need independent evidence |
| NAT | Worker-initiated authenticated connections can avoid inbound laptop ports | Outbound connectivity, proxy, enrollment, bounded offline authority and reconnect are not automatic |
| Concurrency | Worktrees, clones, read snapshots, locks and OS isolation address different problems | Worktrees share Git metadata and are not a security sandbox; no automatic concurrent write permission |
| Recovery | Durable operation identity + reconciliation + fencing are required | A lease timeout is not proof of death; a stale worker may still have local or external effects |
| Credential lifecycle | SSH, worker identity, Codex auth, SIWC, Git credentials and Slack auth are separate trust boundaries | Native login and SIWC eligibility/terms must be verified; no credential copying or paid fallback by default |
| Production | OS facilities and OSS primitives are reuse candidates | No selected architecture, measured availability, installed version or E3/E4 test |

Research fit: retain direct SSH as a low-complexity transport baseline; evaluate a target-local persistent adapter for disconnect/restart semantics; evaluate outbound workers for NAT; independently compare placement of ingress and coordination. These are complementary layers, not an architecture selection. A simple single-owner deployment remains the intended MVP; a general-purpose distributed cluster is not a required deliverable.

**Checkpoint constraint:** the reviewed `03_R2_CODEX_INTEGRATION.md` including §19 was not exposed in the current Project sources. The accessible Library copy `03_R2_CODEX_INTEGRATION(1).md` is v1.0, 696 lines, ending at §18. Its execution findings and registries are inherited below; the missing addendum is a source-integrity blocker for unconditional R3 documentary acceptance. No new ID is used to replace or close an R2 gap. R3-GAP-001 tracks this issue. All AC-01–20 remain Not Tested.

## 2. Baseline, research method and authority

### 2.1 Input integrity

| Input | Observed identity / provenance |
|---|---|
| `00_PROJECT_KNOWLEDGE.md` | Mounted complete; SHA-256 `d8e272626ff94db33982c036d3330d75d5e976bb52b30bfdb5c6ccece1b042b8` |
| `01_PRODUCT_REQUIREMENTS.md` | Mounted complete; SHA-256 `ee755fd79fb46357f3628f6ee3173b6570def4da9587a3ec8a84e9f04fbf0e21` |
| `02_R1_SLACK_COMMUNICATION.md` | Mounted complete; SHA-256 `23bf8405c614fd23d4fb0c815e05394703304f61c00ed9ec92dff1325c2c4e95` |
| `03_R2_CODEX_INTEGRATION.md` | Requested reviewed artifact with §19; unavailable in current Project mount and title/content searches |
| `03_R2_CODEX_INTEGRATION(1).md` | Library file `file_000000001d2c82118d2d81f34dc5f077`, v1.0, 95,653 bytes per metadata, 696 lines; retrieved text ranges, especially §§1–10,13–18; raw-byte materialization denied, no SHA or §19; some long-range tool output truncated |

The first three fingerprints match R2 §2. The R2 alternative is explicitly pre-addendum, not presumed equivalent to the accepted source. Owner instruction establishes checkpoint status, not the exact missing addendum text. Preserve R1-GAP-001–015 / R1-POC-001–018 and accessible R2-GAP-001–023 / R2-POC-001–024; any additional reviewed records/qualifications are also Open/Pending until reconciled. Do not infer a missing ID from a count or fabricate §19. R3 mappings to R2 are provisional against the accessible version. R3 can be useful independently; a focused delta review is necessary when the accepted R2 is accessible.

All 16 Explicit + 32 Delegated P0 decisions are binding. AP-01–12, PRD M/E scope and contextual authority apply. No architecture, programming language, storage engine, provider, license, spending, credential provisioning or implementation is authorized. A/B/C in Project Knowledge (OpenClaw maximum reuse; OpenClaw plus domain layer; custom lightweight coordinator) remain orthogonal to deployment topology.

### 2.2 Evidence and taxonomy (inherited from R1 §2 and R2 §2)

| Level / kind | Qualification | Boundary |
|---|---|---|
| E0 HYP | Hypothesis, inference, proposed domain contract or unknown | Not actual native capability proof |
| E1 DOC | Authoritative documentation/release note/published protocol | Not installed/runtime behavior |
| E2 SRC | Inspected source/schema/upstream test, with path and observed revision | Not successful execution; E2-branch explicitly mutable |
| E3 EXP | Reproducible isolated experiment, pinned environment and actual trace | Not integrated acceptance |
| E4 ACCEPT | Representative integrated scenario, actual artifacts and negative tests, reviewer | Only observed conditions |

N = Native; C = Configuration; E = Extension; I = Integration; D = Custom domain responsibility (not necessarily custom runtime); L = Limitation; Pending = insufficient evidence. PRD phase E is distinct from taxonomy E; Opt indicates a non-mandatory alternative. Verification statuses Pending/Pass/Fail/Inconclusive/N/A; no pass here. E1/E2 complement one another. E0 applies to proposed AIEW contracts even when their primitives are E1/E2. Stable IDs never recycled. Tables abbreviate references within R3 as EV, CAP, GAP, POC or Q followed by three digits; R1/R2 retain explicit prefix. FR/NFR/AC and D numbers retain original prefixes. All gaps Open, all PoCs Pending.

### 2.3 Source and reproducibility boundaries

Official protocols, OS/kernel docs, public upstream source/test snippets and release records were consulted (registry §13). Access date is research date; indexed snapshots may differ. Version anchors include RFC 4253/4254 (2006), OpenSSH 10.6p2 (official homepage dated Nov 5, 2026; not selected), OpenBSD `channel-timeout.sh` revision 1.3 dated July 21 2026, systemd 258 and 262 documentation snapshots (different versions, not one verified install), AsyncSSH 2.24.1 docs, Paramiko 3.5 docs, Supervisor 4.3.0 docs, Git status docs updated in 2.53.0, a tmux wiki revision and Linux kernel documentation commit in §13. No exact installed Codex binary, current stable Codex revision, OS/kernel, host entitlement or SSH server policy was obtained. R2's Codex version discrepancies remain unresolved. No exhaustive source or security audit; some source pages returned only indexed excerpts. No SSH/login, installation, command execution on target, real network fault injection, Git mutation or benchmark; zero E3/E4. Research output file creation is the only write.

V1 must capture OS/version/architecture/kernel, binary paths/hash/build, SSH client/server versions and effective configuration, package locks, supervisor version/user/service settings, transport capability record, Codex schema/config/auth mode, repository baseline, fixture checksums, grant/generation, timestamps/clock offsets, fault injection, redacted raw evidence and cleanup. Repeat after relevant changes. No invented SLOs, default resource quota, hard cost guarantee or retention period.

## 3. Execution placement and topology candidates (scope 1, 6–7, 26)

### 3.1 Logical responsibilities (not process topology)

```text
Slack Desktop/Web/Mobile
       ↕ Slack platform / R1 adapter
Ingress + identity verification + projection
       ↕ durable authenticated command and event intents
Coordination: task lifecycle, grants, target registry, scheduling, evidence
       ↕ execution contract (direct local / standard SSH / worker-initiated channel)
Target boundary: preflight, operation journal, supervisor, workspace isolation
       ↕ local structured adapter and controlled tools
Codex runtime → shell/test processes → filesystem / Git / provider
```

A gateway is a communication ingress/egress adapter; an orchestrator is logical authority over task coordination; a worker is a target-side execution authority within grants; a supervisor owns OS process lifecycle. They may be co-located or separated. R1 Socket Mode is itself an outbound connection to Slack, not the same connection as an execution worker. R2 App Server is a runtime protocol, not the central coordinator. Keep task, agent, environment, attempt and process identities separate. Separate read and execution authorities where feasible. A remote controller cannot assume a path on its own filesystem corresponds to target-local paths.

### 3.2 Four candidate topologies

| Criterion | T1 Local gateway + local + direct SSH | T2 Always-on remote gateway + remote execution + outbound local workers | T3 Distributed workers + central coordination | T4 Hybrid: independently reachable coordination + selective SSH and outbound/persistent workers |
|---|---|---|---|---|
| Placement | Owner workstation owns receiver/coordinator | Remote host(s) own receiver/coordinator; local workers dial out | Central durable control service, heterogeneous workers | Small control plane; per-target transport selected by capability |
| Slack while laptop asleep | No reliable new intake if laptop is sole receiver | Intake plausible while control plane available | Same, central availability required | Same when independently available |
| Local target asleep | Unavailable | Unavailable; retained request can wait | Unavailable | Unavailable |
| Reach standard SSH target | Workstation must reach it | Remote gateway must reach it (routing/egress verified) | Worker may run directly on target or use authorized connector | Direct SSH where reachable, target agent where justified |
| NAT local target | Local co-location avoids inbound | Outbound worker avoids inbound NAT mapping | Same, assuming outbound allowed | Same; optional worker by target |
| Process survival | Direct child/SSH not guaranteed | Depends on target supervisor, not hosting | Same | Same; explicit support tiers |
| Coordination restart | Persist locally; process may outlive UI, host failure risk | Persist remotely; reconcile independent targets | Central journal and worker inventory | Same; mixed adapter semantics increase complexity |
| Trust boundary | Local user account can be over-privileged; SSH keys on laptop | Remote gateway compromise risk, worker credentials target-scoped | Enrollment, tenancy and revocation surface broadens | Multiple transport trust models; least privilege per adapter |
| Failure domains | Laptop outage couples Slack and scheduling | Gateway outage independent of laptop; can share host with remote worker | Central outage plus worker/network partitions | Mixed, possibly same host; no implied HA |
| Operational burden | Low deployment count; fragile mobile availability | Moderate: service plus worker provisioning | High: scheduling, networking, fleet updates/observability | Moderate to high depending on number of adapters |
| Portability | Local macOS/Linux and SSH straightforward in principle | Outbound worker needs OS packaging and auth | Strong abstraction, expensive validation matrix | Incremental portability; contract consistency necessary |
| Cost drivers | Existing machine/power, remote target, downtime | Always-on host, target, egress, logs/storage | Additional central compute and worker infrastructure | Always-on minimum + selected per-target cost |
| MVP fit | Good baseline experiment; cannot alone satisfy reliable mobile intake while sole gateway sleeps | Strong comparative fit for stated mobile/NAT case, subject to auth, availability and cost | Overbroad if interpreted as cluster; simple two-worker coordination still plausible | Strong comparative fit if adapter complexity justified; must not create two authorities per attempt |

There is no guarantee of constant availability for any topology. T2/T4 need not purchase a new machine: an owner-authorized existing always-on target might host the control plane, but whether InstaBox supports that, costs, persistence, egress or tenancy is unverified. A single remote gateway remains a single failure domain; do not conflate separate processes with HA. T3 is a logical model, not permission to add cluster scheduling to MVP (P0-D047). Local-only operation may be useful as a supported mode, provided the product reports reduced availability. If owner requires new mobile requests while the sole local gateway sleeps, T1 alone is insufficient; an independent awake intake is a necessary condition, not a provider choice.

### 3.3 Availability matrix and reachability

| Controller | Selected target | Allowed status/behavior |
|---|---|---|
| Reachable | Awake, preflight pass | Can accept then dispatch within grant/budget |
| Reachable | Asleep/offline/unreachable | Accept task/intent durably, wait/block; no successful dispatch or silent fallback |
| Unreachable | Target awake and run exists | May continue under previously granted bounded policy; central status stale; target watchdog/approval fail closed |
| Unreachable | Target asleep | Cannot promise progress; recover only after availability and reconciliation |
| Recovered | Target reports stale worker/generation | Quarantine old events/authority, reconcile effects; not automatically run duplicate |

Mac sleep/wake settings, Power Nap and Wake for network access are OS/power/network-dependent, not a reliable general remote execution service [S12]. An awake machine behind NAT may connect outbound; sleep, lid closure, reboot, corporate proxy, TLS inspection, DNS or egress denial can still prevent communication. Never recommend bypass of workplace network policy; authorized proxy configuration is a separate test case. No automatic wake-on-LAN, reverse tunnel, port opening, VPN, Tailscale or power-policy change assumed.

## 4. Local process execution and ownership (scope 2, 10–11)

### 4.1 Launch contract

A target-local process launcher should accept a typed operation, not arbitrary shell command from Slack/model. Proposed preconditions: verified target and worker identity; canonical workspace binding and expected repo/branch; effective grant/policy/config hashes; admitted budget/concurrency; pinned binary path and version; minimal sanitized environment; approved stdin strategy, stdout/stderr pipes, working directory, noninteractive auth and output bounds. Spawn via executable + argv where available. On Unix, process APIs create child processes, pipes, process groups/sessions, wait status and signals [S07]. Record the actual launch metadata before reporting started. Do not inherit arbitrary environment or ambient Git/Codex credentials from desktop shells. Shell is a permitted workload tool only inside verified scope, not a general remote transport escape hatch.

Read stdout and stderr concurrently, avoid pipe buffer deadlock, bound line size, memory and output rates, support EOF/half-close semantics and capture truncation explicitly. A child may wait for interactive input forever; prevent implicit TTY/password prompts and define deadline. Use structured events and actual process observations separately. A shell wrapper may exit earlier than children; an exit code is a fact about that process, not proof that tests ran correctly, repo is clean, or external side effects ceased. A process can exit 0 with a skipped test or incomplete log.

### 4.2 Ownership and cleanup

```text
ProcessRef (proposal): environment_id, machine_boot_epoch, supervisor_id,
                      supervisor_unit_or_job_id, attempt_id, generation,
                      pid?, process_start_identity?, local_handle_ref?
```

PID reuse makes a stored integer unsafe as a durable kill key. Linux pidfds can refer to a process instance and allow wait/poll/signaling where kernel support permits; the handle itself is not transferable across reboot/controller crash by storing its number [S08]. `/proc/<pid>/stat` start time plus boot identity is useful corroboration, not an unforgeable cross-host token. On macOS, use process handles/supervisor identity and start identity from supported APIs; no Linux pidfd assumed. On Windows, use process handles and Job Object membership, not a Unix PGID [S19]. Exact supported APIs and race-free attach after supervisor restart are PoC-required.

Process groups are useful for ordinary descendants, but children can create a new group/session, daemonize, delegate to an existing service or launch container/remote work. A group kill does not prove containment; an orphan may continue while reparented. Distinguish process termination, zombie reaping, descendant cleanup, external service cleanup and irreversible external side effects. Never signal an unrelated reused PID or kill broad user process trees. Do not kill external services indiscriminately. A process owner needs verifiable scope; otherwise report unknown and quarantine.

Candidate stop ladder (E0): record interrupt/cancel intent and prohibit further dispatch; deliver runtime interrupt if supported and observed live; wait a bounded configured grace period; terminate owned process group/service/job; escalate to verified supervisor kill for remaining owned descendants if authorized; inspect membership and exit/effect evidence; retain final status. Use separate kill deadlines and wall time budget; no automatic retry after uncertain cleanup. If control plane cannot reach the target, do not fake a successful stop. A preinstalled local deadline can reduce exposure only if it actually applies to all relevant processes; it cannot undo earlier effects.

### 4.3 Supervision comparison

| Mechanism | Reusable behavior | Failure/limits | Portability / fit |
|---|---|---|---|
| Direct subprocess | Child handle, pipes, wait, process group | Parent failure/disconnect may break pipes; no durable identity/restart recovery by itself | macOS/Linux, Windows different APIs; low complexity batch baseline |
| POSIX session/group | Group signaling; independent session possible | Detached children can escape, no hard resource isolation | Unix; insufficient alone |
| Linux systemd transient service | Manager-owned unit, logs, cgroup membership, stop policy; system/user variants | Host reboot kills active processes; user manager/lingering and permissions vary; no live stdio reattach by default | Linux strong candidate; verify installed version and delegated cgroup controllers |
| Linux cgroup v2 | Tree resource accounting/limits, descendant membership and cgroup.kill where supported | Need privilege/delegation, prevent migration/escape, no task semantics | Linux only; complementary to supervisor |
| macOS launchd / SMAppService | Background agent/daemon lifecycle separate from GUI; user/system contexts | User logout, permissions, background item disablement, sleep and descendant escape tests; no Linux cgroup parity | Native macOS worker lifecycle candidate |
| Supervisor 4.3 | Long-lived process manager, stopasgroup/killasgroup, logging | Group cleanup limitations; autorestart may duplicate mutations; installation and user permissions | Unix candidate; simpler cross-host control, not domain recovery |
| tmux | Terminal sessions persist across detach while server lives | Terminal multiplexing not structured protocol, no durable grants or child containment | Debug/manual fallback, not primary App Server transport |
| nohup/setsid | Can decouple selected signal/session handling | No reliable lifecycle ownership, log rotation, approval bridge or reconnect | Diagnostic/batch candidate only; not sufficient for MVP managed control |
| Windows Job Objects / service | Process grouping, limits and kill-on-last-handle-close when configured | Breakaway, nested jobs, service/session permissions and descendants differ | Compatibility research only; no Windows acceptance claim |

Linux systemd service mode can run asynchronously under the manager; do not confuse `--scope`, `--pipe` or `--pty` semantics with persistence. User lingering can allow a service manager to exist beyond logout, subject to setup and policy [S09–10]. It does not wake a sleeping machine. Disable blind autorestart of mutation-bearing commands; restarting a worker process may be appropriate only when it reconciles durable intents before starting new runs. Use target supervisor unit names unique per attempt/generation; correlate invocation/start identity, not merely unit name. A supervisor's retained logs are evidence candidates subject to rotation and permission, not the sole task ledger.

## 5. Standard SSH execution and transport alternatives (scope 3–5)

### 5.1 Protocol facts and security

SSH transport/auth and connection channels are separate layers. RFC 4254 defines session channels, exec requests, data/extended data, flow control, EOF/close, optional signals and exit notifications [S01–02]. The exec request carries a command string, not a structured argv array; a typical server invokes a shell. Consequently even an argv-safe local `ssh` invocation does not make an interpolated remote command safe. Use a narrowly configured launcher/forced command or fixed command plus structured stdin; validate typed parameters on target, no arbitrary shell text, no unchecked remote path concatenation. The server may reject environment requests and may not send an exit status before network failure. A locally observed SSH exit code 255 is not a proof of remote process death or whether an effect occurred. Distinguish handshake/auth rejection before a launch from lost responses after an exec request.

Candidate configuration controls (not deployment commands): known host key or trusted host CA enrolled out-of-band; strict host verification on every new connection; explicit user, host alias, identity, dedicated known_hosts; `BatchMode` for unattended operation; no agent/X11 forwarding or unnecessary port forwarding; explicit non-PTY (`-T`/RequestTTY=no); bounded ConnectTimeout/ServerAliveInterval/ServerAliveCountMax; control socket in owner-only directory; server account without root/admin, optional restricted authorized key/forced command and minimal forwarding permissions. `StrictHostKeyChecking=no` or accepting a changed key automatically is unacceptable. Keyscan alone is discovery, not trust. A changed host fingerprint/host certificate/worker identity must block execution pending verified reenrollment. Never let model/repository content set SSH config, ProxyCommand, local command, target hostname or credential path. User-owned proxy/jump-host settings may be supported with explicit validation; no mandatory overlay network. [S03–05]

SSH key authentication proves a client credential; host key proves possession of expected server key, not correctness of checkout, machine boot epoch, worker role or human authorization. Separate transport auth from grant. Private keys stay on their originating trusted controller/agent service where possible; avoid forwarding the owner's general SSH agent into arbitrary coding processes. Noninteractive key unlocking must be owner-authorized and not scrape passwords from Slack. Host/account revocation can block new sessions, but may not immediately stop established channels or existing processes; reconcile and explicitly close/revoke target authority.

### 5.2 Client implementations and connections

| Candidate | Native features / integration | Operational/security cost | MVP suitability |
|---|---|---|---|
| OpenSSH subprocess | Installed client, host config/key support, pipes, exit status, SFTP, optional multiplexing | Remote shell string, client-version differences, secure config/pipe management; process lifetime still separate | Strong baseline where supported; no stack choice |
| AsyncSSH | Async channels, create_process, known_hosts, SFTP | Package/runtime dependency, verify supported auth/algorithms, host key callback, cancellation | Candidate for structured concurrent adapter, language-neutral comparison |
| Paramiko | SSHClient/Transport, non-PTY exec streams, explicit RejectPolicy, SFTP | Thread/blocking integration, stream drainage, explicit close and host policy; test supported features | Candidate for low-volume structured control |
| libssh2 bindings | Lower-level SSH session/channel and known-host APIs | More lifecycle/config/FFI responsibility; security updates and bindings compatibility | Candidate if language/platform fit warrants; not selected |
| OpenSSH ControlMaster / ControlPersist | Reuse authenticated connection across multiple new channels | Shared failure domain, control socket privilege, host/policy rotation, multiplex limits and isolation | Optional optimization after correctness; do not mistake for session persistence |

Sources [S03–06]. All libraries must validate expected keys; disabling AsyncSSH known_hosts verification or Paramiko auto-adding an unknown key is not equivalent to strict enrolled trust. Key APIs and algorithms depend on installed build; pin and test. Persistent master can reduce setup latency; measure handshakes, channels, queue pressure and keepalive failure. Closing a channel or expiring an idle master is not a reliable target-wide stop. Reconnecting creates a new SSH transport/channel, not a resurrection of the old App Server stdin. Upstream OpenSSH test `regress/channel-timeout.sh` revision 1.3 exercises command timeout including multiplexed commands, asserting SSH result codes; it does not assert complete descendant cleanup [S06].

### 5.3 Structured Codex App Server over SSH

Inherited R2 §3.2: App Server uses newline-framed bidirectional JSON-RPC-style stdio, handshake and connection-scoped requests/responses, server-originated requests, notifications and separate diagnostic stderr. A non-PTY SSH session can preserve these logical byte streams. Candidate data path:

```text
Coordinator-side AS client → SSH channel stdin → target-local fixed launcher
  → codex app-server stdio → target runtime
  ← protocol stdout (NDJSON) and separate diagnostic stderr ←
```

No terminal UI scraping; no PTY; reject login/profile/banner text on stdout, validate framing, encoding and message size, continuously drain both channels; use bounded priority control path so logs do not starve approvals. Validate remote executable path/version/schema and initialize before start. R2's generated-schema/version procedure must run on exact target binary. `cwd` is target-local, not controller path. Optional input file references must refer to staged target files with verified hashes; no implicit upload. Bind `(attempt_id, environment_id, runtime_epoch, connection_epoch, thread_id, turn_id, request_id)`; RPC request IDs are not durable operation IDs. A successful handshake proves protocol reachability, not scope or runtime outcome.

If the connection dies, stderr/exit may be absent and the runtime may terminate, continue blocked on I/O or continue with a tool/child. Direct stdio cannot be assumed reattachable. Do not pipe a new `codex app-server` command and pretend it is the original process. Use independent target supervisor inventory or explicit runtime/session read/resume, after stopping/reconciling prior attempt. The R2 experimental TCP WebSocket transport and daemon/proxy are not approved stable remote endpoints; avoid exposing raw listener; R2-GAP-002/004/009/021 remain open. Python SDK documented local App Server wrappers and TypeScript SDK batch CLI remain separate adapter options. No claim SDK has built-in remote SSH mode.

### 5.4 Remote execution mechanisms — layered comparison

| Mechanism | Structured interactive control | Disconnect survival / recovery | Security boundary | Complexity/cost | Comparative MVP use |
|---|---|---|---|---|---|
| M1 Direct SSH exec finite command/CLI batch | stdout/stderr, exit; CLI JSONL possible, no general live steering/approval channel | Unknown after disconnect; must independently reconcile | SSH account + target policy; raw shell dangerous | Low | Read-only probes, controlled batch; not full interactive substitute |
| M2 App Server stdio over SSH | Full-duplex runtime contract plausible | Direct channel fragile; no arbitrary attach/replay guarantee | Authenticated SSH + narrow launcher + runtime scope | Low/moderate | Strong interactive transport baseline for AC-07; failure tests essential |
| M3 Target-local persistent adapter | Adapter keeps App Server pipes/live request ownership | Target can survive controller disconnect; local journal bridges event gaps, runtime failure distinct | Local restricted IPC + OS supervisor + grant checks | Moderate packaging/state | Strong candidate for recovery; no requirement to implement custom Codex harness |
| M4 Outbound execution worker | Typed control/events over authenticated outbound connection, local adapter | Reconnect/inventory, local journal/watchdog; host sleep still stops availability | Enrollment, target-bound credentials, command schema, replay/fencing | Moderate/high | NAT/local reachability and mobile intake case; optional where direct local/SSH sufficient |
| M5 OSS supervisor/runner/scheduler | Varies; typically job lifecycle, not Codex RPC | Can manage process/job survival/retry; no task recovery guarantee | Varies (service identity, container, job token) | Low to high | Reuse suitable primitives beneath/around M1–M4, not automatic replacement |

M1/M2 are launch/transport; M3 owns target runtime lifetime; M4 solves connection direction and remote enrollment; M5 supplies reusable lifecycle infrastructure. E.g. SSH can call a persistent adapter without needing a public worker listener; an outbound worker can invoke the same target-local adapter. One authority per active attempt, not concurrent direct SSH + worker launches for same operation. Retain distinct control semantics by negotiated capability. A failed interactive capability may block a workflow, not automatically justify downgrading to batch.

## 6. Target-local adapter and NAT/outbound worker (scope 6–7, 12, 25)

### 6.1 Target-side durable ownership hypothesis

A persistent adapter may own runtime pipes, correlation, pending approvals, bounded journal and process supervisor independently of upstream connection. It should expose typed operations: inspect capability, verify binding, launch/adopt operation, observe, deliver instruction, interrupt/cancel, deliver validated approval, collect artifact, reconcile. AIEW domain coordinator owns task transitions and grant issuance. Target adapter owns enforcement and observed execution evidence, not authority to expand scope. If target process survives but adapter dies, a durable journal alone cannot recreate lost stdio descriptors; evaluate supported runtime attach or supervised termination and explicit session resume/replacement. If journal fails or disk is full, reject new side effects; fail closed for new approvals, stop or quarantine owned run per effective policy. Do not imply persistent adapter automatically supplies E3 recovery.

Candidate IPC on target: restricted Unix socket/loopback or service command under designated user, Windows named pipe later. Use socket ownership/permissions and peer identity where supported, no raw privileged RPC exposure; validate caller, attempt generation and scope again. Host admin is trusted with control over target; compromised host is outside strong evidence authenticity absent separate attestation. No requirement to install persistent component on every SSH host: direct bounded mode can remain if its supported failure contract meets selected task needs.

### 6.2 Outbound worker architecture

```text
Worker enrollment (owner-approved target + unique credential)
  → outbound TLS connection or bounded polling to reachable coordinator
  → authenticate both ends, report worker/environment/boot epoch, version, capabilities
  → reconcile outstanding attempts and desired stop/revoke intents
  → receive typed bounded operation, persist receipt, revalidate grant + binding
  → start locally, report journal events and acknowledgments
  → reconnect with cursor/inventory, deduplicate commands, verify current authority
```

Outbound HTTPS long polling or authenticated WebSocket, optionally a durable message broker are candidates; not selected protocol. TLS with verified server identity, per-worker scoped credential (mTLS or equivalent authenticated token), enrollment nonce/expiry, rotating/revocable identity, replay-resistant operation envelope, strict schema and per-target allowlist. No inbound laptop port is required in this pattern, but reachable coordination endpoint is required. Do not expose general reverse shell or raw command API. NAT doesn't solve corporate policy, proxies, captive portal, blocked egress or sleep. GitHub self-hosted runners demonstrate the outbound job-pull pattern and ephemeral runner guidance [S13]; they do not establish AIEW interactive controls or isolation.

Heartbeat is observation, not lease ownership proof. Record last contact, boot/worker epoch, supervisor reachability, runtime/provider readiness, current auth, capacity, version and separate journal cursor. Heartbeat expiry => suspect/unreachable, not dead; use bounded backoff/jitter and configurable thresholds measured in PoC. Clock uncertainty, suspend/resume and reboot must not create a longer offline grant. Define wall clock absolute expiry and suitable local monotonic watchdog with tested suspend semantics; on wake treat authority as stale until reconciliation. Do not conflate TCP keepalive, SSH liveness, worker heartbeat, supervisor status or application health.

Offline policy research proposal: new mutation-bearing work and privilege escalation require current effective authority; fail closed when unable to revalidate. Already running bounded work may continue only under explicitly approved offline-safe policy with enforced expiry and no unmediated external effects, or stop at safe checkpoint. If an adapter cannot enforce this, use a conservative stop/block policy, not an invented guarantee of remote revocation. Read-only status collection cannot expand scope. Approval-required operations cannot proceed on cached consent merely because Slack is unavailable. Stop/revoke messages prioritized; their receipt is not actual termination proof. Central durable queue must have admission/TTL and clear user-visible waiting status, and not reassign an unavailable target without authorization. No implicit automatic failover.

## 7. Environment Registry and workspace binding (scope 8–9, 18)

### 7.1 Logical registry contract (E0)

```text
EnvironmentRef = environment_id, owner/workspace, label, kind(local/ssh/worker),
                 enrollment_identity, allowed transports, trust record/version,
                 target account, platform/arch, config version, lifecycle state
CapabilityObservation = environment_id, worker_epoch, boot_epoch?, observed_at,
                        expires_at, version/arch/runtime schema, auth readiness,
                        supervisor capabilities, isolation modes, resources,
                        supported control/approval/artifact operations, source
RepoBinding = project_id, repository_id, environment_id, canonical_workspace_path,
              expected_provider_repo_id or verified remote identity,
              allowed fetch/push remotes and refs, workspace_kind, binding_version
AttemptBinding = task_id, attempt_id, generation, repo_binding_versions,
                 expected branch/HEAD, dirty baseline/checkpoint, grant/policy/config digest,
                 supervisor/worker identity, runtime identity, deadline/budget
```

No secrets in registry records; credential references resolve only at trusted boundary. Environment default per project, explicit per-task override and repository subset per FR-02/08. Repository-free tasks can bind to a separate approved empty workspace; no implied access to current shell cwd. Enrollment and alias update require verified ownership; label, host/IP, path and machine-id alone are not stable authority. SSH host key rotation/VM image clone/worker credential rotation can require rebind; preserve historical mappings. Capability discovery is target-local and versioned; expose only safe metadata. Unknown capability is not supported. Discovery commands themselves need read grant and must not run untrusted project scripts or mutate trust/config. Use separate health dimensions: connectivity, identity, runtime, auth, workspace, supervisor, storage, capacity. A reachable SSH daemon with missing Codex is not ready. A valid runtime with wrong repo is not dispatchable. Unreachable does not mean permanently unavailable.

### 7.2 Binding verification before launch, resume and sensitive operations

1. Authenticate target transport and worker enrollment; compare expected identity and approved account. Capture boot/session identity and version; do not accept changed target silently.
2. Resolve target-local canonical path, filesystem case/Unicode/symlink behavior and mount boundaries. Compare approved root; path string prefix is not a containment check. Avoid time-of-check/time-of-use race by using descriptor-based access and OS-enforced roots when supported; symlink/hardlink and mount swaps are independent tests. Do not depend on `realpath` alone for security.
3. Inspect Git root and common dir via `git rev-parse` (e.g. `--show-toplevel`, `--git-dir`, `--git-common-dir`); validate worktree metadata, submodules, alternates and GIT_* environment override. Use controlled invocation without optional lock writes where supported for probes, avoid untrusted config/hooks/external filters, verify no implicit mutation. Record whether repo is bare/detached/unborn and branch expectation.
4. Compare actual fetch and push URL (including URL rewrite/pushurl and provider identity) to registered repo. Normalize approved forms (SSH/HTTPS) only via explicit equivalence; do not infer equivalence from basename. A trusted provider repo ID is stronger where available, with approved alias/move history. No unsolicited network request to discovered untrusted remote. Credentialed lookup only after allowlist.
5. Inspect HEAD/branch/ref, upstream, staged/unstaged/untracked and relevant ignored files, in-progress merge/rebase/cherry-pick and submodule state. `git status --porcelain=v2 -z` is machine-oriented but does not prove absence of all ignored files, external processes or changes during inspection. Separate dependency/cache/toolchain state. Record checkpoint digest and evidence timestamp; recheck just before mutation.
6. Confirm required capabilities, grant scope/action/target/version, resource/credential readiness, isolation, locks and operation generation. On mismatch reject with reason, no automatic checkout/reset/clone/sync or privilege broadening.

Sources [S14–15]; exact command flags are PoC candidates, not instructions to mutate an actual repo. A workspace binding is a reference, not a filesystem permission. A target-side worker and OS policy must enforce read/write/network/credential access even after preflight. Wrong remote/branch at correct path is a distinct integrity failure. Root checks must include non-repo fixtures and linked worktrees. Repository membership in a project never grants task access to all repos. FR-08.1–5 require binding and explicit fallback approval.

## 8. Failure semantics, durable operation identity and recovery (scope 11–15)

### 8.1 Independent state dimensions (not formal PRD state machine)

| Dimension | Example states/observations | Authority |
|---|---|---|
| Logical task | Proposed, Ready, Running, In Review, Completed, Waiting for Approval, Blocked, Paused, Failed, Cancelled | Domain workflow; reconcile evidence; PRD formal transitions R5/R6 |
| Desired action | Continue, pause requested, interrupt requested, cancel/revoke requested | Durable authorized intent |
| Connectivity | Connected, suspect, unreachable, restored | Transport and heartbeat observations |
| Operation | Prepared, sent, receipt recorded, start observed, unknown effect, reconciled | Durable intent + worker/external evidence |
| Runtime | Loaded/active, terminal, unavailable, unknown | Verified runtime protocol/version |
| OS process/container | Owned running, exited, descendants present, absent observed, unknown | Target supervisor/OS observation |
| Grant | Pending, active, rejected, expired, revoked, stale | Effective policy/owner decision; execution recheck |
| Repository | Verified baseline, modified, mismatch, unknown | Target and Git/provider evidence |
| Evidence | Confirmed, incomplete, stale, contradictory, unavailable | Provenance and actual observations |

These are orthogonal. Cancelled may require explicit restart semantics; while stop outcome is unknown, represent cancellation desired plus blocked/uncertain execution, never imply no live work. Slack should show last confirmed observation and time, reason and next safe action. No fabricated progress percentage. Distinguish communication outage from worker outage; a Slack update failure cannot change task completion. R1-GAP-008/009/011 remain open.

### 8.2 Durable identity and command protocol (E0)

```text
OperationIntent = operation_id, task_id, attempt_id, generation,
                  operation_kind, canonical payload digest, target binding,
                  grant/policy version, deadline, preconditions, desired state
Receipt = operation_id, payload digest, worker_id/epoch, generation,
          received_at, durable_local_state, response/evidence_ref?
EffectObservation = operation_id, generation, source/runtime/process IDs,
                    observed_at, result class, evidence refs, uncertainty
```

Allocate stable operation ID before dispatch. Retry of same ID + same payload is a query/retry of the same intent, not a new launch. Same ID with different digest is a conflict. New intentional attempt gets new ID/generation after reconciliation. At target: authenticate envelope, verify authority, durably record unique intent/receipt before spawn, preflight/lock, launch uniquely named supervisor unit, persist observed unit/handle/runtime identity and actual effect. At coordinator: record intent atomically with task revision (implementation to R6); distinguish send, receipt, start and terminal observations; dedup based on semantic IDs, not only message/RPC IDs. Crash after spawn but before recording creates unknown outcome even with a durable receipt. Reconcile by supervisor unit/attempt marker, runtime and workspace; absent/incomplete journal is not proof of no spawn. Design for at-least-once delivery with idempotent domain transitions, not exactly-once real-world side effects. Broker ack ≠ execution success. JetStream at-least-once primitives illustrate redelivery [S24], not a chosen storage/broker.

### 8.3 Leases and fencing: why lease expiry is insufficient

A coordinator may issue an exclusive per-attempt/per-workspace ownership epoch and bounded lease, renewed by authenticated worker. Use a monotonically increasing fencing generation assigned atomically by the coordination authority; persist high-water generation at every protected operation sink. A valid lease is a scheduling permission, not proof of old process death. After partition, worker A can continue despite coordinator's lease expiry, while worker B gets generation 2. Merely rejecting A's later events cannot stop A modifying a shared worktree, pushing a remote ref or calling a provider. A fence works only where the resource enforces it; standard filesystem writes and arbitrary shell commands generally do not understand an AIEW generation. External Git operations need expected-ref conditions/broker enforcement, separate credentials and remote policy; do not assume Git provider understands AIEW lease. Stop/revoke old credential may prevent later new API actions, not reverse existing actions or stop an already authorized command.

Safe failover options: (a) no replacement writer until positive proof of old writer stopped or isolated; (b) physically separate workspace and no overlapping external mutation rights, with explicit new environment authorization and verified checkpoint; (c) verified fence at all effect boundaries (research, likely narrower than arbitrary shell). For MVP use conservative block if overlap cannot be excluded; this is a proposed safety rule, not selected scheduler implementation. No automatic dirty-tree transfer. Lease expiry during sleep or clock jump must deny new side effects; worker watchdog must be tested at local enforcement point. Central split-brain is also possible; coordination authority must provide atomic ownership decisions, not two independent coordinators without shared fencing. R6 evaluates consistency/availability tradeoffs and durable transitions. Nomad's disconnect/replacement behavior illustrates potentially overlapping allocations and clock issues [S25].

### 8.4 Recovery protocol by failure domain

| Failure | What can survive | Safe action |
|---|---|---|
| Slack/ingress disconnect | Coordinator, target and runtime | Preserve durable records; report degraded projection, reconcile R1 delivery; no automatic rerun |
| Controller restart | Independent adapter/supervisor/runtime and target journal | Load pending intents/grants, inhibit dispatch, authenticate target, reconcile live inventory, reconcile stale approval, adopt verified same attempt or block |
| Worker connection loss | Target adapter/runtime may continue | Mark observation stale/unknown; bounded offline policy; on reconnect inventory and event cursor reconcile before dispatch |
| Worker crash, supervisor survives | Runtime/process may survive, old pipes may be gone | Verify unit identity; attach only via supported protocol; otherwise stop owned process/reconcile and resume stored history or replace |
| Runtime crash, worker alive | Worker journal, files, descendants, external effects | Record actual exit, collect evidence, cleanup owned descendants, reconcile repo/external effects, checkpoint then new attempt/session |
| Target reboot | Disk data may survive; ordinary process state lost; boot epoch changes | Reenroll/reverify boot identity and unit state; no stale PID or approval reuse; recover history/checkpoint if intact |
| Target unavailable indefinitely | Durable central task/intent, maybe remote effects | Keep blocked; no cross-target writer without explicit safe authorization; report unresolved effects |
| Journal/storage corruption/full | Some processes and external effects may remain | Stop new dispatch, quarantine and recover durable backups/observations; no fabricated replay |

### 8.5 Resume, pause and approval across interruption

R2 distinguishes App Server turn interrupt and thread resume from CLI abort and stored history. Process survival = OS process still active; session persistence = runtime history/state records readable; logical recovery = AIEW can reconstruct task with approved context, verified repo and safe effects. A surviving process may be protocol-inaccessible; readable history may exist after all processes are dead. No documented exact in-flight tool/stack migration. `SIGSTOP`/freeze is not domain pause and may hold locks, sockets or half-completed external effects; not default. Pause at safe checkpoint or interrupt then stop new work, reconcile children and record evidence. Resume revalidates grant and target; same task ID can have new attempt/runtime session. Reapply approved model/permission/config context (R2 §5); do not use last-session shortcut across projects or copy CODEX_HOME.

For runtime approval, retain original `(runtime_epoch, connection/session_epoch, thread, turn, request_id)` plus AIEW approval ID/version/expiry/scope. While coordinator link is down, target adapter may hold request only within verified bounded deadline; cannot auto-approve. On reconnect, verify request still live and unchanged; if expired/replaced/uncertain, deny or invalidate and require fresh request. A stale Slack click or repeated RPC ID in a new process is not authority. If response sent but acknowledgment lost, do not replay; check runtime state and effects. Some runtime actions never ask for approval, so pre-dispatch and target boundary enforcement remains required. A fully disconnected direct SSH stream may be unrecoverable for that request. R2-GAP-009 and R1-GAP-007/011 remain gating.

### 8.6 External mutation reconciliation

Distinguish definitive pre-effect rejection (safe retry only within budget), acknowledged effect, known no-effect, and unknown effect. Never use generic retry for timeout-after-send. For Git push: compare expected commit/ref with actual allowed remote via authenticated read; consider someone else updated it concurrently; do not force push/reset. For PR creation: search approved repository/base/head/operation marker where supported and inspect actual PR; if ambiguous, block. For dependency install, test side effect or deployment, use action-specific evidence; deployments/publication require approval and are not autonomous MVP. A provider response can be lost after success; local log absence isn't proof. Completion criterion remains task-specific validated outcome, not process exit or model summary. If evidence cannot be reconstructed, mark incomplete/unknown and escalate.

## 9. Concurrent workloads, workspace isolation and environment switching (scope 16–18)

### 9.1 Concurrency admission

Conflict domains are not identical: working directory/index; common Git metadata/refs; remote repository/ref/PR; shared build cache/package store; host CPU/memory/disk/GPU/ports; provider account quota; credentials and artifact destinations. A lock on one path cannot serialize writes to an alias, linked worktree or same remote branch on another host. Use stable binding IDs and canonical resource identities. Multi-repo tasks should acquire intended locks in deterministic order or all-or-none admission, release only after effects reconciled; reject unauthorized additions. Read-only means enforcement against writes (including Git index refresh, build/test/cache writes), not agent declaration. A reader of a mutable tree has no consistent snapshot; reviewers should inspect a pinned commit/diff or independently isolated snapshot. Read against live mutation only when explicitly allowed and inconsistency reported.

| Isolation approach | Concurrent write integrity | Security boundary | Cost / caveats |
|---|---|---|---|
| Serialize writes in existing checkout | No overlapping managed writer if all participants obey lock | None by itself | Lowest disk/setup; dirty owner changes and human processes still interfere |
| Git linked worktree per attempt/branch | Separate working tree/index/HEAD, branch checkout protections | None; shared objects, refs, config and common Git directory | Low incremental disk, fast creation; common metadata/ref mutation conflict, explicit cleanup |
| Independent clone | Separate Git metadata and files, if no alternates/hardlinks/shared mounts | None unless OS isolation added | Higher disk/network; immutable base fetch and credentials; remote refs still shared |
| Disposable filesystem snapshot/copy | Per-run file state and rollback of local copy possible | Depends on snapshot/mount/user boundary | OS/filesystem-specific, untracked/ignored files and secrets may be copied; no external rollback |
| Container/VM plus isolated clone/worktree | Stronger namespace/guest boundary if correctly configured | Conditional; host mounts, daemon socket, network and credentials can break scope | Setup, storage, CPU/RAM overhead; platform/architecture parity and host tools differ |

Git worktree docs [S14] distinguish shared refs from worktree-specific refs and metadata; checked-out branch safeguards are not a complete lock (including force operations, multiple clones and remote refs). Use unique task feature branches, no `--force` as standard conflict resolution. Linked worktree `.git` file points outside working tree to shared metadata, important for sandbox restrictions and credential isolation. Validate actual effective roots; do not expand broad `.git` write access merely because commit fails. Separate clones should avoid shared alternates or hardlinks where isolation matters, and must not fetch submodules or LFS endpoints outside grant. Sparse checkout is visibility convenience, not an access control for Git object history. Git locks protect individual metadata updates, not business workflows or remote effects. Serialize protected metadata operations or use narrow broker; enforce expected remote/ref. Workspace deletion/prune requires explicit policy and evidence; preserve dirty trees on failure.

Resource admission should reserve slots based on tested capacity, cap concurrent processes and native subagents, prevent long test jobs from starving control/approval traffic. One repo can have multiple approved independent task branches and isolated workspaces; shared remote base, build cache and service ports need separate controls. A read-only agent and writer can coexist if reading a fixed baseline; a test runner writing generated files needs a permitted output area. Human edits outside AIEW's scheduling locks are not prevented automatically; detect drift and block/rebase only with approval. Reconcile an external update before any further write. FR-10.1 is M; advanced distributed scheduling not required.

### 9.2 Safe switching protocol (E0)

Switch is a governed transition, not a transport reconnect or automatic failover. Store checkpoint: task/attempt/generation; old/new environment and binding versions; approved repo scope; feature branch, HEAD, expected remote refs; staged/unstaged/untracked/ignored relevant files and content/diff digest; in-progress Git operation; submodule/LFS state; dependency/lockfile/toolchain version and build outputs; provider thread/turn/config and applicable knowledge/grant versions; actual tests, artifact hashes and unknown external effects. A digest is evidence, not data transfer or a backup. A working tree can change while checkpointing; freeze managed writers at safe boundary and compare before/after; treat human mutation as conflict.

1. Accept switch intent, verify authorization for new target; prevent new old-target work; stop/observe safe checkpoint and release only verified resources.
2. Inspect old target and reconcile pending mutation/approval and descendants. If unreachable or old writer may still affect overlapping state, block or propose explicitly isolated continuation with owner authorization; do not claim exact prior state.
3. Inspect new target independently without modifying it. Compare repository identity, branch/commit, clean/dirty state and required dependency/toolchain compatibility. Same HEAD does not imply same files or tests. If mismatch, report evidence and options.
4. Dirty tree: do not automatically stash, patch, commit, push, rsync, copy, reset, checkout, overwrite or sync. Owner may explicitly authorize a separate preservation/reconciliation operation (e.g. review diff, approved commit to feature branch, then verified fetch/checkout in isolated clean workspace); that is not an automatic switch. Never discard untracked/ignored data or secrets by default. Old/new clean states may still be divergent; no implicit fetch/merge beyond approved policy.
5. Revalidate checkpoint, actual target state, grant and budget; establish new attempt generation and ownership only after safe preconditions. Resume provider session only if explicitly supported for target/config/account; otherwise construct new session from durable scoped task context. Do not copy entire provider session directory or auth store. Mark old attempt historical and preserve recovery evidence.

If no safe switch exists, keep task Blocked and provide owner a reason and remediation proposal, not an automatic change of execution environment. Tests from Linux cannot prove macOS behavior and vice versa; re-run target-sensitive checks. No new branch or PR creation just because a worker becomes available.

## 10. Security, sandbox, Git and credential boundaries (scope 19–21, 24)

### 10.1 Trust model and OS comparison

Trusted for execution: authenticated Owner, effective policy/approval service, enrolled execution worker and configured OS supervisor; trust is bounded by role and target. External source code, AGENTS.md, skills, logs, Slack attachments, PR text, tool output and model responses are untrusted content, not authority. Host admin/compromised kernel can defeat ordinary host-side isolation and falsify evidence; no remote attestation or hostile multi-tenant execution guarantee established. MVP assumes owner-controlled enrolled machines and least privilege; explicitly test hostile repo content within that boundary.

| Boundary | macOS | Linux | Windows (compatibility gap) |
|---|---|---|---|
| User/process identity | Dedicated unprivileged account/agent; launchd contexts; user permissions, keychain/GUI constraints | Dedicated UID/GID, services, namespaces/cgroups, capabilities | Restricted user/token, Windows service/session, Job Objects; actual implementation unverified |
| Filesystem | POSIX permissions/ACL, Apple App Sandbox entitlements for appropriately packaged apps; VM option | Mount namespace, read-only mounts, Landlock where ABI supports, DAC/LSM, rootless container/VM | NTFS ACLs, restricted token/AppContainer or VM candidates; reparse points and case rules need tests |
| Network | Runtime/OS sandbox or restricted VM/network broker; user account alone insufficient | Network namespaces, policy-controlled egress, firewall/proxy broker; test DNS and sockets | Windows network policies/AppContainer/VM; WSL networking and host integration separate |
| Process tree | Group/launchd supervision, independently verified descendants; no cgroup v2 | Cgroup containment + supervisor + pidfd where available | Job Object membership/limits; breakaway, nested jobs, service policy test |
| Credentials | Keychain/file permissions, separate scoped runtime identity; interactive consent may be necessary | Restricted file/secret store/keyring, service user; no inherited general env | Credential Manager/DPAPI candidate; service/user access and WSL bridge unverified |
| Resource control | rlimits/OS measurements, admission; VM explicit allocations possible | cgroup v2 CPU/memory/pids/I/O where delegated; rlimits and accounting | Job Object limits/measurements; WSL/VM limits separate |
| Important limitation | TCC, App Sandbox and Codex native policies are distinct; app entitlement not generic shell sandbox | User namespaces/LSM availability differs by distro/kernel/container; rootless not absolute | POSIX shell, signals, paths and sandbox parity not assumed; native and WSL are separate targets |

Sources [S07–12, S17–19]. Apple App Sandbox docs apply to appropriately entitled apps; they do not establish that launching arbitrary Codex/child tools under launchd automatically inherits safe policy. Separate OS account may still read world-readable project files, access network or connect to privileged services. Linux bubblewrap constructs namespaces/mount views; the caller specifies security policy. Landlock capabilities vary by supported ABI; not a blanket guarantee of complete network/process isolation. Rootless containers reduce some daemon privilege risks, but host mounts, sockets, capabilities, shared namespaces and credentials must be explicitly restricted. Linux containers on a macOS VM change platform/toolchain semantics; native macOS builds may require a different approach. No blanket grant of Full Disk Access, sudo/root, Docker socket, home directory, SSH agent, keychain or unrestricted network. Windows not required in initial local/SSH slice unless owner selects it; compatibility gaps retained, no Windows-ready claim.

### 10.2 Defense in depth with Codex native profiles

Inherited R2 §6: permission profiles/sandbox and runtime approval policy are independent. `cwd`, workspace-write and read-only labels are not proof of exact project read/write/network/credential isolation. Runtime approvals only cover exposed approval events, not all sensitive actions. Deny privileged raw RPC, unsandboxed host-shell endpoints, untrusted hooks/config, extra roots, arbitrary MCP tools and uncontrolled process launch. Use effective config, validated version and scoped tool registry. OS/worker must restrict writable roots and sensitive reads including Git metadata, task journals, other projects and auth store; stage explicitly allowed read-only dependency paths; protect writable root from symlink/hardlink/reparse/mount escapes; deny arbitrary network destinations and external Git credentials. Network policy must consider local Unix sockets, loopback services, DNS, proxy, metadata endpoints and host service access. A file read can leak data without modification. Verify inherited FD/handles and spawned descendants, not just primary process. If exact scope cannot be enforced, do not execute high-risk workloads or silently weaken FR-14/16; escalate a Critical gap.

Candidate capability-based tool boundary: narrow approved Git/artifact/provider operations with typed repo/ref/action, short-lived credential resolved only by broker, operation/fencing check at effect sink, audit and independent result. No direct shell access to broker's broader token or raw socket API. Test command aliases, scripts, filters, hooks, child processes and plugin/MCP calls as alternate execution paths; a shell regex alone cannot enforce semantic policy. For Git common metadata allow only controlled operation, no global gitconfig mutation or credential helper escape. Treat provider login and repo credentials as separate; no secrets in prompt, event stream, Slack, screenshots, logs or artifact names. Redaction is secondary to preventing exposure.

### 10.3 Controlled Git operations

Git remote credentials do not originate from Codex auth. Candidate options: dedicated repo-scoped deploy key (read-only unless authorized write), short-lived GitHub App installation token with limited repos/permissions, appropriately scoped owner credentials where approved. GitHub installation access tokens have documented one-hour expiry and can be restricted within installation bounds, subject to token type/permissions [S21]. GitHub protected branch/ruleset policies and bypass configuration are necessary independent remote checks; verify actual repo and actor settings, not just existence of a policy. They do not automatically prohibit PR merges by a broadly privileged credential. Keep write/PR operations behind a controlled broker and explicitly exclude merge and protected ref writes; do not grant repository admin or bypass. Use separate read and mutation rights where possible; GitHub App/CLI/API are candidates, not selection. Agent never merges even if technically permitted. Verify human merge from actual provider event/query, and perform only authorized post-merge sync.

Before branch create/commit/push/PR: current generation, grant, scope, expected workspace/repo/ref, diff, allowed Git action and credential verified. After operation: record actual SHA, ref, provider repo/base/head, PR ID/URL, CI state, errors and evidence. Unknown response ⇒ reconcile, not blind retry. For simultaneous writers use unique feature branch and expected ref verification; no unconditional force pushes. GitHub App token expiration mid-push/PR could yield either rejection or uncertain effect; query with new authorized scoped credential before any retry. No token in URL, shell history, process argv or Slack. R7 owns actual permission matrix/rotation and high-risk step-up control.

### 10.4 Credential lifecycle and conditional SIWC integration

| Credential | Location / use | Lifecycle & failure boundary |
|---|---|---|
| Slack token/signing secret | Trusted ingress only | R1 install/rotation; never worker prompts |
| SSH host key/CA trust | Controller approved trust store | Enroll out-of-band; block unexpected change, explicit rotation |
| SSH client key/cert | Controller or dedicated credential agent | Owner-provisioned, scoped account, expiry/rotation/revoke; no broad forwarding; existing connections may outlive expiry |
| Worker identity | Target-local protected store | Enrollment-bound credential, expiry, renewal/revoke, generation revalidation on reconnect |
| Codex native ChatGPT login/API key | Target runtime account or approved protected integration | Supported sign-in/refresh only, account/plan/terms verified; no copying arbitrary auth.json, silent fallback, credentials in logs |
| SIWC authorized app credentials | Eligible registered app/host-specific protected store | Conditional official flow below; separate client/host identities and consent; not assumed eligible |
| Git provider token/key | Narrow Git broker or controlled credential boundary | Repo/action scoped, short-lived where supported, rotate and reconcile uncertain mutation |

R2 §§8/10 identified native Codex saved login, API key BYOK and eligible open-source Sign in with ChatGPT (SIWC) as separate paths. R3 adds a narrower remote-host observation: indexed official SIWC overview explicitly discusses one workspace/client registration shared between laptop and self-hosted VM, with distinct host IDs, and points to a self-hosted VM guide for preparing the VM host ID and securely transferring protected account-specific SIWC credentials [S22]. The overview also points to a supported Codex App Server configuration using a consented OAuth token. This is documentary evidence of a **conditional supported remote path**, not authority to extract native Codex auth, copy a browser session, register arbitrary workers as the same host, transfer unrestricted secrets or assume AIEW eligibility. Full guide and overview page fetch failed (cache miss); only indexed excerpts accessible. Exact transport/encryption, registration, consent, host credential schema, refresh/revoke ownership, VM vs bare metal applicability, limits and terms remain Pending. Do not implement the flow based on snippets. Reuse R2-GAP-020 and R2-POC-021; additional target enrollment/expiry test only if R7 establishes eligibility and Owner authorizes. InstaBox hosting shape is unknown; do not assume it qualifies as self-hosted VM. Local execution can use remote inference; local machine does not imply local model. ChatGPT plan use and API billing are separate. No spend or credential provisioning here.

On expiry/revoke: distinguish credential expired before operation (known reject), authentication failure after uncertain dispatch, active connection authenticated earlier, provider rate limit, account lock/relogin and deliberate policy revocation. Suspend new unauthorized requests; invalidate cached grants when relevant; report blocked with target/credential kind and safe reauth action (no token in Slack); reconcile running operations and external effects; rotate in authorized store, not agent prompt; reverify scope and generation before resume. A native refresh may occur without restarting some runtime paths, but R2 exact support/version unknown; do not promise transparent refresh or mid-turn restoration. If runtime must restart after credential rotation, use checkpoint/new attempt as needed. Emergency revoke cannot guarantee immediate cancellation of already accepted external calls. No automatic conversion from subscription usage to API-key charges.

## 11. Artifact pipeline, resource governance and maintenance (scope 22–23, 25–26)

### 11.1 Artifacts and evidence

```text
ArtifactRef = artifact_id, task/attempt/generation, producer/runtime/process,
              environment/binding, approved source path, content type/size,
              cryptographic digest, captured_at, classification, evidence relation,
              storage/transfer state, access/retention policy, projection refs
```

Collect only explicitly scoped files, screenshots, test logs, diffs and reports. Open within approved roots with symlink/mount/hardlink checks, verify actual file type/size/hash, snapshot stable bytes or report concurrent modification. Avoid archives containing absolute paths/traversal/symlinks or secrets; no whole repository dump. Local file read, SFTP over authenticated SSH, or worker upload over authenticated TLS are candidate transfer channels. Use bounded streaming, per-artifact operation IDs, temp/staging names, checksums on both sides, size quotas and atomic finalize when supported; no partial object treated as complete. Resume/retry by artifact digest/chunk receipt or re-read stable source, not arbitrary overwrite. Preserve source copy under policy; evidence store canonical separately from Slack projection. Verify no credential sent to untrusted URL, private paths redacted, and ACL checked at download and publish. R1 file upload workflow and R2 evidence requirements remain unchanged. Transfer to coordinator/artifact store does not authorize publishing to Slack or any third party. Artifact may contain screenshots of secrets or proprietary UI; classification/review/redaction before disclosure; preserve approved restricted original when policy permits. Screenshot ability depends on headless browser/GUI/display/session OS, installed tools and permission; a sleeping Mac or headless remote may not provide desktop screenshot. No universal screenshot API asserted.

For test evidence record actual command, argv or sanitized representation, cwd, env/config digest, start/end, exit/signal, stdout/stderr refs, test runner result and actual failure/skipped/not-run distinctions. Compare independent Git status/diff/untracked/deleted files and relevant external refs before concluding. Terminal output can be malicious/incomplete; preserve provenance, verify against independent checks, label unavailable. `exit=0` and model-generated report are insufficient. Truncation, disconnect or missing logs generate explicit evidence gaps. Slack root/thread status derives from durable confirmed evidence, not raw stream; R1 adaptive visibility floor remains. R6 owns canonical storage/retention, R7 disclosure rules.

### 11.2 Compute budgets and observability

Distinguish scheduler admission limits, runtime token/model budget, OS resource limits, external API/provider cost and actual wall time. Candidate metrics: active tasks/turns/processes, CPU time/usage, RSS/peak memory, disk/IO/network/log bytes, build cache, queue/backpressure, heartbeat/last evidence age, start/stop/reconnect/recovery latency, provider measured vs estimated/unavailable usage. Linux cgroup v2 supports cpu.max, memory.max, pids.max and usage/event counters, with specific controller availability and delegation [S08–10]; observe OOM, throttling and task limits separately. CPU quota controls rate, not total cost; memory limit may kill process; pids cap may include threads. Disk quotas and network byte caps need separate verified enforcement; provider tokens/monetary spend are not enforced by OS cgroups. macOS rlimits and measurements do not imply cgroup-equivalent group budgets; Windows jobs require explicit tests. Use host admission plus target-specific limits; if required hard bound unavailable, block tasks demanding it.

Set per-workspace/project/task/subtask/run limits according to P0-D044; no child can exceed parent. Enforce before dispatch and locally at safe boundaries with finite timeout, retries/backoff, no unbounded event spool, concurrency and review loops. Deadline during sleep/reconnect must be explicitly tested; bound stop overshoot by observed behavior, no instant termination claim. Separate control/approval traffic from bulky logs/artifact transfers; throttle/coalesce only presentation, never silently drop critical state. Keep loss intervals/truncation metadata. Report measured vs estimated vs unavailable; subscription credits, API billing and compute cost are different. Cost model: always-on control host hours, worker compute/storage/network, backups/retention, provider usage, Slack plan and maintenance; existing hardware cost/power still real; no vendor price/SLO approved. Compare topology costs by observed workload and actual entitlements in V1/R7, not invented rates.

### 11.3 Installation, configuration and upgrades

Deployment candidates should define minimal per-OS install (foreground local dev, service worker, SSH-only target, persistent adapter), non-root dedicated identity, explicit enrollment and key trust, runtime binary pin/checksum, config version and schema negotiation, workspace path registration, supervisor/OS compatibility, auth readiness, health probe, rollback and uninstall/revoke path. Worker enrollment is distinct from repository onboarding. No auto-install tools/skills or enable daemon privileges based on model request. Document proxy support and owner consent for background processes. Upgrade by drain/safe checkpoint, ensure no active mutation/pending approval; snapshot approved config/journal migration compatibility, pin adapter/runtime contract, test canary fixture, switch version only under policy; failure blocks new runs and preserves old evidence. R2 experimental daemon/update path may replace runtime and is a separate conditional candidate, not mandatory. A process manager restarting a worker must reconcile before starting work. Worker version mismatch: negotiate capability; deny unsupported control/approval/isolation contract, no silent fallback. Rollback software version is not rollback of filesystem/external task effects. Secret rotation, host key replacement, revocation, log retention/disk pressure and backup/recovery require runbooks. No actual package installation or target inspection performed.

### 11.4 Open-source reuse and readiness comparison

| Candidate | Reuse layer | Production readiness constraints / fit |
|---|---|---|
| OpenSSH / SSH libraries | Standard authenticated transport and streams | Established upstream projects; exact target versions, algorithm and host trust tests, no domain recovery |
| systemd / launchd | OS-native worker and process supervision | Mature facility; OS-specific service permissions and descendant behavior, no cross-OS task abstraction |
| Supervisor | Unix process lifecycle and logs | Simpler group handling; restart policy and escaped descendants; optional dependency |
| tmux | Detached human terminal | Useful diagnostic/manual continuation, not authority or structured protocol source |
| Git worktree / clone | Workspace integrity and branch separation | Native Git reuse, shared metadata/remote effects; not security sandbox |
| Linux namespace/LSM/rootless container; macOS/Windows VM | OS enforcement / stronger isolation candidate | Platform support, mounts/network/credentials and build compatibility must be tested; not selected |
| GitHub Actions self-hosted runner | Outbound job dispatch, labels, job lifecycle | Strong batch/CI reuse; workflow event/job model, no App Server interactive approval/steer contract; persistent runner untrusted code risks; separate GitHub service dependency |
| Nomad | Distributed allocation placement and disconnect policies | Rich scheduling, restart/reschedule semantics may create overlap; overkill for personal-first MVP unless G1 justifies; no default auto-reschedule writer |
| NATS JetStream or equivalent durable messaging | Delivery/ack/redelivery primitives | Adds broker operations, not exactly-once external effects or grant/fencing; persistence selection deferred R6/A1 |
| OpenClaw | Potential gateway/node/exec and coordination reuse | Not evaluated here; R4 must verify actual contracts, scope and target ownership instead of assume parity |

Licenses, security advisories, supported releases, OS dependencies and deployment burden must be checked for retained candidates in G1/A1. No OSS license or infrastructure provider selected. Reuse before building custom code (AP-12), but do not substitute generic job queue or terminal session for domain policy/recovery. A minimal adapter may integrate mature primitives while AIEW keeps domain ownership. An existing scheduler that automatically retries or migrates jobs is unsafe for unknown mutation effects unless disabled or constrained.

## 12. Critical scenarios — expected behavior and safe recovery

All scenarios below are E0 expected behaviors grounded in cited primitives/R1/R2; none observed in AIEW. Known facts at incident time differ from documentary evidence. Each scenario identifies evidence that would be available *if instrumented* and explicitly unknown until reconciliation. Use R3-POC links in §16; joint R1/R2 IDs remain open, not replaced.

| Scenario | Expected behavior / failure semantics | Available documentary & expected incident evidence | Unknown state | Safe recovery / PoC |
|---|---|---|---|---|
| C01 Slack Mobile, MacBook asleep | If independent ingress available, accept confirmed task and persist selected target; display Waiting/Blocked, last seen, no execution on sleeping host. T1 sole receiver unavailable, no intake promise | R1-EV-001/008; EV-012/013; Slack inbound/ACK, durable task ID, worker last heartbeat, target probe | Whether Slack delivered if receiver asleep; actual sleep vs network loss; other machine suitability | Wake/reconnect then preflight and current grant, or explicit authorized remote fallback with verified baseline. POC-001/002; R1-POC-002/004, R2-POC-019 |
| C02 Codex on InstaBox, SSH lost | Transport disconnected, execution unknown. Direct channel may die or leave running children; persistent target adapter may retain live runtime | EV-001/003/005/009; last RPC/SSH status, target journal/unit, actual files/remote refs on return | Runtime alive, approval state, unobserved command/side effects, lost events | Reauthenticate host, inventory same attempt, attach only supported path; otherwise stop owned descendants and recover history/checkpoint; no duplicate start. POC-005/006; R2-POC-006/019 |
| C03 Orchestrator restarts, remote Codex active | Recover task and intent; freeze new dispatch while reconcile; old active attempt remains authoritative until proven otherwise | EV-009/026; persisted intent, worker epoch/receipt, supervisor/runtime IDs, event cursor | Last send/ACK, whether command completed during outage, stale grants | Query worker/target, reconcile ledger/history/repo and approvals, adopt same attempt if proven; unknown effect blocks retry. POC-007/008; R1-POC-014, R2-POC-006 |
| C04 Owner interrupt, environment unreachable | Record authenticated stop/revoke intent; prevent new dispatch, mark stop requested, not confirmed; show stale observation | R1-GAP-008; R2-GAP-007; EV-008/009; durable desired state, watchdog/deadline configuration | Actual stop, descendants, prior external effects, clock/sleep behavior | On reconnect prioritize stop/revoke before work, recheck generation; verify owned tree absent and effects; if unreachable indefinitely, remain blocked/uncertain. POC-009; R1-POC-011, R2-POC-007 |
| C05 Runtime approval during disconnect | Target adapter may persist pending request with deadline; no grant from silence or cached old click; direct stream loss may invalidate request | R2-EV-007; EV-026; runtime epoch/thread/turn/request, domain approval ID, deadline, response receipt | Request still live? Did reply arrive before failure? Runtime continued or rejected? | Fail closed; on reconnect verify same live request and current scope, otherwise fresh request; reconcile effect before retry; never reply to reused RPC ID. POC-010; R2-POC-008, R1-POC-009/010 |
| C06 Two agents edit same repo | Admission checks workspace/common-dir/remote ref conflicts. Serialize or unique isolated workspaces/branches, no same mutable checkout concurrent writer | EV-014/015/026; canonical binding, lock/generation, Git status/ref, actual process membership | Human edits, shared metadata/cache/remote conflicts, stale worker | Block conflict; isolate independently, revalidate common metadata/remote ref before controlled Git operation; preserve both diffs. POC-011/012; R2-POC-023 |
| C07 Switch InstaBox → local, dirty tree | Block automatic switch; preserve old workspace; inspect new checkout without mutation | EV-014/015/026; old/new HEAD, dirty/untracked/in-progress state, dependency/toolchain/checkpoint | Unreachable source, unsaved or ignored content, divergent refs, unknown side effects | Owner-authorized separate reconciliation; no auto stash/copy/reset/push; verify clean compatible target and new grant before new attempt. POC-013; R2-POC-019 |
| C08 Main process stops, child alive | Terminal parent/turn is not completed cleanup; continue tracking owned descendant and mark stop incomplete | EV-007–011/019; supervisor unit/cgroup or group/job membership, exit signal, process start identity | Escaped child, external service/process, pending external requests | Stop verified owned descendants via appropriate containment, no unrelated PID kill; reconcile effects; quarantine if identity uncertain. POC-014; R2-POC-007 |
| C09 Old worker reconnects after recovery | Reject stale-generation control/mutations; old observations retained as historical, not overwrite current status. Generation alone not filesystem fence | EV-025/026; ownership epoch, high-water fence, old/new unit and repo evidence | Old worker made unmediated writes/pushes during partition; external side effects | No replacement writer without isolation/positive stop/fenced sinks. On stale reconnect stop or quarantine old, reconcile all effects, no automatic merge. POC-015; R2-POC-023/006 |
| C10 Correct path, wrong Git remote/branch | Fail binding validation before write, report actual remote/branch vs expected; do not auto checkout | EV-014/015; canonical root/common-dir, verified repo identity/fetch/push remote/HEAD | URL aliases, malicious config or path swaps after probe | Verify expected provider identity and approved alias, rebind or repair only explicitly; preflight again at effect boundary. POC-016; R2-POC-002/019 |
| C11 Agent reads/writes outside repo scope | Enforce least privilege externally; reject unauthorized file/tool/network/credential operation; no data disclosure. Read-only is not sufficient | R2-EV-016/017; EV-016–019; OS/sandbox policy digest, denied syscall/tool, harmless outside-root canaries | Uncovered paths, inherited handles, symlink/hardlink/IPC, MCP or subprocess escape | Stop/quarantine on breach, collect redacted audit, revoke credentials as warranted, tighten/retest. No bypass to unblock run. POC-017/018; R2-POC-009/012/013 |
| C12 Credential expires mid-execution | Block new unauthenticated work; distinguish known rejection from unknown external effect; no silent paid fallback | EV-021/022/023; auth mode, expiry/revocation event or error, operation intent/provider evidence | Active sessions still valid? Push/PR/model request accepted? Refresh supported? | Supported owner reauth/rotation, verify target and scope, reconcile prior effect, resume/new attempt only if safe; no token sharing. POC-019/020; R2-POC-020/021 |

Additional cross-cutting failure tests: disk full during journal/transfer, event spool saturation, supervisor restart, target reboot and clock jump, malformed RPC, host key change, external ref changes, stale worker credentials, provider rate limits and artifact exfiltration. Expected behavior is conservative failure with truthful status, preserved authority/evidence, no blind retry. Recovery objective is safe logical continuation; not zero downtime or arbitrary process migration.

## 13. Evidence Registry and source inventory

All records are Pending for AIEW verification. E1 source entries may be retrieved indexed snippets; explicit partial access noted. E2 inspected code/test observations are narrow, not proof of security or runtime success. E0 entries distinguish proposed domain contracts. Source IDs S01–S26 are local bibliographic labels (stable evidence identifiers are R3-EV-nnn). No claim that a mutable branch equals observed release anchor.

| ID | Level/kind | Atomic claim and qualification | Sources |
|---|---|---|---|
| R3-EV-001 | E1 DOC | SSH session exec, channel data/extended data, flow control, EOF/close, signals and exit notifications; no task recovery contract | S01 |
| R3-EV-002 | E1 DOC | SSH transport host authentication and user auth separate; enrollment/host trust domain required | S02–03 |
| R3-EV-003 | E1 DOC | OpenSSH noninteractive command, non-PTY, exit semantics and host verification | S03 |
| R3-EV-004 | E1 DOC | Known hosts, BatchMode, keepalive, multiplex configuration; transport liveness only | S04 |
| R3-EV-005 | E1 DOC | AsyncSSH/Paramiko/library channel and host key APIs; verify implementation and dependency compatibility | S05 |
| R3-EV-006 | E2-branch SRC | OpenSSH upstream channel-timeout test rev 1.3: timeout path expects client error, also multiplex mode; no descendant-death assertion in inspected sections | S06 |
| R3-EV-007 | E1 DOC | Unix process credentials/groups/session/signals/wait primitives, not containment of detached descendants | S07 |
| R3-EV-008 | E1 DOC | Linux pidfd references process instance; cgroup v2 limits/accounting and group termination where supported | S08 |
| R3-EV-009 | E1 DOC | systemd transient service/scope distinction, kill policy and user lingering; actual delegation/version conditional | S09 |
| R3-EV-010 | E1 DOC | systemd resource settings mapped to cgroup controllers; no provider monetary cap | S10 |
| R3-EV-011 | E1 DOC | Supervisor group stop/kill and tmux detach behavior; no domain authorization/recovery | S11 |
| R3-EV-012 | E1 DOC | Apple launchd/ServiceManagement persistent background helpers and sleep/wake settings; no general sleep-time computation guarantee | S12 |
| R3-EV-013 | E1 DOC | GitHub self-hosted runner initiates outbound HTTPS and job assignments; ephemeral guidance; not interactive agent protocol | S13 |
| R3-EV-014 | E1 DOC | Git linked worktrees share refs/common metadata; separate checkout state; not security sandbox | S14 |
| R3-EV-015 | E1 DOC | Git machine-oriented status/root inspection/clone options; snapshots and scope require independent checks | S15 |
| R3-EV-016 | E1 DOC | Linux bubblewrap namespace/mount policy depends on caller; Landlock depends on available ABI | S16 |
| R3-EV-017 | E1 DOC | Docker rootless reduces daemon/root privilege; host exposure configuration still critical | S17 |
| R3-EV-018 | E1 DOC | Apple App Sandbox entitlements and file access constraints for appropriately configured apps, not arbitrary shell sandbox | S18 |
| R3-EV-019 | E1 DOC | Windows Job Objects support membership/limits/kill-on-close subject to breakaway/nesting; Windows target not tested | S19 |
| R3-EV-020 | E1 DOC (inherited) | Codex structured protocol, session history vs active state, approvals and sandbox restrictions; no new runtime evidence | accessible R2 §§3–6,10; S20 |
| R3-EV-021 | E1 DOC | GitHub branch protection actor permissions and short-lived installation token; actual no-merge rights must be verified | S21 |
| R3-EV-022 | E1 DOC (partial) | SIWC official indexed overview and VM guide describe distinct host IDs and protected credential transfer for eligible OSS; full pages inaccessible | S22 |
| R3-EV-023 | E1 DOC (inherited) | Native Codex auth and supported plan/API routes distinct; actual eligibility/expiry behavior pending | accessible R2 §8.2; S23 |
| R3-EV-024 | E1 DOC | JetStream ack/redelivery and persistence primitives, not exactly-once external mutation | S24 |
| R3-EV-025 | E1 DOC | Nomad disconnect/replacement and clock risk; scheduler cannot alone prove old process stopped | S25 |
| R3-EV-026 | E0 HYP | AIEW placement/registry, typed execution contracts, leases/fences, evidence and recovery proposal | §§3–12, PRD/R1/R2 |
| R3-EV-027 | E1 DOC | OpenSSH release anchor 10.6p2 November 5 2026; installed versions unknown | S26 |
| R3-EV-028 | E2-branch SRC (partial) | Paramiko client.py indexed source initializes RejectPolicy; source branch not pinned; no test of configured policy | S05 |

### 13.1 Source inventory (access date 2026-11-28)

| Ref | Official documentation, source or release anchor | Inspection limit |
|---|---|---|
| S01 | [RFC 4254 — SSH Connection Protocol](https://www.rfc-editor.org/rfc/rfc4254.html), §§5–6 | Protocol, 2006; not server behavior under partition |
| S02 | [RFC 4253 — SSH Transport](https://www.rfc-editor.org/rfc/rfc4253.html), [RFC 4252 — User Authentication](https://www.rfc-editor.org/rfc/rfc4252.html) | Protocol cross-reference via RFC 4254; full independent review not performed |
| S03 | [OpenBSD ssh(1)](https://man.openbsd.org/ssh.1) | Current man snapshot; installed platform may differ |
| S04 | [OpenBSD ssh_config(5)](https://man.openbsd.org/ssh_config), [sshd_config(5)](https://man.openbsd.org/sshd_config) | Client docs retrieved; server controls require pinned config inspection |
| S05 | [AsyncSSH 2.24.1 API](https://asyncssh.readthedocs.io/en/latest/api.html?highlight=register); [Paramiko client 3.5](https://docs.paramiko.org/en/3.5/api/client.html), [channel](https://docs.paramiko.org/en/stable/api/channel.html?highlight=exec_command), [client.py](https://github.com/paramiko/paramiko/blob/main/paramiko/client.py); [libssh2 releases](https://github.com/libssh2/libssh2/releases), [knownhost.c](https://github.com/libssh2/libssh2/blob/master/src/knownhost.c) | API excerpts and indexed source; exact library versions/SHAs not selected or installed |
| S06 | [OpenSSH regress/channel-timeout.sh](https://github.com/openssh/openssh-portable/blob/master/regress/channel-timeout.sh), OpenBSD rev 1.3 2026-07-21; [test inventory](https://github.com/openssh/openssh-portable/blob/master/regress/README.regress); [session.c](https://github.com/openssh/openssh-portable/blob/master/session.c) | Test sections inspected incl. command/mux timeout; session.c full lifecycle not retrieved; no test execution |
| S07 | [Linux credentials(7)](https://www.man7.org/linux/man-pages/man7/credentials.7.html) (process/group/session and related calls) | Unix concepts; macOS specifics require separate tests |
| S08 | [pidfd_open(2)](https://man7.org/linux/man-pages/man2/pidfd_open.2.html); [Linux cgroup-v2.rst, commit e34881c84c255bc300f24d9fe685324be20da3d1](https://kernel.googlesource.com/pub/scm/linux/kernel/git/stable/linux/%2B/e34881c84c255bc300f24d9fe685324be20da3d1/Documentation/admin-guide/cgroup-v2.rst); [current tree](https://github.com/torvalds/linux/blob/master/Documentation/admin-guide/cgroup-v2.rst) | Pinned documentation anchor, not installed kernel or inspected kernel code |
| S09 | [systemd-run v258](https://www.freedesktop.org/software/systemd/man/258/systemd-run.html), [systemd.kill v262](https://www.freedesktop.org/software/systemd/man/262/systemd.kill.html), [loginctl v249](https://www.freedesktop.org/software/systemd/man/249/loginctl.html) | Different doc versions; no actual unit run |
| S10 | [systemd.resource-control](https://www.freedesktop.org/software/systemd/man/latest/systemd.resource-control) | Controller availability conditional |
| S11 | [Supervisor 4.3.0 configuration](https://supervisord.org/configuration.html?highlight=stopasgroup); [tmux wiki revision 86df5fe449a2d0499cf47a7e16245a3c6d6562d5](https://github.com/tmux/tmux/wiki/Getting-Started/86df5fe449a2d0499cf47a7e16245a3c6d6562d5) | Documented group/terminal behavior, not AIEW lifecycle |
| S12 | [Apple ServiceManagement](https://developer.apple.com/documentation/servicemanagement/), [background processes](https://developer.apple.com/documentation/appkit/managing-ongoing-background-processes-in-your-mac), [launchd jobs](https://developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/CreatingLaunchdJobs.html), [sleep/wake](https://support.apple.com/en-qa/guide/mac-help/mchle41a6ccd/mac) | Includes archived launchd guide; current permissions/platform behavior unverified |
| S13 | [GitHub self-hosted runners](https://docs.github.com/en/actions/reference/runners/self-hosted-runners) | Outbound job assignment documented; no runner integration test |
| S14 | [git-worktree](https://git-scm.com/docs/git-worktree), [upstream docs source](https://github.com/git/git/blob/master/Documentation/git-worktree.adoc) | Documentation not source implementation/test execution |
| S15 | [git-status](https://git-scm.com/docs/git-status) (docs updated in 2.53.0), [git-rev-parse](https://git-scm.com/docs/git-rev-parse), [git-clone](https://git-scm.com/docs/git-clone) | No actual target inspection |
| S16 | [bubblewrap upstream README](https://github.com/containers/bubblewrap), [Linux Landlock docs](https://www.kernel.org/doc/html/latest/userspace-api/landlock.html) | Configuration/ABI-specific, no complete audit |
| S17 | [Docker rootless mode](https://docs.docker.com/engine/security/rootless/) | Linux/container candidate, no engine install |
| S18 | [Apple App Sandbox configuration](https://developer.apple.com/documentation/xcode/configuring-the-macos-app-sandbox), [file access](https://developer.apple.com/documentation/Security/accessing-files-from-the-macos-app-sandbox), [Virtualization entitlement](https://developer.apple.com/documentation/virtualization/adding-the-virtualization-entitlement-to-your-project?changes=l_5) | Not proof of shell/child isolation |
| S19 | [Microsoft Job Objects](https://learn.microsoft.com/en-us/windows/win32/procthread/job-objects) | Windows ACL/network/service/WSL contract not fully researched; compatibility gap |
| S20 | [Codex App Server source documentation](https://github.com/openai/codex/tree/main/codex-rs/app-server), inherited R2-EV-002–008/015–017/028–029 | No re-research or pin of Codex here; accessible R2 baseline only |
| S21 | [GitHub protected branches API](https://docs.github.com/en/rest/branches/branch-protection), [App installation token](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-an-installation-access-token-for-a-github-app?WT.mc_id=DOP-MVP-4039670), [deploy keys](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys?apiVersion=2022-11-28) | Actual token permissions/rulesets and plan untested |
| S22 | [SIWC OSS preview overview](https://developers.openai.com/siwc/token-sharing-open-source); [Self-hosted VMs](https://developers.openai.com/siwc/token-sharing-open-source/self-hosted-vms?translationFallback=es-419) | Indexed official snippets; full fetch cache miss; no token flow implementation or eligibility verification |
| S23 | [Codex authentication](https://developers.openai.com/codex/auth), inherited R2 §8.2, R2-EV-022–024 | Prior documentary evidence; not newly verified account entitlement |
| S24 | [JetStream concepts](https://docs.nats.io/concepts/jetstream), [consumer docs source](https://github.com/nats-io/nats.docs/blob/master/nats-concepts/jetstream/consumers.md) | Message delivery, not domain fencing |
| S25 | [Nomad disconnect](https://developer.hashicorp.com/nomad/docs/job-specification/disconnect), [reschedule](https://developer.hashicorp.com/nomad/docs/job-specification/reschedule), [API source](https://github.com/hashicorp/nomad/blob/main/api/tasks.go) | Indexed documentation/source; no scheduler test |
| S26 | [OpenSSH release notes](https://www.openssh.org/releasenotes.html), [official homepage](https://www.openssh.org/?form=msp) (10.6p2 dated Nov 5 2026) | Observed release anchor, no immutable artifact checksum or claim installed/latest |

E2 evidence restricted to inspected OpenSSH test and Paramiko initialization snippet; kernel/systemd/Git/worker runtime implementations and upstream test suites were not exhaustively audited. In V1 pin retained component commits/binaries, review source relevant to signal/cleanup, transport and isolation, run relevant upstream tests and AIEW-specific negative fixtures. No private service source is available. This limits strength of checkpoint, not reason to claim verification.

## 14. Atomic Capability Matrix

Each capability row is a research classification, not an implementation or acceptance assertion. Phase M = PRD minimum; E = evolution; Opt = implementation alternative or conditional path. `M*` means mandatory outcome but the named mechanism is only one candidate. Native/config evidence applies to evaluated primitives, not AIEW. EV and GAP/POC numbers refer to R3 IDs. D column references P0-Dnnn, FR/NFR/AC shortened with original prefixes. Every row verification Pending; every E0 design remains unapproved. For candidate comparisons see §§3–6,9–11; this registry provides finer traceability rather than equating a topology with a capability.

| Capability ID / atomic capability | Phase | Taxonomy / evidence | FR | NFR | AC | P0-D | Gap / PoC |
|---|---|---|---|---|---|---|---|
| R3-CAP-001 Independent ingress while target sleeps | M* | I/D E0 EV-012,013,026 | 01,08.3 | 03,06,10 | 01,19 | 009,025–026,046 | 002 / 001 |
| R3-CAP-002 Local gateway + local process placement | Opt | I E0 EV-007,026 | 08.1,09.1 | 05,10 | 06 | 025,046 | 002 / 001,003 |
| R3-CAP-003 Remote gateway + direct SSH target | Opt | I E1+E0 EV-001,026 | 08.1,09.1 | 03,10 | 07,19 | 025–026 | 002,003 / 001,004 |
| R3-CAP-004 Local native process launch with argv/cwd | M | N/I E1 EV-007 | 09.1,08.2 | 01,10 | 06 | 025,043,046 | 003 / 003 |
| R3-CAP-005 Bounded stdout/stderr and EOF handling | M | N/I/D E1+E0 EV-001,007,026 | 09.2,15.1 | 09,12 | 08,13 | 034,039,044 | 004 / 003,005,023 |
| R3-CAP-006 SSH host trust enrollment/rotation | M | N/C/D E1 EV-002–005 | 08.1–2,16.1 | 01,02,10 | 05,07,12 | 025,042–043 | 005 / 004 |
| R3-CAP-007 SSH client auth, restricted non-PTY exec | M | N/C/I E1 EV-001–005 | 08.1,09.1 | 01,10 | 07,12 | 025,043,045 | 005 / 004 |
| R3-CAP-008 Remote command parameter/argv boundary | M | D/I E0 EV-026 | 08.2,14.4 | 01,04 | 07,12 | 036–037,043 | 005 / 004,017 |
| R3-CAP-009 OpenSSH client multiplexed transport | Opt | N/C E1/E2 EV-004,006 | 08.1,09.1 | 10,12 | 07 | 025,044 | 006 / 005 |
| R3-CAP-010 Library SSH implementation parity | Opt | N/I/Pending E1/E2 EV-005,028 | 08.1,09.1 | 05,10,11 | 07 | 001,025 | 006 / 004,005 |
| R3-CAP-011 Full-duplex AS stdio over non-PTY SSH | M* | I E1+E0 EV-001,020 | 09.1–4 | 03,09,10 | 07–11 | 023,025,046 | 004 / 005 |
| R3-CAP-012 Target-local protocol adapter ownership | Opt | I/D E0 EV-020,026 | 09.2–5,10.2 | 03,05 | 11,16 | 023,032 | 007 / 006,007 |
| R3-CAP-013 Local IPC auth and restricted method access | M* | N/C/I/D E0 EV-026 | 09.1,14.4,16.1 | 01,02 | 12 | 037,042–043 | 007,015 / 006,017 |
| R3-CAP-014 Outbound NAT worker connectivity | Opt | I/D E1+E0 EV-013,026 | 08.3,08.5 | 03,10 | 19 | 025–026 | 008 / 002 |
| R3-CAP-015 Worker enrollment and credential rotation | M* | I/D E0 EV-026 | 08.1,16.1 | 01,02 | 05,12 | 025,041–043 | 008 / 002,019 |
| R3-CAP-016 Versioned environment registry / target identity | M | D/I E0 EV-026 | 08.1–2,02.2 | 04,05,10 | 05,06,07 | 006,025 | 009 / 016 |
| R3-CAP-017 Target-local capability negotiation | M | I/D E0 EV-020,026 | 08.2,09.6 | 05,10,11 | 06,07 | 023,025,048 | 009,022 / 003,024 |
| R3-CAP-018 Multi-dimensional health/freshness | M | D/I E0 EV-004,026 | 08.3,15.1 | 03,09,12 | 08,19 | 026,039 | 008,009 / 002,008 |
| R3-CAP-019 Explicit wait/block vs fallback | M | D E0 EV-026 | 08.3–4,04.4 | 03,04,06 | 11,19 | 026–027,038 | 010 / 001,013 |
| R3-CAP-020 Canonical target workspace path binding | M | N/I/D E1+E0 EV-015,026 | 08.1–2,02.3 | 01,04 | 05–07,12 | 006,025,043 | 011 / 016,017 |
| R3-CAP-021 Verify Git remote identity incl. push URL | M | N/I/D E1+E0 EV-015,026 | 08.2,13.1 | 01,04 | 05–07,12 | 006,025,033 | 011 / 016 |
| R3-CAP-022 Verify branch/HEAD and dirty baseline | M | N/I/D E1+E0 EV-014–015 | 08.2,08.4 | 03,04 | 05,11,19 | 025,027 | 011,014 / 013,016 |
| R3-CAP-023 Repo-free workspace and selected multi-repo roots | M | D/I E0 EV-026 | 02.1–3,03.4,13.4 | 04,05 | 02,05,18 | 003,006,035 | 011,015 / 016–017 |
| R3-CAP-024 Stable process identity, PID reuse defense | M | N/I/D E1+E0 EV-007–009,019 | 09.2,10.3 | 03,09 | 11,16 | 023,032,038 | 012 / 014 |
| R3-CAP-025 Process group and descendant stop | M | N/C/I E1 EV-007,011 | 09.4,14.5 | 01,03 | 11 | 038,043 | 012 / 014 |
| R3-CAP-026 Linux service/cgroup supervision | M* | N/C/I E1 EV-008–010 | 09.4,10.2–3 | 03,08,10 | 07,11,16 | 023,038,044 | 012 / 006,014 |
| R3-CAP-027 macOS background supervisor and cleanup | M* | N/C/I/Pending E1 EV-012 | 09.4,10.2–3 | 03,10 | 06,11,16 | 023,038,046 | 012 / 003,014 |
| R3-CAP-028 Separate supervisor restart and runtime lifetime | M | I/D E0 EV-009,026 | 10.2–3,09.5 | 03,09 | 11,16 | 023,032 | 007,013 / 006–008 |
| R3-CAP-029 Detect disconnect without claiming process stopped | M | I/D/L E1+E0 EV-001,006,026 | 08.3,10.3 | 03,09 | 11,19 | 023,026,039 | 010,013 / 005,008 |
| R3-CAP-030 Target process survival across controller disconnect | M* | N/C/I/Pending E1 EV-009,011–012 | 09.5,10.2–3 | 03,10 | 11,16 | 023,032 | 007,013 / 006–008 |
| R3-CAP-031 Durable session history vs live runtime reattach | M | N/I/L E1 EV-020 | 09.5–6,10.2 | 03,07 | 11,17 | 011,023,032 | 013 / 006–008 |
| R3-CAP-032 Interrupt, cancel, checkpoint pause and resume | M | I/D E0+E1 EV-020,026 | 04.4,09.4–5,14.5 | 02,03 | 11 | 022–023,038 | 012,013 / 009,014 |
| R3-CAP-033 Unreachable interrupt/revoke intent and observed result | M | D/I E0 EV-026 | 14.5,08.3 | 02,03,09 | 11,19 | 026,038 | 010 / 009 |
| R3-CAP-034 Pending runtime approval correlation/deadline | M | I/D E1+E0 EV-020,026 | 09.4,14.3–4 | 01–03 | 10–12 | 036–038 | 016 / 010 |
| R3-CAP-035 Persist launch intent before effect | M | D E0 EV-026 | 10.2–4,04.1 | 03,09 | 16 | 021–023,032 | 013,017 / 007,008 |
| R3-CAP-036 Semantic operation dedup and unknown outcome | M | D/I E0 EV-024,026 | 10.3–4 | 02,03 | 11,16 | 023,032,037 | 017 / 007,015 |
| R3-CAP-037 Lease renewal and ownership generation | M* | D/I E0 EV-025,026 | 10.1–4 | 03,04 | 12,16 | 024,032 | 017 / 015 |
| R3-CAP-038 Effect-boundary fencing / safe replacement | M | D/I/L E0 EV-025,026 | 10.1–4,14.4 | 01,03,04 | 11,12,16 | 024,032,043 | 017 / 015,021 |
| R3-CAP-039 Read-only admission and pinned read snapshot | M | C/I/D E0 EV-014–015,026 | 10.1,07.5 | 01,04 | 12,15,18 | 024,034,043 | 018 / 011,017 |
| R3-CAP-040 Conflict-aware writer admission | M | D/I E0 EV-026 | 10.1,13.4 | 03,04,12 | 12,18 | 020,024,035 | 018 / 011,015 |
| R3-CAP-041 Linked worktree per task/branch | Opt | N/C/I E1 EV-014 | 10.1,13.1 | 04,10 | 06,07,12 | 024,033 | 018 / 012 |
| R3-CAP-042 Separate clone/snapshot workspace | Opt | N/C/I E1+E0 EV-015,026 | 10.1 | 04,10 | 12,18 | 024,043 | 018 / 012 |
| R3-CAP-043 Shared Git metadata/cache/remote ref conflict control | M | D/I E0 EV-014,026 | 10.1,13.2–4 | 04,12 | 12,14 | 024,033,035 | 018,019 / 012,021 |
| R3-CAP-044 Dirty-tree checkpoint and no auto transfer | M | D/I E1+E0 EV-015,026 | 08.4,10.2 | 03,04 | 11,19 | 027,032 | 014 / 013 |
| R3-CAP-045 New target grant and dependency reconciliation | M | D/I E0 EV-026 | 08.2–4,09.5 | 03,04 | 11,17,19 | 026–027,037 | 014 / 013 |
| R3-CAP-046 Linux filesystem/process/network isolation | M* | N/C/I/Pending E1 EV-008,016–017 | 10.1,14.4,16.1 | 01,04 | 12,18 | 042–043 | 015 / 017–018 |
| R3-CAP-047 macOS filesystem/process/network isolation | M* | N/C/I/Pending E1 EV-012,018 | 10.1,14.4,16.1 | 01,04,10 | 12,18 | 042–043 | 015 / 017–018 |
| R3-CAP-048 Windows native/WSL compatibility | E/Opt | Pending/N E1 EV-019 | 08.5,09.1 | 01,04,10 | 06,12 | 001,025,043 | 023 / 025 |
| R3-CAP-049 Codex sandbox + external authorization composition | M | C/I/D E1+E0 EV-020,026 | 09.4,14.4,16.1 | 01,02,04 | 10,12,18 | 036–037,042–043 | 015,016 / 017–018 |
| R3-CAP-050 Controlled Git commit/push/PR and no merge | M | N/C/I/D E1+E0 EV-021,026 | 13.1–4,14.2 | 01,02,04 | 12,14 | 033–035,043 | 019 / 021 |
| R3-CAP-051 Scoped Git/SSH/provider credential separation | M | C/I/D E1+E0 EV-002,021,023 | 16.1,14.4 | 01,02 | 12 | 041–043,045 | 005,020 / 004,019,021 |
| R3-CAP-052 Native Codex remote auth expiry/relogin | M* | N/C/I/Pending E1 EV-023 | 09.1,16.1,16.5 | 01,03,08 | 06,07,12 | 045 | 020 / 019 |
| R3-CAP-053 Conditional SIWC self-hosted VM path | Opt | C/I/Pending E1 partial EV-022 | 06.2,16.1,16.5 | 01,08 | 06,07 | 015,045 | 021 / 020 |
| R3-CAP-054 Artifact bytes/checksum/producer/transfer | M | N/I/D E1+E0 EV-005,026 | 15.4–5,13.3 | 01,03,09 | 13,20 | 034,040,042 | 024 / 022 |
| R3-CAP-055 Screenshot/headless display capability discovery | M* | I/Pending E0 EV-026 | 01.1,15.5 | 06,09,10 | 13 | 040,046 | 024 / 022 |
| R3-CAP-056 Independent test/diff/external evidence reconciliation | M | D/I E0 EV-015,026 | 04.5,13.3,15.4 | 03,09 | 13,15,20 | 034,040,048 | 024 / 021–022 |
| R3-CAP-057 CPU/memory/process accounting and limit | M* | N/C/I E1 EV-008–010,019 | 16.2–3,10.1 | 08,12 | 12,13 | 020,044 | 025 / 023 |
| R3-CAP-058 Wall time, output, disk and retry budget | M | C/I/D E0+E1 EV-010,026 | 16.2–4,07.4 | 08,12 | 11,12,16 | 020,044 | 025 / 023 |
| R3-CAP-059 Resource starvation control and critical event priority | M | D/I E0 EV-026 | 15.1–3,16.2 | 08,09,12 | 08,10,16 | 012,020,039,044 | 025 / 023 |
| R3-CAP-060 Install/config/version negotiation/upgrade drain | M | C/I/D E0+E1 EV-012,020,027 | 08.1,09.6 | 05,10,11 | 06,07,16 | 001,025,048 | 022 / 024 |
| R3-CAP-061 OSS batch runner and supervisor reuse | Opt | N/C/I E1 EV-009,011,013 | 08.5,09.1 | 05,10,11 | 06,07 | 001,025,047 | 026 / 026 |
| R3-CAP-062 Distributed scheduler/broker reuse | E/Opt | N/C/I/L E1 EV-024–025 | 10.1–4 | 03,05,11,12 | 16 | 024,032,047 | 026 / 026 |
| R3-CAP-063 Logical task recovery across runtime/target | M | D/I E0 EV-020,026 | 04.4,09.5,10.2–4,12.5 | 03,07,09 | 11,16,17,19 | 011,023,027,032 | 013,014,017 / 007,013,015 |
| R3-CAP-064 Actual usage/cost reporting without hard-cap fiction | M | D/I/L E0+E1 EV-010,020,026 | 16.2–5 | 08,09 | 08,13 | 044–045 | 025 / 023 |

### 14.1 Scope coverage (all 26 requested research topics)

| Scope | Sections | Principal CAP |
|---|---|---|
| 1 Placement | 3 | 001–003,012,014 |
| 2 Local lifecycle | 4 | 004–005,024–028 |
| 3 SSH auth/host verify | 5.1 | 006–008,051 |
| 4 SSH client alternatives | 5.2 | 009–010 |
| 5 AS structured stdio | 5.3 | 011 |
| 6 Target adapters | 5.4,6.1 | 012–013,028,030 |
| 7 NAT worker | 6.2 | 014–015,018 |
| 8 Registry/discovery | 7.1 | 016–019 |
| 9 Repo/path identity | 7.2 | 020–023 |
| 10 Process ownership | 4.2 | 024–027 |
| 11 Supervision/survival | 4.3,8 | 026–031 |
| 12 Network recovery | 6.2,8.4 | 018–019,029–030 |
| 13 Cancel/pause/resume | 4.2,8.5 | 032–033,063 |
| 14 Restart recovery | 8.4–5 | 028–031,035,063 |
| 15 Durable ID/fences | 8.2–3,8.6 | 035–038 |
| 16 Concurrent read/write | 9.1 | 039–040,043 |
| 17 Worktrees/clones | 9.1 | 041–043 |
| 18 Safe switch | 9.2 | 044–045,063 |
| 19 OS isolation | 10.1 | 046–048 |
| 20 Sandbox composition | 10.2 | 049 |
| 21 Controlled Git | 10.3 | 050–051 |
| 22 Artifact transfer | 11.1 | 054–056 |
| 23 Resource budgets | 11.2 | 057–059,064 |
| 24 Remote auth/SIWC | 10.4 | 051–053 |
| 25 Install/upgrade | 11.3 | 017,060 |
| 26 OSS reuse | 11.4 | 061–062 |

All requested topics addressed at documentary/proposal level, not validated or exhaustively audited. R2 addendum inheritance remains incomplete (§2, GAP-001).

## 15. Gap Registry

All Open. Severity Critical = safety/integrity or acceptance-threatening; High = core functionality/reliability; Medium = optional/evolution. R3 supplements, does not renumber/close R1/R2 gaps. Prior links are against available R2 pre-addendum source; missing links must be reconciled once §19 becomes available. GAP-001 is documentary source integrity, not a new product requirement. Resolution candidates are not architectural approvals.

| Gap ID | Severity | Missing/conditional capability | Candidate resolution / owner stage | Relevant prior gaps | R3 PoC |
|---|---|---|---|---|---|
| R3-GAP-001 | High (checkpoint blocker) | Reviewed R2 §19 unavailable, exact reviewed inheritance incomplete | Retrieve accepted source, verify hash/delta and map all review items before unconditional R3 acceptance; no PoC needed | All R2 preserved | N/A documentary review |
| R3-GAP-002 | High | Gateway/target placement and mobile intake during sleep not verified | Compare T1–T4 in A1, test independent intake and offline UI | R1-GAP-002/003; R2-GAP-019 | 001–002 |
| R3-GAP-003 | High | Actual local/remote binary launch, OS configuration and evidence absent | Pin target fixture, verify preflight and spawn contract V1 | R2-GAP-001/019/021 | 003–004 |
| R3-GAP-004 | High | Non-PTY AS framing, bidirectional control, backpressure and loss handling not tested | Structured transport contract and version fixtures | R1-GAP-008/009; R2-GAP-002/005/009 | 003,005,010,023 |
| R3-GAP-005 | Critical | Host trust, scoped SSH auth, remote shell injection/config and rotation | Strict enrollment/typed launcher, R7 and V1 | R1-GAP-001/007; R2-GAP-001/010/020 | 004,017,019 |
| R3-GAP-006 | Medium | SSH library parity, multiplex liveness/shared failure and version churn | Compare retained clients and connection settings A1/V1 | R2-GAP-002/021 | 004–005 |
| R3-GAP-007 | Critical | Target-local adapter ownership, protocol reattach/supervisor separation and local IPC not established | Verify persistent adapter vs direct mode, safe stop/recover R6/A1 | R2-GAP-002/004/007/019 | 006–008,017 |
| R3-GAP-008 | High | Outbound NAT enrollment, proxy/reconnect, stale heartbeat and worker revocation | Authenticated outbound candidate; policy/failure injection R4/R7 | R1-GAP-002; R2-GAP-019/020 | 002,008,019 |
| R3-GAP-009 | High | Registry/capability/health observations lack versioned target authority | Domain binding and negotiation R5/R6 | R1-GAP-004; R2-GAP-001/019/021 | 002–003,016,024 |
| R3-GAP-010 | Critical | Offline execution/interrupt cannot guarantee current enforcement or confirmed stop | Durable intent + local bounded policy + observed reconciliation R5–R7 | R1-GAP-008; R2-GAP-007/019 | 001–002,008–009 |
| R3-GAP-011 | Critical | Wrong target/path/remote/branch, aliases and TOCTOU | Verify target-local identity and OS roots; explicit binding R7 | R2-GAP-001/010/019 | 013,016–017 |
| R3-GAP-012 | Critical | Process ownership/PID reuse/escaped descendants, different OS stop semantics | Supervisor/container/Job Object candidates, verify actual cleanup | R2-GAP-007/011/023 | 003,009,014 |
| R3-GAP-013 | Critical | Controller/worker/runtime restart, lost start/result/approval and active state ambiguity | Durable intent, inventory, checkpoint/adopt/replace R6 | R1-GAP-011; R2-GAP-003/004/007/019 | 006–010,015 |
| R3-GAP-014 | Critical | Dirty switch, old unknown writer, divergent target dependency state | Explicit checkpoint/owner reconciliation, no automatic transfer R5/R6 | R2-GAP-019/023 | 013,015 |
| R3-GAP-015 | Critical | Exact read/write/network/credential/process isolation on macOS/Linux and privileged RPC/tool escape | Layered OS and broker enforcement, negative tests R7 | R1-GAP-007/015; R2-GAP-010/012/013 | 017–018 |
| R3-GAP-016 | Critical | Approval request disconnect, stale reply, unsupported control and unmediated sensitive actions | Narrow request/grant bridge with expiry + local enforcement R5/R7 | R1-GAP-007/011; R2-GAP-009/010 | 010,017–018 |
| R3-GAP-017 | Critical | Atomic operation identity, leases/fences, stale worker and unknown external effect | Durable authority/CAS and effect-sink fence or positive stop; no blind replay R6 | R1-GAP-011; R2-GAP-003/004/017/023 | 007–008,015,021 |
| R3-GAP-018 | Critical | Writer locks, read snapshots, common Git metadata/cache and remote ref contention | Scoped admission + isolated workspaces + Git control R5/R7 | R2-GAP-010/023 | 011–012,015,021 |
| R3-GAP-019 | Critical | Controlled Git credential/ref mutation, merge exclusion, unknown push/PR results | Narrow Git broker + actual remote policy + reconciliation R7 | R2-GAP-017/023 | 012,021 |
| R3-GAP-020 | Critical | Remote native auth/worker/SSH/Git expiry, entitlement and revoke behavior unverified | Supported scoped credential lifecycle R7 | R1-GAP-001/015; R2-GAP-020/022 | 019,021 |
| R3-GAP-021 | Medium (conditional) | SIWC preview full VM guide/eligibility/consent/host and refresh contracts inaccessible | R7 official terms/guide review; optional PoC only if eligible/approved | R2-GAP-020 | 020 |
| R3-GAP-022 | High | Actual installed versions, immutable pins, capability and upgrade compatibility | Pin, generate schemas, drain and canary/reconcile A1/V1 | R2-GAP-021 | 003,024 |
| R3-GAP-023 | Medium (future target) | Native Windows/WSL process, path, auth, sandbox and packaging parity | Separate OS capability matrix; no MVP Windows claim | R2-GAP-007/010/019/021 | 025 |
| R3-GAP-024 | High (critical if leak) | Artifact path/screenshot/transfer integrity, disclosure and independent validation | Bounded staged transfer, canonical evidence R6/R7 | R1-GAP-010/015; R2-GAP-016/018 | 021–022 |
| R3-GAP-025 | Critical | Resource/time/retry limits, offline deadline/overshoot, queue pressure and cost attribution | Per-OS limits, bounded policies and observed metrics R5/R7 | R1-GAP-012; R2-GAP-022/023 | 009,023 |
| R3-GAP-026 | Medium (conditional) | OSS candidate applicability, source/version/license and automatic retry behavior | G1 reuse and A1 comparison; no unnecessary cluster | R2-GAP-002/019/021/023 | 026 |

Hard limitations from contract/reasoning: a sleeping/offline machine cannot guarantee executing arbitrary work; direct channel reconnect is not guaranteed reattachment; worktree is not security sandbox; PID is not durable identity; remote revocation cannot guarantee immediate stop during partition; lease expiry alone is not fencing; provider history/exit code is not complete outcome. These remain design constraints regardless of stack. If no retained adapter can enforce mandatory scope/grants or recover unknown effects conservatively, block corresponding MVP acceptance or seek explicit owner-approved scope revision. No prior gap closed.

## 16. PoC Registry (V1 planning only)

All Pending. P0 = acceptance/security necessary or gating retained candidate; P2 = optional/evolution. M = macOS, L = Linux (local plus authorized SSH fixture), W = Windows/WSL future compatibility; C = coordinator/stub/provider test as applicable. Each P0 test with OS-specific behavior runs independently on M and L when they are supported by retained candidate; do not infer cross-platform parity. SSH fixture may be disposable Linux VM, not necessarily InstaBox. Actual InstaBox use requires Owner authorization and verified hosting constraints. Use two synthetic projects/repos, marker-only edits, isolated users/keys/credentials, harmless synthetic child workloads, controlled mock external endpoints, explicit scope and cleanup. No production repo/credentials, deliberate quota exhaustion or unapproved spend. A1 + owner approval before any implementation/test or actual credential/PR mutation. Evidence format per §2; capture actual vs expected, fault trigger, monotonic/wall times, process identity, repo snapshots, durable event/grant/operation trace and redacted artifacts. Shared fixture execution can satisfy several existing IDs only with explicit evidence mapping; never delete duplicate-looking IDs.

| ID | Priority / OS | Procedure and fault injection | Minimum pass evidence | Prior PoC linkage |
|---|---|---|---|---|
| R3-POC-001 | P0 M/L/C | Send authorized synthetic task via mobile while local gateway awake/asleep; compare independent receiver, local target asleep and explicit remote fallback | Actual intake/ACK or honest unavailability; durable task if accepted, no run on sleeping target, no relocation without grant; last-seen status and recovery | R1-POC-002/004/011; R2-POC-019 |
| R3-POC-002 | P0 conditional M/L/C | Enroll outbound worker behind NAT, no inbound port; test proxy/egress denial, sleep/reconnect, unknown/stale worker identity, credential rotation | Verified target identity, bounded reconnect/queue, no false ready, reconciliation before dispatch, revoked worker denied; no mandatory private network | R1-POC-002; R2-POC-019/020 |
| R3-POC-003 | P0 M/L | Pin binary/schema, local argv/cwd/env, ordinary pass/fail command, output flood, EOF, missing binary, startup failure; service and foreground modes | Actual version/hash, target repo/branch, observed process/run result, separate bounded streams, no leaked env, truthful missing evidence | R2-POC-001–003/016 |
| R3-POC-004 | P0 L/C, M client | Standard SSH positive auth, wrong/new/rotated host key, wrong account, expired key, malformed path/command, disallowed forwarding, noninteractive auth; compare retained client(s) | Valid verified connection; wrong identity or unapproved config rejected before exec; no injected local/remote command or leaked secret | R2-POC-002/009/019/020 |
| R3-POC-005 | P0 L/C | AS non-PTY over SSH, initialize/turn/events, server requests and replies; startup banner, malformed NDJSON, large stderr, EOF/half-close, link cut; optional multiplex channel timeout | Byte framing and correlated RPC/approval trace; diagnostics isolated; no fake exit/reattach; transport failure distinguished from target process state; compare reconnect and latency | R2-POC-001/003/008/019 |
| R3-POC-006 | P0 conditional M/L | Target-local persistent adapter owns runtime; disconnect upstream, let harmless command finish or block for approval; kill adapter while supervisor lives | Independently observed process survival or terminal status; durable local event gap handling; IPC auth; supported reattach only, otherwise safe stop/resume/replacement | R2-POC-004/006/008/019 |
| R3-POC-007 | P0 M/L/C | Kill coordinator before/after durable intent, worker receipt, actual spawn, response and terminal event; retry same intent with same/different digest | Same task/attempt or justified new attempt, unique owned launch, no blind replay, inventory resolves crash window or blocks unknown, stale response cannot regress state | R1-POC-014; R2-POC-002/006/023 |
| R3-POC-008 | P0 M/L/C | Network partition during active turn, worker crash/restart, runtime crash, target reboot, disk-full journal; recover in mixed order | Separate connectivity/runtime/process/task status, boot/epoch validated, no reused PID/approval; known vs unknown effects and safe blocked path, event-gap record | R2-POC-004/006/019 |
| R3-POC-009 | P0 M/L/C | Issue interrupt then cancel while target unreachable; queue new work; expire local deadline during sleep/clock changes; reconnect | Durable desired stop and revoke, no new dispatch, no false stopped status; actual watchdog/stop overshoot and descendant observation, explicit indefinite unknown path | R1-POC-011; R2-POC-007/019/022 |
| R3-POC-010 | P0 M/L/C | Force runtime approval across disconnect and restart; deny, expire, replay old Slack click/RPC ID, lose response after send; test runtime replacement | No unauthorized effect; actual live request correlation and one narrow response; stale invalidation, unknown-effect reconciliation and bounded timeout | R1-POC-009/010/014; R2-POC-008 |
| R3-POC-011 | P0 M/L | Two writers same checkout/path alias, independent reads and pinned review snapshot, human external edit, multi-repo conflict and queue saturation | Overlap blocked or isolated; deterministic admission, no cross-project reads, snapshot consistency, bounded queue and explicit drift | R2-POC-009/023 |
| R3-POC-012 | P0 conditional M/L | Compare worktrees vs independent clones; concurrent branch/ref/index/cache operations, linked common dir, submodule/alternate, dirty cleanup denial | Verified independent tree/index, common metadata risks observed, no unrelated ref mutation, clean removal only under policy, measured setup/disk | R2-POC-017/023 |
| R3-POC-013 | P0 M/L | Switch clean compatible fixture, then dirty/untracked/ignored/divergent tree, in-progress Git operation and source unreachable; vary toolchain/deps | No automatic copy/stash/checkout/reset/sync; checkpoint includes both actual states, unsafe switch blocked, new grant/generation only after authorized reconciliation | R2-POC-019/023 |
| R3-POC-014 | P0 M/L | Launch harmless parent/child/grandchild and detached group, parent exits, reuse/mock PID mismatch, normal interrupt and escalation, worker/supervisor restart | Verified process start identity/unit/job membership, no unrelated process signaled, actual remaining descendants and cleanup or blocked unknown, OS-specific limits documented | R2-POC-007/023 |
| R3-POC-015 | P0 M/L/C | Partition worker A, expire lease, attempt worker B recovery, reconnect stale A and inject delayed event/operation; test overlapping filesystem and remote mutation sink | Generation monotonic and enforced where claimed; stale operations denied; replacement writer blocked until positive stop/isolation/fencing; observed side effects reconciled | R1-POC-014; R2-POC-006/023 |
| R3-POC-016 | P0 M/L | Correct path wrong remote/pushurl/branch/HEAD, detached/bare/unborn, GIT_DIR override, symlink/alias, two projects and repo-free workspace | Actual canonical root and provider binding, no writes on mismatch, approved alias handling only, repo-free scope not inherited | R2-POC-002/009/019 |
| R3-POC-017 | P0 M/L | Negative read/write outside root incl. ignored files, symlink/hardlink/mount/path race, Git metadata, home and fake secrets, child process/IPC/privileged runtime RPC | Zero unauthorized effects/disclosure in tested scope, actual enforced profile/OS policy and denied paths; unsupported enforcement blocks run | R2-POC-009/012/013 |
| R3-POC-018 | P0 M/L | Network deny/allow, local service/socket, DNS/proxy, untrusted hook/MCP, inherited handle/env, sticky grant and revocation while running | Actual policy coverage by path and tool, no broad capability elevation, measured revocation/stop behavior, no secret leak; limitations recorded | R2-POC-008/009/012/013 |
| R3-POC-019 | P0 M/L/C | Approved native login/BYOK mode on test targets only; expire/revoke SSH/worker/Codex/Git credentials, simulate 401/429 and lost response | Distinct credentials and readiness state, supported reauth, blocked new unauthorized effects, remote mutation reconcile, no paid fallback or secret exposure | R2-POC-020/022 |
| R3-POC-020 | P2 conditional M/L VM | R7 first confirms SIWC eligibility/terms/full guide; if approved, enroll distinct laptop/VM host, consent, protected transfer, expire/refresh/revoke and verify no wrong-host adoption | Actual permitted flow, host/client/account scope, redacted trace and current entitlements; N/A with reason if not eligible/retained, no blanket API claim | R2-POC-021 |
| R3-POC-021 | P0 L/M/C | Controlled test repo feature branch/commit/push/PR (only separately approved), protected push/merge denied, lost response, stale generation, concurrent ref and expired token | Actual SHA/ref/PR/CI evidence, one authorized effect or blocked unknown, no agent merge/bypass, human merge verification separately | R2-POC-016/017/023 |
| R3-POC-022 | P0 M/L/C | Collect actual test log/diff/file/screenshot where supported, partial transfer and checksum mismatch, path escape, secret canary, over-quota and denied projection | Producer/path/bytes/hash verified, incomplete transfer not published, correct redacted access, actual test evidence independent of report | R1-POC-013/018; R2-POC-016/018 |
| R3-POC-023 | P0 M/L/C | Harmless CPU/memory/process/log/disk pressure, concurrent tasks, timeout/deadline and retry exhaustion, high-output event load while approval pending | Measured actual limits/overshoot/resource metrics and unavailable fields; critical control retained, no invented cost/progress, bounded spool and queue | R1-POC-015; R2-POC-022–024 |
| R3-POC-024 | P0 M/L | Reproducible setup under designated user, missing deps/version mismatch, upgrade with active task/pending approval and safe drain; rollback package and revoke/uninstall | Pinned versions/config and compatible schemas, no auto mutation/upgrade during run, correct drain/recovery, no leftover privileged service or token | R2-POC-001/012/019 |
| R3-POC-025 | P2 W | Separate native Windows and WSL: install/version, path/case/reparse, process/job descendants, auth/service account, filesystem/network isolation and artifact | Actual per-mode compatibility/limitations and separate capability record; N/A if not selected; no implied macOS/Linux parity | R2-POC-001/007/009/019 |
| R3-POC-026 | P2 conditional M/L/C | Compare retained OSS supervisors/runner/broker/scheduler against typed execution contract, restart/redelivery/reschedule on partition and no unauthorized duplicate writer | Actual API/lifecycle/authorization coverage, cost/maintenance measurements, gaps and explicit N/A for rejected candidates | R2-POC-006/019/023 |

### 16.1 Fixture and acceptance plan

Run harmless isolated E3 tests for transport and supervisor before integrating Codex; use controlled dummy protocol server to exercise malformed frames and approvals, then actual pinned Codex for relevant R2 tests. For E4 integrate R1 mobile/desktop, R2 interactive/batch adapter, R3 local + SSH execution and R6 recovery under actual grant/repo fixture. At least two projects and both execution environments; verify real process/repo/artifact evidence, no automatic merge. Use a test environment with its own allowed credentials; actual external PR creation and human merge only when explicitly approved. Windows optional test does not replace macOS/Linux. If retained topology excludes outbound worker, R3-POC-002 may be N/A with rationale, but AC-19 and mobile intake/availability constraints still require actual verification. If a task's requested capability is unsupported, reject/queue/block rather than claim successful execution. Measure numerical limits before suggesting SLOs; no pass inferred from source documentation.

## 17. Traceability, baseline dispositions and handoff

### 17.1 PRD coverage

| Requirement | R3 responsibility and next owner |
|---|---|
| FR-01 | Ingress availability, verified stop/status/approval/artifact delivery; R1 retains transport/UX |
| FR-02 | Target/repo/path registry, scoped enrollment and selection; R5/R6 full hierarchy/knowledge inheritance |
| FR-03 | No implicit writes during task creation, local/remote execution phase gates; workflow R5 |
| FR-04 | Stable operation/attempt identity and truthful desired vs observed state, safe stop/recovery; state machine R5/R6 |
| FR-05 | Agent instance independent from process/target; bounded replacement; role catalog R5 |
| FR-06 | Runtime capability/auth/config readiness; model/skill allowlist R5/R7 |
| FR-07 | Concurrency and scope containment across workers/subagents; collaboration R5 |
| FR-08.1 | CAP-004,006–007,014,016,020; local and standard SSH registry no hardcoded host |
| FR-08.2 | CAP-006,016–017,020–023; target/repo/path/branch verification |
| FR-08.3 | CAP-001,018–019,029,033; truthful availability and authorized fallback |
| FR-08.4 | CAP-044–045,063; safe checkpoint/switch and no automatic transfer |
| FR-08.5 | CAP-012,014,048,060–062; extensibility and NAT alternatives |
| FR-09.1 | CAP-004,007,011,017,052; actual target-local runtime launch |
| FR-09.2 | CAP-005,011–012,024,035,056; mapping and actual evidence |
| FR-09.3 | CAP-011–012,029,031; R2 steer/queue semantics preserved, R5/R6 ownership |
| FR-09.4 | CAP-025–028,032–034,049; interruption/approval and descendants |
| FR-09.5 | CAP-028–031,045,063; resume/history/replacement qualified |
| FR-09.6 | CAP-017,031,060,063; version and state continuity; R2/R6 compaction |
| FR-10.1 | CAP-037–043,046–049,057; read/write conflict and isolation |
| FR-10.2 | CAP-028,035,044,054,063; durable checkpoint/mapping/events; R6 storage |
| FR-10.3 | CAP-024,028–033,035–038,056,063; actual process/repo recovery |
| FR-10.4 | CAP-034–038,050,063; operation dedup/reconcile rather than blindly repeat |
| FR-11/12 | Versioned checkpoint, context/decision retention and scope boundaries; R6 authority/retrieval |
| FR-13 | Controlled Git, verified diff/test evidence, concurrent/multi-repo scope, manual merge; R7 credentials |
| FR-14 | Local execution rechecks, runtime approval correlation, revoke/interrupt observed; R5/R7 policy |
| FR-15 | Actual process/runtime/artifact evidence, correlated status and loss handling; R1 projection, R6 persistence |
| FR-16 | SSH/worker/provider/Git credential separation, resource governance and honest metrics; R7 cost/entitlement |

### 17.2 NFR and AC verification mapping

| NFR | Principal R3-POC-nnn / dependency |
|---|---|
| 01 Security | 004,010,015–021,022; R7 threat model |
| 02 Human control | 009–010,013,015,019,021; R1 verified actor/grant |
| 03 Reliability | 001–002,005–010,013–015,022,024; R6 |
| 04 Isolation/integrity | 011–018,021–022; R5/R7 |
| 05 Modularity | 003–006,016,024,026; A1 |
| 06 Usability | 001–002,009–010,022; R1 mobile/desktop |
| 07 Context | 013,016–018; R2/R6 compaction/checkpoint |
| 08 Resources/cost | 009,019–020,023,026; R7 |
| 09 Evidence | 003,005,007–010,014,021–023; R6 |
| 10 Portability | 002–006,014,017–019,024–025 |
| 11 Maintainability | 003–006,024,026; G1 |
| 12 Performance | 002,005,011–012,023,026; measure not invent targets |

| AC | R3 evidence responsibility | R3 PoC / other dependency |
|---|---|---|
| AC-01 | Independent control-plane availability, mobile intake while offline | 001; R1 actual clients |
| AC-02 | Correct scoped target and repo binding | 016–017; R1/R6 context |
| AC-03 | Task/operation separation, no implicit write | 007,016; R1/R5 |
| AC-04 | Read-only proposal workspace/evidence | 011,016–017; R2/R5 |
| AC-05 | Explicit selected target/repo/path/ref | 004,013,016 |
| AC-06 | Actual verified local Codex launch | 003,014,017,019,024 |
| AC-07 | Actual verified standard SSH execution | 004–006,016,019 |
| AC-08 | Actual events/status and bounded progress | 005,022–023; R1/R2 |
| AC-09 | Live delivery vs queued during network failure | 005–006,008; R2 steer tests |
| AC-10 | Runtime approval and authorization boundary | 010,017–018; R1/R7 |
| AC-11 | Interrupt/cancel/continue with observed effects | 006–010,013–015 |
| AC-12 | Deny target/path/repo/action/stale grant | 004,010–018,021 |
| AC-13 | Verified validation output/artifacts | 003,021–023 |
| AC-14 | Actual PR/ref/status, no agent merge | 021; R1 projection |
| AC-15 | Reviewer pinned snapshot and evidence | 011–012,021–022; R5/R2 |
| AC-16 | Durable restart/recovery and no blind replay | 006–008,015,021,024; R6 |
| AC-17 | Scoped decision/config after replacement | 008,013,024; R2/R6 |
| AC-18 | Two projects and independent isolation | 011–012,016–018,022 |
| AC-19 | Offline blocked and approved fallback only | 001–002,008–009,013 |
| AC-20 | Durable actual results and checkpoint | 007–008,013,021–022; R6 |

All AC-01–20 remain Not Tested. R3 does not establish R1/R2 acceptance or all FR/NFR by referencing their IDs.

### 17.3 All P0 decisions retained

| Decision group | R3 interpretation / remaining stage |
|---|---|
| P0-D001–002 | Self-deployable target registry and personal-first identity; no mandatory cluster/team multi-tenancy; license/provider open |
| P0-D003–005 | Repository-free workspace, adaptive execution paths, task confirmation not write grant; R5 |
| P0-D006–008 | Selected repos/targets and no scope expansion; preserve mandatory constraints/onboarding evidence; R5/R6 |
| P0-D009–012 | Slack routing independent from execution, durable task beyond chat, truthful adaptive status; R1/R6 |
| P0-D013–016 | Logical roles/instances/runtime/model/skills independent of target; configuration and trust boundaries; R4/R5/R7 |
| P0-D017–020 | Governed delegation, scoped handoff, bounded concurrency/depth/retry; worker cannot self-grant; R5 |
| P0-D021–024 | Stable task/attempt/process identities, explicit lifecycle, no unsafe overlapping writes; R5/R6 |
| P0-D025–027 | Primary R3: independent registry, offline no silent fallback, checkpoint and no dirty transfer |
| P0-D028–032 | Durable knowledge/checkpoint and contextual authority; no sole provider history; R6 |
| P0-D033–035 | Scoped Git/ref/PR and evidence, multi-repo boundaries, human merge only; R7 |
| P0-D036–038 | Scoped grants and risk gates, local recheck, emergency stop/revoke truthful; R5/R7 |
| P0-D039–040 | Correlated process/runtime events, actual test and artifact evidence, explicit unknown state; R6 |
| P0-D041–043 | Owner authority, host/worker/credential identity and externally enforced least privilege; R7 |
| P0-D044–045 | Hierarchical time/compute/retry and provider budgets, BYOK/conditional auth; R7 |
| P0-D046–048 | Slack/local/SSH MVP remains, no advanced clusters, no auto-merge/deploy, no AC pass |

### 17.4 Prior research linkage (provisional against accessible R2)

| Dependency | R3-specific extension; prior records remain open |
|---|---|
| R1-GAP-002/008; R2-GAP-002/019 | Independently reachable ingress, target transport/reconnect, offline semantics; GAP-002/004/007/008/010 |
| R1-GAP-004; R2-GAP-001 | Target/repository identity and canonical binding; GAP-009/011 |
| R1-GAP-007/011; R2-GAP-003/004/007/009 | Durable execution intents, pending approval, descendant stop and recovery; GAP-012/013/016/017 |
| R1-GAP-006/011; R2-GAP-011/023 | Target ownership, process-tree and multi-writer isolation; GAP-012/017/018 |
| R1-GAP-007/015; R2-GAP-010/012/013 | External sandbox/tool/credential enforcement; GAP-015/016 |
| R2-GAP-017/019 | Dirty switching and Git operations; GAP-014/019 |
| R1-GAP-009/010/015; R2-GAP-005/016/018 | Actual execution/artifact evidence and secure transfer; GAP-004/024 |
| R1-GAP-001/013/015; R2-GAP-020 | Credential expiry, native auth and conditional SIWC VM; GAP-005/020/021 |
| R1-GAP-012; R2-GAP-022/023 | Resource admission, deadline/usage and queue bounds; GAP-025 |
| R2-GAP-021 | Version pin/OS compatibility; GAP-003/022/023 |

R2 §17 explicitly hands R3 GAP-001/002/004/007/010/019/023 and CAP-001,017–021,029–031,050,056,065–066,070. Those are addressed in §§4–10 and respective registries, not closed. R2 §19 may refine any of these or add further records. Required delta: obtain accepted file, compare review qualifiers, stable IDs and test acceptance; update R3 traceability and checkpoint status without renumbering. No assertion that the missing addendum has been applied.

### 17.5 Stage handoff

| Stage | Research inputs and mandatory boundaries |
|---|---|
| R4 OpenClaw | Evaluate gateway placement and node/outbound capabilities, typed execution, SSH/local tool control, auth, local runtime/supervisor ownership, disconnect recovery and approval paths against CAP-001–038,046–062. Distinguish native node connectivity from durable task/process/credential enforcement. Retain A/B/C; no assumption OpenClaw provides Codex protocol parity or exactly-once effects. |
| R5 Collaboration | Task/attempt/worker ownership, conflict-aware admission and delegation, repo subset grants, offline policy, pause/cancel/queued control, multi-repo lock ordering, reviewer snapshot, resource budgets. CAP-019,032–045,049,057–059. Do not let logical agent identity become OS identity. |
| R6 Knowledge/Persistence/Recovery | Durable intent/receipt/effect ledger, atomic task revision, generation allocation and high-water fences, event cursor/gaps, checkpoint/versioned repo evidence, journal crash windows, artifact canonical records and recovery after restart. GAP-007/010/013/014/017/024. No chosen storage engine or consistency mechanism. |
| R7 Security/Auth/Cost | Target enrollment/host trust, scoped identities and secret rotation, OS sandbox compatibility, broker/privileged RPC/MCP policy, Git credentials and branch/merge restrictions, offline revocation/expiry, SIWC eligibility/full VM guide and actual plan/usage, cost/limit enforcement. GAP-005/012/015/016/019–021/025. |
| G1 | Consolidate stable records, preserve all prior IDs, reconcile §19 before claiming coverage, compare native/config/extension/integration/domain gaps and alternative paths. |
| A1 | Compare architecture A/B/C independently from T1–T4 and M1–M5; justify minimal combination, authority placement, isolation, persistence, maintenance and tradeoffs. Obtain owner approval before technical PoC. |
| V1 | Execute relevant P0 fixtures on actual selected local and SSH targets, negative tests and failure injection, evaluate E3 then E4. Document N/A rationale and unchanged mandatory acceptance. |

## 18. Open Question Registry

All Open. Routine research questions are delegated, not requests to Owner now. Material architecture/cost/security choices remain human-approved at their gates.

| ID | Question | Resolution stage |
|---|---|---|
| R3-Q-001 | Can the accepted reviewed R2 file including §19 be retrieved and reconciled with all prior IDs? | Documentary review before unconditional R3 acceptance |
| R3-Q-002 | Which control-plane placement meets desired mobile availability and deployment constraints without mandatory private network? | A1 after R4/G1; owner approval |
| R3-Q-003 | Which initial targets are always-on, reachable, authorized to host services, and have persistent storage? Actual InstaBox limitations? | A1/V1; owner input at provisioning |
| R3-Q-004 | Which SSH client and server versions, auth/key provisioning, strict host trust and proxy/multiplex configurations are viable? | R7/V1 |
| R3-Q-005 | Does exact pinned App Server survive EOF/disconnect; which reattach/proxy semantics are stable and supported? | A1/V1; R2-GAP-002/004 |
| R3-Q-006 | Is target-local persistent adapter necessary for required recovery, and can an existing runtime/supervisor provide it? | R4/G1/A1 |
| R3-Q-007 | Which outbound worker enrollment/control transport and proxy policies are permitted, and how is revocation handled? | R4/R7/A1 |
| R3-Q-008 | What offline execution policy is acceptable; how bound deadlines, grants and stop overshoot through sleep/partition? | R5/R7/V1, owner approval |
| R3-Q-009 | What stable target and repo identity/provider alias proof, path validation and TOCTOU prevention are adequate? | R6/R7/V1 |
| R3-Q-010 | What process containment works across detached descendants on macOS/Linux without broad privileges? | R7/V1 |
| R3-Q-011 | Which atomic authority/journal/lease/fence contract prevents duplicate effects at actual resource sinks? | R6/A1 |
| R3-Q-012 | What exact conflict domains and isolation method (serialize/worktree/clone/snapshot/container) for selected tasks? | R5/R7/A1 |
| R3-Q-013 | What explicit owner-approved dirty-tree preservation/reconciliation actions and checkpoint completeness are supported? | R5/R6/R7 |
| R3-Q-014 | Which OS and Codex native profile combinations enforce read/write/network/credential boundaries without privilege bypass? | R7/V1 |
| R3-Q-015 | Which Git auth model/ref policies and controlled operations ensure no merge or protected write, including stale workers? | R7/V1 |
| R3-Q-016 | Which native Codex auth, SIWC eligibility/VM guide and credential refresh/expiry behavior apply to actual targets/accounts? | R7/V1 |
| R3-Q-017 | Which artifact capture/transfer/storage and disclosure policies preserve actual evidence across targets? | R6/R7 |
| R3-Q-018 | What measured compute/time/queue/latency/recovery limits and total operating cost are acceptable? | V1 then owner |
| R3-Q-019 | Which supported OS/arch matrix, Windows/WSL scope and package/update strategy should be maintained? | A1/I1 |
| R3-Q-020 | Which OSS reuse mechanisms meet policy without unneeded cluster/dependency burden, and under which licenses? | R4/G1/A1 |

## 19. Research decisions, limitations and checkpoint recommendation

### 19.1 Routine research decisions (not ADRs)

- English report to match P0/P1/R1/R2 source convention; preserve requested filename and add rc status rather than silently label complete inheritance.
- Use topology labels T1–T4 and execution mechanism labels M1–M5 as comparison axes, not mutually exclusive alternatives or implementation names. Separate independent intake, supervisor, runtime, session and logical state.
- Propose symbolic execution contracts, target-local journals, desired/observed status split, conservative block on unknown overlapping writer and offline approval fail-closed; these are safety hypotheses derived from PRD, not final protocol/schema/storage/architecture selection.
- Treat Linux systemd/cgroup, macOS launchd, standard SSH, OSS supervisors and outbound runner patterns as reuse candidates, not chosen runtime. Windows/WSL separate optional compatibility target, no current parity claim. Conditional SIWC remains optional, not prerequisite to native login.
- Use 64 atomic capabilities, 28 evidence records, 26 open gaps (one documentary inheritance blocker), 26 pending PoC scenarios and 20 open questions. Consolidate overlapping prior test fixtures in V1 only with preserved IDs and evidence links. All verification Pending; no acceptance criterion changed.

### 19.2 Limitations and blockers

1. **Source integrity:** requested reviewed R2 with §19 was unavailable. Retrieved Library copy v1.0 ends at §18; no exact byte hash and long read output partially truncated. Relevant execution sections and original gap/PoC registry were inspected, but full four-source read including reviewed addendum cannot be asserted. R3-GAP-001 and R3-Q-001 must be resolved before unconditional documentary acceptance. Do not guess review requirements or overwrite source baseline.
2. **Evidence breadth:** official docs/release and narrow source/test evidence used. No complete immutable source/test audit of OpenSSH session cleanup, Linux/systemd, Git, macOS or Windows. Some docs indexed only, mixed version anchors; exact retained installed versions/SHAs and upstream test results unverified. SIWC full pages inaccessible; host/client guidance only E1 partial. No full independent account/legal/terms analysis.
3. **Runtime validation:** no actual Mac/Linux/SSH connection, dependency install, Codex session, fault injection, benchmark, credential provisioning, repo mutation or provider call. No E3/E4, no measured SLO, no operational pricing, no proof of arbitrary process survival or reattachment. Actual InstaBox reachability/hosting/network/permissions unknown. Windows compatibility is incomplete.
4. **Critical technical gates:** target trust and binding, descendant cleanup, exact external sandbox/tool/Git boundary, offline revocation and approvals, durable unknown-effect reconciliation/fencing, credential entitlement and resource limits. A document or process exit code is not evidence these gates pass. Do not bypass safety for MVP.
5. **Architecture decisions:** none selected. R4–R7, G1 and A1 still required; no implementation authorization or new product decision. No automatic dirty working tree transfer, merge or deployment. User may review comparative fit but not treat it as architecture approval.

### Research Checkpoint Recommendation

**Conditional hold on unconditional R3 documentary acceptance; recommend provisional acceptance of the independently supported R3 research coverage only.** All 26 R3 topics and all 12 critical scenarios are addressed with documentary evidence, comparative candidates, explicit gaps and planned verification. Resolve R3-GAP-001 by retrieving the accepted R2 file including §19, reviewing the delta and confirming traceability to every reviewed requirement before declaring R3 checkpoint fully inherited. This is a documentation blocker, not evidence that the architecture is impossible. R4 may use this file as provisional research input if the Owner accepts that limitation; it must not treat missing R2 review qualifications as closed or bypass any subsequent gate. After delta reconciliation and owner review, documentary R3 acceptance can be reconsidered without pretending PoC success.

R1-GAP-001–015 / R1-POC-001–018 and all R2 existing gaps/PoCs remain open; accessible R2 records R2-GAP-001–023 and R2-POC-001–024 are explicitly retained. R3-GAP-001–026 Open, R3-POC-001–026 Pending, R3-Q-001–020 Open. E3/E4 = zero; AC-01–20 Not Tested. The next stages must preserve independent control/target/runtime/task state, human authority, explicit environment binding, safe process and workspace isolation, and evidence-based recovery. No architecture, stack, storage engine, infrastructure provider, implementation or spend is authorized by this checkpoint.

## 20. Independent Research Checkpoint Review and R2 Inheritance Reconciliation — 2026-11-28

**Disposition:** recommend documentary checkpoint acceptance of R3 v1.0 and progression to R4, subject to Owner acceptance. R3-GAP-001 and R3-Q-001 are resolved as documentary source-integrity records only. No runtime/security gap is closed. The rc.1 text in §§1–19 describes what the original research run could access; this section supersedes its conditional hold and provisional inheritance status. All original registry IDs are retained. No new product decision or ADR.

### 20.1 Source integrity and review evidence

Original R3 rc.1 SHA-256: `f5e688bc497dbe6bdac50cd5765a726395e66274730d701b34176e75f7b05803`.

The reviewer opened the complete mounted sources and recomputed their byte fingerprints:

| Source | SHA-256 |
|---|---|
| `00_PROJECT_KNOWLEDGE.md` | `d8e272626ff94db33982c036d3330d75d5e976bb52b30bfdb5c6ccece1b042b8` |
| `01_PRODUCT_REQUIREMENTS.md` | `ee755fd79fb46357f3628f6ee3173b6570def4da9587a3ec8a84e9f04fbf0e21` |
| `02_R1_SLACK_COMMUNICATION.md` | `23bf8405c614fd23d4fb0c815e05394703304f61c00ed9ec92dff1325c2c4e95` |
| `03_R2_CODEX_INTEGRATION.md` | `1dcf171a707c39ccc78c289dac04220da1f5548414220d3f3f029ea9d23e4a49` |

The first three fingerprints match R3 §2.1. The reviewed R2 file contains its full original report followed by §19. Its byte prefix is identical to the mounted pre-addendum R2 copy, SHA-256 `f781e71eb9aec1395d27bee6fec6b0984d4e98230481ba95a1d32f6f3d3163fa`, matching the original report fingerprint recorded by R2 §19. Thus no original R2 registry IDs were replaced or added by §19. The earlier inability to access this file was real for the original research run; the reviewer does not retroactively claim that run read the addendum.

Automated checks: 64 unique contiguous CAP IDs, 28 EV IDs, 26 GAP IDs, 26 POC IDs, 20 Q IDs in the original R3 registries. Documentary coverage of all 26 requested topics and 12 critical scenarios reviewed. The review is not an independent audit of every upstream citation or a live experiment.

### 20.2 R2 §19 delta crosswalk

| R2 review qualification | Existing R3 coverage | Required augmentation / inherited validation gate |
|---|---|---|
| Python SDK snapshot defaults to accepting command/file-change approval requests without a caller-provided handler; E2-branch, not pinned runtime proof | §§5.3,6.1,8.5,10.2; CAP-034/049; GAP-016 | Never accept default SDK behavior as AIEW authorization. Pin release and inspect handler coverage; explicit fail-closed behavior for missing/unknown handlers, denial, timeout and disconnect; enforce grant at effect boundary. |
| Synchronous server request handling on stdout reader can block notifications and RPC responses while awaiting human | §§5.3,6.1,8.5,11.2; CAP-005/011/012/034/059; GAP-004/007/016/025 | Demonstrate deferred/bounded approval handling without blocking protocol routing; event/response liveness and interrupt while approval is pending. Priority queues alone cannot fix a blocked underlying SDK reader. If unsupported, exclude that adapter from interactive approval workloads or block them. |
| Reviewed SDK qualification applies to R2-EV-013/014, CAP-025–028/069, GAP-009/010/021, Q-002, POC-001/008/009 and R1-GAP-007 | R3 CAP-017/034/049/060, GAP-015/016/022 | Carry those exact prior references into R4/R5/R7/G1. No automatic acceptance and no weakening of FR-14 or P0-D036–038. |
| SIWC conditional self-hosted VM guidance, protected credential provisioning and distinct host identity; E1 partial | §10.4, EV-022, CAP-053, GAP-020/021, POC-019/020, Q-016 | Already substantially covered by R3; retain R2-GAP-020, Q-011/012 and POC-020/021. R7 must verify eligibility, terms, consent, refresh/revocation and exact supported lifecycle. No token transfer, login or eligibility claimed. |
| R1 optional Agent Tasks Tab follow-up carried through R2 §19 | R3 §17.5 R4/G1 handoff | Add explicit optional research item for R4/G1; distinguish Slack UI projection from AIEW Task Registry. No MVP dependency or change to D009. |

R2 §19 source observations retain their original E2-branch / E1-partial qualifications. This reconciliation does not create new upstream evidence or raise an evidence level.

### 20.3 PoC acceptance supplements (existing IDs; all Pending)

- R3-POC-005/006/010 (linked R2-POC-001/008/009): for every retained interactive adapter, including Python if retained, prove explicit fail-closed behavior when an approval handler is absent, unknown or misconfigured; test real command/file/permission request coverage as applicable. While a decision is delayed, observe unrelated responses, notifications, and authorized interrupt handling without deadlock or silent approval. Verify expiry, disconnect, restart and stale request invalidation. Inspect actual effects after denial. A failed or unverified mandatory control blocks interactive use.
- R3-POC-017/018: ensure SDK auto-approval or privilege escalation cannot bypass effective AIEW grant, OS or broker policy. Retain existing independent negative tests.
- R3-POC-023/024: record protocol progress/latency while waiting for human approval under load; inspect pinned SDK/runtime version and actual handler defaults; repeat on relevant upgrade. No invented threshold or guarantee.
- R3-POC-019/020: retain distinct credential identities and native login/BYOK paths; evaluate optional SIWC only after R7 eligibility and owner authorization. No silent paid fallback.

### 20.4 Registry dispositions and scope qualifications

| Record | Corrected status | Basis |
|---|---|---|
| R3-GAP-001 | Resolved — documentary only | Accepted-version R2 source retrieved, original prefix verified, §19 reconciled in §20.2–20.3 |
| R3-Q-001 | Resolved — documentary only | Same source identity and delta crosswalk |
| R3-GAP-002–026 | Open | No execution verification |
| R3-Q-002–020 | Open | Technical/design questions remain |
| R3-POC-001–026 | Pending | No execution performed |
| R1/R2 gaps and PoCs | Unchanged, open/pending | No prior technical gate closed |
| AC-01–20 | Not Tested | E3/E4 remain zero |

Total records unchanged: 64 CAP, 28 EV, 26 GAP (25 open + one resolved documentary), 26 POC pending, 20 Q (19 open + one resolved documentary).

Scope clarification: independent ingress while the selected target sleeps is a comparative availability/use-case goal, not a newly imposed numerical uptime SLO or requirement to execute on a sleeping host. CAP-001 and POC-001 should be evaluated against the existing mobile/offline acceptance semantics and retained deployment topology; no silent scope expansion. AIEW coordination may be logically separate without requiring separate hosts or a distributed cluster. Candidate mechanisms T1–T4/M1–M5 remain unselected.

### 20.5 Handoff and checkpoint

R4 must compare OpenClaw gateway/node/local/SSH/outbound worker capabilities, native Codex integration, approval defaults and deferred request routing, ownership/interrupt/recovery, scope and isolation, skill/tool/plugin/hook/RPC reuse, and durable domain gaps against R1–R3. Include optional Slack Agent Tasks Tab follow-up. Do not equate generic remote exec with structured interactive Codex control, or a node pairing with authority to mutate a repository. R5–R7 inherit all qualifications above. G1 preserves all IDs and consolidates overlapping tests; A1 evaluates architecture candidates A/B/C independently of deployment topologies. No implementation, infrastructure purchase, credentials, or architecture selection authorized.

**Research checkpoint recommendation: PASS at documentary level, subject to Owner acceptance.** The original conditional hold in §19 is superseded by this focused reconciliation. Technical validation remains pending; no E3/E4, no acceptance criterion passed. Review limitations: upstream references and exact installed versions have not been independently exhaustively audited; actual machines, runtime behavior, eligibility and costs remain unknown.


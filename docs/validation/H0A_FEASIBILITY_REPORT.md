# AIEW H0a Feasibility Report

Date: 2026-11-29 (Asia/Ho_Chi_Minh)<br>
Target: `host-mac-aiew-01` (anonymized personal MacBook)<br>
Repository branch: `chore/v1-h0a-bootstrap`<br>
Disposition: **Conditional / publication-cleared; not a technical pass**

## 1. Verified source baseline

The local `docs/knowledge/` directory contains exactly the 14 required canonical filenames and no unexpected files. Raw bytes were checked with `wc -c` and `shasum -a 256`; no normalization or modification was performed.

The 13 payload entries in `SOURCE_MANIFEST.md` v1.6 match exactly:

| File | Bytes | SHA-256 |
|---|---:|---|
| `00_PROJECT_KNOWLEDGE.md` | 20767 | `d8e272626ff94db33982c036d3330d75d5e976bb52b30bfdb5c6ccece1b042b8` |
| `01_PRODUCT_REQUIREMENTS.md` | 36959 | `ee755fd79fb46357f3628f6ee3173b6570def4da9587a3ec8a84e9f04fbf0e21` |
| `02_R1_SLACK_COMMUNICATION.md` | 70752 | `23bf8405c614fd23d4fb0c815e05394703304f61c00ed9ec92dff1325c2c4e95` |
| `03_R2_CODEX_INTEGRATION.md` | 99163 | `1dcf171a707c39ccc78c289dac04220da1f5548414220d3f3f029ea9d23e4a49` |
| `04_R3_EXECUTION_ENVIRONMENTS.md` | 155896 | `8ddd401a6db9632581759cdb181d975687a808ed1d3f8a406eb34a99ed2b64ad` |
| `05_R4_OPENCLAW_CAPABILITIES.md` | 156616 | `027ce3420fe68d853f067264ac1d4cfc17567d278bf31e1fb97e9bf8e15a3348` |
| `06_R5_AGENT_ORCHESTRATION.md` | 163515 | `201c9e761d20b0a3fad478b59d1df7a51f0a03894e833258bb155fec1f9d4605` |
| `07_R6_KNOWLEDGE_PERSISTENCE_RECOVERY.md` | 126995 | `e6151d62d2aa7561454bd6c8c110a691834b917705cf99cb9208c17668bfa821` |
| `08_R7_SECURITY_AUTHENTICATION_COST.md` | 137796 | `8fde01f8c137d507017a0a173ced241688beea4311636493624116cfdac0ff4c` |
| `09_G1_CAPABILITY_GAP_ANALYSIS.md` | 685445 | `ee22c8adb37e5e3d5c86c8e763200a3cf5ea2e535cebb9617c948936c5d1d048` |
| `10_A1_ARCHITECTURE_PROPOSAL.md` | 191167 | `aea4eb50884918a280f6ca411ae4fb02b8bec29f38ba62c88c7a0bc87b4743ef` |
| `11_V1_POC_EXECUTION_PLAN.md` | 29049 | `df7806f87ec766213fe42a540d12c47448afa344942508780639a786843bcd60` |
| `PRODUCT_DECISION_ADDENDUM.md` | 3507 | `d2183b9df903d8cf0fe38d19c4cbcd6cb67101bc237465b0d1d2ca0d3745661a` |

`SOURCE_MANIFEST.md` itself is present at 5105 bytes with SHA-256 `7b63c1e0586fffba46ee010570c964402d75ecee3a67a103c78bef45e0efc3b5`; its own digest is intentionally not a payload row. Required sections were reviewed: R2 §19; R3 §20; R4 §20; R5 §20; R6 §19; R7 §19; G1 §27; and A1 §29.

The reviewed baseline supports the Owner-approved V1 hypothesis: Candidate C, TypeScript/Node.js, modular monolith, SQLite, direct Codex App Server, Slack Socket Mode, local and standard SSH execution, target-local companion, versioned Markdown knowledge, W3, K3, conditional S1, conditional OpenClaw comparison, and P0-D049. This remains a technical-validation hypothesis, not production approval.

## 2. Public-disclosure review

Heuristic scans found no credential/token marker, private-key marker, private IPv4/IPv6 address, email address, private hostname, SSH credential material, or local filesystem path in the canonical Markdown files. The baseline contains an approved generic candidate infrastructure/fixture reference in the following 11 files:

- `docs/knowledge/00_PROJECT_KNOWLEDGE.md`
- `docs/knowledge/01_PRODUCT_REQUIREMENTS.md`
- `docs/knowledge/03_R2_CODEX_INTEGRATION.md`
- `docs/knowledge/04_R3_EXECUTION_ENVIRONMENTS.md`
- `docs/knowledge/05_R4_OPENCLAW_CAPABILITIES.md`
- `docs/knowledge/06_R5_AGENT_ORCHESTRATION.md`
- `docs/knowledge/07_R6_KNOWLEDGE_PERSISTENCE_RECOVERY.md`
- `docs/knowledge/08_R7_SECURITY_AUTHENTICATION_COST.md`
- `docs/knowledge/09_G1_CAPABILITY_GAP_ANALYSIS.md`
- `docs/knowledge/10_A1_ARCHITECTURE_PROPOSAL.md`
- `docs/knowledge/11_V1_POC_EXECUTION_PLAN.md`

The host label is intentionally not reproduced in this report. The Owner clarification for this checkpoint explicitly approves generic references to that candidate environment, MaduroLabs, and Ruseact for public disclosure. These findings are therefore cleared; no prohibited private IP, hostname, credential, token, account identifier, or sensitive configuration was found. Canonical files were not edited or normalized, and no replacement bytes or manifest update was required.

## 3. Actual host inventory

Inventory timestamp: `2026-11-29T16:08:51Z` / `2026-11-29T23:08:51+0700`.

| Observation | Command | Exit | Result |
|---|---|---:|---|
| OS | `sw_vers` | 0 | macOS 26.5.1, build 25F80 |
| Kernel | `uname -sr` | 0 | Darwin 25.5.0 |
| Architecture | `uname -m` | 0 | arm64 |
| CPU | `sysctl -n hw.physicalcpu`; `sysctl -n hw.logicalcpu` | 0 / 0 | 8 physical / 8 logical |
| Memory | `sysctl -n hw.memsize` | 0 | 17179869184 bytes (16 GiB) |
| Memory pressure | `memory_pressure` | 0 | System-wide free percentage reported as 46%; no pressure interpretation beyond the command output is asserted |
| Repository filesystem | `df -h .` | 0 | 119 GiB volume, 45 GiB used, 74 GiB available, 38% capacity |
| Shell | `SHELL`, `$0`, `ps` | 0 | `/bin/zsh` |

No hostname, network address, account identifier, credential store, SSH configuration, or private key was inspected.

## 4. Installed tooling

| Tool | Command | Exit | Result |
|---|---|---:|---|
| Node.js | `node --version` | 0 | v22.23.2 |
| npm | `npm --version` | 0 | 10.9.8 |
| pnpm | `pnpm --version` | 0 | 12.16.1 |
| TypeScript CLI | `tsc --version` | 127 | Not found globally |
| Git | `git --version` | 0 | git version 2.50.1 (Apple Git-155) |
| OpenSSH | `ssh -V` | 0 | OpenSSH_10.2p1, LibreSSL 3.3.6 |
| Python | `python3 --version` | 0 | Python 3.9.6 |
| SQLite CLI | `sqlite3 --version` | 0 | 3.51.0, 64-bit |

No package manager, installer, dependency resolver, or project initializer was run.

## 5. Codex runtime observations

| Check | Exit | Sanitized result |
|---|---:|---|
| `command -v codex` | 0 | Available through the user-local Codex installation |
| `codex --version` | 0 | `codex-cli 0.172.0` |
| `file` and `realpath` | 0 | User-local launcher path is a symlink to the 0.172.0 standalone release; resolved file is a native arm64 Mach-O executable |
| Executable SHA-256 | 0 | `f30a99714dc984876864239ef60563949b1e21421a7c9180422f51fd39186bc6` |
| `codex --help` | 0 | App Server, sandbox, exec, login, and related commands are listed |
| `codex app-server --help` | 0 | App Server command is available; stdio, Unix socket, WebSocket, and related options are documented |
| `codex app-server generate-ts --help` | 0 | TypeScript protocol generation command is available; requires an explicit output directory |
| `codex app-server generate-json-schema --help` | 0 | JSON Schema generation command is available; requires an explicit output directory |
| `codex app-server generate-schema --help` | 2 | Unsupported command; CLI identifies `generate-json-schema` as the supported name |
| `codex sandbox --help` | 0 | Codex sandbox command is available; help exposes readable-root, Unix-socket, and disable-network controls |

No App Server, runtime, login, inference probe, protocol generation, schema generation, or additional network request was started. Codex CLI availability does not establish native subscription eligibility, supported unattended use, remote use, account route, allowance, or zero incremental cost. The candidate protocol pin is Codex CLI/App Server 0.172.0 for a separately authorized generation step; exact protocol/schema compatibility remains Pending.

## 6. Candidate execution mechanisms

| Mechanism | Observation | Interpretation and limitation |
|---|---|---|
| Unix Domain Sockets | Python reported `AF_UNIX=True`, exit 0; App Server help documents `unix://`; Codex sandbox help documents `--allow-unix-socket` | Available as a candidate transport. No socket was created and no isolation or authorization behavior was tested. |
| launchd | `/bin/launchctl` found and `launchctl help` exited 0 | Supervision tooling is present. Rights, lifecycle semantics, and safe per-run ownership were not verified. |
| Process observation | `ps`, `pgrep`, and `lsof` are available; `lsof -v` exited 0 | Observation tooling is present. macOS `pgrep -V` and `pkill -V` are unsupported options (exit 2), not missing commands. No validation process was launched. |
| Process-group control | `kill -l` exited 0; `kill` and `pkill` are available | Signals are available as primitives. Descendant coverage, PID reuse, orphan handling, and kill authority are unverified. |
| Filesystem confinement | `/usr/bin/sandbox-exec` is present; `codex sandbox --help` documents sandbox controls | Candidate enforcement tools exist, but no policy was applied or tested. Installed tooling is not proof of effective isolation. |
| Read-only snapshots | `git`, `cp`, `ditto`, and `tmutil` are available | Candidate snapshot/copy tools exist. No snapshot or fixture was created. |
| Restricted scratch | `/tmp` exists and was reported writable; `df -h /tmp` exited 0 | A writable scratch location exists. No scratch directory was created and confinement was not tested. |
| Network confinement | Codex help exposes a disable-network state; `pfctl` and `networksetup` are available | Candidate controls exist. No firewall state was inspected or changed; egress denial is unverified. |
| Credential isolation | `security`, `codesign`, and `keychain-access` are available | Supporting system tools exist. No keychain, auth store, environment, or credential was inspected; isolation is unverified. |

## 7. Confirmed facts versus assumptions

Confirmed: the canonical local source bytes match manifest v1.6; the host is macOS arm64 with the inventory above; Node, npm, pnpm, Git, OpenSSH, Python, SQLite, and Codex are available as recorded; global `tsc` is absent; App Server and protocol-generation help commands are exposed; candidate OS/runtime mechanisms are discoverable.

Not established: effective sandbox enforcement; all-path filesystem, process, network, or credential fencing; descendant stop; launchd rights; SSH reachability or target rights; native subscription eligibility; supported remote/unattended App Server use; Slack Free workspace/app eligibility; account/model/route allowance; existing infrastructure cost; or zero incremental cost.

## 8. Missing prerequisites and feasibility blockers

- Owner-confirmed authorized fixture paths, repositories, branch/destination, test data class, cleanup, evidence retention, and later live-test boundaries.
- Exact Node/TypeScript dependency and App Server protocol/schema pins. The current Node version is an observation, not an approved LTS pin; TypeScript is not globally installed.
- A separately authorized synthetic H1 fixture and a host-confinement plan before any live App Server turn.
- An approved SSH target with ownership, persistent-service rights, target-local Codex installation, supported authentication route, and target-local companion prerequisites.
- Account-specific confirmation of native subscription eligibility, supported automation/remote use, allowance, and plan terms. The current Codex session is not evidence of these facts.
- Existing host, storage, network, electricity, subscription, Slack, and backup costs. P0-D049 remains a design target; it has not been demonstrated.
- Owner confirmation of a Slack Free workspace, app allowance, retention/data policy, and test destinations. No Slack app was created.

## 9. Required Owner confirmations

Before H1a or any live H2/H3/H4/H5/H6/H7 work, obtain a scoped authorization packet covering the fixture and stage, approved host pseudonyms and ownership, allowed paths and repositories, account/plan and supported auth route without sharing secrets, intended commands, recipients, no-paid-call limit, time/resource bounds, stop and cleanup, evidence access, residual risks, and whether each action (dependency installation, login, inference, SSH, Slack app, service, PR) is separately allowed.

The Owner has cleared the generic candidate-environment, organization, and project references for public disclosure. Remaining Owner confirmations concern only future fixture authorization, target rights, account/plan eligibility, Slack scope, and cost—not canonical-source publication. The repository must not silently edit or normalize the current baseline.

## 10. Recommended next actions

1. Preserve the exact source hashes and the cleared public-disclosure classification.
2. Review this H0a package and the Owner authorization packet.
3. Authorize only a synthetic H1a fixture and minimal H2/H3 confinement planning; do not begin live inference.
4. Re-pin the observed Codex CLI/App Server protocol and generated schema only under a separately authorized, dependency-free step.
5. Reassess H0b/H4 eligibility only after confinement evidence; do not infer subscription or cost feasibility from documentation or this session.

## 11. Final H0a disposition

H0a produced a complete local inventory and clean documentary source-integrity result, but it did not prove any technical VAL or AC. The milestone is **Conditional / publication-cleared** after the Owner classified the generic candidate references as approved public content. Technical progression remains stopped at H0a. Do not proceed to H1a, H2, or H3 without checkpoint review and separate authorization.

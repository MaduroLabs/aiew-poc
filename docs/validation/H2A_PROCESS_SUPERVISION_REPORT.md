# AIEW H2a Process Supervision and Ownership Report

Status: Conditional — supervisor-only validation complete; universal descendant ownership and resource fencing remain unverified.

This report covers the Owner-authorized H2a experiment on the personal local macOS host. It does not implement a target companion, resource fencing, OS confinement, durable recovery, SSH execution, Codex App Server integration or production supervision.

## 1. Authorization and scope

The experiment used only repository-local TypeScript fixtures and temporary directories created by the harness. Fixtures were harmless Node.js processes with a maximum nine-second self-expiry. The suite ran sequentially, never exceeded eight active fixture processes, completed in under 30 seconds, used no retries, and sent signals only through the verified identity boundary. No SSH connection, credential inspection, App Server startup, Slack operation, paid service, privilege escalation, persistent service installation or OS permission change occurred.

## 2. Source integrity

The canonical baseline was checked before implementation and remained byte-for-byte unchanged.

| Check | Result |
|---|---|
| Trusted manifest baseline | `SOURCE_MANIFEST.md` v1.6; approved baseline digest `7b63c1e0586fffba46ee010570c964402d75ecee3a67a103c78bef45e0efc3b5` |
| `pnpm run integrity` | Exit 0; manifest-derived payload set and exact bytes/SHA-256 matched |
| `git diff --exit-code origin/main...HEAD -- docs/knowledge` | Exit 0 at final verification; no canonical knowledge changes |
| Required reviewed material | R3 §20, R5 §20, R6 §19, R7 §19, G1 §27, A1 process/H2/§29 material, V1 §§3/5/10/11 and P0-D049 applied |

No canonical knowledge file was normalized, regenerated, redacted or rewritten.

## 3. Implementation scope

The disposable implementation is under `harnesses/target/`:

- `identity/process-identity.ts` captures `pid`, `ppid`, process-group ID, a platform-specific process-start observation (`ps lstart` on macOS and `/proc/<pid>/stat` field 22 on Linux), exact fixture argument/mode/run token, execution attempt, supervisor generation, fixture run and anonymized host identity. Process-table enumeration has explicit `observed-empty`, `observed-present` and `unavailable` outcomes; malformed rows and unavailable Linux start-identity reads are unavailable, not empty.
- `supervision/ownership.ts` registers every expected fixture before spawn, attaches child handles/PIDs immediately, classifies every registered PID as confirmed absent/exited, present with matching ownership, present with mismatched/uncertain ownership or observation-unavailable, and refuses cleanup when an active process cannot be bound to a trusted registration. A registered fixture whose PID was not captured is reported as unavailable rather than allowing an observed-empty cleanup result. Mismatched registered-PID rows are retained and block signaling, cleanup-directory removal and subsequent launches.
- `supervision/process-supervisor.ts` separates `Running`, `Exited`, `Unknown`, stop request, signal issuance and independently verified termination. It revalidates ownership immediately before each signal, escalates only from a still-running verified identity, makes duplicate stop requests idempotent, rejects conflicting identity sets and applies an overall deadline.
- `fixtures/process-fixture.ts` provides ordinary, graceful, uncooperative, parent/child/grandchild, detached-descendant and self-expiring fixtures.
- `fixtures/synthetic-supervisor.ts` starts one fixture and exits unexpectedly, allowing a replacement observer to inventory the remaining fixture.
- `supervision/live-experiment.ts` pre-registers parent, child, grandchild, escaped and synthetic-controller ownership before launch; runs per-experiment and suite deadlines; checkpoints cleanup before every next launch; records actual signal/exit observations including direct-child `exitCode` and `signalCode`; and removes only its own temporary directory after final `observed-empty` verification. The live registry uses bounded per-PID observation for known registrations; missing or uncertain ownership remains unavailable/blocked and stops further launches.
- `test/supervision.test.ts` provides 19 deterministic tests through the actual `SafeProcessBoundary` with injected observation/signaling: registration/readiness failures, explicit registered-PID classification, mismatch cleanup refusal, unavailable/malformed enumeration, exact token separation, host mismatch, Linux `/proc` parsing and elapsed-boundary identity, exit-cause rejection, graceful and forced termination, failed escalation, cleanup refusal, deadline bounds and conflicting stop requests.

The implementation uses only Node.js built-ins. No package or lockfile dependency was added. The CI job remains named `validate-h1a`.

## 4. Host and runtime observation

The final local experiment ran on:

| Observation | Result |
|---|---|
| Operating system | Darwin 26.5.1 |
| CPU architecture | arm64 |
| Node.js | v22.23.2 |
| pnpm | 12.16.1 |
| Process observation | macOS `/bin/ps` with `pid`, `ppid`, `pgid`, `lstart`, `stat` and command; Linux `/bin/ps` for row/command data plus `/proc/<pid>/stat` field 22 for start identity |
| Signal boundary | Node `process.kill` to one revalidated fixture PID; no `kill(-pgid)`, `pkill` or `killall` |
| Host identity evidence | Hashed/anonymized host label only; no hostname or private path committed |

The macOS `lstart` observation is coarse. Linux uses the stable `/proc/<pid>/stat` starttime for the lifetime of a PID rather than elapsed `ps etimes`; malformed or unavailable `/proc` reads fail closed. Neither platform adapter is claimed to be a cryptographic or universally reliable PID-reuse proof. The harness additionally requires process-group identity, exact fixture argument/mode/run-token parsing, trusted current-host identity and current-experiment registry membership; any missing or conflicting evidence blocks signaling.

## 5. Commands and actual results

| Command | Exit | Result |
|---|---:|---|
| `pnpm run integrity` | 0 | Trusted manifest v1.6 integrity passed |
| `pnpm run typecheck` | 0 | Strict TypeScript compilation passed |
| `pnpm run build` | 0 | Disposable build passed |
| `pnpm test` | 0 | Existing H1a suite: 60 passed, 0 failed, 0 skipped, 0 cancelled |
| `pnpm run test:h2a` | 0 | Local Darwin run: 18 passed, 0 failed, 1 Linux-only test skipped, 0 cancelled |
| `pnpm run test:h2a:smoke` | 0 | Seven required macOS live observations passed; direct-child exit causes matched expectations, suite `passed=true`; cleanup state `observed-empty` and verified; latest local run completed in 1.448 seconds |
| GitHub Actions `validate-h1a` run `47000576990` | 0 | Hosted Linux validation for implementation commit `7d35d1d` and documentation-only follow-up head `2ad65e3` passed integrity, build, 60 H1a tests, all 19 H2a tests including the elapsed-boundary identity regression, and seven bounded smoke scenarios; Linux smoke completed in 2.308 seconds with `cleanupVerified=true` and `observed-empty` |
| `git diff --check -- . ':(exclude)docs/knowledge/**'` | 0 | No whitespace errors |
| `git diff --exit-code origin/main...HEAD -- docs/knowledge` | 0 | Canonical knowledge unchanged |

The final local live smoke output reported Darwin arm64, Node v22.23.2, `passed=true`, cleanup state `observed-empty` and a 1.448-second suite duration. Natural exit reported `exitCode=0`/`signalCode=null`; ordinary stop reported `exitCode=null`/`signalCode=SIGTERM`; graceful stop reported `exitCode=0`/`signalCode=null`; uncooperative escalation reported `exitCode=null`/`signalCode=SIGKILL`. The public report intentionally omits raw PIDs, command lines, private paths and hostnames.

The first hosted Linux correction run failed closed with `MALFORMED_PROCESS_ROW` before launching a second fixture; no unsafe signal or cleanup success was produced. A later hosted run passed an intermediate Linux `etimes` implementation, but that result is not reused for this correction because `etimes` is elapsed lifetime, not immutable start identity. The latest hosted Linux run `47000576990` exercised `/proc/<pid>/stat` field 22, passed the elapsed-boundary identity regression, and passed the bounded smoke; Linux evidence remains separate from the macOS smoke result.

## 6. Live process observations

| Scenario | Actual observation | Result |
|---|---|---|
| Natural exit | Readiness was observed, then bounded self-expiry occurred without a supervisor signal; `exitCode=0`, `signalCode=null`; later identity observation was `Exited` | Pass for this fixture |
| Ordinary process | Pre-registered handle/PID reached readiness; ownership was revalidated; SIGTERM was sent; `exitCode=null`, `signalCode=SIGTERM`; final observation was `Exited` | Pass for this fixture |
| Graceful SIGTERM | Fixture wrote a matching SIGTERM acknowledgement and exited with `exitCode=0`, `signalCode=null`; final observation was independently `Exited` | Pass for this fixture |
| Uncooperative process | `gracefulObservations` remained `Running` after accepted SIGTERM; SIGKILL was actually sent; `exitCode=null`, `signalCode=SIGKILL`; final observation was `Exited` | Pass for bounded escalation; self-expiry would not pass |
| Ordinary tree | Ready records showed parent→child→grandchild PPID relationships and a shared process group; parent exited with `exitCode=0`, `signalCode=null`; all three registered identities received verified stop | Pass for this fixture tree |
| Escaped descendant | Ready records showed the detached child relationship and a different process group; parent exited with `exitCode=0`, `signalCode=null`; registered exact identity was required for cleanup | Pass for known controlled descendant; universal escape discovery remains unverified |
| Synthetic supervisor failure | Controller exited while its pre-registered fixture remained `Running`; replacement observation identified and stopped the exact fixture | Pass for this recovery observation |
| Cleanup | Registry enumeration returned `observed-empty`; only the harness-created temporary directory was removed | Pass |

A successful signal call was never treated as termination. Every positive stop required a later `Exited` observation. An uncertain or mismatched observation remained `Unknown` and did not authorize a signal.

The separate hosted Linux smoke run on `47000576990` also passed all seven scenarios with the same expected natural, ordinary, graceful and uncooperative exit causes, `cleanupVerified=true` and final `observed-empty`. It is Linux evidence only and does not enlarge the macOS claim.

## 7. Deterministic assertion evidence

The 19-test suite covers:

1. Authorized `SafeProcessBoundary` uses injected revalidation and signaling.
2. Unavailable observation evidence fails closed before signaling.
3. Unregistered, malformed and mismatched-host identities cannot signal.
4. Empty or malformed registration fields are rejected.
5. Exact fixture arguments distinguish a parent token from a descendant token.
6. Pre-registered ownership survives readiness timeout and identity-capture failure; missing launched-fixture PID evidence produces `unavailable` cleanup rather than observed-empty.
7. Unavailable, malformed and empty enumeration states remain distinct.
8. A registered PID with mismatched command markers remains present and blocks cleanup before signaling.
9. Failed process-table enumeration is classified as observation-unavailable for each registered PID.
10. Linux `/proc/<pid>/stat` parsing uses field 22 and fails closed on malformed rows.
11. Incorrect direct-child exit causes are rejected; self-expiry cannot satisfy SIGKILL escalation.
12. The Linux fixture start identity remains stable across an elapsed-time boundary and a start-identity mismatch is denied (Linux-only; skipped on Darwin).
13. Cleanup refuses unavailable enumeration and unbound active ownership.
14. A process exiting before stop is independently observed.
15. Graceful SIGTERM uses no forced signal.
16. Uncooperative survival requires actual SIGKILL escalation.
17. Failed SIGKILL escalation remains `Unknown`.
18. Duplicate stop is idempotent while a conflicting identity set is rejected.
19. Stop polling is bounded by an injected deadline.

These are injected-boundary tests, not OS security proofs. Actual local evidence is limited to the fixture scenarios in §6.

## 8. Assertion-level traceability

| Record | H2a evidence | Aggregate status |
|---|---|---|
| VAL-017 | Identity capture, natural/graceful/forced stop, duplicate stop, mismatch/PID-reuse/unknown rejection, descendant inventory and supervisor-failure observation | Pending |
| VAL-018 | Replacement observer identified a surviving fixture after supervisor exit; no durable reconciliation or positive fence was tested | Pending |
| VAL-019 | Ordinary process-group relationship and a detached descendant were observed; no filesystem, network, credential or effect isolation was tested | Pending |
| GAP-017 | Stop/descendant observations reduce only the exact local fixture uncertainty; PID-reuse precision and arbitrary descendant handling remain open | Open |
| GAP-018 | Supervisor-failure inventory was observed; durable recovery, stale effects and actual fencing remain open | Open |
| GAP-019 | Process-group escape was explicitly observed; resource-boundary enforcement remains open | Open |
| AD-006 | Local process observation only; standard SSH topology remains untested | Conditional / Pending |
| AD-007 | Target-supervisor behavior is promising for this fixture; persistent ownership and replacement safety remain unverified | Conditional / Pending |
| AD-014 | Exact-process signaling is a narrow mechanism; OS all-path security enforcement was not tested | Conditional / Pending |
| AD-022 | No backup/restore or current-authority watermark was tested | Conditional / Pending |

All 52 aggregate VAL records remain `Pending`. AC-01–20 remain `Not Tested`.

## 9. Architecture consequences and limitations

The experiment supports a narrow H2a conclusion: a disposable Node supervisor can observe and terminate known local fixture processes using exact PID, process-group, start-observation and synthetic-marker checks, including a bounded SIGTERM-to-SIGKILL escalation and replacement observation after supervisor failure.

It does not establish that a process group is universal fencing. A detached descendant escaped the original group and required separate identity discovery. The fixture supplied that identity through a pre-registered trusted test channel; no hostile or arbitrary descendant-discovery guarantee was claimed. `ps`/`/proc` observation followed by `kill` retains a residual TOCTOU window; macOS `lstart` remains coarse, while Linux `/proc` starttime only identifies a PID instance and does not eliminate all observation races. Synthetic command markers are not authentication. No OS sandbox, filesystem boundary, network boundary, credential isolation, SSH target, resource fence, stale-writer rejection or recovery continuation was tested.

Accordingly, H2a is `Conditional`, not a technical Pass. Candidate C may proceed only to a separately authorized H2b resource-fencing experiment after checkpoint review. Live Codex execution remains blocked until the required supervision and H3a confinement boundaries are independently verified. The architecture consequence from A1 H2 remains active: a failed stop/fence result requires revising AD-006/007/014/022 or blocking the affected target; a TTL or label is not a substitute for an observed fence.

## 10. Evidence classification and hashes

All H2a code and test results are synthetic or actual local-process evidence at the exact scope stated above. No inference, provider, SSH, Slack, credential or paid-service evidence is included.

Artifact hashes are recorded in `EVIDENCE_MANIFEST.md` after final verification. The implementation hash set covers the identity, supervision, fixture, live-suite and deterministic-test files. Generated `dist/` output and temporary runtime files are ignored and are not evidence.

## 11. Required next validation action

Request a new Owner checkpoint for H2b only if the Owner accepts the conditional result. H2b must use separate bounded writer canaries and prove old-generation effect denial before any replacement writer is admitted. It must not use SSH, Codex App Server, credentials, production repositories or resource-fencing mechanisms outside a separately scoped authorization packet.

## 12. Decisions made without explicit Owner guidance

- Used `/bin/ps` start/group observations and exact per-PID signaling instead of process-group-wide signaling because the authorization required immediate ownership revalidation and the escaped-descendant case needed explicit limitation evidence.
- Kept macOS `lstart` behavior and replaced Linux `ps etimes` with `/proc/<pid>/stat` field 22 starttime after review identified elapsed lifetime as insufficient for start identity; this improves same-PID instance matching but does not eliminate the documented ps-to-kill TOCTOU limitation.
- Used a synthetic command-line token as one corroborating fixture marker; it is not treated as authentication or a security boundary.
- Classified H2a as `Conditional` because all authorized local fixture assertions passed but universal descendant ownership, PID-reuse precision and resource fencing remain unverified.
- Kept the existing `validate-h1a` job name and added H2a deterministic and bounded smoke steps without changing repository rules.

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

- `identity/process-identity.ts` captures `pid`, `ppid`, process-group ID, `ps lstart` start observation, exact synthetic fixture token, execution attempt, supervisor generation, fixture run and anonymized host identity. It requires PID, process group, start observation and exact fixture marker agreement before signaling. Missing or conflicting observations are `Unknown` and fail closed.
- `supervision/process-supervisor.ts` separates `Running`, `Exited`, `Unknown`, stop request, signal issuance and independently verified termination. It revalidates ownership immediately before each signal, escalates only from a still-running verified identity, and makes duplicate stop requests idempotent.
- `fixtures/process-fixture.ts` provides ordinary, graceful, uncooperative, parent/child/grandchild, detached-descendant and self-expiring fixtures.
- `fixtures/synthetic-supervisor.ts` starts one fixture and exits unexpectedly, allowing a replacement observer to inventory the remaining fixture.
- `supervision/live-experiment.ts` runs the bounded local suite, records sanitized observations and removes only its own temporary directory after final cleanup verification.
- `test/supervision.test.ts` provides deterministic injected-boundary tests for identity mismatch, missing evidence, simulated PID reuse, process-group mismatch, natural exit races, uncertain termination and duplicate stop requests.

The implementation uses only Node.js built-ins. No package or lockfile dependency was added. The CI job remains named `validate-h1a`.

## 4. Host and runtime observation

The final local experiment ran on:

| Observation | Result |
|---|---|
| Operating system | Darwin 26.5.1 |
| CPU architecture | arm64 |
| Node.js | v22.23.2 |
| pnpm | 12.16.1 |
| Process observation | `/bin/ps` with `pid`, `ppid`, `pgid`, `lstart`, `stat` and command fields |
| Signal boundary | Node `process.kill` to one revalidated fixture PID; no `kill(-pgid)`, `pkill` or `killall` |
| Host identity evidence | Hashed/anonymized host label only; no hostname or private path committed |

The macOS `lstart` observation is second-granularity. It is not claimed to be a cryptographic or universally reliable PID-reuse proof. The harness additionally requires process-group identity and an exact synthetic fixture token; any missing or conflicting evidence blocks signaling.

## 5. Commands and actual results

| Command | Exit | Result |
|---|---:|---|
| `pnpm run integrity` | 0 | Trusted manifest v1.6 integrity passed |
| `pnpm run typecheck` | 0 | Strict TypeScript compilation passed |
| `pnpm run build` | 0 | Disposable build passed |
| `pnpm test` | 0 | Existing H1a suite: 60 passed, 0 failed, 0 skipped, 0 cancelled |
| `pnpm run test:h2a` | 0 | H2a deterministic suite: 8 passed, 0 failed, 0 skipped, 0 cancelled |
| `pnpm run test:h2a:smoke` | 0 | Seven live observations passed; cleanup verified; no remaining fixture PIDs |
| `git diff --check -- . ':(exclude)docs/knowledge/**'` | 0 | No whitespace errors |
| `git diff --exit-code origin/main...HEAD -- docs/knowledge` | 0 | Canonical knowledge unchanged |

The local live smoke output reported Darwin, Node v22.23.2, cleanup verified, zero remaining fixture PIDs and a 1.7-second suite duration. The public report intentionally omits raw PIDs, command lines, private paths and hostnames.

## 6. Live process observations

| Scenario | Actual observation | Result |
|---|---|---|
| Natural exit | Readiness was observed, then the bounded self-expiry occurred without a supervisor signal; a later identity observation was `Exited` | Pass for this fixture |
| Ordinary process | Readiness was distinct from spawn acknowledgement; exact PID/group/start/token identity was captured; SIGTERM and independent exit observation succeeded | Pass for this fixture |
| Graceful SIGTERM | SIGTERM handler exited normally; final observation was verified independently | Pass for this fixture |
| Uncooperative process | SIGTERM was sent, the verified process remained active, then bounded SIGKILL was sent; final observation was verified | Pass for bounded escalation |
| Ordinary tree | Parent, child and grandchild were observed with exact identities and the same process group; each verified identity was stopped individually | Pass for this fixture tree |
| Escaped descendant | Detached child had a different process group. Group continuity did not cover it; the harness used its separately observed exact identity for cleanup | Pass for known controlled descendant; universal escape discovery remains unverified |
| Synthetic supervisor failure | Disposable supervisor exited while the fixture remained active; a replacement observer identified the fixture and stopped it by exact identity | Pass for this recovery observation |
| Cleanup | No verified fixture process remained; only the harness-created temporary directory was removed | Pass |

A successful signal call was never treated as termination. Every positive stop required a later `Exited` observation. An uncertain or mismatched observation remained `Unknown` and did not authorize a signal.

## 7. Deterministic assertion evidence

The eight tests cover:

1. Identity mismatch rejected before signaling.
2. Missing ownership evidence fails closed.
3. Simulated PID-reuse start identity rejected.
4. Process-group identity mismatch rejected.
5. Process exiting between observation and stop handled by final observation.
6. Uncertain termination does not become a successful stop.
7. Duplicate stop requests share one bounded action.
8. Exited or unknown identities cannot be signaled through a broad fallback.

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

It does not establish that a process group is universal fencing. A detached descendant escaped the original group and required separate identity discovery. The fixture supplied that identity through a trusted test channel; no hostile or arbitrary descendant-discovery guarantee was claimed. `ps` observations are not an isolation boundary, the start field is coarse, and synthetic command markers are not authentication. No OS sandbox, filesystem boundary, network boundary, credential isolation, SSH target, resource fence, stale-writer rejection or recovery continuation was tested.

Accordingly, H2a is `Conditional`, not a technical Pass. Candidate C may proceed only to a separately authorized H2b resource-fencing experiment after checkpoint review. Live Codex execution remains blocked until the required supervision and H3a confinement boundaries are independently verified. The architecture consequence from A1 H2 remains active: a failed stop/fence result requires revising AD-006/007/014/022 or blocking the affected target; a TTL or label is not a substitute for an observed fence.

## 10. Evidence classification and hashes

All H2a code and test results are synthetic or actual local-process evidence at the exact scope stated above. No inference, provider, SSH, Slack, credential or paid-service evidence is included.

Artifact hashes are recorded in `EVIDENCE_MANIFEST.md` after final verification. The implementation hash set covers the identity, supervision, fixture, live-suite and deterministic-test files. Generated `dist/` output and temporary runtime files are ignored and are not evidence.

## 11. Required next validation action

Request a new Owner checkpoint for H2b only if the Owner accepts the conditional result. H2b must use separate bounded writer canaries and prove old-generation effect denial before any replacement writer is admitted. It must not use SSH, Codex App Server, credentials, production repositories or resource-fencing mechanisms outside a separately scoped authorization packet.

## 12. Decisions made without explicit Owner guidance

- Used `/bin/ps` start/group observations and exact per-PID signaling instead of process-group-wide signaling because the authorization required immediate ownership revalidation and the escaped-descendant case needed explicit limitation evidence.
- Used a synthetic command-line token as one corroborating fixture marker; it is not treated as authentication or a security boundary.
- Classified H2a as `Conditional` because all authorized local fixture assertions passed but universal descendant ownership, PID-reuse precision and resource fencing remain unverified.
- Kept the existing `validate-h1a` job name and added H2a deterministic and bounded smoke steps without changing repository rules.

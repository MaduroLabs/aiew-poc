# AIEW H1a Minimal Domain Contracts Report

Date: 2026-12-03 (Asia/Ho_Chi_Minh)<br>
Repository: `MaduroLabs/aiew-poc`<br>
Branch: `feat/v1-h1a-domain-contracts`<br>
Disposition: **Synthetic validation complete after review corrections round 2; technical VALs remain Pending**

## 1. Scope and authorization

H1a implements only disposable deterministic domain contracts and tests. It does not implement the A1 production architecture, physical execution, durable persistence, Slack, SSH, Codex App Server, authentication, process supervision, host isolation, provider calls, or paid services.

Authorized operations used: TypeScript project initialization, free/open-source development dependencies, synthetic fixtures, deterministic domain tests, an in-memory operation journal, a mock App Server request router, and a pull-request CI workflow. No live Codex runtime, inference, SSH connection, credential access, Slack mutation, external project access, or H2/H3 work was performed.

## 2. Source integrity preflight

The current `docs/knowledge/SOURCE_MANIFEST.md` v1.6 was treated as authoritative. Its 13 payload rows plus the manifest itself resolve to exactly 14 canonical files. All recorded byte counts and SHA-256 fingerprints match. The verifier also requires the approved baseline manifest digest `7b63c1e0586fffba46ee010570c964402d75ecee3a67a103c78bef45e0efc3b5` before it trusts candidate manifest rows. Required sections were reviewed: R5 §20, R6 §19, R7 §19, G1 §27, A1 §§9–11/13/17/24/29, V1 §§3/5/7/10, and P0-D049. No canonical knowledge file was modified.

Final integrity command:

```text
pnpm run integrity
source integrity PASS: manifest v1.6; 13 payload files plus SOURCE_MANIFEST.md; exact bytes and SHA-256 match
exit 0
```

## 3. Implementation scope

### Project and CI

- `package.json` pins the H1a experimental baseline to Node 22.23.2 and pnpm 12.16.1.
- `tsconfig.json` enables strict TypeScript compilation, declarations, source maps, and no-implicit/unchecked safety options.
- `pnpm-lock.yaml` was generated and committed.
- `.github/workflows/ci.yml` defines the stable `validate-h1a` job for pull requests and `main`, with minimal `contents: read` permissions, locked dependency installation, source integrity, authored-whitespace checks, typecheck, build, and tests.
- Actions are pinned to verified commits: checkout v4.2.2 and setup-node v4.4.0.

### Dependencies reviewed and installed

| Package | Version | License | Role |
|---|---:|---|---|
| `typescript` | 5.9.3 | Apache-2.0 | Compiler |
| `@types/node` | 22.15.0 | MIT | Node.js and test-runner types |
| `undici-types` | 6.21.0 | MIT | Transitive type dependency of `@types/node` |

Package metadata, engines, lifecycle scripts, dependency graph, and licenses were reviewed before installation. Installation used `pnpm install --ignore-scripts`; no package lifecycle script was executed.

### Domain contracts

- `contracts/subjects.ts`: discriminated `ExplorationRef` and `TaskRevisionRef`; exploration has no managed Task ID.
- `contracts/types.ts` and `contracts/scope.ts`: synthetic principals, logical agents/instances, projects, repositories, execution environments, operations, resource scopes, path containment, and deterministic scope containment.
- `admission/proposals.ts`: proposed task revisions, Owner-only confirmation, expected-revision CAS, duplicate handling, and stale/unauthorized rejection. Confirmation does not create an execution grant.
- `admission/grants.ts`: root issuance is separate from delegated admission; explicit synthetic holders authorize operation and delegation; direct-parent reservations are allocated without ancestor double-counting, descendant consumption releases those reservations, and consumed plus outstanding budget remains bounded.
- `admission/routes.ts`: subscription-first route admission is separate from metered fallback denial; only exact `eligible` status admits, while unknown/unavailable/malformed eligibility, invalid/non-finite/expired reservations, and metered fallback fail closed.
- `admission/proposals.ts`: Owner-only compare-and-set confirmation validates authority and revision before duplicate handling; duplicate decisions are attributable to the same decision payload and proposal subjects, principals, and confirmation actors are snapshotted.
- `journal/operation-journal.ts`: in-memory intent, receipt, and effect-observation separation; action, operation identity, idempotency key, and payload are digest-bound; ambiguous operation IDs are rejected; effect observations are snapshotted and reconciled observations append without erasing history.
- `mock-runtime/router.ts`: synthetic request identity and connection epoch are immutable after submission; duplicate/revoked replacement is rejected, terminal settlement is one-shot with authorized idempotent replay, and malformed decisions or non-finite settlement timestamps fail closed.

Synthetic fixtures are limited to `fixtures/project-a/` and `fixtures/project-b/`; they contain no production code, credentials, network targets, or unrelated project data.

## 4. Deterministic test evidence

Final command results:

| Command | Exit | Result |
|---|---:|---|
| `pnpm install --frozen-lockfile --ignore-scripts` | 0 | Lockfile current; 3 reviewed packages available; no lifecycle scripts run |
| `pnpm run integrity` | 0 | Manifest-derived canonical file set and hashes pass |
| `pnpm run typecheck` | 0 | Strict TypeScript compilation passes |
| `pnpm run build` | 0 | Compiled output generated under ignored `dist/` |
| `pnpm test` | 0 | 60 tests passed, 0 failed, 0 skipped, 0 cancelled |
| `pnpm run check:whitespace` | 0 | Authored diff whitespace check passes; canonical knowledge is excluded by policy |
| `git diff --exit-code origin/main...HEAD -- docs/knowledge` | 0 | No canonical knowledge changes |

Remote CI status at finalization: no GitHub Actions run was reported for correction head `ee5101f`; the prior `validate-h1a` success was for the preceding head `3aa06b1` and is not claimed for this head.

The second review correction run added focused regression coverage for hierarchical reservations, explicit grant holders/callers, mutable-reference snapshots, exact eligibility, malformed settlement inputs, and revoked-grant cloning. The final command results above are the authoritative H1a results.

All 60 deterministic cases passed:

| Tests | Synthetic sub-assertions | Result |
|---|---|---|
| 1–5 | Exploration identity/isolation, read-only enforcement, project mismatch, root/delegated authority separation | Pass — synthetic logic |
| 6–13 | Owner CAS confirmation, actor authority, duplicate/stale/conflicting terminal decisions, no implicit grant | Pass — synthetic logic |
| 14–18 | Exact grant admission; repository/target/expiry/revocation denials | Pass — synthetic logic |
| 19–27 | Parent existence/current authority, ancestor revocation, stale policy, expired reservations, containment and aggregate child budgets | Pass — synthetic logic |
| 28–31 | Eligible subscription admission; unknown/unavailable eligibility; invalid reservations; metered fallback denial | Pass — synthetic logic |
| 32–37 | Idempotent intent; action/identity digest binding; operation-ID collision; receipt/effect separation; reconciliation history; unknown-effect retry block | Pass — synthetic logic |
| 38–48 | No-approval/unknown request denial; exact epoch and request identity; revoked replacement; terminal settlement; expiry/revocation; unrelated control processing; malformed input | Pass — synthetic logic |
| 49–54 | Three-level immediate-parent allocation; sibling reservations; parent/child consumption and exhaustion; explicit holder authorization and bounded delegation | Pass — synthetic logic |
| 55–58 | Proposal, actor, effect-observation, and grant input/retrieval snapshot isolation; revokedAt preservation | Pass — synthetic logic |
| 59–60 | Exact provider eligibility and malformed runtime settlement input denial | Pass — synthetic logic |

The added review regressions are deterministic tests for each reported finding. A disposable audit of the pre-correction PR #2 commit `fd4a47f` compiled its original sources and ran 12 focused invariant probes; all 12/12 expected failures were observed. That audit characterizes regression sensitivity only and is not presented as passing validation evidence.

## 5. Contract traceability

| VAL | H1a sub-assertions exercised | Aggregate VAL status | Evidence class |
|---|---|---|---|
| VAL-003 | Tests 5–18, 22–25, 28–31, 38, 45–46, 53–54, 59–60 | Pending | Synthetic deterministic authority, proposal, route, and approval admission only |
| VAL-005 | Tests 32–37, 57 | Pending | In-memory journal only; no restart/durable effect |
| VAL-007 | Tests 28–31, 59 | Pending | Synthetic route policy only; no provider/account/usage |
| VAL-009 | Tests 1–13 | Pending | Synthetic subject/proposal lifecycle only |
| VAL-010 | Tests 3–4, 14–16 | Pending | Synthetic project/repository/target scope only |
| VAL-011 | Tests 19–27, 49–54 | Pending | Synthetic delegated grant-chain containment only |
| VAL-012 | Tests 23, 26–31, 49–52 | Pending | Synthetic reservation/route limits only |
| VAL-014 | Tests 38–48, 60 | Pending | Mock request router only; no native protocol liveness |

No entire VAL is marked Pass. The other 44 consolidated VAL records remain unchanged and Pending. AC-01–20 remain Not Tested.

## 6. Evidence hashes

| Artifact | SHA-256 |
|---|---|
| `pnpm-lock.yaml` | `e37f0b7291ad31e9384e691c57dd18ec9fd3cc392755a87a111475e651028d2d` |
| `fixtures/project-a/README.md` | `307f4d2c4fb8c980897a8c9cb186ac445d09b1ab7de83a0a1457f2a104a300cc` |
| `fixtures/project-b/README.md` | `4b9c2f375a089d9592358fb10836ed40524786a61df260cdfd042e978a47c8bc` |
| `harnesses/domain/test/contracts.test.ts` | `11723112833b4dac76489e5ba562bef6c085ebacbdb2f0d06ab7f377cd8f300e` |
| `scripts/verify-source-integrity.mjs` | `04073a94e8edd1a63279fdd9295b6b9e7059c5e9b6ec67d02888ada323c566e6` |
| `.github/workflows/ci.yml` | `17f72ae2f36fd268e149cd75efc380e2a2327f596b2d8958c88d4c50870553f3` |
| `harnesses/domain/src/admission/grants.ts` | `5f27e9e07508bfedc2ef0b02066b7b52a63989986da7ceb2968e50f91188fb16` |
| `harnesses/domain/src/admission/routes.ts` | `61c2d847ad3bf2aec442ad77ca72d5b91f8f750b65c13c4a25c1e6ef3264c24f` |
| `harnesses/domain/src/admission/proposals.ts` | `7ae80714d0131f8fb279f456664dae77bcd5adde14304df0b0cb83a6bf717182` |
| `harnesses/domain/src/journal/operation-journal.ts` | `a0597026eee2b522d9614012b665f0a1a8bf6ddbef6e8518fe49270dcc37a393` |
| `harnesses/domain/src/mock-runtime/router.ts` | `dcab1d51732f46a452643de2cd88324ca8b075950faba5d3b7f1d975e9d13901` |

## 7. Mock versus actual evidence

The implementation and all passing tests are E0/E1 synthetic evidence for the exact deterministic logic exercised. They do not establish:

- host filesystem, process, network, credential, or target confinement;
- process ownership, descendant stop, fencing, or recovery after restart;
- real Codex App Server protocol compatibility, approval liveness, or subscription eligibility;
- provider account, route, allowance, billing, or zero incremental cost;
- durable SQLite/Markdown persistence, Slack workflow, SSH execution, Git transfer, or integrated acceptance.

The journal is not durable recovery validation. The mock router is not a Codex client. Synthetic principals are not cryptographic identity verification. Scope containment does not prove semantic behavior containment.

## 8. H2 prerequisites and remaining blockers

H2a requires a separately reviewed synthetic target-process fixture and explicit authorization for harmless process start/observation/stop. H2b requires a separately reviewed stale-writer/fencing fixture. Neither may connect to SSH, start App Server, inspect credentials, change OS permissions, or exercise live isolation before its own checkpoint authorization.

Remaining conditional blockers include effective host confinement, process ownership/fencing, native App Server route and subscription eligibility, SSH target rights, Slack Free eligibility, durable recovery, and P0-D049 cost feasibility.

## 9. Decisions made without explicit Owner guidance

- Chose TypeScript 5.9.3 and `@types/node` 22.15.0 as the smallest compatible development dependency set after reviewing package metadata; no production dependency pin is implied.
- Used an in-memory journal and a pure mock router because durable state and real protocol work are explicitly outside H1a.
- Used synthetic identifiers and fixture names `project-a`/`project-b`, `repo-a`/`repo-b`, and `env-local-a`/`env-ssh-a`; no unrelated project was accessed.
- Pinned the CI job name to `validate-h1a` and pinned verified GitHub Action commit references; repository rulesets remain Owner-controlled.

## 10. Final H1a disposition

H1a deterministic domain-contract validation is complete: 60/60 tests pass, typecheck/build/integrity pass, and the repository has no live runtime or external-service effects. This is a synthetic contract result only. Keep all aggregate VAL records Pending and AC-01–20 Not Tested. Stop here pending Owner checkpoint review; do not begin H2a, H2b, H3a, or any live Codex experiment.

# AIEW H1a Minimal Domain Contracts Report

Date: 2026-11-30 (Asia/Ho_Chi_Minh)<br>
Repository: `MaduroLabs/aiew-poc`<br>
Branch: `feat/v1-h1a-domain-contracts`<br>
Disposition: **Synthetic validation complete; technical VALs remain Pending**

## 1. Scope and authorization

H1a implements only disposable deterministic domain contracts and tests. It does not implement the A1 production architecture, physical execution, durable persistence, Slack, SSH, Codex App Server, authentication, process supervision, host isolation, provider calls, or paid services.

Authorized operations used: TypeScript project initialization, free/open-source development dependencies, synthetic fixtures, deterministic domain tests, an in-memory operation journal, a mock App Server request router, and a pull-request CI workflow. No live Codex runtime, inference, SSH connection, credential access, Slack mutation, external project access, or H2/H3 work was performed.

## 2. Source integrity preflight

The current `docs/knowledge/SOURCE_MANIFEST.md` v1.6 was treated as authoritative. Its 13 payload rows plus the manifest itself resolve to exactly 14 canonical files. All recorded byte counts and SHA-256 fingerprints match. Required sections were reviewed: R5 §20, R6 §19, R7 §19, G1 §27, A1 §§9–11/13/17/24/29, V1 §§3/5/7/10, and P0-D049. No canonical knowledge file was modified.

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
- `admission/grants.ts`: synthetic grants with issuer, subject, exact operations, resource scope, target binding, parent grant, expiry, revocation, policy version, and bounded budget. Missing authority fails closed; delegation cannot widen operations, scope, target, expiry, or budget.
- `admission/routes.ts`: subscription-first route admission; unknown/unavailable eligibility and metered fallback are rejected; child reservations cannot exceed parent reservations.
- `journal/operation-journal.ts`: in-memory intent, receipt, and effect-observation separation; stable idempotency key and SHA-256 payload digest; payload mismatch rejection; unresolved effects cannot be blindly retried.
- `mock-runtime/router.ts`: synthetic request identity, connection epoch, pending approvals, exact settlement, fail-closed unknown/no-approval handling, expiry/revocation checks, and unrelated control processing while approval is pending.

Synthetic fixtures are limited to `fixtures/project-a/` and `fixtures/project-b/`; they contain no production code, credentials, network targets, or unrelated project data.

## 4. Deterministic test evidence

Final command results:

| Command | Exit | Result |
|---|---:|---|
| `pnpm install --ignore-scripts` | 0 | 3 reviewed packages installed; lockfile generated |
| `pnpm run integrity` | 0 | Manifest-derived canonical file set and hashes pass |
| `pnpm run typecheck` | 0 | Strict TypeScript compilation passes |
| `pnpm run build` | 0 | Compiled output generated under ignored `dist/` |
| `pnpm test` | 0 | 26 tests passed, 0 failed, 0 skipped, 0 cancelled |

The first local validation attempt exposed and corrected two command/code defects before the final run: proposal-result type narrowing and directory-form Node Test Runner invocation. The final command results above are the authoritative H1a results.

All 26 required deterministic cases passed:

| Tests | Synthetic sub-assertions | Result |
|---|---|---|
| 1–2 | Exploration without a managed Task ID; exploration write denial | Pass — synthetic logic |
| 3–7 | Agent self-confirmation denial; Owner CAS confirmation; duplicate/stale confirmation; no implicit grant | Pass — synthetic logic |
| 8–12 | Exact grant admission; repository/target/expiry/revocation denials | Pass — synthetic logic |
| 13–15 | Delegation scope/expiry/budget containment | Pass — synthetic logic |
| 16–17 | Unknown eligibility and metered fallback denial | Pass — synthetic logic |
| 18–21 | Idempotent intent; payload mismatch; receipt/effect separation; unknown-effect retry block | Pass — synthetic logic |
| 22–26 | No-approval/unknown request denial; stale epoch; expiry/revocation; unrelated control liveness | Pass — synthetic logic |

## 5. Contract traceability

| VAL | H1a sub-assertions exercised | Aggregate VAL status | Evidence class |
|---|---|---|---|
| VAL-003 | Tests 3–4, 6–8, 11–12, 17, 22, 24–25 | Pending | Synthetic deterministic admission only |
| VAL-005 | Tests 18–21 | Pending | In-memory journal only; no restart/durable effect |
| VAL-007 | Tests 16–17 | Pending | Synthetic route policy only; no provider/account/usage |
| VAL-009 | Tests 1, 3–7 | Pending | Synthetic subject/proposal lifecycle only |
| VAL-010 | Tests 8–10 | Pending | Synthetic repository/target scope only |
| VAL-011 | Tests 13–14 | Pending | Synthetic delegated grant containment only |
| VAL-012 | Tests 15–17 | Pending | Synthetic reservation/route limits only |
| VAL-014 | Tests 22–26 | Pending | Mock request router only; no native protocol liveness |

No entire VAL is marked Pass. The other 44 consolidated VAL records remain unchanged and Pending. AC-01–20 remain Not Tested.

## 6. Evidence hashes

| Artifact | SHA-256 |
|---|---|
| `pnpm-lock.yaml` | `e37f0b7291ad31e9384e691c57dd18ec9fd3cc392755a87a111475e651028d2d` |
| `fixtures/project-a/README.md` | `307f4d2c4fb8c980897a8c9cb186ac445d09b1ab7de83a0a1457f2a104a300cc` |
| `fixtures/project-b/README.md` | `4b9c2f375a089d9592358fb10836ed40524786a61df260cdfd042e978a47c8bc` |
| `harnesses/domain/test/contracts.test.ts` | `6f012d3dd81d325e6e6bab5d7719eff3c282171d55d3b9d379841fcf6f815e1e` |
| `scripts/verify-source-integrity.mjs` | `776d6ac7d8cdc5446cabc9156351331997c9d4bfc314ca339f5f9fa025212c19` |
| `.github/workflows/ci.yml` | `7f95226bb4fa96d710b5cacc5c716d4965b7295e620e8ec94a72002c66aaf55e` |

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

H1a deterministic domain-contract validation is complete: 26/26 tests pass, typecheck/build/integrity pass, and the repository has no live runtime or external-service effects. This is a synthetic contract result only. Keep all aggregate VAL records Pending and AC-01–20 Not Tested. Stop here pending Owner checkpoint review; do not begin H2a, H2b, H3a, or any live Codex experiment.

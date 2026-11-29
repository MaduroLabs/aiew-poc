# AIEW — Versioned Research Baseline Manifest

Version: 1.6 · Generated 2026-11-29 · A1 V1 hypothesis approved + V1 execution plan (not executed) + P0-D049

This manifest identifies the canonical raw-byte sources for the next stage (V1 technical validation planning; live fixture authorization still required). It does not select architecture, grant permissions, or certify technical validation. R1–R6 documentary progression is inherited from R7 §2 and Owner continuation; R7 documentary progression inherited; G1 conditional review permits A1 preparation only, Owner acceptance pending. A1 V1 hypothesis approved by Owner on 2026-11-29, as recorded in 11_V1_POC_EXECUTION_PLAN.md §1. V1 planning only; no live tests, spending or implementation authorized. Do not edit or normalize these files before hashing.

| Canonical filename | Version / review | Bytes | SHA-256 | Checkpoint |
|---|---|---:|---|---|
| `00_PROJECT_KNOWLEDGE.md` | 1.0 | 20767 | `d8e272626ff94db33982c036d3330d75d5e976bb52b30bfdb5c6ccece1b042b8` | Product baseline |
| `01_PRODUCT_REQUIREMENTS.md` | 1.0 | 36959 | `ee755fd79fb46357f3628f6ee3173b6570def4da9587a3ec8a84e9f04fbf0e21` | PRD baseline |
| `02_R1_SLACK_COMMUNICATION.md` | 1.0 | 70752 | `23bf8405c614fd23d4fb0c815e05394703304f61c00ed9ec92dff1325c2c4e95` | Documentary accepted |
| `03_R2_CODEX_INTEGRATION.md` | 1.0 + §19 | 99163 | `1dcf171a707c39ccc78c289dac04220da1f5548414220d3f3f029ea9d23e4a49` | Documentary accepted |
| `04_R3_EXECUTION_ENVIRONMENTS.md` | 1.0 + §20 | 155896 | `8ddd401a6db9632581759cdb181d975687a808ed1d3f8a406eb34a99ed2b64ad` | Documentary accepted |
| `05_R4_OPENCLAW_CAPABILITIES.md` | 1.0 + §20 | 156616 | `027ce3420fe68d853f067264ac1d4cfc17567d278bf31e1fb97e9bf8e15a3348` | Documentary accepted |
| `06_R5_AGENT_ORCHESTRATION.md` | 1.0 + §20 | 163515 | `201c9e761d20b0a3fad478b59d1df7a51f0a03894e833258bb155fec1f9d4605` | Documentary progression inherited |
| `07_R6_KNOWLEDGE_PERSISTENCE_RECOVERY.md` | 1.0 + §19 | 126995 | `e6151d62d2aa7561454bd6c8c110a691834b917705cf99cb9208c17668bfa821` | Documentary progression inherited |
| `08_R7_SECURITY_AUTHENTICATION_COST.md` | 1.0 + §19 | 137796 | `8fde01f8c137d507017a0a173ced241688beea4311636493624116cfdac0ff4c` | Documentary review PASS recommended; Owner acceptance pending |
| `PRODUCT_DECISION_ADDENDUM.md` | 1.0 · P0-D049 | 3507 | `d2183b9df903d8cf0fe38d19c4cbcd6cb67101bc237465b0d1d2ca0d3745661a` | Owner approved |
| `09_G1_CAPABILITY_GAP_ANALYSIS.md` | 0.9 + §27 reviewed | 685445 | `ee22c8adb37e5e3d5c86c8e763200a3cf5ea2e535cebb9617c948936c5d1d048` | Conditional documentary PASS; semantic decision-specific review pending |
| `10_A1_ARCHITECTURE_PROPOSAL.md` | 0.9 + §29 reviewed | 191167 | `aea4eb50884918a280f6ca411ae4fb02b8bec29f38ba62c88c7a0bc87b4743ef` | Conditional documentary PASS; Owner V1 hypothesis approved; technical commitment pending |
| `11_V1_POC_EXECUTION_PLAN.md` | 1.0 planning only | 29049 | `df7806f87ec766213fe42a540d12c47448afa344942508780639a786843bcd60` | V1 plan proposed; no live authorization or technical evidence |

## Preflight rules

1. Obtain exact raw bytes of every listed source, read all sources, and verify size, SHA-256 and required sections. Prefer directly attached matching bytes over stale project mounts/indexed copies; filename suffixes alone are not identity. Do not substitute pre-addendum copies. Do not hash extracted text or normalized line endings.
2. Verify R2 §19, R3 §20, R4 §20, R5 §20, R6 §19, R7 §19 and G1 §27. Historical HOLDs in older report bodies are superseded only by reviewed addenda. Record source provenance and actual path. If missing/mismatch, report exact blocker and ask for those bytes before dependent analysis; do not reconstruct missing content.
3. Preserve all stable IDs. R3-GAP-001, R3-Q-001, R4-GAP-001, R4-Q-001 are documentary resolved; R4-POC-001 documentary Pass only. All technical gaps Open, technical PoCs Pending, AC-01–20 Not Tested.
4. Update manifest on each new reviewed stage, record version/checkpoint and hash exact bytes; never silently replace a reviewed artifact. Manifest excludes its own digest. A Git commit may later anchor the full set; none has been created here.

5. Apply `PRODUCT_DECISION_ADDENDUM.md` (P0-D049) in addition to the original 48 product decisions. It is binding for G1 onward and refines cost policy only; historical source bytes and hashes are unchanged.

6. Apply G1 §27: primary-concern ID coverage is complete, semantic edges are not fully adjudicated. A1 must resolve retained decision-specific edges and all AC/hard-gate assertions before proposal approval; no technical closure or spending authority.

7. Apply A1 §29 independent review refinements and staged feasibility checks. Owner has approved the architecture hypothesis for V1 planning; separate live fixture authorization is required. No technical gap closed; AC-01–20 Not Tested.

8. Apply V1 plan §1 for the exact Owner approval scope; §3 staged gates and §10 separate fixture authorization. Plan is not the V1 technical report, and no VAL/AC result has changed.

# AIEW PoC

AIEW (AI Engineering Workspace) is a proposed workspace for coordinating governed software-engineering work across communication, agent orchestration, execution environments, durable knowledge, and review workflows.

This repository is a disposable technical-validation workspace. It is intended to test feasibility and security hypotheses before any future production AIEW implementation. It is not the production application, does not promise production readiness, and must not be used with production repositories or credentials by default.

## Validation hypothesis

V1 evaluates Candidate C: a lightweight custom orchestration modular monolith using TypeScript/Node.js, SQLite, direct Codex App Server integration, Slack Socket Mode, local execution, and a standard-SSH target companion. W3 (no mandatory Workboard), K3 (independent knowledge management), S1 (subscription-first), conditional OpenClaw comparison, and P0-D049 (zero incremental cost first) are validation constraints and hypotheses, not proof of feasibility.

## Roadmap

The current milestone is H0a, a read-only repository/source-integrity and local-host feasibility preflight. Planned checkpoints are H1a, H2a/H2b, H3a, H0b/H4a, H4b, H1b, H3b, H5, H6, and H7. Live fixtures, inference, SSH connections, Slack apps, dependency installation, and production implementation require separate Owner authorization.

## Repository structure

- `docs/knowledge/` — versioned canonical research sources; raw bytes are integrity-checked against `SOURCE_MANIFEST.md`.
- `docs/validation/` — feasibility reports, trackers, and sanitized evidence manifests.
- `fixtures/` — disposable test-fixture area; no production code.
- `harnesses/` — future validation harness areas; not implemented in H0a.
- `evidence/` — sanitized public evidence only; raw or sensitive evidence stays outside Git.
- `AGENTS.md` — repository engineering and validation contract.

## Contribution and Git workflow

Create feature branches from the latest `main`, open pull requests against `main`, and never push directly to or merge `main`. The Project Owner performs squash merges. Review staged files for secrets and private data before publication; documentation or inventory evidence is not a technical validation pass.

## License

This project is released under the [MIT License](LICENSE).

## Current limitations

No PoC harness, dependencies, runtime integration, live inference, remote execution, Slack integration, isolation experiment, cost demonstration, or production implementation is included. All technical VAL records remain Pending and AC-01–20 remain Not Tested until authorized experiments produce repeatable evidence.

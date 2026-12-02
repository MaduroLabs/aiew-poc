# AIEW repository contract

## Purpose

This is a disposable technical-validation repository for AIEW. It validates feasibility and security hypotheses before a separate production implementation; it is not production code.

## Canonical sources and integrity

Treat the files under `docs/knowledge/` and its current `docs/knowledge/SOURCE_MANIFEST.md` as the canonical research baseline. The manifest's current version, filename rows, byte counts, and SHA-256 fingerprints are authoritative; do not hardcode a historical file count or substitute a stale list. Before dependent work, verify the manifest-derived file set, exact raw-byte sizes and fingerprints, and required reviewed sections. Do not normalize, regenerate, fabricate, or silently edit canonical sources.

## Approved V1 hypothesis

V1 evaluates Candidate C: a TypeScript/Node.js modular monolith, SQLite, direct Codex App Server, Slack Socket Mode, local and standard-SSH execution with a target-local companion, versioned Markdown knowledge, W3/K3, conditional S1 subscription-first, conditional OpenClaw comparison, and P0-D049 zero-incremental-cost-first. This is a validation hypothesis, not production approval.

## Product and security constraints

Enforce least privilege, explicit human approval, bounded scope, current authority, source integrity, credential isolation, process/effect fencing, public-evidence redaction, and truthful unknown/error handling. Do not infer isolation from installed tools, subscription eligibility from the current session, or zero incremental cost from documentary evidence. Never use production repositories, private data, or credentials without scoped authorization.

## Git and approval boundaries

Branch from the latest `main`; open pull requests directly against `main`; never push directly to or merge `main`, bypass checks, or change rulesets. The Project Owner performs squash merges. Live inference, SSH, Slack app creation, dependency installation, service provisioning, paid calls, authentication, and isolation experiments require separate Owner authorization. No unauthorized paid inference, procurement, or upgrade.

## PoC and evidence discipline

Keep fixtures disposable and synthetic. Record command, exit status, timestamp, anonymized host identity, result classification, artifact digest, limitation, and cleanup. Commit only sanitized evidence and manifests. A mock, inventory, help output, or documentary claim cannot pass a technical VAL or AC. Never fabricate validation results, billing facts, security enforcement, or runtime behavior.

## Milestones

Progress through H0a, H1a, H2a/H2b, H3a, H0b/H4a, H4b, H1b, H3b, H5, H6, and H7 only after checkpoint review and the applicable authorization packet. Stop on unsafe behavior, missing authority, sensitive disclosure, or an unknown effect. No automatic merge and no progression to later stages without review.

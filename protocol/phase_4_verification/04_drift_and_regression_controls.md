# Phase 4.4 — Drift & Regression Controls (Library Document)

- STATUS: DRAFT
- PURPOSE: Prevent long-term divergence between specs, code, and tests; define regression controls that keep the system coherent.
- GOLD_MASTER_RULE: Exactly 20 main points; each main point ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) Drift definition
Define drift types: spec drift, behavior drift, interface drift, data drift.

## 2) Drift detection mechanisms
Define checks that detect drift (contract tests, spec review, snapshots, invariants).

## 3) Spec-as-source-of-truth rule
Define when specs must be updated and when code must be changed back to match spec.

## 4) “Before DONE” drift check (mandatory)
Before marking a task done, verify implementation matches the current product spec.

## 5) Traceability enforcement
Define how features map to tests and plan steps; identify gaps.

## 6) Regression test policy
Define how new bugs require new tests and how to keep them targeted.

## 7) Golden files and fixtures
Define when golden files are appropriate and how to update them safely.

## 8) Schema drift controls
Define how schema changes are reviewed and verified; require migration tests.

## 9) Data invariants in production
Define invariant checks (constraints, background validators) and what happens on violation.

## 10) Interface versioning
Define interface versioning rules to avoid breaking clients.

## 11) Backward compatibility checks
Define checks for compatibility and what “breaking change” means.

## 12) Deprecation policy
Define how features/APIs are deprecated and how users are migrated.

## 13) Rollback readiness
Define what must exist to rollback safely (artifacts, flags, migrations).

## 14) Incident → regression loop
Define how incidents result in prevention steps and tests.

## 15) Tech debt drift controls
Define how tech debt is tracked and how it is prevented from silently growing.

## 16) Verification consistency across runs
Define how verification commands are kept stable and recorded.

## 17) Change review constraints
Define what changes require extra review and/or explicit user approval.

## 18) Documentation sync rules
Define when docs must change with code (behavior changes, new flags, config).

## 19) Audit trail requirements
Define what logs/commit history must contain to explain why a change happened.

## 20) Drift/regression exit checklist
Define what must be true to consider drift controlled for release.


# Phase 4.1 — Verification Strategy (Library Document)

- STATUS: DRAFT
- PURPOSE: Define how correctness is proven, what commands are canonical, and how verification stays consistent across runs.
- GOLD_MASTER_RULE: Exactly 20 main points; each main point ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) Verification philosophy
Define what “verified” means for this protocol (repeatable, automated, spec-aligned checks).

## 2) VERIFICATION_COMMAND (canonical)
Define the single canonical command that must pass for a step to be considered PASS.

## 3) RUN_COMMAND (manual validation)
Define the canonical run command used for manual checks and demos.

## 4) Verification scope per change type
Define which verification steps apply to doc changes, code changes, and config changes.

## 5) Unit vs integration vs e2e strategy
Define which behaviors require which test levels and why.

## 6) Coverage expectations (optional)
Define coverage expectations (if any) and how to avoid “coverage theater”.

## 7) Determinism and flake control
Define how to keep tests deterministic and how to handle flaky tests.

## 8) Performance verification
Define when performance testing is required and what constitutes acceptable results.

## 9) Security verification
Define security checks (lint, dependency scanning) and what blocks releases.

## 10) Accessibility verification (UI)
Define accessibility checks and minimal manual validation steps.

## 11) Data correctness verification
Define how to validate migrations, schema changes, and invariants.

## 12) Contract verification
Define how API/contracts are tested (schema validation, golden tests, pact tests).

## 13) Regression prevention strategy
Define how new bugs produce new tests and how regressions are avoided.

## 14) Drift verification
Define how to verify implementation remains aligned with the product spec.

## 15) Failure triage procedure
Define how to read failures, isolate root cause, and choose the smallest fix.

## 16) Retry protocol integration
Define how retries interact with verification (attempt counting and different approaches).

## 17) Human validation points
Define when the user must validate UX/behavior even if tests pass.

## 18) Verification logging
Define how verification results are recorded in commit logs and continuation logs.

## 19) Verification exit criteria
Define what must be true to consider the project verified enough for release.

## 20) Verification strategy exit checklist
Define the checklist for moving from build complete → release ready.


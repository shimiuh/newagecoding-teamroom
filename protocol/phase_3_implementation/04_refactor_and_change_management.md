# Phase 3.4 — Refactor & Change Management (Library Document)

- STATUS: DRAFT
- PURPOSE: Define how to change code safely over time without breaking specs, tests, or user expectations.
- GOLD_MASTER_RULE: Exactly 20 main points; each main point ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) Change classification
Classify changes: bugfix, refactor, feature, performance, security, docs.

## 2) Spec-first updates
Define when specs must be updated before code changes (behavioral changes).

## 3) Backward compatibility rules
Define what breaks compatibility and how to avoid it.

## 4) Migration/rollout strategy
Define how to roll out changes safely (migrations, flags, progressive rollout).

## 5) Refactor triggers
Define when refactors are justified and how to avoid “refactor for fun”.

## 6) Safe refactor patterns
Define patterns like “extract function”, “introduce adapter”, “add tests first”.

## 7) Incremental refactor planning
Define how large refactors are broken into micro-steps.

## 8) Golden behavior tests
Define how to capture behavior with tests before changing internals.

## 9) Dependency change control
Define how dependency updates are proposed, validated, and rolled back.

## 10) CI impact management
Define how to keep CI green and reduce flaky tests.

## 11) Handling flaky tests
Define how to detect, quarantine, and fix flaky tests deterministically.

## 12) Regression prevention
Define regression test additions based on bug class and risk.

## 13) Performance regression prevention
Define performance checks, budgets, and how to detect regressions.

## 14) Security regression prevention
Define security checks and guardrails against reintroducing vulnerabilities.

## 15) Documentation drift prevention
Define how docs are updated alongside code changes.

## 16) Decision logging (ADR)
Define when to create/update ADRs for non-trivial decisions.

## 17) Rollback plan requirement
Define what constitutes a rollback plan and when it’s required.

## 18) Change review checklist
Define a checklist to run before marking a change DONE.

## 19) Change communication
Define release note expectations and stakeholder notifications (if applicable).

## 20) Change management exit checklist
Define what must be true to consider the change safely integrated.


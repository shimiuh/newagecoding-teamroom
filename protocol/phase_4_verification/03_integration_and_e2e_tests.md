# Phase 4.3 — Integration & E2E Tests (Library Document)

- STATUS: DRAFT
- PURPOSE: Define integration and end-to-end testing strategy that validates component interactions and real user journeys.
- GOLD_MASTER_RULE: Exactly 20 main points; each main point ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) Integration test definition
Define what integration tests cover (component boundaries, DB, real network stack).

## 2) E2E test definition
Define what e2e tests cover (full user journey through UI/API/storage).

## 3) Choosing integration vs e2e
Define decision rules for what gets which level of test.

## 4) Test environment requirements
Define what environments are needed (local, docker, ephemeral DB) and how they are created.

## 5) Test data seeding
Define how integration/e2e data is created and cleaned up.

## 6) Isolation and parallelization
Define how tests avoid cross-talk and how they can run in parallel safely.

## 7) API contract verification
Define how integration tests confirm API contracts and error models.

## 8) UI journey verification (if UI exists)
Define how e2e tests verify navigation, forms, and error handling.

## 9) Authentication in tests
Define how auth is handled in integration/e2e without leaking secrets.

## 10) External dependencies in tests
Define how third-party services are stubbed or sandboxed.

## 11) Flaky test prevention
Define patterns that cause flake (timing, animations, concurrency) and how to avoid.

## 12) Observability of tests
Define how test failures produce useful logs/screenshots/traces.

## 13) Performance checks (optional)
Define whether performance tests exist and where they run.

## 14) Security checks (optional)
Define security scanning and dynamic checks in the pipeline.

## 15) CI integration
Define how integration/e2e tests run in CI and what blocks merges/releases.

## 16) Test selection strategy
Define how to run targeted subsets locally vs full suite in CI.

## 17) Maintenance and refactors
Define how tests are updated when flows change without turning into busywork.

## 18) Minimal e2e “golden paths”
Define the minimal set of e2e tests required to prove the product works end-to-end.

## 19) Failure triage workflow
Define how to debug failures (re-run, collect artifacts, isolate).

## 20) Integration/e2e exit checklist
Define what must be true to consider end-to-end behavior verified.


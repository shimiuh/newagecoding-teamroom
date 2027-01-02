# Phase 4.2 — Unit & Component Tests (Library Document)

- STATUS: DRAFT
- PURPOSE: Define how to write, structure, and maintain unit/component tests that anchor behavior and prevent regressions.
- GOLD_MASTER_RULE: Exactly 20 main points; each main point ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) What qualifies as a unit test
Define what is in-scope for unit tests vs not (pure functions, small modules).

## 2) Component test definition (UI)
Define what component tests cover and where they sit between unit and e2e.

## 3) Test naming conventions
Define naming patterns that communicate behavior and scope.

## 4) Test structure conventions
Define Arrange/Act/Assert or Given/When/Then structure and why consistency matters.

## 5) Deterministic fixtures
Define fixture strategy to avoid time/network randomness.

## 6) Mocking guidelines
Define what to mock vs what to keep real; avoid over-mocking.

## 7) Time and randomness control
Define how to freeze time, seed randomness, and avoid flaky tests.

## 8) Error-path testing
Define required coverage of error states and invalid inputs.

## 9) Boundary and edge-case coverage
Define how to choose edge cases that are likely to break.

## 10) Test data builders
Define patterns for building test objects consistently.

## 11) Snapshot tests policy
Define when snapshot tests are allowed and how to keep them meaningful.

## 12) Assertion quality rules
Define how to assert behavior without being overly brittle.

## 13) Refactor-safe tests
Define how to write tests that survive refactors without hiding regressions.

## 14) Performance of test suite
Define how to keep unit tests fast and how to split slow tests.

## 15) Coverage measurement (optional)
Define how to measure coverage and what to do with results.

## 16) Test failure triage
Define how to interpret failures and identify likely causes.

## 17) Test maintenance rules
Define when to update vs delete tests and how to prevent dead tests.

## 18) “Bug → test” policy
Define how every fixed bug yields a regression test when feasible.

## 19) Minimal test bar
Define the minimum set of tests required per feature for “done”.

## 20) Unit/component exit checklist
Define the checklist for considering unit/component coverage sufficient.


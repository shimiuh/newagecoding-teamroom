# Phase 3.3 — Coding Standards & Style (Library Document)

- STATUS: DRAFT
- PURPOSE: Define coding conventions so autonomous changes remain consistent and maintainable.
- GOLD_MASTER_RULE: Exactly 20 main points; each main point ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) Readability-first rule
Prefer explicit, boring code over cleverness; prioritize maintainability.

## 2) Naming conventions
Define naming for files, modules, functions, variables, types, and tests.

## 3) Error handling conventions
Define how errors are represented, logged, and surfaced to the user.

## 4) Input validation conventions
Define where validation happens and how to keep it consistent.

## 5) Logging conventions
Define structured logging fields and what must never be logged.

## 6) Type safety conventions
Define how types are used (TypeScript/Python typing/etc) and what “good enough” means.

## 7) Testing conventions
Define test naming, structure, fixtures, and what needs unit vs integration coverage.

## 8) Dependency usage conventions
Define how third-party libs are introduced and how to avoid unnecessary deps.

## 9) API boundary conventions
Define what belongs in UI vs service layer vs data layer.

## 10) State management conventions
Define how state is stored and updated to prevent bugs.

## 11) Concurrency conventions
Define rules for async code, locks, and race condition avoidance.

## 12) Performance conventions
Define when to optimize, what to measure, and how to avoid premature optimization.

## 13) Security conventions
Define safe patterns for auth, secrets, and untrusted input.

## 14) Accessibility conventions (UI)
Define patterns that ensure accessible UI (labels, focus, contrast).

## 15) Internationalization conventions
Define patterns for locale/time/currency if relevant.

## 16) Documentation conventions
Define how to document code and how docs are kept in sync.

## 17) Refactoring conventions
Define safe refactor patterns and required verification steps.

## 18) Code review/self-review checklist
Define a checklist for reviewing diffs before marking a step done.

## 19) Anti-patterns list
Define what patterns are forbidden (copy-paste sprawl, magic constants, hidden side effects).

## 20) Standards exit checklist
Define what must be true for the codebase to be considered consistent.


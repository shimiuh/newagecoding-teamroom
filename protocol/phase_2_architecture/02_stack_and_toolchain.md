# Phase 2.2 — Stack & Toolchain (Library Document)

- STATUS: DRAFT
- PURPOSE: Select the implementation stack and define the deterministic commands used to build/test/run.
- GOLD_MASTER_RULE: Exactly 20 main points; each main point ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) Platform selection rules
Define how the target platform is selected when unspecified (web/api/cli/desktop/mobile).

## 2) Language selection rules
Define how the language is chosen based on platform and repo constraints.

## 3) Framework selection rules
Define how frameworks/libraries are selected (stability, ecosystem, simplicity).

## 4) Package manager selection
Define the canonical package manager and lockfile policy.

## 5) Repo layout conventions
Define directory structure conventions and where docs live.

## 6) Tool discovery procedure
Define how to scan the repo for build systems and language indicators.

## 7) Dependency installation procedure
Define deterministic install steps and what to do on failure.

## 8) Formatting rules
Define formatting tools/config and when they must run.

## 9) Lint/typecheck rules
Define lint/typecheck commands and their role in verification.

## 10) Test runner selection
Define how unit/integration/e2e tests are executed.

## 11) VERIFICATION_COMMAND persistence
Define how and where `VERIFICATION_COMMAND` is recorded and kept up-to-date.

## 12) RUN_COMMAND persistence
Define how and where `RUN_COMMAND` is recorded and kept up-to-date.

## 13) CI expectations
Define minimum CI checks (build, lint, tests) and required pass conditions.

## 14) Local dev ergonomics
Define expected local workflows (watch mode, hot reload, test filtering).

## 15) Environment variables policy
Define how env vars are documented, loaded, and protected.

## 16) Secrets policy
Define how secrets are handled and what must never be committed.

## 17) Dependency risk management
Define how to handle vulnerable deps, breaking updates, and lockfile drift.

## 18) Toolchain compatibility
Define minimum versions and how they are detected/documented.

## 19) Reproducibility requirements
Define what makes a build reproducible and how to ensure it.

## 20) Stack/toolchain exit checklist
Define what must be finalized before implementation begins.


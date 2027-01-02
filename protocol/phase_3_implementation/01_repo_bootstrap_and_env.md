# Phase 3.1 — Repo Bootstrap & Environment (Library Document)

- STATUS: DRAFT
- PURPOSE: Establish a runnable, verifiable development environment before feature implementation begins.
- GOLD_MASTER_RULE: Exactly 20 main points; each main point ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) Tool discovery (deterministic)
Scan the repo for build tooling (package manifests, build scripts) and record findings.

## 2) Environment version capture
Record runtime/tool versions (node/python/java/etc) when available.

## 3) Dependency install procedure
Define the canonical install commands and how failures are handled.

## 4) Baseline verification
Define the baseline command(s) that must pass before any code changes are attempted.

## 5) Minimal “hello world” run
Define how to prove the project runs in a minimal way (even if feature-incomplete).

## 6) Formatting and linting setup
Ensure format/lint configs exist and define how they are run.

## 7) Test harness setup
Ensure test runner exists; define default test command and structure.

## 8) VERIFICATION_COMMAND persistence (mandatory)
Persist the exact `VERIFICATION_COMMAND` in the project’s engineering doc so future runs stay consistent.

## 9) RUN_COMMAND persistence
Persist the exact `RUN_COMMAND` for manual verification.

## 10) Environment variables documentation
Define required env vars, defaults, and safe handling.

## 11) Secrets handling enforcement
Prevent committing secrets; ensure safe local storage patterns.

## 12) Local dev scripts
Define stable scripts (`dev`, `test`, `lint`, `build`) and their semantics.

## 13) Repo structure conventions
Define where code lives, where tests live, and where docs live.

## 14) Dependency pinning policy
Define lockfile expectations and when dependency updates are allowed.

## 15) Optional containerization
Define whether Docker/devcontainers are used and why.

## 16) Editor configuration (optional)
Define `.vscode` or equivalent configs, keeping them minimal.

## 17) CI parity goal
Define how local commands map to CI commands to avoid “works on my machine”.

## 18) Failure triage playbook
Define how to triage install/build failures deterministically.

## 19) Bootstrap exit checklist
Define what must be true to start feature work (tests run, commands persisted).

## 20) Bootstrap artifacts list
List which files are created/updated in bootstrap and their ownership.

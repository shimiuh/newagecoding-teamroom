# Phase 5.1 — Release Definition & Artifacts (Library Document)

- STATUS: DRAFT
- PURPOSE: Define what “release” means, what artifacts are produced, and what counts as “production-ready”.
- GOLD_MASTER_RULE: Exactly 20 main points; each main point ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) Release definition
Define what a “release” is for the target platform (web build, container image, binary, package).

## 2) Release scope
Define what is included/excluded in a release (features, docs, configs).

## 3) Build artifact types
Define artifacts produced (build output, docker image, installer, package).

## 4) Versioning strategy
Define how versions are assigned (semver or other) and when to bump.

## 5) Changelog expectations
Define how changes are summarized for humans and where changelog lives.

## 6) Release notes format
Define a standard release notes format (features, fixes, known issues).

## 7) Configuration and defaults
Define what configs are required for production and what defaults exist.

## 8) Environment-specific behavior
Define differences between dev/staging/prod and how they are controlled.

## 9) Secrets and credentials
Define how secrets are provided in production (never in repo).

## 10) Migration release policy
Define how DB/schema migrations are handled in releases.

## 11) Rollback artifacts
Define what must exist to rollback (previous versions, migration reversals/forward-only).

## 12) Verification before release
Define required verification commands and human validation steps.

## 13) Security review before release
Define security checks required before shipping.

## 14) Performance review before release
Define performance checks/budgets required before shipping.

## 15) Accessibility review before release
Define accessibility checks required before shipping (if UI).

## 16) License/compliance considerations
Define license scanning or compliance requirements if applicable.

## 17) Documentation completeness
Define minimum docs required (setup, run, verify, troubleshooting).

## 18) Support readiness
Define what must exist to support users (FAQ, known issues, contact path).

## 19) Release approval gates
Define when explicit user approval is required to ship.

## 20) Release exit checklist
Define what must be true to call the project “release-ready”.


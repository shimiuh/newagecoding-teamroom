# Phase 5.2 — Deployment & Delivery (Library Document)

- STATUS: DRAFT
- PURPOSE: Define how artifacts are delivered to users/environments and what “successful deployment” means.
- GOLD_MASTER_RULE: Exactly 20 main points; each main point ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) Deployment target definition
Define the target environment(s): local, staging, production, app store, etc.

## 2) Deployment ownership
Define what the agent may do vs what is user-owned (credentials, infrastructure).

## 3) Deployment strategy
Define the strategy (blue/green, rolling, canary, manual) and why.

## 4) Infrastructure assumptions
Define infra assumptions (cloud provider, hosting, DB, object storage) or explicitly mark unknown.

## 5) Configuration injection
Define how config/env vars are set at deploy time.

## 6) Secret injection
Define how secrets are provided securely in the deployment environment.

## 7) Build pipeline
Define steps from source → artifact → deploy, including gates.

## 8) Database migration execution
Define when/how migrations run and how to detect failures.

## 9) Health checks
Define health checks and what constitutes “healthy”.

## 10) Observability checks post-deploy
Define what metrics/logs must be checked after deploy.

## 11) Rollback procedure
Define how to rollback and the conditions that trigger rollback.

## 12) Downtime policy
Define whether downtime is allowed and expected maintenance windows.

## 13) Data backfill/reindex procedure
Define how backfills run safely and how progress is monitored.

## 14) Feature flag rollout
Define how flags are used to enable features gradually.

## 15) Compatibility testing
Define smoke tests across supported platforms/browsers/devices.

## 16) Deployment verification checklist
Define the post-deploy checks required before declaring success.

## 17) Incident response trigger
Define what constitutes an incident and the immediate steps to take.

## 18) Release communication
Define who is notified and how (release notes, email, in-app).

## 19) Deployment documentation
Define what documentation must be written for future deployments.

## 20) Deployment exit checklist
Define what must be true to consider deployment complete.


# Phase 5.4 — Maintenance & Ops (Library Document)

- STATUS: DRAFT
- PURPOSE: Define “day 2” operations: how to handle bugs, performance, incidents, and iterative improvements after release.
- GOLD_MASTER_RULE: Exactly 20 main points; each main point ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) Maintenance scope
Define what is maintained (product code, infra configs, docs) and what is explicitly not maintained.

## 2) Bug intake process
Define how bugs are reported, triaged, and turned into deterministic tasks.

## 3) Severity levels
Define severity levels (S0–S3) and response expectations.

## 4) Hotfix policy
Define when hotfixes are allowed and what verification is required.

## 5) Incident response workflow
Define how incidents are detected, escalated, and resolved.

## 6) Postmortem workflow
Define how postmortems are written and how action items are tracked.

## 7) Observability maintenance
Define how logs/metrics/traces are monitored and improved over time.

## 8) Performance monitoring
Define what performance metrics are tracked and what triggers investigation.

## 9) Security monitoring
Define how security issues are tracked and how dependency alerts are handled.

## 10) Data integrity monitoring
Define how data integrity is checked and what happens on corruption/violations.

## 11) Backup and restore drills
Define whether backup/restore is tested and how frequently.

## 12) Dependency update cadence
Define how often dependencies are updated and how updates are verified.

## 13) Compatibility testing cadence
Define how compatibility is retested across supported platforms/browsers.

## 14) Tech debt paydown policy
Define when tech debt is paid down and how it is prioritized.

## 15) Roadmap evolution
Define how new feature requests are evaluated and scheduled.

## 16) Support and feedback loop
Define how user feedback is captured and converted into requirements.

## 17) Documentation updates
Define when docs must be updated during maintenance.

## 18) Automation re-entry
Define how automation is restarted for new seeds/features without breaking invariants.

## 19) Decommissioning policy
Define what happens if the system is retired (data export, shutdown, communication).

## 20) Maintenance exit checklist
Define what must be true to consider maintenance processes established.


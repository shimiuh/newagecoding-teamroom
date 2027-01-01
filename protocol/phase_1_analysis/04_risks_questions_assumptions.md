# Phase 1.4 — Risks, Questions, Assumptions (Library Document)

- STATUS: DRAFT
- PURPOSE: Prevent guessing by making unknowns explicit, prioritized, and answerable.
- GOLD_MASTER_RULE: Exactly 20 main points; each main point ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) Risk taxonomy
Define risk categories: product risk, technical risk, security risk, schedule risk, dependency risk.

## 2) Risk scoring model
Define how to score likelihood × impact and what qualifies as a “stop-the-line” risk.

## 3) P0/P1/P2 question rules
Define what makes a question blocking (P0) vs non-blocking (P1/P2) and how assumptions are recorded.

## 4) Question writing style
Questions must be specific, answerable, and tied to an artifact/feature (avoid “what do you want?”).

## 5) Assumptions format
Define an assumptions format with: assumption, why, risk if wrong, how to validate, expiry/when to revisit.

## 6) Ambiguity inventory
Systematically scan the seed/spec for ambiguous terms (“fast”, “secure”, “simple”) and ask clarifying questions.

## 7) External dependency discovery
Identify external APIs/services/tools and whether access/keys are required.

## 8) Data risk
Identify data correctness and integrity risks (loss, duplication, corruption) and mitigation approaches.

## 9) Privacy risk
Identify what data is sensitive and how to avoid accidental exposure.

## 10) Security risk
Identify likely attack surfaces and what must be protected from day one.

## 11) Performance risk
Identify performance hotspots implied by the spec (large datasets, heavy queries, client rendering).

## 12) Operational risk
Identify what can go wrong in production (downtime, misconfig, backfills) and what to log/monitor.

## 13) UX risk
Identify confusing flows and potential user errors that would cause abandonment or support load.

## 14) Compatibility risk
Identify constraints from browsers/OS/devices and how to test them.

## 15) Delivery risk
Identify pipeline/release risks (missing CI, complex deploy) and mitigation.

## 16) Recovery strategies
Define what “recovery” means: retries, rollbacks, backups, migrations, feature flags.

## 17) Risk-to-plan linkage
Every high risk must map to a mitigation step in the plan and/or a spec requirement.

## 18) “Stop conditions” design
Define when the agent must stop and ask for help instead of guessing or thrashing.

## 19) Stage 2 gate readiness criteria (risk perspective)
Define what risk questions must be answered before the user can approve and unlock implementation.

## 20) Risk register exit checklist
Define minimum risk register completeness for proceeding to architecture.


# Phase 2.3 — Data Model & Storage (Library Document)

- STATUS: DRAFT
- PURPOSE: Define entities, relationships, invariants, and storage choices before writing persistence code.
- GOLD_MASTER_RULE: Exactly 20 main points; each main point ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) Data model scope
Define what data must exist for the MVP and what data is explicitly out-of-scope.

## 2) Entity list (canonical)
List all entities and their purpose; decide which are first-class vs derived.

## 3) Entity identity rules
Define primary keys/IDs, uniqueness constraints, and ID formats.

## 4) Relationship model
Define one-to-many/many-to-many relationships and ownership rules.

## 5) Field definitions
Define fields, types, validation rules, and defaults for each entity.

## 6) Invariants and constraints
Define invariants that must always hold (and how to enforce them).

## 7) Lifecycle rules
Define create/update/delete semantics and soft-delete vs hard-delete.

## 8) Auditability requirements
Define what must be auditable (who changed what, when) and retention policies.

## 9) Privacy classification
Define which fields are sensitive/PII and required protections.

## 10) Storage technology selection
Select DB/storage type and justify (SQL/NoSQL/files) based on constraints.

## 11) Migration strategy
Define how schema changes are applied safely and how to roll forward/back.

## 12) Indexing strategy
Define indexes based on expected queries; avoid premature optimization.

## 13) Query patterns
Define common query patterns and expected performance characteristics.

## 14) Transactions and concurrency
Define consistency requirements and how concurrent edits are handled.

## 15) Caching and denormalization
Define whether caching/denormalization is allowed and how to keep correctness.

## 16) Data validation layering
Define validation in UI, API, and DB layers; avoid relying on one layer only.

## 17) Seed/test data strategy
Define how sample data is represented for development and tests.

## 18) Backups and recovery
Define backup expectations and recovery steps (even if “not supported” in MVP).

## 19) Data model verification
Define how to test invariants (unit tests, integration tests, migration tests).

## 20) Data model exit checklist
Define what must be true for Stage 2 review readiness.


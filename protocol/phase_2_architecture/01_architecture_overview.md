# Phase 2.1 — Architecture Overview (Library Document)

- STATUS: DRAFT
- PURPOSE: Define the system at a blueprint level: components, responsibilities, and data/control flow.
- GOLD_MASTER_RULE: Exactly 20 main points; each main point ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) Architecture goals
State what the architecture must optimize for (simplicity, speed, offline-first, compliance, cost).

## 2) Architecture constraints
List constraints from the seed (platform, integrations, security, latency, team skill).

## 3) System context diagram (C4 L1)
Define external actors/systems and boundaries.

## 4) Container diagram (C4 L2)
Define top-level containers (frontend, backend, db, workers) and their communication.

## 5) Component responsibilities
Define each component’s single responsibility and what it must not do.

## 6) Data flow (happy path)
Describe request/command flow end-to-end for primary use cases.

## 7) Failure modes flow
Describe what happens on network failure, partial writes, retries, and timeouts.

## 8) State management strategy
Define where state lives (client/server/db) and how it is synchronized.

## 9) API boundary definition
Define which responsibilities are server-owned vs client-owned.

## 10) AuthN/AuthZ architecture (if applicable)
Define how identity is established and how authorization decisions are made.

## 11) Storage architecture
Define the persistence layer(s) and what data is stored vs derived.

## 12) Background processing
Define whether background jobs/workers exist and what tasks they handle.

## 13) Caching strategy
Define caches (if any), invalidation approach, and correctness implications.

## 14) Observability architecture
Define logs/metrics/traces and how they map to components.

## 15) Security posture
Define baseline protections (secrets, transport security, input validation).

## 16) Performance budget allocation
Define budgets per layer (client rendering, network calls, db queries).

## 17) Deployment shape
Define environments (dev/staging/prod), and how configs differ.

## 18) Scalability assumptions
State expected scale now vs later and what design choices defer scaling complexity.

## 19) Architectural decision record (ADR) rules
Define how decisions are captured, revisited, and linked to requirements.

## 20) Architecture exit checklist
Define what must be true for Stage 2 review readiness.

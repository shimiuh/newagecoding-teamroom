# Phase 2.4 — API Contracts & Interfaces (Library Document)

- STATUS: DRAFT
- PURPOSE: Define explicit contracts between components (API/UI/CLI) to prevent implementation drift.
- GOLD_MASTER_RULE: Exactly 20 main points; each main point ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) Contract-first principle
Define why contracts are written before code and how they reduce ambiguity and rework.

## 2) Interface inventory
List all interfaces: UI ↔ API, API ↔ DB, service ↔ service, CLI ↔ filesystem, etc.

## 3) API style selection
Choose a style (REST/GraphQL/RPC) and document constraints and rationale.

## 4) Endpoint/resource modeling
Define resources, operations, and naming conventions.

## 5) Request/response schema
Define payload shapes, types, and versioning strategy.

## 6) Validation and error model
Define validation rules and a consistent error format.

## 7) AuthN/AuthZ behavior
Define how auth is handled at boundaries and how errors are returned.

## 8) Pagination and filtering
Define pagination, sorting, filtering patterns, and defaults.

## 9) Idempotency rules
Define idempotent operations and how retries are safe.

## 10) Rate limiting and abuse protection
Define rate limits, throttling behavior, and error responses.

## 11) Backward compatibility
Define rules for making compatible changes and handling breaking changes.

## 12) Time/date semantics
Define timezone handling, timestamps, and serialization.

## 13) Localization semantics (if relevant)
Define how locale-specific formatting is handled (or explicitly not supported).

## 14) File upload/download semantics (if relevant)
Define size limits, storage policy, and security constraints.

## 15) Webhooks/events (if relevant)
Define event contracts, retries, and delivery guarantees.

## 16) Client contract tests
Define how contracts are tested (schema validation, golden files, contract tests).

## 17) Documentation strategy
Define how contracts are documented and kept in sync with implementation.

## 18) Mocking strategy
Define how to mock interfaces for development and tests.

## 19) Interface drift prevention
Define checks to prevent silent drift between client and server behavior.

## 20) API/contracts exit checklist
Define what must be true for Stage 2 review readiness.


# Phase 1.1 — Seed & Scope (Library Document)

- STATUS: DRAFT
- PURPOSE: Convert the raw seed into a scoped, testable problem statement and MVP boundary.
- GOLD_MASTER_RULE: This document must contain exactly 20 main points; each main point must be expanded to ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) Seed ingestion rules (read-only)
Read `protocol/ORIGINAL_DESCRIPTION.md` as immutable truth. Do not rewrite it; only derive structured artifacts and questions.

## 2) Seed sufficiency check (pre-automation)
Determine if the seed is sufficient to start automation without guessing core behavior; if insufficient, ask targeted questions and stop.

## 3) Canonical “one-liner”
Extract a single sentence describing what the product is and what outcome it produces for the target user.

## 4) Target user & context
Identify the primary persona, their environment, and what “normal day” constraints apply (devices, connectivity, workflows).

## 5) Problem statement
Rewrite the problem in a measurable, falsifiable form (“today vs desired future”).

## 6) Success criteria (“done means…”)
Define observable success for the MVP (what the user sees/does, and what “works” means).

## 7) MUST_HAVE_MVP expansion
Turn each MVP bullet into a short requirement sentence that can later become acceptance criteria.

## 8) NICE_TO_HAVE triage
Classify nice-to-haves into backlog categories (later release, stretch goal, out-of-scope).

## 9) Constraints & non-goals
Translate constraints into explicit rules that will affect architecture and scope (e.g., “no accounts”, “offline-first”).

## 10) Examples → requirements
Convert the seed’s examples into concrete input → behavior → output expectations.

## 11) Key nouns → candidate entities
List the main nouns and decide which are true domain entities vs incidental terms.

## 12) Key verbs → candidate actions
List the main verbs and decide which are core user actions vs background system actions.

## 13) MVP boundary (“what we will NOT build”)
Write explicit exclusions to prevent scope creep and to keep automation deterministic.

## 14) Assumptions (temporary, explicit)
If you must proceed without information, record assumptions as temporary and generate questions to confirm.

## 15) Open questions generation
For every ambiguous entity/action, generate a specific question whose answer changes behavior or architecture.

## 16) Risk register (seed-level)
Identify high-risk unknowns (legal/security/data correctness/complexity) and note mitigation paths.

## 17) Acceptance criteria seed set
Draft 3–10 initial acceptance criteria statements covering the MVP end-to-end.

## 18) Traceability start
Establish a mapping from each MVP feature → spec section → planned steps (so drift can be detected later).

## 19) Review-ready checkpoint definition
Define what must be true at the end of Phase 2 so the user can approve specs confidently (Stage 2 Gate).

## 20) Phase exit checklist
A Phase 1 exit is valid when the seed has been converted into: a scoped MVP, explicit non-goals, initial acceptance criteria, and a list of P0 questions (if any).

# Phase 1.2 — Personas & Roles (Library Document)

- STATUS: DRAFT
- PURPOSE: Define who uses the product, what they can do, and what “success” and “failure” looks like per role.
- GOLD_MASTER_RULE: Exactly 20 main points; each main point ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) Primary persona definition
Define a specific primary persona (not “user”) including job/function, environment, and decision-making authority.

## 2) Persona goals hierarchy
Separate persona goals into: primary outcome, supporting outcomes, and “nice-to-have” outcomes.

## 3) Persona pain points (current state)
List concrete pains the product alleviates; avoid vague claims (“it’s slow”) without examples.

## 4) Persona constraints
Document hard constraints (time, device limits, compliance requirements, connectivity, permissions).

## 5) Secondary personas
Define secondary roles that interact with or depend on the primary persona’s work (manager, auditor, collaborator).

## 6) Admin vs operator vs viewer
Define standard role archetypes and which persona maps to which archetype.

## 7) Role permissions matrix (draft)
Draft a permissions matrix: role × capability, including “can view”, “can edit”, “can delete”, “can approve”.

## 8) Identity assumptions
Decide whether identity/auth exists in MVP; if unclear, generate a P0 question.

## 9) Account lifecycle
Define how accounts/identities are created, recovered, disabled, and removed (even if “not supported”).

## 10) Onboarding flow expectations
Describe the first-run experience and what minimal setup is required before value is delivered.

## 11) Success path narrative
Write a narrative of a successful session for the primary persona (from start to achieved outcome).

## 12) Failure path narrative
Write a narrative of a failed/blocked session and what the product must do to recover gracefully.

## 13) Trust & safety expectations
Define what the persona expects regarding privacy, data retention, and visibility of actions.

## 14) Collaboration assumptions
Define whether work is single-user or multi-user, and what collaboration means (sharing, comments, approvals).

## 15) Notifications & messaging
Define when the persona expects notifications, how urgent they are, and where they appear.

## 16) Accessibility & usability needs
Document any requirements for accessibility and usability (keyboard use, screen readers, clarity).

## 17) Internationalization/localization
State whether multiple locales/timezones/currencies/languages must be supported.

## 18) Persona-driven non-functional requirements
Translate persona needs into measurable NFRs (latency expectations, offline mode, reliability).

## 19) Persona-driven edge cases
List edge cases that come from real-world persona constraints (shared devices, intermittent connectivity, limited permissions).

## 20) Persona sign-off checklist
Define what must be true to consider personas “complete enough” to proceed to architecture (clear roles, permissions, and journeys).


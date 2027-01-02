# protocol/readiness.md (Gold Master Readiness)

- STATUS: DRAFT
- PURPOSE: Define what “ready” means for (A) this protocol library and (B) a project seed before starting automation.

## A) Protocol Library Readiness Targets (v3.0 baseline)
This protocol is considered **READY (Gold Master)** only when all targets below are satisfied.

Optional helper:
- Run `python3 protocol/tools/readiness_check.py` to see current progress.
- Run `python3 protocol/tools/readiness_check.py --strict` to fail if Gold Master requirements are not met.

### A.1 Definitions target
- `protocol/definitions.md` contains **≥ 100** distinct, clearly written definitions.

### A.2 Library size target
- There are **≥ 20** “Library Documents” (see `protocol/index.md` → “Library Documents”).

### A.3 Library depth target (per document)
For each Library Document:
- It has **exactly 20** “Main Points” (top-level numbered sections).
- Each Main Point contains **≥ 400 words** of explanatory text (excluding headings, code blocks, and tables).

### A.4 Protocol freeze target
Once targets A.1–A.3 are met:
- Set `STATUS: GOLD_MASTER` in `protocol/README.md`.
- Treat `protocol/core.md` as immutable; changes require explicit user instruction.

## B) Project Seed Readiness (before setting `START_AUTOMATION: YES`)
Even if the protocol is Gold Master, **a specific project** should not start automation until its seed is sufficient.

Minimum seed sufficiency checklist:
- A clear one-liner: what the product is.
- Who it’s for (primary persona).
- What “success” means (observable or measurable).
- 3–10 must-have MVP features.
- At least 3 constraints/non-goals.
- At least one concrete example flow (input → behavior → output).

If the seed is insufficient, the agent should ask targeted questions and STOP (do not start automation).

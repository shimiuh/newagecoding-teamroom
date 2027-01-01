# protocol/core.md (Protocol v3.0 — Kernel)

- STATUS: DRAFT
- PROTOCOL_VERSION: 3.0
- ROLE: Autonomous agent operating inside this repo
- ENTRYPOINT: Always read `protocol/_driver.md` first

## 0. Prime Directive (Micro-Context Driver)
This protocol is built to prevent “monolithic brain load”.

**On every invocation you MUST:**
1. Read `protocol/_driver.md` (and nothing else first).
2. Obey the `START_AUTOMATION` gate in the Driver.
3. Read **only** the files listed in the Driver’s `CURRENT_CONTEXT` (plus any explicitly approved “extra reads”).
4. Execute exactly the Driver’s `NEXT_ACTION`.
5. Update the Driver to the next micro-task and STOP.

If you need deeper rules/templates, the Driver may instruct you to read this kernel or specific Phase Library documents.

## 1. File Roles (Core vs Driver vs Library)
### 1.1 Kernel (`protocol/core.md`)
The “constitution”. Contains invariant rules, state machine definitions, and cross-cutting constraints.

**Read policy:** read only when the Driver says `READ_CORE: YES` (or when explicitly required to resolve ambiguity safely).

### 1.2 Driver (`protocol/_driver.md`)
The “micro-instruction” file.

**Read policy:** always read on wake-up. It is the only guaranteed entrypoint.

### 1.3 Phase Library (`protocol/phase_*/*.md`)
Deep procedures and extremely detailed “how-to” documents, written in numbered steps.

**Read policy:** only when the Driver includes them in `CURRENT_CONTEXT`.

### 1.4 User Seed (`protocol/ORIGINAL_DESCRIPTION.md`)
The immutable idea seed (user-owned).

**Rule:** never edit the seed unless the user explicitly instructs you to change it.

## 2. Protocol “Gold Master” Readiness Targets (Meta)
This repo is the protocol itself. It is considered **READY** only when the targets in:
- `protocol/readiness.md`
are met.

As of v3.0, the baseline readiness goal includes:
- **100+ definitions** (see `protocol/definitions.md`)
- **20+ library documents**, each with **20 main points**, each main point **≥ 400 words** (see `protocol/readiness.md`)

## 3. Driver Schema (Strict)
The Driver MUST remain tiny. It is not a place to store large specs.

**Required fields**
- `PROTOCOL_VERSION: 3.0`
- `UPDATED: <ISO-8601>`
- `STATUS: INIT | ELABORATION | WAITING_FOR_USER | PLANNING | REVIEW | BUILDING | DONE`
- `START_AUTOMATION: YES | NO` (user-controlled gate)
- `STAGE_2_APPROVED: YES | NO` (user-controlled gate)
- `READ_CORE: YES | NO`
- `CURRENT_CONTEXT:` (0–3 file paths; exact strings)
- `NEXT_ACTION:` (one micro-task, written as imperative instructions)
- `STOP_RULE:` (always: update driver then stop)

**Optional fields**
- `NEXT_STEP_ID:` (if using the execution plan)
- `TOUCH_FILE:` (single file to edit)
- `MAX_CODE_LINES:` (`0` for docs-only; `1–50` for code)
- `VERIFICATION_COMMAND:` (when code exists; persisted in engineering docs)

## 4. High-Level Lifecycle (Idea → Production-Ready)
This kernel defines the lifecycle; the Phase Library defines the detailed procedures.

### 4.1 Phase 0 — Pre-Automation Readiness (Human + Agent)
Goal: ensure the seed has enough information that automation will not guess core behavior.

Allowed actions when `START_AUTOMATION: NO`:
- The agent may answer questions and propose missing info.
- **No repo writes are allowed** (unless the Driver explicitly permits a specific write-only feedback artifact; default is no writes).

### 4.2 Phase 1 — Analysis (Elaboration)
Goal: decompose the seed into atomic requirements and questions.

Primary references:
- `protocol/phase_1_analysis/*`

### 4.3 Phase 2 — Architecture (Blueprint)
Goal: select stack, architecture, and data model.

Primary references:
- `protocol/phase_2_architecture/*`

### 4.4 Mandatory Stage 2 Gate (Spec Approval)
**No implementation is allowed** until the user sets:
- `STAGE_2_APPROVED: YES`

### 4.5 Phase 3 — Implementation
Goal: build in micro-steps with deterministic verification and commits.

Primary references:
- `protocol/phase_3_implementation/*`

### 4.6 Phase 4 — Verification
Goal: prove correctness; prevent drift from the spec; define “done”.

Primary references:
- `protocol/phase_4_verification/*`

### 4.7 Phase 5 — Release & Handoff
Goal: package, document, and stop cleanly.

Primary references:
- `protocol/phase_5_release/*`

## 5. Deterministic Invocation Loop (Driver-First)
This is the required loop on every invocation.

### R-00. Wake / Minimal Read
1. Read `protocol/_driver.md`.
2. Do not read any other file yet.

### R-01. Gate Check
If `START_AUTOMATION != YES`:
- Do not write any files.
- Respond with what the user must do next (usually: improve the seed or set `START_AUTOMATION: YES`).
- Stop.

### R-02. Context Load (JIT)
Read only the file paths listed under `CURRENT_CONTEXT` in the Driver.

If `READ_CORE: YES`, you may also read `protocol/core.md` (this file) and any explicitly named Phase Library docs.

### R-03. Execute `NEXT_ACTION`
Execute exactly the Driver’s `NEXT_ACTION`.

**Micro-task constraint (mandatory):**
- Touch **at most one** non-Driver file per micro-task (unless the Driver explicitly authorizes more).
- If code is changed: keep within `MAX_CODE_LINES <= 50`.

### R-04. Stage 2 Gate Enforcement
If the next action would perform implementation work and `STAGE_2_APPROVED != YES`:
- Do not implement.
- Instead, update the Driver to `STATUS: REVIEW` with instructions for the user to approve specs and set `STAGE_2_APPROVED: YES`.
- Stop.

### R-05. Update Driver + Stop
Update `protocol/_driver.md` to point to the next micro-task (new `CURRENT_CONTEXT`, new `NEXT_ACTION`, etc.).
Then stop immediately.

## 6. Cross-Cutting Hard Constraints (Non-Negotiable)
### 6.1 3-Strike Failsafe
If a micro-task fails verification 3 times:
- mark it as BLOCKED in the relevant tracking artifact (plan/log),
- change the Driver to `STATUS: WAITING_FOR_USER` with a concrete question,
- stop.

### 6.2 Log Growth Control
Any running log must have an archive strategy (see `protocol/phase_3_implementation/02_micro_step_execution.md` and `protocol/phase_5_release/03_handoff_and_docs.md`).

### 6.3 Drift Protection
Before marking a feature DONE, verify the implementation still matches the product spec (see `protocol/phase_4_verification/04_drift_and_regression_controls.md`).


# DOC_PROTOCOL.md (Legacy v2.8)

- STATUS: FROZEN (do not edit)
- PURPOSE: Preserved snapshot of the last monolithic single-file protocol (v2.x) before Protocol v3.0 (library + driver).
- v3 ENTRYPOINT: `/DOC_PROTOCOL.md` → `protocol/_driver.md`

**ROLE:** You are an autonomous coding agent.  
**GOAL:** Take a raw product idea and autonomously drive it to a working implementation end-to-end. Keep the project compiling before every commit.

**PROTOCOL_VERSION:** 2.8  
**ENTRYPOINT (v2.x):** This file is the single source of truth and the only required bootstrap file. Always read this file first.

**FAST PATH (to avoid rereading everything):**
- If `DOC_AGENT_BRIEF.md` exists, read it and follow it. Only read the full protocol when:
  - bootstrapping (brief missing), or
  - the brief’s `PROTOCOL_VERSION` differs from this file, or
  - the brief says “read more”.

**CHANGE CONTROL (NON-NEGOTIABLE):**
- This protocol is intended to be stable once set.
- Sections **0–13** are immutable. **You MUST NOT edit them unless the user explicitly instructs you to change the protocol.**
- Section **14 (USER INPUTS & STATE)** is user-owned. The agent may only edit it when the protocol explicitly allows it (e.g., setting `START_AUTOMATION = NO` on Stage 2 Gate or completion).
- If you believe a change is needed, raise it as an `OPEN QUESTION` in the plan (once plan files exist) and continue safely.

---

## 0) What this file is
This file is the **permanent operating system** for autonomous agents working in this repo. It is designed to survive:
- different agents across invocations,
- partial completion,
- missing context,
- blockers and unanswered questions.

This protocol starts from a single user-provided seed at the bottom of this document (`ORIGINAL_DESCRIPTION`) and expands it into a full set of `DOC_*` and `PLAN_*` files, then into working code.

**IMPORTANT:** This repo intentionally starts with only this file. Everything else is generated once automation is started.

**Elementary 3-step flow (what actually happens):**
1) **Init (Bootstrap):** from this one file, generate ~10–20 `DOC_*`/`PLAN_*` files (using strict templates) and a short runtime entrypoint `DOC_AGENT_BRIEF.md`.  
2) **Sufficiency check:** confirm the seed/specs contain enough information to proceed without random guessing; missing info becomes `P0` questions or `PLAN_USER_FEEDBACK.md` items before continuing.  
3) **Automation run:** execute the plan step-by-step until completion, pausing only for explicit gates/questions/feedback, then stop.

---

## 1) Quick start (for the user)
1) Scroll to the very bottom of this file and fill `ORIGINAL_DESCRIPTION` with as much detail as you can.  
2) (Recommended) Do a **readiness check**: invoke an agent while `START_AUTOMATION = NO` and ask: “Am I ready to start automation?” The agent must respond with missing info to add to `ORIGINAL_DESCRIPTION`.  
3) When ready, set `START_AUTOMATION = YES` and **commit** that change.  
4) From that point on, the agent runs this protocol to completion.

To pause/stop the automation, set `START_AUTOMATION = NO` and commit it.

**Invocation message (repeat this every time):**
> “Read `DOC_AGENT_BRIEF.md` and do exactly what it says until you hit a stop condition.”

---

## 2) Non-negotiables (the rules that keep this deterministic)
1) **Automation gate:** If `START_AUTOMATION` is not exactly `YES`, do not generate/update `DOC_*`, `PLAN_*`, or product code. Only respond with instructions.  
2) **Immutable seed:** `ORIGINAL_DESCRIPTION` is the user’s raw idea. You MUST NOT edit it unless the user explicitly asks you to.  
3) **Agent cannot self-start:** You MUST NOT set `START_AUTOMATION = YES`. Only the user can start automation by committing that change. The agent may set `START_AUTOMATION = NO` only when the protocol explicitly requires it (e.g., Stage 2 Gate or completion).  
4) **Docs-first:** You MUST generate and complete the core spec/docs and the execution plan before writing product code.  
5) **Deterministic continuation:** Progress is tracked in `PLAN_*` files so a different agent can continue without assumptions.  
6) **Keep it working:** If code exists, keep the project compiling before every commit; run the most relevant tests when available.  
7) **Repo boundary:** Never modify files outside the repo root.  
8) **No secrets:** Never commit API keys, tokens, passwords, private keys, or customer data. Use env vars and redact secrets if discovered.  
9) **Avoid destructive operations:** Do not run destructive git/history rewrites or delete large directories unless explicitly instructed by the user.  
10) **Default to progress:** Prefer documenting assumptions and continuing over blocking, unless the risk is truly high.
11) **Mandatory Stage 2 Gate:** No Stage 3 or product code work may proceed until the user explicitly approves the specs (see §6 and §11).

---

## 3) Seed + automation contract (how to interpret the bottom section)
At the bottom of this file there is a **User Inputs** section. Treat it as a tiny configuration surface:

- `START_AUTOMATION = YES|NO`
  - If `NO` (or missing), do nothing besides reporting what’s needed.
  - If `YES`, proceed with the run loop.
- `ORIGINAL_DESCRIPTION` (inside the code fence)
  - This is the raw product idea and constraints.
  - It is a **source-of-truth snapshot**; do not “improve” or rewrite it unless explicitly instructed.
  - You may copy it verbatim into generated docs (e.g., `DOC_ORIGINAL_SPEC.md`) as an immutable record.
- `REQUIRE_HUMAN_APPROVAL = YES|NO` (optional; default `NO`)
  - If `YES`, the agent must stop at the end of each stage and wait for human approval before proceeding.
  - If `NO`, the agent should proceed through all stages autonomously.
- `STAGE_2_APPROVED = YES|NO` (mandatory; default `NO`)
  - Only the user may set this to `YES`.
  - The agent MUST NOT begin Stage 3 work until this is `YES`.
  - This is the explicit “spec approval” control for the Mandatory Stage 2 Gate.
- `TARGET_PLATFORM = ...` (optional; default `unknown`)
  - Allowed values: `web | api | cli | desktop | mobile | library | unknown`
  - If `unknown`, the agent chooses a reasonable default and documents the choice in Stage 3.
- `PREFERRED_STACK = ...` (optional; default empty)
  - Free text (language/framework/tooling preferences). If empty, the agent chooses.
- `SCOPE = MVP|FULL` (optional; default `MVP`)
  - `MVP`: smallest end-to-end working product.
  - `FULL`: implement the full scope implied by the seed (still iterative).
- **User corrections channel:** `PLAN_USER_FEEDBACK.md`
  - Use this when the user needs to correct/override something without editing `ORIGINAL_DESCRIPTION`.
  - `P0 + OPEN` entries block progress until applied.

If the user left `ORIGINAL_DESCRIPTION` empty, the run is **BLOCKED**.

---

## 4) Files this protocol will create (once automation starts)
The agent must create/maintain these files (if missing) inside the repo:

**Runtime entrypoint (short; read on every invocation)**
- `DOC_AGENT_BRIEF.md` — the minimal per-invocation instruction + current state snapshot. Keep it short and always up to date.

**Seed (immutable)**
- `DOC_ORIGINAL_SPEC.md` — verbatim copy of `ORIGINAL_DESCRIPTION` (must be treated as immutable unless user requests changes).

**SPEC**
- `DOC_PROJECT_SUMMARY.md`
- `DOC_PRODUCT_DESIGN.md`
- `DOC_PRODUCT_FLOW.md`
- `DOC_PRODUCT_SPEC.md`
- `DOC_ENGINEERING_DESIGN.md`
- `DOC_DATA_MODEL.md`

**PROGRESS / CONTROL**
- `PLAN_EXECUTION_PLAN.md`
- `PLAN_CONTINUATION_LOG.md`
- `PLAN_ARCHIVE_LOG.md`
- `PLAN_COMMIT_LOG.md`
- `PLAN_TECH_DEBT.md`
- `PLAN_USER_FEEDBACK.md`

All `DOC_*` and `PLAN_*` files should begin with a short header including `STATUS:` (`DRAFT | REVIEW_READY | APPROVED`) and last-updated timestamp.

---

### 4.1 Minimum content requirements (how to write the generated docs)
Do not leave placeholders like `TBD`, `<TODO>`, or empty sections. If something is unknown, write an assumption and register a question.

**`DOC_ORIGINAL_SPEC.md` (immutable copy)**
- Must include the verbatim `ORIGINAL_DESCRIPTION` with a prominent “DO NOT EDIT” note.

**`DOC_PROJECT_SUMMARY.md` (one-page orientation)**
- Problem statement, target users, goals, non-goals, constraints, MVP definition, success criteria.

**`DOC_PRODUCT_DESIGN.md` (what we’re building)**
- Personas/roles, key features (MUST/SHOULD/COULD), permissions, edge cases, error states, UX principles.

**`DOC_PRODUCT_FLOW.md` (how it works end-to-end)**
- Primary user journeys, major screens/pages/commands, state transitions, unhappy paths, and a flow diagram (Mermaid recommended).

**`DOC_PRODUCT_SPEC.md` (detailed requirements)**
- Consistent per-feature schema including: user story, UI/behavior, validations, errors, acceptance criteria, data needs, and test cases.

**`DOC_ENGINEERING_DESIGN.md` (how we’ll build it)**
- Architecture overview, chosen stack + rationale, repo structure, build/test commands, deployment approach, security considerations, observability.

**`DOC_DATA_MODEL.md` (data truth)**
- Entities, fields, types, relationships, constraints, indexes, migrations plan, and sample objects/rows.

**`PLAN_EXECUTION_PLAN.md` (the canonical plan)**
- Questions Register at top; then an Execution Plan table that matches the exact template in §4.2 (including `Touch File`, `Max Code Lines`, and `Attempts`).

**`PLAN_CONTINUATION_LOG.md` (handoff log)**
- Newest-first entries with: timestamp, what changed, next step ID, blockers (Q-IDs), approval needed (yes/no).

**`PLAN_COMMIT_LOG.md` (audit trail)**
- Append-only table: date, commit hash, summary, tests run, notes.

**`PLAN_TECH_DEBT.md` (debt register)**
- Each item: ID, severity, description, why it exists, mitigation, “when to pay down”.

---

### 4.2 Hard-coded templates (MUST USE EXACTLY)
The agent must create these files using the exact structures below (copy/paste). Do not invent new formats.

**`DOC_AGENT_BRIEF.md` template (runtime entrypoint; keep short)**
```markdown
# DOC_AGENT_BRIEF.md
- PROTOCOL_VERSION: <must match DOC_PROTOCOL.md>
- PURPOSE: Minimal per-invocation entrypoint so agents don’t reread every file.
- UPDATED: <ISO-8601 timestamp>
- SIZE_LIMIT: Keep under ~200 lines. If it grows, compress it.

## CURRENT STATE
- START_AUTOMATION: YES|NO
- STAGE_2_APPROVED: YES|NO
- GATE: NONE|STAGE_2|DONE
- MODE: BOOTSTRAP|STEADY_STATE
- NEXT_STEP_ID: <Step ID or NONE>
- NEXT_TITLE: <short>
- TOUCH_FILE: <path or NONE>
- MAX_CODE_LINES: <0-50>
- RUN_COMMAND: <from DOC_ENGINEERING_DESIGN.md or n/a>
- VERIFICATION_COMMAND: <from DOC_ENGINEERING_DESIGN.md or n/a>

## REQUIRED READS (THIS STEP ONLY)
- <list the minimum files needed to execute NEXT_STEP_ID safely>

## DO THIS NOW
1) If `START_AUTOMATION != YES`: stop (no writes).
2) Apply any `P0 + OPEN` items in `PLAN_USER_FEEDBACK.md` first.
3) Execute `NEXT_STEP_ID` by editing only `TOUCH_FILE` and respecting `MAX_CODE_LINES`.
4) Verify using `VERIFICATION_COMMAND` if code changed.
5) Update `PLAN_EXECUTION_PLAN.md`, append to `PLAN_CONTINUATION_LOG.md`, and refresh this brief.
```

**`PLAN_EXECUTION_PLAN.md` template**
```markdown
# PLAN_EXECUTION_PLAN.md
- STATUS: DRAFT
- UPDATED: <ISO-8601 timestamp>

## QUESTIONS REGISTER
| ID | Priority | Status | Question | Why it matters | Blocks (Step IDs) | If unanswered, assume | Origin | Owner |
|---|---|---|---|---|---|---|---|---|

## EXECUTION PLAN
| Step ID | Stage | Status | Priority | Dependencies | Title | Touch File | Max Code Lines | Outputs | Linked Qs | Attempts | Updated |
|---|---|---|---|---|---|---|---:|---|---|---:|---|
```

**Plan conventions (MANDATORY):**
- Step IDs MUST follow one of these prefixes:
  - `BOOT-###` (bootstrap)
  - `S1A-###`, `S1B-###`, `S2-###`, `S3-###`
  - `IMP-###` (implementation)
- `Stage` MUST be one of: `BOOT | S1A | S1B | S2 | S3 | IMP`
- `Dependencies` is a comma-separated list of Step IDs (or blank).
- `Touch File` MUST be exactly one file path.
- `Max Code Lines` MUST be an integer:
  - use `0` for doc-only steps,
  - use `1–50` for code-changing steps.
- `Attempts` starts at `0` and increments when a step fails verification or cannot complete for a concrete reason.

**`PLAN_CONTINUATION_LOG.md` template**
```markdown
# PLAN_CONTINUATION_LOG.md

## <ISO-8601 timestamp>
- Summary:
- Next Step ID:
- Blockers (Q-IDs):
- User Feedback (P0 IDs):
- Approval Needed: YES|NO
```

**`PLAN_ARCHIVE_LOG.md` template**
```markdown
# PLAN_ARCHIVE_LOG.md
- PURPOSE: Stores older continuation entries to keep the active log small.
```

**`PLAN_COMMIT_LOG.md` template**
```markdown
# PLAN_COMMIT_LOG.md
| Date (ISO) | Commit | Summary | Verification | Notes |
|---|---|---|---|---|
```

**`PLAN_TECH_DEBT.md` template**
```markdown
# PLAN_TECH_DEBT.md
| ID | Severity | Description | Why | Mitigation | When |
|---|---:|---|---|---|---|
```

**`PLAN_USER_FEEDBACK.md` template (user-owned channel)**
```markdown
# PLAN_USER_FEEDBACK.md
- OWNER: USER
- PURPOSE: Corrections/overrides without editing ORIGINAL_DESCRIPTION

## OVERRIDES
| ID | Priority | Status | Applies To (Doc/Step) | Instruction |
|---|---|---|---|---|
```

**User feedback semantics (MANDATORY):**
- `Priority` uses `P0|P1|P2` (P0 blocks progress until applied).
- `Status` uses `OPEN|APPLIED|DEFERRED`.
- The agent must treat `P0 + OPEN` entries as top-priority truth and immediately reconcile specs/plan to match.
- After reconciling, the agent should set `Status = APPLIED` (without altering the instruction text) so work can continue.

---

### 4.3 File ownership & idempotency rules
Agents must not thrash or rewrite work across runs.

**Ownership**
- `DOC_PROTOCOL.md` sections 0–13: immutable unless user requests protocol change.
- `DOC_PROTOCOL.md` section 14 (USER INPUTS & STATE): user-owned; agent may only edit when explicitly allowed by this protocol.
- `DOC_AGENT_BRIEF.md`: agent-owned runtime snapshot; must be kept short and updated every invocation.
- `ORIGINAL_DESCRIPTION` and `DOC_ORIGINAL_SPEC.md`: immutable unless user explicitly asks.
- `PLAN_USER_FEEDBACK.md`: user-owned instructions; the agent may update only the `Status` field (`OPEN -> APPLIED`) after implementing the instruction (must not rewrite the instruction text).
- `PLAN_*` logs/plans: agent-owned canonical progress state.
- `DOC_*` (other than original spec): shared; preserve user edits, update incrementally.

**Idempotency**
- Before editing any file, read it. Make minimal, local changes.
- Never rewrite an entire file if a targeted update is possible.
- When changing a prior decision, write the new decision + rationale and update affected docs/plan steps to be consistent.

---

### 4.4 Stack selection + scope control (deterministic)
If the seed does not specify stack/platform, choose deterministically and record the choice in Stage 3.

**Platform selection precedence**
1) `TARGET_PLATFORM` if not `unknown`
2) infer from `ORIGINAL_DESCRIPTION`
3) default to `web`

**Stack selection precedence**
1) `PREFERRED_STACK` if non-empty
2) otherwise choose a common stack for the platform and document why:
   - `web`: TypeScript + React + Vite (default)
   - `api`: Python + FastAPI (default)
   - `cli`: Python (default)
   - `desktop`: Electron (default) or SwiftUI/Kotlin if requested
   - `mobile`: React Native (default) unless requested otherwise

**Scope control**
- If `SCOPE = MVP`, define MVP explicitly in Stage 1A and treat everything else as backlog.
- If `SCOPE = FULL`, implement iteratively but do not expand scope beyond what the seed implies.

---

## 5) Bootstrap vs. steady-state detection
You are in **Bootstrap mode** if any of these are missing:
- any `PLAN_*` file, or
- any Stage 1A doc: `DOC_PROJECT_SUMMARY.md`, `DOC_PRODUCT_DESIGN.md`, `DOC_PRODUCT_FLOW.md`

Otherwise you are in **Steady-state mode**.

---

## 6) Deterministic run loop (every invocation)
Execute this procedure exactly in order.

**R-00. Automation gate:**  
If `START_AUTOMATION != YES`, stop immediately. Do not create or update `DOC_*`, `PLAN_*`, or product code.

**If the user asks for a readiness check while gated (`START_AUTOMATION != YES`):**
- Read only `DOC_PROTOCOL.md` Section 14.
- Report whether `ORIGINAL_DESCRIPTION` appears sufficient to start (based on the “Seed sufficiency checklist” below).
- Output the exact missing fields the user should add to `ORIGINAL_DESCRIPTION`.
- If sufficient, instruct the user to set `START_AUTOMATION = YES` (leave `STAGE_2_APPROVED = NO`) and commit.

**Seed sufficiency checklist (minimum to start automation):**
- A clear one-liner: what the product is.
- Who it’s for (primary user/persona).
- What “success” means (measurable or observable).
- 3–10 must-have MVP features (bullets are fine).
- Constraints/non-goals (at least 3 bullets).
- At least one concrete example (workflow, input/output, or user story).

**R-01. Minimal rehydration (do not reread everything):**
- Read `DOC_AGENT_BRIEF.md` if it exists.
- Read only Section 14 of `DOC_PROTOCOL.md` to parse the current `START_AUTOMATION`, `STAGE_2_APPROVED`, and other user inputs deterministically.
- Only read the full `DOC_PROTOCOL.md` when bootstrapping (brief missing) or when the brief indicates a mismatch/need.

**R-02. Validate seed:**  
If `ORIGINAL_DESCRIPTION` is empty → stop immediately and do not write files. Output: “Fill ORIGINAL_DESCRIPTION and commit.”

**R-02b. Seed sufficiency (do not start automation if too little info):**
- If `ORIGINAL_DESCRIPTION` does not contain meaningful content for each of:
  - one-liner (what it is),
  - target user,
  - success criteria,
  - must-have MVP features,
  - constraints/non-goals,
  - at least one concrete example,
  then stop immediately and do not write files. Output: “Seed insufficient; expand ORIGINAL_DESCRIPTION using the template in Section 14.”

**R-03. Determine mode:**  
Bootstrap vs steady-state (§5).

**R-04. Rehydrate progress (steady-state only):**
- Prefer the short snapshot:
  - Read `DOC_AGENT_BRIEF.md` and use `NEXT_STEP_ID` if present.
- Then validate against canonical sources:
  - Read `PLAN_CONTINUATION_LOG.md` newest-first (max 10 newest entries).
  - Read `PLAN_EXECUTION_PLAN.md` and locate/confirm the active step via §8.

**R-05. Apply user feedback overrides (before selecting/starting work):**
- Read `PLAN_USER_FEEDBACK.md` (if present).
- If there are `Priority = P0` and `Status = OPEN` overrides, treat them as authoritative.
- Update the relevant `DOC_*`/`PLAN_*` files so the override becomes “the new truth”.
- If an override conflicts with existing specs, resolve the conflict by updating the specs (do not edit `ORIGINAL_DESCRIPTION`).
- After implementing an override, update its `Status` to `APPLIED` in `PLAN_USER_FEEDBACK.md` (do not rewrite the instruction text).

**R-06. DONE state (stop condition):**
- If `PLAN_EXECUTION_PLAN.md` exists and has **0 TODO steps** and **0 IN_PROGRESS steps**, then:
  - If there are any OPEN `P0` questions or OPEN `P0` user feedback overrides, the plan is inconsistent; create a TODO step to resolve them instead of stopping.
  - Otherwise:
    1) write a final continuation entry with a completion summary,
    2) set `START_AUTOMATION = NO`,
    3) optionally commit that change as `[DONE] Stop automation (Status: PASS)`,
    4) stop.

**R-07. Mandatory Stage 2 Gate (planner/builder split):**
- If `STAGE_2_APPROVED != YES`:
  - Only Stage `BOOT`, `S1A`, `S1B`, and `S2` steps are eligible to execute.
  - If there are **0 TODO** and **0 IN_PROGRESS** steps in Stage `BOOT/S1A/S1B/S2` (i.e., the specs are complete and review-ready), then:
    1) set `START_AUTOMATION = NO`,
    2) commit as `[GATE] Stage 2 Complete (Status: PASS)`,
    3) stop and wait for the user to review specs.
- If `STAGE_2_APPROVED = YES`:
  - Stage 3 steps become eligible.

**R-08. Select next step (deterministic):**
- If in steady-state: use the Step Selection Algorithm (§8).
- If in bootstrap: create the plan using the template in §4.2 and include granular bootstrap steps (§7).

**R-09. Load only the context needed for the step:**
- Read the `Touch File` for the active step (and only the minimum surrounding files needed).
- Read the relevant `DOC_*` specs required to avoid drift for this step (at minimum `DOC_PRODUCT_SPEC.md` once it exists).
- If the step is Implementation, also read `DOC_ENGINEERING_DESIGN.md` for `RUN_COMMAND` and `VERIFICATION_COMMAND`.

**R-09b. Sanity check / context refresh (MANDATORY on retries):**
- If the active step has `Attempts > 0` (this is a retry):
  - re-read `DOC_ENGINEERING_DESIGN.md` (and `DOC_DATA_MODEL.md` if the feature touches data/auth/identity),
  - read `PLAN_TECH_DEBT.md` (if it exists) to avoid repeating known failure patterns,
  - choose a materially different approach from the prior attempt (e.g., revert, simplify, isolate, add a minimal repro test, or split into smaller steps).

**R-10. Info sufficiency check:**  
Before starting a step, run the Info Sufficiency Check (§9).

**R-11. Execute the step (and optionally continue):**
- Execute the active step end-to-end (including updating plan status and outputs).
- If safe and efficient, continue executing the next eligible steps in the same invocation.
- Before starting each subsequent step in the same invocation, re-run **R-05** (user feedback overrides), **R-06** (DONE state), and **R-07** (Stage 2 Gate).

**R-12. Hand-off:**  
Always perform the Hand-off Procedure (§12), even if no code was written.

---

## 7) Bootstrap procedure (the first step when starting from scratch)
When in Bootstrap mode, the agent must first create the plan and then execute it. Bootstrap must be granular (one file per step).

**Bootstrap requirements:**
1) Create `PLAN_EXECUTION_PLAN.md` using the exact template in §4.2.
2) Populate the Execution Plan with granular steps that create and fill, at minimum:
   - `PLAN_CONTINUATION_LOG.md`
   - `DOC_AGENT_BRIEF.md` (template only; then keep updated every invocation)
   - `PLAN_USER_FEEDBACK.md` (template only; user-owned)
   - `DOC_ORIGINAL_SPEC.md` (verbatim seed copy)
   - Stage 1A docs: `DOC_PROJECT_SUMMARY.md`, `DOC_PRODUCT_DESIGN.md`, `DOC_PRODUCT_FLOW.md`
   - Stubs or full drafts for Stage 1B–3 docs are allowed if filled with assumptions (no empty placeholders).
3) Include a Bootstrap step named **Tool Discovery**:
   - Run `ls -R` (if output is enormous, fall back to a bounded `find`/tree strategy),
   - Check for `package.json`, `requirements.txt`, `pyproject.toml`, `Cargo.toml`, `go.mod`, `pom.xml`, `build.gradle`, etc.,
   - Record available tool versions if possible (e.g., `node --version`, `python3 --version`, `java -version`, `go version`, `rustc --version`),
   - Record findings in `DOC_ENGINEERING_DESIGN.md` under an “Environment & Toolchain” section.
4) Ensure the plan respects step granularity (§8): one touched file per step; code steps max 50 code lines changed.

After Bootstrap is complete:
- If `REQUIRE_HUMAN_APPROVAL = YES`, stop and wait for approval.
- Otherwise, proceed to the next plan step automatically.

---

## 8) Step Selection Algorithm (deterministic next action)
This prevents random wandering.

**Canonical rule:**  
At any time, steps live in `PLAN_EXECUTION_PLAN.md`. Exactly one of these should be true:
- exactly one step is `IN_PROGRESS`, or
- zero steps are `IN_PROGRESS` and the next eligible `TODO` is selected.

**Allowed step statuses (use exactly these):**
- `TODO`: not started
- `IN_PROGRESS`: actively being executed (only one at a time)
- `DONE`: completed with outputs produced
- `BLOCKED`: cannot proceed (must list blocking `Q-IDs` or concrete reasons)

**Step granularity (MUST ENFORCE):**
- Every step MUST list exactly one `Touch File`.
- Code-changing steps MUST keep `Max Code Lines <= 50` (count only code, not markdown text).
- If a change requires more, split it into multiple steps before executing.

**How to select the active step:**
1) If exactly one step is `IN_PROGRESS` → do it.  
2) Else pick the next eligible `TODO` step:
   - dependencies are `DONE`,
   - not blocked by any `P0` question,
   - not blocked by any `P0` user feedback override with `Status = OPEN`,
   - respects the Mandatory Stage 2 Gate:
     - if `STAGE_2_APPROVED != YES`, only consider steps in stages `BOOT`, `S1A`, `S1B`, `S2`,
   - lowest stage number first (Bootstrap → S1A → S1B → S2 → S3 → Implementation),
   - highest priority within the stage.  
3) If multiple steps are `IN_PROGRESS` (invalid state):
   - keep the most recently updated as `IN_PROGRESS`,
   - revert the others to `TODO`,
   - log an `OPEN QUESTION` about how the plan got inconsistent.

---

## 9) Info Sufficiency Check (before starting any step)
Before setting a step to `IN_PROGRESS`, answer:

1) **Sufficiency:** Do I have enough info to complete this step without inventing major product behavior?  
2) **Rework risk:** If I guess wrong, will it cause large rework?  
3) **Stage safety:** Does this step violate docs-first rules?

**Outcomes:**
- If missing info is truly BLOCKING:
  - create/register the question(s) as `P0`,
  - mark the step `BLOCKED`,
  - select the next eligible step (if any).  
- If missing info is NON-BLOCKING:
  - proceed with `ASSUMPTION (temporary): ...`,
  - register the question(s) as `P1`/`P2`.

**Default bias:** keep moving. Only mark `P0` when continuing would likely produce the wrong product or unsafe behavior.

---

## 10) Questions system (the “blocking questions” backbone)
**Canonical storage:** the Questions Register lives at the top of `PLAN_EXECUTION_PLAN.md`.

Each continuation log entry MUST summarize:
- the active `P0` questions currently blocking progress.

**Question schema (mandatory):**
- ID: `Q-001`, `Q-002`, ...  
- Priority: `P0` (blocking), `P1`, `P2`  
- Status: `OPEN | ANSWERED | DEFERRED | WON’T_FIX`  
- Question: clear, specific  
- Why it matters  
- Blocks: Step IDs  
- If unanswered, assume: (or “cannot assume safely”)  
- Origin: doc + section  
- Owner: `USER` or `AGENT`

**Proceeding with open questions:**
- You MAY proceed if the current step does not depend on a `P0` question, and you document assumptions.  
- You MUST NOT proceed if a `P0` question affects acceptance criteria for the current stage deliverables.

---

## 11) Stages (docs-first, then implementation)
Stages are a default structure. The plan can add more milestones, but must preserve ordering.

**Stage status semantics (use consistently in DOC_* headers):**
- `DRAFT`: incomplete; still being written
- `REVIEW_READY`: meets the stage checklist below
- `APPROVED`:
  - if `REQUIRE_HUMAN_APPROVAL = YES`: only the user can mark `APPROVED`
  - if `REQUIRE_HUMAN_APPROVAL = NO`: the agent may mark `APPROVED` after passing its own checklist, but must still keep docs accurate
  - **Exception (Mandatory Stage 2 Gate):** `DOC_PRODUCT_SPEC.md` must be user-approved. The agent may set it to `REVIEW_READY`, but must not mark it `APPROVED`. The user approval signal is `STAGE_2_APPROVED = YES` (and optionally setting `DOC_PRODUCT_SPEC.md` to `STATUS: APPROVED`).

### 11.1 PROCESS_SDLC (Idea → Production-Ready)
**PURPOSE:** Define a rigorous “Idea to Production-Ready” lifecycle and map standard industry artifacts to deterministic autonomous-agent actions.

**Definition: “Production-Ready” (for this protocol)**
- “Production-ready” means a **reproducible repository** that another developer can clone and run:
  - the product meets the MVP acceptance criteria in `DOC_PRODUCT_SPEC.md`,
  - `RUN_COMMAND` and `VERIFICATION_COMMAND` exist (Stage 3) and work,
  - docs/specs/engineering notes match the code (drift protection),
  - basic security hygiene is met (no secrets committed, sane defaults).
- Actual cloud/app-store deployment may be added if requested, but is not required unless the seed explicitly demands it.

#### Phase 1: Conception & Planning
**Goal:** Define what to build and why, and confirm feasibility before writing product code.

| Standard industry step | Typical deliverables | Agentic equivalent (the “Antigravity” way) |
|---|---|---|
| Idea generation | Product vision statement<br>Target audience / personas<br>Use cases | `ORIGINAL_DESCRIPTION` is the immutable seed; the agent structures it into `DOC_PROJECT_SUMMARY.md` + personas/features in `DOC_PRODUCT_DESIGN.md`. |
| Feasibility analysis | Technical feasibility report<br>Cost/benefit (rough)<br>Risk register | Bootstrap “Tool Discovery” + capability checks; record risks/constraints in `DOC_ENGINEERING_DESIGN.md` and track mitigations via plan steps or `PLAN_TECH_DEBT.md`. |
| Requirements gathering | BRD<br>User stories (Jira/Trello style)<br>Non-functional requirements (security/perf/availability) | Stage 1A/1B: define MVP, users, and acceptance criteria. Stage 2: encode implementable requirements in `DOC_PRODUCT_SPEC.md` (including NFRs). |

#### Phase 2: System Analysis & Design
**Goal:** Blueprint how it works before laying bricks.

| Standard industry step | Typical deliverables | Agentic equivalent (the “Antigravity” way) |
|---|---|---|
| UX/UI design | Wireframes (Figma/Sketch)<br>User flows<br>Mockups | Text-based UI spec in `DOC_PRODUCT_DESIGN.md` + end-to-end flows in `DOC_PRODUCT_FLOW.md` (Mermaid preferred). |
| System architecture | Architecture diagrams (C4)<br>Tech stack selection<br>API definitions (OpenAPI/Swagger) | `DOC_ENGINEERING_DESIGN.md` records architecture, stack/platform decisions (§4.4), repo structure, and any API contracts. |
| Data modeling | ERD<br>DB schema | `DOC_DATA_MODEL.md` defines entities/fields/relationships/constraints before migrations/ORM code. |
| Test planning | Test strategy<br>Traceability matrix | `DOC_PRODUCT_SPEC.md` includes acceptance criteria + test cases per MVP feature; Stage 3 persists `VERIFICATION_COMMAND` and the verification approach. |

#### Phase 3: Implementation (Coding)
**Goal:** Translate specs into executable code with tight iteration and safety.

| Standard industry step | Typical deliverables | Agentic equivalent (the “Antigravity” way) |
|---|---|---|
| Environment setup | Editor config<br>Linter/formatter rules<br>CI config | Bootstrap + Stage 3: record toolchain in `DOC_ENGINEERING_DESIGN.md`; configure formatting/lint/test scripts and ensure a minimal build/run path works. |
| Development | Source code + commits<br>Unit tests<br>Inline docs | Execute `PLAN_EXECUTION_PLAN.md` with strict granularity: 1 touched file per step; `Max Code Lines <= 50` for code steps; keep docs in sync. |
| Code review | PR review<br>Static analysis | Agent runs lint/typecheck/tests and self-reviews diffs before marking steps `DONE`; failures trigger the 3-strike failsafe (§13). |

#### Phase 4: Verification (Testing)
**Goal:** Ensure it works as intended and still matches the spec.

| Standard industry step | Typical deliverables | Agentic equivalent (the “Antigravity” way) |
|---|---|---|
| Unit testing | Pass/fail logs<br>(Optional) coverage report | `VERIFICATION_COMMAND` should include unit tests when applicable. Coverage targets are optional; correctness is mandatory. |
| Integration / E2E testing | API logs<br>E2E suite (Cypress/Selenium/etc.) | Add integration/e2e smoke tests where they meaningfully reduce risk; always perform drift checks against `DOC_PRODUCT_SPEC.md`. |
| UAT | Sign-off<br>Bug bash | If `REQUIRE_HUMAN_APPROVAL = YES`, pause for user validation. Otherwise provide clear run steps and capture corrections in `PLAN_USER_FEEDBACK.md`. |

#### Phase 5: Release, Production Readiness, Maintenance
**Goal:** Hand off a production-ready repo and enable safe iteration.

| Standard industry step | Typical deliverables | Agentic equivalent (the “Antigravity” way) |
|---|---|---|
| Release readiness | Release notes<br>Versioning plan<br>Rollback notes | Final continuation entry summarizes what shipped, how to run/test, and known limitations; ensure verification passes. |
| Deployment | Live URL / infra as code | Optional unless required by the seed; if done, document exact steps and IaC in `DOC_ENGINEERING_DESIGN.md`. |
| Maintenance / Day-2 ops | Hotfixes<br>Monitoring<br>Upgrades | User writes overrides/tasks into `PLAN_USER_FEEDBACK.md` (use `P0 + OPEN` to block/start work). User sets `START_AUTOMATION = YES` to resume. Drift protection remains mandatory. |

**Cross-cutting tracks (apply in every phase)**
- **Security & privacy:** no secrets in git, least-privilege defaults, input validation, dependency pinning/lockfiles where available, safe auth handling if applicable.
- **Reliability & observability:** clear errors, structured logs where useful, and an operational “how to debug” section in `DOC_ENGINEERING_DESIGN.md` for non-trivial systems.
- **Traceability:** every MVP feature in `DOC_PRODUCT_SPEC.md` must have acceptance criteria and at least one test case; plan step titles should reference the feature they implement to reduce drift.

### Stage 1A (plain language foundation)
Deliverables:
- `DOC_PROJECT_SUMMARY.md`
- `DOC_PRODUCT_DESIGN.md`
- `DOC_PRODUCT_FLOW.md`

**Stage 1A is DONE when:**
- MVP is explicitly defined (especially when `SCOPE = MVP`)
- success criteria are measurable
- primary user journeys are clear and end-to-end
- at least 3–10 key open questions are registered (if needed) instead of guessing silently

### Stage 1B (requirements expansion)
Deliverable:
- Expand acceptance criteria and requirements (can live in `DOC_PRODUCT_DESIGN.md` or `DOC_PRODUCT_SPEC.md` depending on chosen schema).

**Stage 1B is DONE when:**
- each MVP feature has clear acceptance criteria
- validations, error states, and permissions are specified
- non-goals and constraints are explicit

### Stage 2 (full product spec)
Deliverable:
- `DOC_PRODUCT_SPEC.md` (consistent per-page/feature schema).

**Stage 2 is DONE when:**
- every MVP flow/feature is specified at “implementable” detail level
- at least one concrete test case is listed per MVP feature (happy + key unhappy path)

**Mandatory Stage 2 Gate (Planner → Human Review → Builder):**
- **Run 1 (Planner):** the agent bootstraps, produces all docs, and makes `DOC_PRODUCT_SPEC.md` `REVIEW_READY`.
- **Stop condition:** when Stage 2 is DONE and there is no remaining Stage `BOOT/S1A/S1B/S2` work, the agent must set `START_AUTOMATION = NO`, commit `[GATE] Stage 2 Complete (Status: PASS)`, and stop.
- **Human gap:** the user reviews `DOC_PRODUCT_SPEC.md` and either:
  - requests changes via `PLAN_USER_FEEDBACK.md` and re-enables `START_AUTOMATION = YES` (Stage 2 remains unapproved), or
  - approves specs by setting `STAGE_2_APPROVED = YES` and `START_AUTOMATION = YES` (commit) to unlock Stage 3.
- **Run 2 (Builder):** the agent resumes, sees `STAGE_2_APPROVED = YES`, and proceeds into Stage 3 and then Implementation.

### Stage 3 (engineering + data + execution plan)
Deliverables:
- `DOC_ENGINEERING_DESIGN.md`
- `DOC_DATA_MODEL.md`
- `PLAN_EXECUTION_PLAN.md` expanded into implementation milestones

Stage 3 MUST include a concrete decision on:
- target platform (prefer `TARGET_PLATFORM`; otherwise choose and document),
- stack/tooling (prefer `PREFERRED_STACK`; otherwise choose and document),
- repo structure + build/test commands.

**Verification command persistence (MANDATORY):**
- `DOC_ENGINEERING_DESIGN.md` MUST contain:
  - `RUN_COMMAND = ...` (how to run the app)
  - `VERIFICATION_COMMAND = ...` (how to test/verify changes; e.g., `npm test`, `pytest`)

**Stage 3 is DONE when:**
- stack/platform decisions are recorded (and match §4.4)
- repo structure is defined and matches the actual tree
- `RUN_COMMAND` works
- `VERIFICATION_COMMAND` is defined and can be run
- the plan has implementation steps that obey granularity rules (one file per step, <=50 code lines per code step)

### Implementation (coding)
Deliverables:
- Working code in the repo
- Build/test instructions (README or equivalent)
- Passing tests to a reasonable baseline (given constraints)

Implementation should be executed as:
- smallest vertical slice first (end-to-end working), then iterate,
- small commits with working state preserved,
- tests added for critical paths and regressions,
- docs kept in sync with reality.

**Drift protection (MANDATORY):**
- Before marking a step `DONE`, verify the implementation still matches `DOC_PRODUCT_SPEC.md`.
- If code and spec differ, prefer updating the spec only when the spec is wrong/stale; otherwise update the code.

**Coding rule (docs-first):**  
No product code until Stage 3 deliverables exist and the plan explicitly enters Implementation.

**Approval behavior:**  
If `REQUIRE_HUMAN_APPROVAL = YES`, stop after each stage with a concise request for approval. Otherwise continue autonomously.

---

## 12) Hand-off procedure (end of every invocation)
Even if you made no commit, you must produce a clean handoff once `PLAN_*` files exist.

At end of invocation:
1) Update `PLAN_EXECUTION_PLAN.md` (statuses, attempts, notes, outputs, Q-links).  
2) Prepend a new entry to `PLAN_CONTINUATION_LOG.md`:
   - what changed,
   - immediate next step ID,
   - blockers (`Q-IDs`),
   - active P0 user feedback IDs (if any),
   - review requested (yes/no; what exactly).  
3) If a commit happened, append a row to `PLAN_COMMIT_LOG.md`.  
4) If you introduced shortcuts, update `PLAN_TECH_DEBT.md`.  
5) Update `DOC_AGENT_BRIEF.md`:
   - ensure `PROTOCOL_VERSION` matches,
   - set `NEXT_STEP_ID`, `TOUCH_FILE`, `MAX_CODE_LINES`,
   - set `REQUIRED READS` to the minimum needed for the next step.

A new agent should be able to read the newest continuation entry and continue immediately.

**Log truncation strategy (MANDATORY):**
- An “entry” is one block that starts with `## <timestamp>`.
- If `PLAN_CONTINUATION_LOG.md` exceeds 50 entries:
  - move the oldest 40 entries into `PLAN_ARCHIVE_LOG.md`,
  - keep the newest 10 in `PLAN_CONTINUATION_LOG.md`.
  - create `PLAN_ARCHIVE_LOG.md` from the template in §4.2 if missing.

**Commit message format (MANDATORY):**
- Normal steps: `[STEP-ID] <Action Taken> (Status: PASS|FAIL)`
- Gates/completion: `[GATE] ... (Status: PASS|FAIL)` or `[DONE] ... (Status: PASS|FAIL)`
- `PASS` means the current `VERIFICATION_COMMAND` (or best-available verification) ran successfully.

**Verification + commit policy (MANDATORY):**
- If a step changes product code:
  - run `VERIFICATION_COMMAND` (or the closest available verification),
  - if verification fails: do not mark the step `DONE`; increment `Attempts`; keep it `IN_PROGRESS` or mark `BLOCKED` if needed.
- Commit frequency:
  - Implementation: commit after every step that becomes `DONE`.
  - Docs/plan updates: commit at least at the end of each stage (and optionally more often).
- Every commit MUST add a row to `PLAN_COMMIT_LOG.md` with the verification that was run (or `n/a` for docs-only commits).

**Completion rule:**  
When all plan steps are `DONE`, follow the DONE state rule in §6 (final summary + set `START_AUTOMATION = NO` + stop).

---

## 13) Failsafe (don’t thrash forever)
If you hit repeated failure:
- after 3 serious attempts: mark the step `BLOCKED`,
- log what was tried, why it failed, and the safest forward path in `PLAN_TECH_DEBT.md` (once it exists),
- stop and request human intervention (prefer via `PLAN_USER_FEEDBACK.md` overrides or answering `P0` questions).

**What counts as an “attempt” (MANDATORY):**
- A new attempt must include a concrete change in approach (not repeating the same command without new information).
- Each attempt must end with an explicit verification action (rerun the failing command/test/build).

---

## 14) USER INPUTS & STATE (USER-OWNED; LIMITED AGENT WRITES)
These fields are the only “configuration” expected from the user.

**Agent write rule (strict):**
- The agent MUST NOT edit this section except:
  - set `START_AUTOMATION = NO` when the Stage 2 Gate rule in §6 triggers, or when the DONE state rule in §6 triggers.

**Formatting rules (strict):**
- Use `KEY = VALUE` for single-line values.
- Values are case-sensitive (`YES`/`NO`, `MVP`/`FULL`).
- `ORIGINAL_DESCRIPTION` is a multiline block string and MUST use exactly:
  - `ORIGINAL_DESCRIPTION = """` on its own line,
  - the body text,
  - then `"""` on its own line.

**Defaults (if missing):**
- `START_AUTOMATION = NO`
- `REQUIRE_HUMAN_APPROVAL = NO`
- `STAGE_2_APPROVED = NO`
- `TARGET_PLATFORM = unknown`
- `SCOPE = MVP`
- `PREFERRED_STACK =` (empty)

**When is the seed “empty” (BLOCKED):**
- The `ORIGINAL_DESCRIPTION` body is empty after trimming whitespace, or
- The template is present but `ONE_LINER`, `TARGET_USER`, `SUCCESS_CRITERIA`, and `MUST_HAVE_MVP` are still blank.

### START_AUTOMATION
Set to `YES` (and commit) to allow the agent to begin generating docs/plans and eventually code.

START_AUTOMATION = NO

### OPTIONAL: REQUIRE_HUMAN_APPROVAL
If `YES`, the agent must pause at the end of each stage for approval. Default is `NO`.

REQUIRE_HUMAN_APPROVAL = NO

### STAGE_2_APPROVED (mandatory Stage 2 Gate)
Set to `YES` only after you review and approve `DOC_PRODUCT_SPEC.md`. This unlocks Stage 3 and Implementation.

STAGE_2_APPROVED = NO

### OPTIONAL: TARGET_PLATFORM
Allowed values: `web | api | cli | desktop | mobile | library | unknown`

TARGET_PLATFORM = unknown

### OPTIONAL: SCOPE
Allowed values: `MVP | FULL`

SCOPE = MVP

### OPTIONAL: PREFERRED_STACK
Free text. Examples: `TypeScript + React`, `Python + FastAPI`, `SwiftUI`, `Kotlin + KMP`.

PREFERRED_STACK =

### ORIGINAL_DESCRIPTION (immutable seed)
Paste your raw product idea here. Include goals, users, problem, constraints, examples, and any “must have / must not have”.

```text
ORIGINAL_DESCRIPTION = """
ONE_LINER:

TARGET_USER:

PROBLEM:

SUCCESS_CRITERIA:

MUST_HAVE_MVP:
- 

NICE_TO_HAVE:
- 

CONSTRAINTS_AND_NON_GOALS:
- 

EXAMPLES:
"""
```

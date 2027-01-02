# Phase 3.2 — Micro-Step Execution Loop (Library Document)

- STATUS: DRAFT
- PURPOSE: Define the deterministic inner loop for implementation: pick one micro-task, edit one file, verify, commit, log, stop.
- GOLD_MASTER_RULE: Exactly 20 main points; each main point ≥ 400 words for Gold Master (see `protocol/readiness.md`).

## 1) One-file rule
No single micro-task may edit more than one non-driver file unless explicitly authorized.

## 2) 50-line code change limit
Implementation steps must keep code changes ≤ 50 lines to reduce risk and thrash.

## 3) Step identification
Define stable step IDs and how they map to commits and logs.

## 4) Context minimization
Define how `CURRENT_CONTEXT` is chosen (2–3 files) and why this prevents “brain overload”.

## 5) Spec anchoring
Define which spec artifacts must be loaded to prevent drift for the current micro-task.

## 6) Pre-flight checklist
Define checks before editing: reproduce baseline, confirm step goal, confirm touch file.

## 7) Edit procedure
Define how to make minimal, focused edits that satisfy acceptance criteria.

## 8) Verification procedure (mandatory)
Define how to run `VERIFICATION_COMMAND` and what constitutes PASS/FAIL.

## 9) Failure handling (retry protocol)
Define retry behavior: read error, change approach, retry, increment attempts.

## 10) 3-strike failsafe (mandatory)
After 3 serious attempts, mark blocked and request human input.

## 11) Sanity/context refresh on retries
If attempts > 0, reload relevant engineering/data docs to avoid repeating the same mistake.

## 12) Commit policy
Define when to commit and what must be included (tests run, step id, status).

## 13) Commit message standard
Define the exact commit message format and what “PASS” means.

## 14) Log update policy
Define how continuation logs are appended and how “next action” is captured.

## 15) Log truncation strategy
Define how active logs are rotated into archives when they exceed limits.

## 16) Tech debt capture
Define when to write to the tech debt log vs when to fix immediately.

## 17) Blocking questions capture
Define where P0 questions live and how they block plan steps.

## 18) Drift check before DONE
Before marking DONE, verify the change still matches the product spec.

## 19) Stop condition per invocation
Define why the agent stops after a micro-task (predictability, cost control, human steering).

## 20) Execution loop exit checklist
Define what must be true to advance to the next micro-task.

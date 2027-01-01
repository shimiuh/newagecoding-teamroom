# protocol/_driver.md (Protocol v3.0 — Entrypoint)

- PROTOCOL_VERSION: 3.0
- UPDATED: <ISO-8601>
- STATUS: INIT
- START_AUTOMATION: NO
- STAGE_2_APPROVED: NO
- READ_CORE: YES

## CURRENT_CONTEXT
- protocol/ORIGINAL_DESCRIPTION.md
- protocol/phase_1_analysis/01_seed_and_scope.md

## NEXT_ACTION
1. If `START_AUTOMATION != YES`: do not write files. Respond with what the user must do to start (fill `protocol/ORIGINAL_DESCRIPTION.md`, then set `START_AUTOMATION: YES` in this driver, commit).
2. If `START_AUTOMATION = YES`: begin Phase 1 Analysis by following `protocol/phase_1_analysis/01_seed_and_scope.md` and update this Driver to the next micro-task.

## STOP_RULE
After completing `NEXT_ACTION`, update this Driver (state/context/next action) and stop.

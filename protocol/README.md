# Protocol v3.0 (High-Definition) — Library + Driver

- STATUS: DRAFT

This repo contains a **driver-first, micro-context** protocol for autonomous agents.

## Files (read order)
1. `DOC_PROTOCOL.md` (root): bootstrap loader (points to the Driver).
2. `protocol/_driver.md`: **the only file read on every wake-up**. Contains the current micro-task.
3. `protocol/core.md`: the kernel (“constitution”). Read only when the Driver says.
4. `protocol/phase_*/*.md`: detailed procedures (deep, numbered).

## Quick start (as a user)
1. Fill `protocol/ORIGINAL_DESCRIPTION.md`.
2. Set `START_AUTOMATION: YES` in `protocol/_driver.md` and commit.
3. Invoke an agent with: “Read `DOC_PROTOCOL.md` and follow the Driver.”

## Protocol readiness (Gold Master)
This protocol is considered “ready” only when the targets in `protocol/readiness.md` are met (100 definitions + 20 docs + deep word-count targets).

# Shelf labels

Generated in Teamroom from a reviewed feature plan.

Use Python 3.11 or later. Each module exposes solve(value).

## Open the application

After reviewing the code, run `node start.mjs` with Node 24.10 or newer and open the loopback address shown in the terminal. Stop it with Ctrl+C. Input is processed locally. Python modules need Python 3 on your PATH. This standalone runner is for trusted code only. Use the Teamroom sandbox for unreviewed candidates.

## Verification

### T1 · LabelCleaner Function

The `solve(value)` function takes a string as input (`value`) and returns a cleaned string. The cleaned string must have all leading/trailing whitespace removed, be converted to lowercase, and return an empty string if the input is blank.

    python3 -I -B -S verify.py src/task-1.py tests/task-1.json
    python3 -I -B -S verify.py src/task-1.py acceptance/task-1.json

Review code before running it on your machine. The Teamroom runner uses a separate disposable workspace for each check.

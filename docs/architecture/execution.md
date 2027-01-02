# Execution and trust boundaries

A single coordinator owns the SQLite ledger and local Git repositories. Browser sessions submit commands with the project revision and a request ID. The server checks membership and responsibility again for every command. A duplicate request matches the original fingerprint or fails. Browser tabs can be closed while the coordinator stays up.

## Roles and evidence

| Agent | Reads | Produces | Handoff and restrictions |
| --- | --- | --- | --- |
| Maya Chen · Product | Immutable seed, constraints and resolved choices | Brief or focused question | Product owner accepts the current brief. No code. |
| Theo Park · Architecture | Accepted brief and numbered requirements | Interfaces, ordered tasks, contracts, unit and independent examples | Design owner confirms coverage. No implementation can start early. |
| Jules Reed · Engineering | Assigned task, tests and relevant findings | A failing test commit followed by the bounded source change | Return a defect to the same issue. Jules cannot approve it. |
| Iris Patel · Review | Candidate, diff and executable unit evidence | Independent review and a finding when needed | A failed check ends that review. A new commit needs fresh evidence. Iris cannot edit the candidate. |
| Nina Brooks · QA | Reviewed candidate and separately held acceptance examples | Results, expected and observed values, reproduction steps | A failure retires the engineering approval and sends the task back for repair. |
| Leo Fischer · Release | Approved task evidence and integration history | Handoff packet, verification and rollback | The lead signs the release. No agent publishes or deploys. |

The authoritative role limits, assigned paths and checklists are in [contracts](../../lib/contracts.mjs), [the state machine](../../lib/state.mjs) and [the control map](../plan/controls.md). A job identifies a role, action, policy, approved scope, relevant context and current commit. Engineering edits one permitted source or test file at a time, counting additions and deletions together against a 50-line limit. Bootstrap templates and coordinator-generated records have a separate trusted path.

## What moves work

1. The coordinator validates a command and saves the new revision, event, successor jobs and outbound messages in one transaction. A job requires an active grant, available budget, current scope and unexpired lease. The default runner allows two assignments across projects and one executing assignment per project.
2. A worker receives a fresh directory containing only its assignment. The connector holds model and GitHub credentials. The coordinator routes the model request and validates typed output. Test results are compared outside the process running generated code. A test must demonstrate the expected initial failure before a new implementation is accepted for review.
3. Git objects can be created before commit of the database transaction. A durable ref operation advances the authorized branch only from the expected prior commit. Startup reconciles outstanding operations. A stale worker cannot save a late response. Each approval carries a revision, actor, policy, rationale and applicable controls.
4. The operator owns decisions and the first four gates by default. A task question cancels that task's lease. A whole-project scope decision may archive the current cycle and invalidate downstream approvals. Reviewers can record justified exclusions for human checklist entries. Automatic controls cannot be waived.
5. A linked project waits for confirmation of pending writes. The GitHub connector serializes writes per project. It reads the owner, repository, branch policy, exact head, base, merge tree, workflow, check identities and human review. Remote labels and card moves cannot advance a gate. Independent local work can proceed while a task question is open. A pending GitHub write can still hold the linked project.
6. Repeated infrastructure errors have bounded retries. Three failed verifications or three human returns at the same step require explicit direction. The lead can pause individual tasks, pause the project or cancel the run. A workspace administrator can halt the entire queue. Resume reconciles committed work. It cannot undo a write already accepted by GitHub.

## Data ownership

| Location | Stored data | Controls |
| --- | --- | --- |
| Private user directory | SQLite, imported plans, private marks, chat, approvals, saved list records and Git repositories | Owner-only directory and local OS security. Encrypted storage on the host is recommended. |
| Process memory | Provider tokens and short-lived installation tokens | Disconnect or restart. A fresh sign-in is required to restore personal model access. |
| Shared GitHub repository | Linked brief, design, task issues, source, tests, approved outcomes, review evidence and handoff | Pin a personal owner, installation, repository, visibility and reviewed workflow. Never bind a client snapshot. |
| Downloaded Git bundle | Local project history, reproducible app and reviewed artifacts | Keep it private. It does not include live records, invitations, access tokens or private chat. |
| Standalone application | Separate per-user SQLite data for the saved-list profile | A local launch is single-user. Clones of the same application share its storage key. |

A human approval is a trust decision. A fresh runtime limits access, but cannot prove the program correct or make a malicious repository safe to install. Inspect launcher code before using any exported bundle. The service is designed for trusted users of one machine and has no public network listener.

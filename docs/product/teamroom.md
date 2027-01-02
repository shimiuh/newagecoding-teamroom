# Teamroom product contract

A project lead and an operator should be able to turn a small, testable idea into a working local application. Each person sees the same accepted requirements, candidate and decision history. A team member can ask for advice in Decision chat without authorizing a change.

## First use

The lead creates a project with automation off. Use a simple example first. Library staff need shelf labels such as `"  North   Wing "` to become `"north   wing"`. The input is a string. Strip whitespace from both ends, preserve the spaces between words and convert letters to lowercase. A blank input gives an empty string. Keep the data local, use no additional packages and avoid logging input. A utility returns the result directly. A saved list also keeps a title, due date, priority, notes, status, original input and result.

Invite a second person as operator before the first approval. They accept the invite in a separate browser profile. The lead can assign one person to several responsibilities or choose a different member for each. Select a permitted model, inspect the limits and enable work. A contributor can withdraw their own model grant at any time.

## Acceptance

| Requirement | The team should see | Evidence |
| --- | --- | --- |
| R1 · Original request | The initial brief remains unchanged after clarification. Work waits for a sufficient intake and explicit activation. | [Workflow tests](../../tests/task-flow.test.mjs) |
| R2 · Roles | Each of six named agents has a role contract. Five human approvals apply to a one-task change. Engineering and QA repeat per task. | [Execution tests](../../tests/execution.test.mjs) |
| R3 · Decisions | An affected job stops while unrelated tasks remain eligible. Advice and ordinary messages cannot sign off a phase. | [Decision tests](../../tests/decisions.test.mjs) |
| R4 · Code | A JavaScript, TypeScript or Python module has an initial failing test, an implementation commit, independent review and held-out verification. | [Repeatable trial](../../tests/qualification.test.mjs) |
| R5 · GitHub | Linked work retains issue, PR, review, check and commit identities. An unconfirmed write blocks dependent execution. | [Connector tests](../../tests/github.test.mjs) |
| R6 · Delivery | A member can clone the bundle, reproduce verification, run locally and find rollback steps. | [Delivery tests](../../tests/delivery.test.mjs) |
| R7 · Data | Two authorized members can edit a shared list. A stale save is rejected. Archives, member sessions, imported plan marks and live records stay out of Git. | [Records](../../tests/records.test.mjs) and [recovery](../../tests/recovery.test.mjs) |
| R8 · Operations | A lead can pause an item or project. An administrator can halt all work. Every account can see which actor must respond next. | [Activity](../../tests/activity.test.mjs) and [browser journeys](../../tests/workspace-browser.mjs) |

## Boundaries of this version

An implementation task is one isolated, JSON-compatible transformation. The coordinator provides the web form and optional shared list. A task organizer can start with a title normalizer and the saved-list profile. This version does not generate arbitrary third-party integrations, run package-install scripts supplied by agents, provision customer infrastructure or publish an application. Keep larger workflows in planning and send unsupported capabilities to the lead.

Read the [role contracts](../architecture/execution.md), [decision form](../decisions/record.md) and [qualification record](../operations/status.md) before considering a pilot.

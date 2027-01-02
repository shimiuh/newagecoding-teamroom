# Decision record

## Operating decision D1 · Local application

The initial version runs on one trusted host, with separate human identities and a single write coordinator. A second browser profile is sufficient for a two-person exercise. The leader keeps membership administration and release authority. An invited operator generally answers questions and accepts product, architecture, engineering and QA work. The lead can change assignments before affected approvals. A role assignment does not grant access to another person's private archives or provider account.

This choice permits local development and recovery without a hosted database. A sleeping machine stops progress. Treat high availability, remote exposure and multi-host operation as separate design changes.

## Operating decision D2 · Project visibility

The public reference project contains only reviewed source, implementation planning and synthetic examples. Real projects require separately scoped private repositories. No customer material, provider registrations or raw chat is part of public verification. The personal repository permits reviewed reference promotion after required checks. Private delivery adds a fresh independent approval, named reviewers and per-gate receipts. Human sign-off remains outstanding for real pilot work.

## Operating decision D3 · Pilot hold

The lead has authorized implementation and release checks on the public reference. A live pilot still needs separate private installation evidence, two eligible user connections, a real operator, clean end-to-end runs and the lead's go decision. Until then use disposable exercises with synthetic input. See the [verification record](../operations/status.md).

## Template for the next decision

Copy this section into the affected private issue or document PR. Keep confidential discussion in Decision chat.

- Identify the requirement IDs, issue, affected role, design revision and candidate commit.
- Describe the concrete behavior that needs a choice. List the alternatives and the consequences of each.
- Record the chosen behavior, rationale, risks accepted, remaining owner and retest condition.
- Identify which work is suspended and which approvals must be repeated.
- Link the assigned person's formal GitHub review and the evidence used to make the decision.
- Record the date and the next permitted step. Separate handoff acceptance from any hosting or publication authorization.

A discussion, suggestion or checked box cannot serve as a formal review. If an approved scope changes, reopen the affected phase and retain the previous evidence.

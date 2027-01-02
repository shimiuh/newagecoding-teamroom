# Teamroom working edition

**DRAFT · Independent content review pending.** This edition remains separate from the [original SDLC snapshot](../../protocol/README.md). Its reference driver is inactive. Work in Teamroom follows the approved project policy. This editorial material does not enable automation, assign real human authority, certify an application or authorize publication.

Read the [index](index.md), [definitions](definitions.md) and [source readiness criteria](readiness.md). The supporting material retains the original bytes, with a separate 20-guide library. Each topic starts with the original instruction and its mapped control. The procedure that follows is an example for evaluation. A local model assisted with drafting. Verify the examples, facts, roles and exceptions before relying on them.

## Review checklist

1. Use the [control matrix](../../docs/plan/controls.md) to identify the source, role, current human decision and evidence. Inspect the matching original outline. Reject any example that expands a role’s authority or implies a new product requirement.
2. Reproduce the example with synthetic data. Challenge its failure case, verify the recovery and record the outcome against the topic ID in the review issue. Verify definitions in context, including ambiguous uses across phases.
3. Run `npm run verify:handbook` at the repository root. This checks structure, depth, source identity and agreement between the reader and control map. A passing content count does not establish editorial acceptance.
4. Collect independent review of each guide, resolve findings in a new commit and request human approval for the exact edition. Retain the original snapshot. A freeze needs its own documented decision.

The committed Markdown is the editable edition. The optional local drafting script uses private scratch files. Its replacement option overwrites the generated guides and must only be used after reviewing a backup.

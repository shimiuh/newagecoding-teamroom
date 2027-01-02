# Qualification and operating limits

## What has been exercised

**Scope** · These are local engineering trials on a single Apple silicon Mac, performed on 1 January 2027 UTC. Results are observations from particular revisions. They are neither a capacity guarantee nor approval for customer work.

| Exercise | Run | Result and limits |
| --- | --- | --- |
| Standard tests | `npm run lint` and `npm run test:release` | Source checks, TypeScript checks, workflow tests, application verification, Chrome engine and WebKit. Browser identities, invitations and approvals are synthetic. |
| Real local inference | `npm run rehearse` | The installed gemma2:9b model completed the same normalization exercise in three languages. The model wrote implementation code. Git and process isolation were real. Test users approved the steps. |
| Negative path | `npm run qualify:local` | Adds the interruptions and explicit fault injection described below to a live local model run. The separate CI version uses deterministic model fixtures. |
| Simultaneous work | `npm run capacity` | Two empty project stores within one disposable workspace, two simultaneous jobs, ten synthetic approvals and two restored repositories. |
| Private installation | Separate hardware and real account trial | Pending. Evidence from an in-memory GitHub installation cannot authorize a private pilot. |

## Measured local model rehearsal

The first successful runs used the same example of trimming and lowercasing a library label. The model was installed locally. The numbers are final successful project records. Earlier malformed or failed drafts are outside these totals. Reported tokens include input and output when the runtime reports them.

| Language | Model call accounting | Reported tokens | Worker seconds | Task returns |
| --- | ---: | ---: | ---: | ---: |
| JavaScript | 7 | 6,521 | 88.7 | 0 |
| TypeScript | 8 | 7,633 | 112.5 | 1 |
| Python | 8 | 7,529 | 97.9 | 1 |

An unreported cost stays unavailable. The model tests used local inference without a paid API fallback. These values do not include human review time, a hosted application or private-repository Actions charges. Do not infer provider eligibility or a future price from the local measurements.

## Repeatable negative trial

Start from a new directory and a new project per run. Interrupt a pending planning response by recording an operator decision. Verify the old response cannot land. Restart the ledger after a test commit and before its outbound confirmation. Let the configured reviewer request changes on the same task PR. Retain the first rejection and check that another implementation is required.

The exercise reserves a mixed-case example with multiple internal spaces for independent QA. The test driver deliberately inserts a fault in the first revision after the reviewer request. A scripted interim review tests only the unit examples. Independent acceptance must detect the bad output, invalidate the prior engineering approval and require new code. Verify four separate successful environments on the repaired commit, five current human-test approvals, one implementation PR, a reproducible tree and an empty pending queue. The isolated driver cannot attach to a live project or personal GitHub installation. Read the [trial source](../../tests/fixtures/trial.mjs) before interpreting the evidence.

### Observed outcomes

The first JavaScript trial passed. The first Python trial paused after three failed checks. A generated design had changed a punctuation character even though the agreed operation only trimmed and lowercased the text. The coordinator preserved the hold. The design review now presents every input beside its expected result. A regression test returns a mismatched expectation through the same human review path before any implementation issue is opened.

Two new exercises then completed with the same installed local model. Each rejected one implementation, caught the injected acceptance failure, repaired the candidate, invalidated the old engineering approval and finished with five current test approvals. Each included a cancellation with no reported tokens. Counts include the scripted parts of this test. All GitHub and reviewer identities in this table are fixtures.

| Language | Calls | Reported tokens | Worker seconds | Result |
| --- | ---: | ---: | ---: | --- |
| Python | 13 | 10,406 | 118.903 | Recovered and verified |
| JavaScript | 13 | 10,327 | 117.057 | Recovered and verified |

Inspect the ignored `test-results/qualification` directory on the machine that ran the drill. Repeating a trial creates a fresh run record. The [verification record](./status.md) covers the separate public GitHub check and outstanding private trial.

## Python saved-list exercise

On 2 January 2027 UTC, a fresh local-model exercise using `npm run example:tasks` produced a Python task title module in a saved-list application. An earlier attempt left two spaces where one was required. The attempted repair was identical. No new commit was accepted for that repair. The coordinator now requests a corrected draft, with a bounded number of retries. Repeating the exercise uses a fresh repository.

The successful exercise used seven model calls, 8,500 reported tokens and 103.545 worker seconds. The two synthetic users recorded five approvals. Five extra title examples passed, including punctuation and repeated spaces. A clean clone matched the handoff commit and tree. The clone passed its two unit cases and one acceptance case. Chromium and WebKit each exercised adding, editing, setting a priority and due date, completing, searching, archiving, restoring and exporting. Each browser also recovered the saved items after a process restart. The check used disposable data and no external account or GitHub writes.

The list interface, storage and sandbox come from the reviewed host. The agent wrote the Python transformation. These observations apply to the supported profile and say nothing about a particular person's product choices.

## Capacity and recovery drill

One deterministic two-project drill ran 11 attempts per application, seven scripted model calls per project and two active workers at peak. It took 4.246 seconds elapsed, with 3.905 JavaScript worker seconds and 2.597 Python worker seconds overlapping. A stopped backup took 174 ms. Restore and verification took 366 ms. The restored instance held both repositories with matching main commits and refused new jobs until explicitly resumed. These are small fixtures. Real recovery depends on history size, available disk, provider access and remote reconciliation.

## Support and stop conditions

- The lead operates the single host, checks disk and backup integrity, controls invitations and reconciles handoffs. The operator handles decisions and escalates blocked work. The App owner checks installation scope, branch rules and failed Actions.
- Before a milestone, stop workers, preserve a private backup, keep its manifest checksum separately and practice restoration. Keep the previous version until the new workspace is validated. No timed backups or automatic deletion are configured.
- For a suspected wrong account, compromised secret, missing decision or stale merge, stop workers and suspend remote delivery. Preserve redacted evidence, revoke affected grants, check actual GitHub state, restore only to a separate directory and repeat the failed gate. Escalate to the designated lead before restarting.
- Personal plans require independent sign-in and an explicit project grant. The call ceiling is checked before dispatch. Reported token limits are evaluated after the provider reports usage. Disable paid credits at the provider. Use local models if the spending policy cannot be confirmed.
- No remote hosting, billing, support contract, customer rollout or production work is authorized by this technical record. A wider rollout requires a measured workload, reviewed retention, named support coverage, signed supported configurations and the recorded lead decision.

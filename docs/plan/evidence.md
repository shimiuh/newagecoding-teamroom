# Implementation evidence

Use this index to trace each [work package](../../IMPLEMENTATION_BACKLOG.csv) to its personal repository issue, scope and test. The issue controls completion. The [verification record](../operations/status.md) controls what can be claimed for the reference build. No entry grants a pilot or release decision.

**Tested** means the technical behavior has automated evidence. **Live trial** means the real integration needs a separate run. **Access needed** identifies missing permissions or accounts. **Human review** identifies a decision that software cannot make.

Run `npm run test:release` for the full suite. To inspect a single group, run `node --test tests/NAME.test.mjs` after `npm run build`. The [operating report](../operations/qualification.md) describes model and failure drills separately.

## Prove the GitHub workflow

| Issue | Work package | Evidence | What was exercised or remains |
| --- | --- | --- | --- |
| [M0.1](https://github.com/shimiuh/newagecoding-teamroom/issues/1) | Agree on the job of each agent | [Tested](../../tests/task-flow.test.mjs) | Six role contracts, five gates, change and dispute paths. |
| [M0.2](https://github.com/shimiuh/newagecoding-teamroom/issues/2) | Prototype separate environments | [Tested](../../tests/execution.test.mjs) | Fresh engineering, review and QA environments. A rejected fix needs new evidence. |
| [M0.3](https://github.com/shimiuh/newagecoding-teamroom/issues/3) | Verify personal AI access | [Tested](../../tests/oauth.test.mjs) | A local model and signed identity fixtures ran. Personal eligibility requires a live trial. |
| [M0.G](https://github.com/shimiuh/newagecoding-teamroom/issues/4) | Confirm the GitHub operating model | [Tested](../../tests/github.test.mjs) | Personal repository constraints, duplicate recovery, check provenance and denial. |
| [M0.4](https://github.com/shimiuh/newagecoding-teamroom/issues/5) | Choose the supported starting configuration | [Human review](../../tests/delivery.test.mjs) | Review the supported configuration, rollback and remaining pilot risks. |

## Connect GitHub and protect project history

| Issue | Work package | Evidence | What was exercised or remains |
| --- | --- | --- | --- |
| [M1.1](https://github.com/shimiuh/newagecoding-teamroom/issues/6) | Separate shared facts from execution state | [Tested](../../tests/github.test.mjs) | Transactional state, remote readback, ordered writes and interruption recovery. |
| [M1.2](https://github.com/shimiuh/newagecoding-teamroom/issues/7) | Enforce identities and permissions | [Tested](../../tests/accounts.test.mjs) | Membership, role checks, revocation and task-scoped leases. |
| [M1.G1](https://github.com/shimiuh/newagecoding-teamroom/issues/8) | Configure one private test project | [Access needed](../../tests/github.test.mjs) | Install the private repository App and verify branch rules with separate people. |
| [M1.G2](https://github.com/shimiuh/newagecoding-teamroom/issues/9) | Synchronize Issues, Projects and PRs | [Access needed](../../tests/delivery-board.test.mjs) | Issue and PR activity is verified. Private cards and interruption recovery use fixtures. Personal Projects access is still needed. |
| [M1.G3](https://github.com/shimiuh/newagecoding-teamroom/issues/10) | Put plans and specifications under review | [Human review](../../tests/backlog.test.mjs) | The backlog, dependencies and reviewed document path are implemented. Inspect the change. |
| [M1.3](https://github.com/shimiuh/newagecoding-teamroom/issues/11) | Import browser projects safely | [Tested](../../tests/recovery.test.mjs) | Explicit per-origin archive with a dry run and historical approvals. |
| [M1.4](https://github.com/shimiuh/newagecoding-teamroom/issues/12) | Separate client plans and projects | [Tested](../../tests/recovery.test.mjs) | Separate member grants, read-only planning snapshots and retained source revisions. |
| [M1.5](https://github.com/shimiuh/newagecoding-teamroom/issues/13) | Test backup and rollback | [Tested](../../tests/recovery.test.mjs) | Stopped backup, integrity checks and restore into a fresh directory. |

## Enforce the SDLC and human decisions

| Issue | Work package | Evidence | What was exercised or remains |
| --- | --- | --- | --- |
| [M2.1](https://github.com/shimiuh/newagecoding-teamroom/issues/14) | Validate ideas before automation | [Tested](../../tests/task-flow.test.mjs) | Intake gaps and explicit activation precede automation. |
| [M2.2](https://github.com/shimiuh/newagecoding-teamroom/issues/15) | Version roles, procedures and approvals | [Tested](../../tests/task-flow.test.mjs) | Versioned rules and named approvals bound to accepted revisions. |
| [M2.3](https://github.com/shimiuh/newagecoding-teamroom/issues/16) | Build a project driver and task graph | [Tested](../../tests/task-flow.test.mjs) | Prerequisites, context, scope, attempts and locked step drivers. |
| [M2.4](https://github.com/shimiuh/newagecoding-teamroom/issues/17) | Route decisions without stalling unrelated work | [Tested](../../tests/execution.test.mjs) | Private advice and scoped decisions cancel conflicting work. |
| [M2.5](https://github.com/shimiuh/newagecoding-teamroom/issues/18) | Separate rework, failures and reopening | [Tested](../../tests/rework.test.mjs) | Returns and failed verification pause separately. Earlier approvals are invalidated. |

## Run agents beyond the browser tab

| Issue | Work package | Evidence | What was exercised or remains |
| --- | --- | --- | --- |
| [M3.1](https://github.com/shimiuh/newagecoding-teamroom/issues/19) | Persist jobs and leases | [Tested](../../tests/runner.test.mjs) | Job expiry and write recovery preserve accepted commits. |
| [M3.2](https://github.com/shimiuh/newagecoding-teamroom/issues/20) | Schedule approved work automatically | [Tested](../../tests/runner.test.mjs) | Independent background execution, pause, cancellation and worker limits. |
| [M3.3](https://github.com/shimiuh/newagecoding-teamroom/issues/21) | Bind provider access to the correct person | [Access needed](../../tests/oauth.test.mjs) | Signed two-account fixtures pass. Two real users must authorize their own plans. |
| [M3.4](https://github.com/shimiuh/newagecoding-teamroom/issues/22) | Control usage and recovery | [Tested](../../tests/runner.test.mjs) | Call and time ceilings, reported usage, revocation and global stop. |
| [M3.5](https://github.com/shimiuh/newagecoding-teamroom/issues/23) | Run real analysis and design jobs | [Live trial](../../tests/github.test.mjs) | Real local model analysis and design work. Linked human review uses fixtures. |

## Build in an isolated workspace

| Issue | Work package | Evidence | What was exercised or remains |
| --- | --- | --- | --- |
| [M4.1](https://github.com/shimiuh/newagecoding-teamroom/issues/24) | Isolate every worker by role and attempt | [Tested](../../tests/isolated.test.mjs) | Disposable runtime, restricted file access and network isolation. |
| [M4.2](https://github.com/shimiuh/newagecoding-teamroom/issues/25) | Allocate an issue branch and baseline | [Tested](../../tests/repository.test.mjs) | Scoped Git baselines, branch conflicts and exact file sets. |
| [M4.3](https://github.com/shimiuh/newagecoding-teamroom/issues/26) | Have Jules implement a real change | [Tested](../../tests/execution.test.mjs) | Expected initial failure, real Git diffs, file limits and isolated examples. |
| [M4.4](https://github.com/shimiuh/newagecoding-teamroom/issues/27) | Submit commits and the implementation PR | [Live trial](../../tests/github.test.mjs) | Synthetic branches, current revisions and resumable PR submission. Verify App permissions. |
| [M4.5](https://github.com/shimiuh/newagecoding-teamroom/issues/28) | Verify the stop and recovery path | [Tested](../../tests/github.test.mjs) | Revocation, stale leases, retry after lost acknowledgments and commit recovery. |

## Review, test and return work automatically

| Issue | Work package | Evidence | What was exercised or remains |
| --- | --- | --- | --- |
| [M5.1](https://github.com/shimiuh/newagecoding-teamroom/issues/29) | Give Iris an independent review environment | [Live trial](../../tests/github.test.mjs) | Independent review with a head-specific check and findings. Publishing checks needs the App. |
| [M5.2](https://github.com/shimiuh/newagecoding-teamroom/issues/30) | Run required GitHub Actions checks | [Human review](../../tests/branch-policy.test.mjs) | Live Actions rejected and accepted the synthetic change. Public branch rules were confirmed. Verify private protections. |
| [M5.3](https://github.com/shimiuh/newagecoding-teamroom/issues/31) | Close the review and repair loop | [Live trial](../../tests/github.test.mjs) | One PR receives a corrected commit. The assigned reviewer must sign a live candidate. |
| [M5.4](https://github.com/shimiuh/newagecoding-teamroom/issues/32) | Have Nina reproduce acceptance tests | [Tested](../../tests/applications.test.mjs) | Separate acceptance assertions reject a defect missed by the unit tests. |
| [M5.5](https://github.com/shimiuh/newagecoding-teamroom/issues/33) | Protect integration and promotion | [Live trial](../../tests/github.test.mjs) | The test installation verifies both parents, the candidate tree and signed reviews. |

## Give people control and visibility

| Issue | Work package | Evidence | What was exercised or remains |
| --- | --- | --- | --- |
| [M6.1](https://github.com/shimiuh/newagecoding-teamroom/issues/34) | Expose the live GitHub workflow | [Tested](../../tests/github.test.mjs) | Project activity, synchronization, review phrases and links. |
| [M6.2](https://github.com/shimiuh/newagecoding-teamroom/issues/35) | Build a human decision inbox | [Tested](../../tests/decisions.test.mjs) | Decision chat, distinct approval forms, agent advice and per-role responsibilities. |
| [M6.3](https://github.com/shimiuh/newagecoding-teamroom/issues/36) | Show agent activity, quality and usage | [Tested](../../tests/activity.test.mjs) | Two projects reconcile elapsed time, queue, holds, attempts, rework, Actions job time and unknown spend. |
| [M6.4](https://github.com/shimiuh/newagecoding-teamroom/issues/37) | Build Leo’s release packet | [Human review](../../tests/delivery.test.mjs) | Rehearse the handoff and rollback instructions on another machine. |
| [M6.5](https://github.com/shimiuh/newagecoding-teamroom/issues/38) | Practice recovery and operational handoff | [Live trial](../../tests/recovery.test.mjs) | Recovery and outages are covered locally. Verify a restored live installation. |

## Qualify the private pilot

| Issue | Work package | Evidence | What was exercised or remains |
| --- | --- | --- | --- |
| [M7.1](https://github.com/shimiuh/newagecoding-teamroom/issues/39) | Run negative and resilience tests | [Human review](../../tests/github.test.mjs) | Review negative scenarios and residual risks before opening a pilot. |
| [M7.2](https://github.com/shimiuh/newagecoding-teamroom/issues/40) | Build a disposable app twice | [Live trial](../../tests/qualification.test.mjs) | Two clean synthetic failure drills passed. Private GitHub trials with real identities remain required. |
| [M7.3](https://github.com/shimiuh/newagecoding-teamroom/issues/41) | Decide whether to start the pilot | [Human review](../../tests/pilot.test.mjs) | The lead can hold or approve a qualified scope. Live private trials and a real decision remain open. |

## Prepare wider use

| Issue | Work package | Evidence | What was exercised or remains |
| --- | --- | --- | --- |
| [M8.1](https://github.com/shimiuh/newagecoding-teamroom/issues/42) | Package and onboard another team | [Live trial](../../tests/recovery.test.mjs) | Qualify a separate team, private repository, upgrade and rollback. |
| [M8.2](https://github.com/shimiuh/newagecoding-teamroom/issues/43) | Qualify broader operation | [Human review](../../tests/activity.test.mjs) | Measured concurrent execution and a restore. Review supported configurations, retention and operating costs. |
| [M8.3](https://github.com/shimiuh/newagecoding-teamroom/issues/44) | Close the implementation program | [Human review](../../tests/backlog.test.mjs) | Review unresolved exceptions, independent evidence and the release decision. |

## Complete the SDLC library

| Issue | Work package | Evidence | What was exercised or remains |
| --- | --- | --- | --- |
| [L.1](https://github.com/shimiuh/newagecoding-teamroom/issues/45) | Map the original library | [Tested](../../tests/protocol.test.mjs) | Original library integrity, stable topic IDs and coverage mapping. |
| [L.2](https://github.com/shimiuh/newagecoding-teamroom/issues/46) | Enforce the operational rules | [Human review](../../tests/protocol.test.mjs) | Audit the control mapping and applicable human review forms. |
| [L.3](https://github.com/shimiuh/newagecoding-teamroom/issues/47) | Develop the complete procedure edition | [Human review](../../tests/edition.test.mjs) | Review the separate expanded procedures, definitions, examples and conflicting guidance. |
| [L.4](https://github.com/shimiuh/newagecoding-teamroom/issues/48) | Verify and freeze the new edition | [Human review](../../tests/edition.test.mjs) | A passing depth check still needs independent content approval before a freeze. |

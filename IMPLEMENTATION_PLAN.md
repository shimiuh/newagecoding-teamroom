# Teamroom | Full implementation plan

**Implementation baseline.** Keep the pilot closed until qualification. This baseline describes the intended gates. Follow the current verification record in [Project status](PROJECT_STATUS.md) and the backlog issues for evidence and open items.

**What finished means.** Give the team a GitHub issue describing a problem. Agents clarify it, produce reviewed plans, write real code and tests, review each other’s work in separate environments, repair defects and prepare a reproducible release. Humans make decisions and approve the required milestones. Someone with access to the GitHub repository can reconstruct the work without opening Teamroom.

**First demonstration.** In a disposable project, intentionally reject a bad commit. Watch the issue return to Engineering, get a fix, receive fresh independent review and pass QA. Close Teamroom during one step. Reopen it and see the same work continuing with no lost decision or duplicate pull request.

## 1. What changes

| Area | Working today at 9a04f74 | Target |
| --- | --- | --- |
| Team | Five named drafting roles and five review checklists | Six distinct role contracts, adding independent code review inside Engineering |
| Work | A local model or a person submits a draft in an open tab | Durable jobs run approved steps in disposable environments while the local service is available |
| Decisions | Separate Decision chat, history and manual approvals | Named decision owners, change impact, automatic resumption and revision-specific approvals recorded in GitHub |
| Planning | An imported client plan and personal review marks | GitHub Issues, milestones, dependencies, Projects and reviewed planning documents for each project |
| Implementation | A proposed change and manually entered evidence | Scoped branch, code, tests, commits, PR, independent review, Actions checks and verified rollback |
| Data | Browser storage per origin, one hardcoded lead | Individual identities, project membership, personal provider grants, protected local operations and recovery |
| Protocol | 31 verified files, 20 guides, 400 outline topics, 100 definitions | Versioned enforcement, topic-to-evidence coverage and a separately completed library |

Continue using the local web application, Team flow, Playbook, Decision chat and delivery viewer. The existing 41 tests and Chromium/WebKit journeys cover the current app. The new execution path requires its own tests. The backlog contains future work only.

## 2. One project, one shared GitHub record

Use this model for Teamroom and for projects built with it. The public reference repository contains implementation code, sanitized planning records and synthetic examples. Keep private projects in separate repositories with their own project views, installations or grants, and execution roots. Confirm ownership and access before provisioning.

| Work | Authoritative record | Teamroom’s job |
| --- | --- | --- |
| Roadmap and requirements | GitHub Project, milestones, parent issues, sub-issues and dependencies | Present priorities, owners, blockers and next actions. Treat a moved card as a request to reconcile. |
| Plan and specifications | Reviewed Markdown in `docs/product/`, `docs/architecture/`, `docs/plan/` and `docs/decisions/` | Turn the brief into reviewable documents and link requirements to tasks. |
| Human decisions | Decision issue or PR discussion, approved decision record and named human PR review for formal gates | Present choices privately, then record the agreed outcome, owner, affected IDs and revision. Exclude raw private conversations. |
| Work and review | One issue branch and PR per bounded task, linked commits, line comments and review check | Route findings to their author, show diffs and request human review at the right point. |
| Verification | Versioned tests, `.github/workflows/`, Actions runs, check results and a durable evidence index | Match results to the exact candidate and requirements. Retain essential summaries and reproducible commands after artifacts expire. |
| Handoff | Release PR, changelog, setup and rollback runbooks, known risks and support owner | Assemble the evidence and stop for the CTO. Publication requires separate authority. |
| Runtime | Local operational database and protected credential storage | Keep sessions, temporary jobs, private chat, task leases, secrets, budget reservations and redacted diagnostics off the shared board. |

**First import after authorization.** Put this plan and its backlog under source control. Create one milestone per workstream, then one issue per backlog ID. Match by repository ID plus stable backlog ID before writing. In a second pass, add prerequisites and Project fields for phase, role, priority, owner, decision, PR and verification. A dry run shows all proposed changes. A retry creates zero duplicates. Future changes to status come from GitHub. The original CSV remains the baseline for the first import.

**Every work issue contains** the problem, scope and exclusions, requirement IDs, input document revisions, acceptance checks, dependencies, responsible role, allowed paths, test profile, expected evidence and human decision owner. Split a package into smaller issues before coding when it spans more than one reviewable outcome. The first issue should be M0.1.

## 3. Who does what

Each role gets a distinct instruction set, identity, context and disposable working environment per attempt. A role can read approved GitHub inputs and return typed results through the connector. Artifact IDs and Git revisions travel between agents. A live folder, login session and conversation history never travel between them.

| Agent | Permitted work in its own environment | Output and next owner |
| --- | --- | --- |
| Maya Chen · Product | Clarify the idea, write requirements, examples, constraints and acceptance IDs | Product brief PR → product owner decision and CTO sign-off → Theo |
| Theo Park · Architecture | Design the system, data boundaries and test strategy. Break the scope into ordered GitHub issues | Architecture and plan PR → CTO approval of the exact revision → Jules |
| Jules Reed · Engineering | Write implementation and tests on the assigned branch, run approved commands and submit commits | Implementation PR → Iris and automated CI. A returned task stays on the same PR. |
| Iris Patel · Code review | Review the exact diff and tests in a fresh read-only checkout. Check scope, correctness and maintainability | Blocking line comments → Jules. Passing review plus CI → human Engineering sign-off → Nina |
| Nina Brooks · Independent QA | Rebuild from a clean checkout. Run acceptance, failure and regression tests independently. Propose missing coverage through a separate reviewed test change. | Defect with reproduction → Jules. Passing evidence → human QA acceptance → Leo |
| Leo Fischer · Release | Verify reproducibility, package release notes, risk register, setup, rollback and ownership | Release PR and evidence → CTO handoff decision. Stop. |

Preserve all five phase approvals. Iris adds an independent review within Engineering. The connector identifies each role, run and commit. Only a human can approve. By default an invited operator handles decisions and the first four approvals. The lead retains handoff approval and membership administration. A lead can assign multiple responsibilities to a person. A human author requires a different reviewer where independent approval is required.

**Default flow**

```text
Issue → Intake → Product review → Design review → Ready to build
  → Engineering → Independent review + CI → Engineering approval
  → Independent QA → QA approval → Integration → Release review → Done
Review or QA defect → Engineering → New commit → Fresh review and tests
```

**Automatic movement.** After a verified event, update the issue and Project, close the old assignment and enqueue the next permitted job. No person needs to copy a prompt, move a card or start the next agent. Independent tasks can continue while a question is pending. Stop only the affected work. A complete task has a verified integration record. A complete release also needs the CTO’s handoff approval. A deployment has its own authorization.

**Example.** A fictional issue asks for saved reading preferences to survive restart. Maya asks whether the preference belongs to a device or an account. The human chooses a device. Theo links that decision to two acceptance tests. Jules submits commit A. Iris finds that a reset still restores the old value. Jules fixes it in commit B. Earlier checks become stale. Nina restarts a clean build at B and attaches the observed results. Leo prepares the release packet. No human edits a file to keep the workflow moving.

## 4. Rules the system must enforce

1. **Intake before writes.** Keep the original request immutable. Require a one-line description, primary user, measurable success, 3–10 essentials, at least three constraints or exclusions and an example with input, behavior and result. Until the human enables automation, allow discussion only. An incomplete brief returns to Maya.
2. **A driver for each project.** Preserve the archived protocol unchanged. Each invocation first reads its versioned task instruction, then up to three named context paths and any specifically authorized references. Perform one action, record the result and stop. A scheduler rechecks authority before each next action. Build and test tools can read their approved isolated checkout under a fixed execution profile.
3. **Architecture locks scope.** Require the approved specification revision before source changes. Reopening or changing scope cancels dependent work and revokes affected approvals. Old evidence remains visible with its old revision.
4. **Bounded changes.** Default to one non-driver file per step. Additional files require specific authorization. Cap code changes at 50 lines per step, measured as additions plus deletions. Split larger edits. Use separate steps for tests and implementation. An intended failing test can be recorded against a predeclared expected failure, never counted as release evidence.
5. **Independent review.** The author cannot satisfy the review or QA checks. Every result identifies the repository, issue, role, run, policy, requirement IDs, head SHA, base revision, test profile, timestamps, exit status and evidence link. The merge candidate must be rechecked after a relevant change. Agent prose alone earns no pass.
6. **Failure handling.** A blocking review or test failure returns evidence to its owner. Three failed verifications of one step pause it with a concrete question for the lead. Count three human returns separately. Timeouts, unavailable providers and quota limits have bounded infrastructure retries. Never loop indefinitely or quietly switch accounts.
7. **Decisions stay human.** Discussion and formal approval are distinct actions. Teamroom may prepare the correct review and deep-link to GitHub. The designated human submits the review under their own identity. The service verifies the actor, action and current revision before advancing. A comment, checkbox, agent suggestion or board position alone cannot approve work.
8. **Recovery before resumption.** Reconcile active leases and remote commits, checks and PRs after a crash. If a write outcome is ambiguous, hold and inspect it. Stop workers, archive evidence and clean disposable environments on cancellation or completion.

## 5. Technical delivery choices

Use M0 to validate these decisions.

- **Service and storage.** Extend the current Node service. Move the pure rules in `web/workflow.js` into a shared domain layer with server-side enforcement. Start with SQLite for a single local coordinator, transactional events and a durable job queue. Keep GitHub as the record for shared work. Defer a distributed database until more than one coordinator must write concurrently.
- **GitHub connector.** Scope a GitHub App to selected repositories and the required Projects access. Use separate human authentication for approvals. Hold short-lived credentials in the connector. Workers receive capabilities for the assigned action only. Reconcile through outbound API requests during local operation. A hosted webhook receiver would require a separate hosting decision.
- **Reliable updates.** Persist job, expected revision and outbound intent together. Use one stable key per repository, task, revision and action. Read GitHub back before acknowledging a transition. On rate limits or outages, show pending changes, pause gated work and reconcile after reconnecting. The board can be rebuilt from repository evidence.
- **Runner.** Move execution out of `web/runner.js` into a supervised local worker. Closing the browser is safe. A sleeping or powered-off Mac suspends work until recovery. Start with JavaScript, TypeScript and Python. Add stacks only with a tested build and isolation profile.
- **Isolation.** Use fresh sandboxed workers with independent filesystems, pinned tools, temporary storage, resource ceilings and tightly scoped network access. A Git worktree alone provides insufficient isolation. Keep candidate execution separate from GitHub writes and secrets. Review any workflow, permission, dependency or infrastructure change through a protected path. [GitHub Actions security guidance](https://docs.github.com/en/actions/reference/security/secure-use)
- **Repository path.** Start task branches from validated `develop`. Merge through a reviewed PR, run integration tests again, then propose `develop` to protected `main` through a release PR. Keep live execution off until scope is approved. Record the exact tested tree and repeat checks when the base changes. Verify available private branch protections before choosing a plan. [GitHub branch protections](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- **Identity and cost.** Separate Teamroom login, GitHub permissions and each user’s AI authorization. Prove a consented connection per person. Preserve local Ollama as an option. Check personal-plan eligibility, background use and billing independently for each provider. A missing grant pauses affected work. Never borrow the CTO’s subscription or charge an API as a fallback.
- **User data.** Export each browser’s project history explicitly from its own origin, validate replay and migrate only selected records. Existing private chat and client data stay local unless approved for sharing. Archive legacy approvals with accurate provenance. Maintain read-only client imports and separate personal marks. The pilot must have no path to customer data.

GitHub [Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects) ties planning to Issues and PRs. Use scoped [installation credentials](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/authenticating-as-a-github-app-installation) for the connector and [check runs](https://docs.github.com/en/rest/checks/runs) for attributable machine results. Keep a reviewed evidence summary alongside [Actions artifacts](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts).

OpenAI documents eligible plan usage for local and open-source applications, with a separate path for paid or remotely hosted use. Validate the intended configuration before promising subscription access. [Sign in with ChatGPT plan usage](https://developers.openai.com/siwc/token-sharing-open-source) and [Codex App Server authentication](https://learn.chatgpt.com/docs/app-server#auth-endpoints)

## 6. Delivery sequence and effort

The [48-work-package backlog](IMPLEMENTATION_BACKLOG.csv) lists the accountable discipline, prerequisites, exact deliverable and acceptance evidence for every item. The people building Teamroom own these tasks until the agent workflow has proven itself. All packages start as planned.

| ID | Workstream | Packages | Engineering weeks | Exit condition |
| --- | --- | ---: | ---: | --- |
| M0 | Prove the GitHub workflow | 5 | 1–2 | Demonstrate a GitHub Issue moving through separate environments, a rejected commit and a successful fix. Keep the first exercise entirely offline. |
| M1 | Connect GitHub and protect project history | 8 | 3–5 | A private repository, GitHub Project and issue templates define the work. Two accounts see only their own projects. A recovery drill preserves history. |
| M2 | Enforce the SDLC and human decisions | 5 | 2–3 | A versioned project driver enforces intake, scope, approval and rework rules, including an independent review within implementation. |
| M3 | Run agents beyond the browser tab | 5 | 2–3 | Closing the browser no longer interrupts an assignment. Each job has an accountable user, budget, approved context and durable outcome. |
| M4 | Build in an isolated workspace | 5 | 3–5 | The engineering agent writes real code and tests, runs an approved build, then submits a branch and draft pull request through the GitHub connector. |
| M5 | Review, test and return work automatically | 5 | 3–5 | Review and QA use fresh environments and the same immutable candidate. A failed check creates a routed repair, and stale approvals cannot advance the task. |
| M6 | Give people control and visibility | 5 | 2–3 | A project owner can follow the work and answer questions. The CTO can verify artifacts, stop work, see usage and reproduce a handoff. |
| M7 | Qualify the private pilot | 3 | 1–3 | A disposable private GitHub project completes two runs. Reviewers verify the full trail without opening Teamroom. Record a go or hold decision. |
| M8 | Prepare wider use | 3 | 3–5 | Test installation, support, portability and multiple repositories. Hosting, commercialization and publication each have separate decisions. |
| L | Complete the SDLC library | 4 | Parallel | Preserve the 31 original files, map every topic to behavior and evidence, and write a separately reviewed full-depth edition. Estimate the writing effort after a sample guide. |

**Planning range.** Estimate 17–29 engineer-weeks through pilot qualification and another 3–5 for wider use. This assumes one experienced full-time implementer, access to a CTO reviewer, one supported stack, one local coordinator, one qualified personal AI integration and existing GitHub services. Calendar dates depend on staffing and review availability. They exclude procurement, waiting for third-party access, hosted operations and full editorial expansion. Re-estimate after M0 and again after the first real PR. Run the interface and library work alongside the execution work when capacity permits.

**Critical path.** Confirm the six-role contract → prove isolation → authorize a private GitHub test configuration → sync project and document history → enforce the driver → operate the background queue → produce a real PR → review, repair and independently test it → reproduce the handoff. Account eligibility, GitHub protections and the ability to isolate workers are early stop conditions. Do not compensate for missing controls by weakening them.

**Parallel library track.** L.1 and L.2 are required for a pilot. Include their engineering work in the enforcement and qualification estimates. The original v3 draft contains 400 topics below its 400-word minimum. L.3 and L.4 require at least 160,000 explanatory words in total plus independent review. Calibrate writing effort on the first 20-topic guide. Preserve the original files and require a strict pass on the separate edition before declaring the full protocol complete. [Original readiness criteria](protocol/readiness.md) · [Execution rules](protocol/core.md)

## 7. What qualifies the pilot

Use a disposable project unrelated to the pilot idea or a customer. All tests below must pass before the CTO can record a go decision. Exercise live GitHub writes only in an expressly authorized private test repository. Local fixtures alone cannot certify the integration.

| Trial | Evidence required |
| --- | --- |
| Complete journey | Two repeatable runs from idea through handoff. Each uses real agent-authored code, tests, independent review and GitHub CI. Humans supply decisions and approvals only. |
| Independent work | Different environment IDs and clean checkouts for author, reviewer and QA. Deliberately bad code is returned. An amended commit gets new results and fresh approvals. |
| GitHub traceability | Every accepted requirement links to its issue, plan, decision, PR, candidate SHA, checks and observed result. An independent person rebuilds from the repository and identifies rollback steps. |
| Safety and isolation | Zero unauthorized writes, leaked credentials, cross-project reads, self-approvals, unapproved billing switches or unauthorized releases. Two authorized user connections remain separate. |
| Failure handling | Reject a premature edit, an unlisted file, a 51-line change and a stale sign-off. Force three failed checks and verify a focused human escalation. Change scope during QA and reject the old result. |
| Resilience | Close the tab, stop a worker after a commit, disconnect GitHub, expire a token and restore a backup. Recover with one accepted result and one PR per task, with no lost decisions. |
| Operator control | Test pause, cancellation, restart and a global stop. Verify a visible pending state on outages and a working rollback to the existing planning-only flow. |

**Hold criteria.** Any failed required trial, unavailable required account capability, unreviewed permission grant or unresolved blocking defect keeps the pilot closed. Record the issue, owner and retest. Once the CTO accepts the evidence, onboard the product owner in a separate private repository with a small first scope. Ask about a real task they struggled to finish before selecting features or a platform.

## 8. First three work sessions after authorization

1. **Write the contract.** Complete M0.1 with an Issue template, decision form, role permission table, failure routes and an acceptance test for the first vertical slice. Start L.1 in parallel.
2. **Prove the boundaries.** Complete M0.G and M0.3 with local fixtures. Define GitHub permissions, review and CI requirements. Record the limits of personal account integration and any live checks that still need consent.
3. **Run the rejection demo.** Complete M0.2 in a disposable local repository, including one deliberate rejection and a clean second review. Bring M0.4 to the CTO with actual results, costs and remaining risks. Enable a GitHub connection only within an explicitly approved scope.

**Authority boundary.** Planning is complete when the proposed decisions, dependencies and acceptance evidence are reviewable. It confers no implementation, remote-write, spending, hosting or publication authority. Promotion to a private branch, public release and deployment are distinct operations.

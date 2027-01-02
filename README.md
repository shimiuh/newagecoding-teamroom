# Teamroom

Teamroom runs a local software team with separate human and agent responsibilities. Maya turns an idea into requirements. Theo designs the application and splits the work into tasks. Jules writes tests and code. Iris independently reviews the change. Nina repeats acceptance checks in a clean environment. Leo compiles the handoff, including evidence and rollback instructions.

Each project has an owner, members and six configurable responsibilities. An operator invitation assigns questions, product, design, engineering and QA to the invited person. The lead retains release approval. The team cannot grant itself approval or deploy the result.

Start with the [product contract](docs/product/teamroom.md), [role and data boundaries](docs/architecture/execution.md), [GitHub operator guide](docs/operations/github.md) and [pilot hold record](docs/operations/status.md).

## Start a workspace

Use a private Mac with Node 24.10 or newer, Git, Homebrew Python 3 and a locally installed Ollama model. On Linux, install Docker for a non-root user, pull the pinned runtime images in the verification workflow and export both image variables before starting.

1. Run `npm ci --ignore-scripts` and `npm run workspace`. On a Mac you can double-click **Start Workspace.command**. The service listens only on [the loopback interface](http://127.0.0.1:4390).
2. Open the private **Open Teamroom.html** file reported by the command. On first start it supplies a one-time setup code to this browser. Create a lead account with a passphrase of at least 12 characters. If setup expired, double-click the launcher again or run `npm run admin -- owner` on the same machine while the workspace is running. After registration this command cannot issue another owner invitation.
3. Create a project. The original problem statement stays intact. Supply a user, measurable outcome, three to ten behaviors, at least three limits and one worked example. A project starts with automation off.
4. Use **Invite** to issue a personal operator invitation. Open Teamroom in a second browser profile on the same machine. Create a second account with the code. An existing user can use **My account → Join with a code**. Share codes privately. The invitation expires after a day.
5. Under **Team & access**, confirm the responsibility assignments. Each person can authorize their own local model or eligible ChatGPT plan. The lead chooses one grant for the project. A revoked grant stops the work it powered. There is no paid API key fallback.
6. Check the call, reported token and time limits in **Activity**. Enable automation in **Team flow**. A signed-in operator answers questions and reviews work. The lead opens the release packet and signs off on the exact revision.
7. Inspect evidence, exercise a verified feature and download the completed Git bundle under **Code & tests**. Clone it into an empty directory with `git clone teamroom-project.bundle my-project`. Inspect the generated modules and run `node start.mjs` inside the clone only after trusting them. Both the standalone launcher and the in-product preview isolate generated code. The launcher and its runtime files still need your review before execution.

Open **My account → Check setup** to run small, isolated language checks and see which connections are configured. The command-line equivalent is `npm run doctor`. It probes installed local models without inference. It does not log in to a personal plan, submit a prompt or grant authority to write to GitHub.

## Review a pilot

Open **My account → Pilot readiness**. Local exercises remain available for practice with synthetic information. A new private GitHub link defaults to a pilot intake on hold. Only select **Qualification trial** when the disposable project is authorized for synthetic testing. The [GitHub operator guide](docs/operations/github.md) covers account, App, board and repository setup.

1. Use two fresh trial projects under the same lead in the same workspace. Complete each path through a separate private GitHub handoff. Use different verified human reviewers and two real member plan connections across the trials. At least one trial must return and repair a defective change. A grant alone supplies no evidence of use.
2. Stop workers before changing installations. Reconcile previous work and save the private backup. Switch to the separately approved pilot repository and its dedicated Project, then restart the coordinator. The trial receipts stay in the local workspace. The new repository cannot qualify itself.
3. Create the intended intake, assign members and choose a project connection. Review the trial links, current scope, problems and required retests. The lead can record a hold. The coordinator checks accepted job provenance, matching reviews, current policy, separate runtime receipts and final GitHub merge records. Local exercises, imported records and the public reference cannot clear the hold.
4. Independently check the rebuild, rollback, isolation, spending controls, access, incident response and applicable SDLC controls. Record the lead's decision and supporting evidence privately. The lead must also be the workspace administrator. Review the record again if the scope or membership changes before activation.
5. Enabling work remains a separate action. The server rechecks the stored decision and private repository access. Subsequent project gates still require current evidence. Pause or cancel the project if conditions change after activation. A pilot decision never authorizes deployment.

## Application profiles

Choose **Utility** for an input and result, or **Saved list** for a working record-based app. A saved list supports create, edit, priority, due date, notes, completion, text search, archive, restore, permanent removal and JSON export. Team members share the project list. Version checks protect against stale saves. A cloned app keeps a separate per-user SQLite data file and starts without project records.

Each work item supplies one independently testable JSON transformation as a JavaScript, TypeScript or Python module. The generated application has a local web form, an example, a result viewer, source, executable tests and a verification runbook. Use explicit state in the input for stateful examples. This profile excludes arbitrary third-party packages, deployments, network services and generated database migrations. Keep a larger idea in planning until it can be broken into supported work items.

### Try a task list

Select **New project → Task list example** to preview a Python saved list. Change any example values before creating the project. The list interface provides persistence and editing. The agents implement the title cleanup feature and its tests. A title such as `"  Read   chapter  7!  "` should become `"Read chapter 7!"`. Try it first with synthetic input. Creating a project does not enable work.

For a separate local-model exercise, run `npm run example:tasks` with a locally installed model. The driver uses a temporary workspace and synthetic reviews. It cannot approve a real project. It runs five independent examples before saving a Git bundle under `test-results/day-list`. Inspect the result and clone the bundle into an empty folder. The two browser sessions in the workspace share project records. A standalone clone has a separate local data file.

## Accounts and privacy

The Node service keeps private operational state in the OS user's application data directory. Set `TEAMROOM_HOME` to a new private directory outside source control to run a separate instance. Use `TEAMROOM_PORT` for another loopback port. Keep the coordinator running and the machine awake while jobs execute. A closed tab does not stop the coordinator. Closing Terminal or putting the Mac to sleep suspends execution.

For optional Google login, configure a Google web OAuth client for exactly `http://127.0.0.1:4390/auth/google` or the chosen local port. Supply `TEAMROOM_GOOGLE_CLIENT_ID` and `TEAMROOM_GOOGLE_CLIENT_SECRET` to the service process through the operator's private configuration. Restart the service. Existing members can link their account in **My account**. New accounts still require an invitation. A matching email alone cannot attach a Google identity.

**Continue with ChatGPT** uses individual authorization for eligible local use. Check the chosen account and [manage usage](https://chatgpt.com/settings/usage) before granting access. Disable credit spending and paid overages in the provider controls. Use local Ollama if these limits cannot be confirmed. The coordinator cannot determine the provider's billing balance. Tokens remain in process memory. Reconnect the same registration after a restart. Sign out of the workspace to end a browser session. Use **Disconnect** to revoke plan access. No worker receives provider credentials.

Private discussions are member-visible, local records. An advice request sends the specific question and scoped project context to the selected model. A recorded decision is a shared outcome that can appear in the project repository. Do not place secrets or personal information in project materials. Use separate workspaces for unrelated teams on different OS accounts. An administrator of the host has filesystem access to that host.

## Recovery and the earlier planning interface

Use **My account → Stop all workers** before an offline backup. Keep members out during the copy. Run `npm run admin -- backup /absolute/new-backup-folder`. Keep its manifest checksum separately. Protect the entire backup as private data. It contains credential verifiers, work, decisions and member records. Active sessions, invitation codes and renewable provider credentials are excluded.

Run `npm run admin -- restore /absolute/backup /absolute/new-home MANIFEST_CHECKSUM`. Restore requires an unused directory and verifies the database, file digests, branches and Git history. Start a separate process with the new home and port. Compare project counts, recorded decisions, branches and approvals. Confirm remote state, reconnect providers, restart workers and explicitly resume each active project. Preserve the original instance until reconciliation finishes. Never start two writers against the same remote project.

For the earlier browser-only planner, run `npm start` on its original loopback port with the same browser profile. Use **Deliverables → Save private history** for each selected project. Use **Save my marks** in the delivery viewer for personal annotations. In the new workspace, choose **My account → Import**, inspect the preview and save your archive. Previous events stay historical. Creating an intake starts a fresh review cycle. The administrator can assign a reviewed, offline JSON plan snapshot with `npm run admin -- plan /private/plan.json local-login`. This is a read-only import. Each source task keeps its ID, revision, status and prerequisites. Before the first account exists, the OS owner can instead stage a file with `npm run admin -- prepare-plan /private/plan.json`. Use an owner-only file. Only the first account created with the one-time setup link receives those archives. To include a separate set of supporting notes, add its path after the last argument. For example, use `npm run admin -- prepare-plan /private/plan.json /private/findings.json` before registration or `npm run admin -- plan /private/plan.json local-login /private/findings.json` for an existing account. The notes file has the same `revision` as the plan and an `items` array. Each item needs `ids` containing one or more task IDs, a `text` explanation and a `source` reference. Use owner-only regular files. A repeat can attach notes to the same unmodified plan once. Mismatched revisions, conflicting notes and unknown task IDs are rejected.

Under **My account → Private archives**, choose a plan. Use **Register** to browse tasks, checks, delivery records, inputs, approvals and the other evidence registers. Filter by stage, source status or personal mark. **Evidence → Missing linked checks** shows tasks with gaps even when the task itself is marked done. **Supporting notes** filters to tasks with revision-matched findings. Follow a linked record to inspect its evidence and make a separate mark. Save each mark before closing the plan. Personal marks never edit the original source. Only a task can start an intake. Its supporting notes, private marks and previous approvals stay out of that intake.

## Verification

Run `npm run lint` for syntax and the guide index, `npm run typecheck` for shared JavaScript models and views, and `npm run verify` for type checks and unit and integration tests. Execute `node node_modules/playwright-core/cli.js install chromium webkit` before the first browser run. Use `npm run test:release` to include both browser suites. Run `npm run rehearse` separately to exercise the installed local model in disposable projects with clearly identified synthetic approvals. Run `npm run qualify:local` for two clean exercises with the installed model, an in-memory GitHub service and injected failures. See [what the trial measures](docs/operations/qualification.md). Run `npm run verify:handbook` to verify the separate working edition. Real-world authorization is never simulated in a live project.


## Project planning

[Implementation plan](IMPLEMENTATION_PLAN.md) | [Work packages](IMPLEMENTATION_BACKLOG.csv) | [Verification record](PROJECT_STATUS.md)

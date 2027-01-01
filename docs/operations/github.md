# GitHub operator guide

## Two independent connections

The command-line tools manage the public implementation backlog under an explicitly named personal account. The optional GitHub App handles one authorized project repository. Never supply a CLI token to an agent. A project created without the App uses local Git and cannot satisfy a private GitHub trial.

Before any remote action confirm the signed-in login, personal owner, repository ID, visibility and authorization. Do not select an organization or authorize access to all repositories. Use a separate, empty, private project for real work. Only a reviewed synthetic example may be shared in the public reference. Do not link an imported plan. Keep the legacy viewer and the private workspace off public hosts.

## Read the planning record

Replace the placeholders with the reviewed repository slug and numeric repository ID. Keep a local CLI session for the intended personal account.

~~~sh
node scripts/sync-plan.mjs OWNER/REPOSITORY REPOSITORY_ID
npm run board -- OWNER/REPOSITORY REPOSITORY_ID
~~~

The first command is a preview. Inspect the 48 stable package IDs, ten milestones and prerequisites against the [baseline](../../IMPLEMENTATION_BACKLOG.csv). The authorized import adds `--apply`. Repeat the preview after a partial failure. Stop on duplicate IDs or conflicting links. Keep operator receipts in the ignored state directory.

The board command reads GitHub issues into an owner-only snapshot for **My account → Implementation board**. Rerun it to refresh after changes. A snapshot is useful without GitHub Projects access. The optional `--projects` preview needs the personal Projects permission. Review the proposed owner, link, fields and existing values. Only after approval can `--projects --apply` create a Project, add issues and populate missing fields. A creation request with an unknown outcome leaves a local receipt to prevent a second request. Inspect the existing personal Project before attempting recovery. The importer preserves externally edited fields. It never uses a card move as evidence of acceptance.

## Prepare a linked project

1. Have the repository owner install a private GitHub App on **only** the chosen repository. Grant repository contents, issues, pull requests and checks read/write, plus Actions and metadata read. Do not grant administration or workflow editing to the App. Keep the private key and JSON settings in owner-only regular files outside all repositories. Use canonical absolute paths and permissions 0600. Never paste a key or token into an issue or chat.
2. Bootstrap the reviewed coordinator, lockfile, workflow and verification scripts on both `main` and `develop`. Include the pinned runtime image digests in the workflow. Run a harmless PR through the three required jobs. Use `git rev-parse HEAD:.github/workflows/verify.yml` on the reviewed commit to obtain its blob ID. Enabling the App cannot install the workflow on its own.
3. Under the repository owner's separate CLI session, preview the protection rules. Run `node scripts/branch-policy.mjs OWNER/REPOSITORY REPOSITORY_ID SUCCESSFUL_PR_RUN_ID`. Add `--public-reference` only for the public synthetic reference. A separate authorized `--apply` installs a new ruleset only if there are no existing rules or protected branches. A retry reads back the effective rules. Existing policies need human reconciliation.
4. Require protected PRs into both branches, current required checks from GitHub Actions, resolved conversations, merge commits, and blocked deletion and force pushes. A private project also requires a fresh independent approval after the last push. Review bypass permissions in GitHub. The public reference permits a single maintainer to promote the reviewed code after CI. If the private repository cannot enforce the rules, stop the linked trial.
5. Verify each person's GitHub numeric ID and login independently. Map local usernames to distinct GitHub people. A PR author cannot provide their own required approval. Keep automatic merge disabled unless the repository owner separately approves that behavior.

Example settings use fictional IDs and a placeholder workflow blob. Replace all example values before use.

~~~json
{
  "slug": "example-owner/private-practice",
  "repositoryId": 401,
  "ownerId": 101,
  "visibility": "private",
  "clientId": "example-app-id",
  "installationId": 301,
  "keyPath": "/private/example/installation.pem",
  "jobs": ["quality", "execution", "browsers"],
  "workflow": ".github/workflows/verify.yml",
  "workflowBlob": "0000000000000000000000000000000000000000",
  "allowMerge": false,
  "reviewers": {
    "lead": {"login": "example-lead", "id": 101},
    "operator": {"login": "example-reviewer", "id": 102}
  }
}
~~~

Export `TEAMROOM_GITHUB_CONFIG` with the absolute settings filename and run `npm run doctor`. The diagnostic reads installation identity, selected permissions and effective branch rules. It sends no model prompt. Confirm the selected project again in the UI. A linked intake must be synthetic or explicitly approved for the configured repository.

## Work and recovery

Use **My account → Start from a GitHub issue** for an open work issue or link a fresh intake before activation. Complete the intake and assign reviewers. For each formal gate, follow the link from Teamroom, inspect the exact base and candidate, submit an approving GitHub review with the displayed confirmation line, then record the gate rationale in Teamroom. Engineering and QA sign independently on the same PR. The release owner reviews the handoff document and the final promotion separately. With manual merge, wait until the coordinator reports that a merge is required. Use a merge commit, then refresh synchronization. Do not squash or rebase the verified candidate.

When a write loses its reply, look for the existing branch, issue, PR, decision or merge. Use **Activity** to reconcile. A missing permission or changed owner, workflow, visibility, base, review or head stops progression. Restore the authorized installation and reconcile before retrying. If work changed, review a fresh candidate. Preserve the earlier receipt. Never force a branch, reuse a different account, or substitute a human comment for an approval.

For an open public reference PR, run `node scripts/verify-github.mjs OWNER/REPOSITORY REPOSITORY_ID PR_NUMBER HEAD_BRANCH BASE_BRANCH`. This is a read-only check. Capture the linked run before merging because GitHub can remove the open-PR association after closure. Verify the two parents and tree of the actual merge. The connector also retains pre-merge job IDs for recovery.

See GitHub's [installation authentication](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/authenticating-as-a-github-app-installation), [branch rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets) and [Projects overview](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects) for operator setup.

# Phase 3.2 — Micro-Step Execution Loop

Teamroom working edition · Draft for independent review

Define the deterministic inner loop for implementation: pick one micro-task, edit one file, verify, commit, log, stop.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Jules Reed · Software engineer

## 1) One-file rule

> **3.2.1 · Jules Reed · Implementation handoff**
>
> No single micro-task may edit more than one non-driver file unless explicitly authorized.
>
> **automatic** · Read actual changed paths and reject an extra file.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

Engineers must follow the One-file rule when performing micro-tasks within the Micro-Step Execution Loop. This means that a single micro-task should only modify one non-driver file unless explicitly authorized by the CTO. This rule helps ensure that changes are isolated and easier to track, reducing the risk of unintended consequences and simplifying debugging.

Before starting a micro-task, engineers must have a clear understanding of the specific task and its expected outcome. They should review the relevant documentation, including the original brief and any existing code related to the task. Engineers also need access to the private GitHub issue and pull request associated with the micro-task. This ensures that all communication and evidence are centralized and transparent.

To begin a micro-task, engineers select the appropriate card from the "To Do" queue and move it to the "In Progress" queue. They then edit only one non-driver file relevant to the task, ensuring that the number of changed lines does not exceed 50. Each change should be carefully documented within the pull request, explaining the rationale behind the modification.

Consider a hypothetical example where an engineer needs to implement a new feature for user authentication. The micro-task involves modifying the "auth.py" file to add a new function for password hashing. Following the One-file rule, the engineer will only edit "auth.py", ensuring that no other files are affected. They will document their changes in the pull request, explaining the purpose of the new function and how it integrates with existing code.

If a verification fails during a micro-task, engineers must investigate the issue and identify the root cause. The engineer may need to consult with colleagues or review the relevant documentation for guidance. If the issue cannot be resolved independently, the engineer should raise a new GitHub issue to escalate the problem. A third failed verification triggers a formal decision by the CTO regarding the next steps.

After successful completion of a micro-task, engineers must commit their changes and log the completed task in the private GitHub issue. They then move the card from the "In Progress" queue to the "Completed" queue. A colleague can inspect the pull request, code changes, and logs to verify that the micro-task was executed correctly according to the One-file rule. This transparency ensures accountability and allows for continuous improvement of the development process.

Let's say an engineer needs to fix a bug where user input isn't properly sanitized before being used in a database query. The symptom is SQL injection vulnerabilities appearing in the logs, indicating malicious code execution due to unfiltered user data. They identify that the "database_queries.py" file contains the vulnerable code snippet responsible for constructing the query string. Following the One-file rule, they only modify "database_queries.py", adding appropriate sanitization functions to protect against injection attacks.

Before the fix, the "database_queries.py" file contained a direct concatenation of user input into the SQL query string, leaving it susceptible to manipulation. For example, a malicious user could enter code like `'. DROP TABLE users. --` which would be directly executed by the database, potentially deleting all user data. The pull request clearly documents the issue and the fix, showcasing the sanitized code with proper escaping techniques. After the fix, the "database_queries.py" file now incorporates these safeguards, preventing malicious input from being interpreted as SQL commands.

A reviewer might miss a boundary case where multiple files are indirectly affected by the change. For example, if another file generates user input that's then used in the database query, the reviewer needs to ensure that sanitization is applied consistently across all relevant files. This highlights the importance of thorough code reviews and understanding the broader context of changes within the system.

## 2) 50-line code change limit

> **3.2.2 · Jules Reed · Implementation handoff**
>
> Implementation steps must keep code changes ≤ 50 lines to reduce risk and thrash.
>
> **automatic** · Count additions plus deletions and reject more than 50.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

Implement the micro-step execution loop for handling duplicate product codes in the catalog editor. Assume the input is a list of products with unique identifiers (product codes) and that the system can identify duplicates. The requirement for this task is to modify the code so that it correctly handles duplicate product codes without altering other functionalities.

Before starting, ensure you have access to the relevant source code files and the necessary testing environment. Review the existing codebase for any logic related to handling duplicate product codes. Understand the current workflow for importing product lists and identify the specific section where duplicate handling needs improvement.

The first step is to create a new GitHub issue detailing the proposed change. Clearly describe the problem, the solution, and the expected outcome. Attach relevant documentation or diagrams if needed. Once approved by Iris (the independent code reviewer), proceed to implement the fix within the designated code file. The maximum number of changed lines should be 50 to minimize the risk of introducing unintended side effects.

For example, let's say the duplicate product code is "ABC123". The implemented code should identify this duplicate and prevent it from being added to the catalog. It could achieve this by flagging the duplicate entry, displaying a warning message to the user, or logging the issue for manual review. After making the change, commit the modified file with a concise commit message describing the fix.

If the verification step fails three times, stop further implementation and raise a new GitHub issue explaining the problem. Attach all relevant logs and test results. The CTO will then review the issue and provide guidance on how to proceed.

A colleague reviewing your work can inspect the following evidence — the original GitHub issue with its description and attached documentation. the modified code file with commit history. the test cases used for verification. and any logs or error messages generated during the process. This transparency allows for effective peer review and ensures that all changes are well-documented and traceable.

Consider a scenario where the catalog editor encounters an issue when processing product lists containing duplicate product codes. The symptom is that the system fails to identify duplicates and attempts to add them to the catalog, resulting in inconsistent data. Upon investigation, you discover that the existing code lacks proper logic for detecting and handling duplicates.

The initial code snippet responsible for processing the product list contains approximately 75 lines. To adhere to the 50-line limit, you break down the task into two micro-steps. The first step focuses on identifying duplicate product codes within the input list. This involves iterating through the list and comparing each product code with others already encountered. You implement a set data structure to efficiently track unique product codes and flag any duplicates. After this step, the modified file contains 25 lines of changes.

The second micro-step focuses on handling the identified duplicates. You add logic to either display a warning message to the user or log the duplicate entries for manual review. This change requires an additional 15 lines of code. Before implementing these changes, the evidence would show inconsistent product data in the catalog and potential duplication issues during import. After implementation, the evidence would demonstrate that duplicate product codes are now correctly identified and handled, resulting in a consistent and accurate catalog. A boundary case the reviewer might miss is how the system handles duplicates when multiple products share the same name but different descriptions or other attributes.

## 3) Step identification

> **3.2.3 · Jules Reed · Implementation handoff**
>
> Define stable step IDs and how they map to commits and logs.
>
> **automatic** · Identify jobs with a stable step, project, run and candidate.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

Identify each micro-task step in your work with a unique ID. This ID must be stable and persistent across all communication about the task. It maps directly to a commit on the private GitHub repository and a corresponding log entry.

The step ID should clearly indicate the nature of the task, using descriptive words that capture its essence. For example, "feat/user-login-form-validation" or "fix/database-connection-timeout". This naming convention ensures clarity for both you and your colleagues when reviewing tasks and logs. Each commit message on GitHub will include the corresponding step ID, facilitating easy tracking of progress.

The log entry should mirror the commit message, providing a concise description of the change made during that step. This log entry also includes the step ID, allowing for seamless correlation between commits and log entries. When reviewing a colleague's work, you can use these IDs to quickly pinpoint the specific changes they made and their rationale.

Let's consider a hypothetical scenario — a baker needs to adjust a recipe for a larger batch of cookies. The original recipe calls for 2 cups of flour, but the baker wants to make double the amount. This requires scaling up the ingredient quantities proportionally. The baker identifies this task as "feat/cookie-recipe-scaling".

This step ID can be used to create a corresponding commit message on GitHub and a log entry detailing the changes made to the recipe. The commit message could read — "feat/cookie-recipe-scaling — Doubled flour quantity for larger batch". The log entry would mirror this message, providing a clear record of the change.

Imagine a scenario where a baker accidentally uses too much sugar in their scaled-up cookie recipe. This results in overly sweet cookies that are not palatable. To rectify this, the baker needs to adjust the sugar quantity back down. They identify this as "fix/cookie-recipe-scaling-sugar-adjust". This step ID is used for a new commit and log entry, documenting the correction made to the recipe.

Each colleague can inspect these commits and log entries on GitHub to understand the specific changes made at each stage of the baking process. This transparent record-keeping ensures accountability and facilitates collaboration.

Consider a scenario where an engineer is tasked with implementing user authentication for a new feature. The step ID assigned to this task is "feat/user-auth-implementation".

During development, the engineer encounters a defect where users are unable to log in after entering their credentials correctly. The symptom is that the login button does not trigger any action and no error message is displayed. Examining the code, the engineer discovers that a crucial line of code responsible for sending the authentication request to the server was accidentally commented out during a previous edit. This oversight explains why users are unable to log in. The engineer corrects this issue by uncommenting the missing line and adds a unit test to ensure proper functionality.

The commit message on GitHub reflects the step ID and the nature of the fix — "feat/user-auth-implementation — Uncommented authentication request line, added unit test". A corresponding log entry captures these changes, detailing the specific lines modified and the rationale behind the correction. A reviewer examining this change can see that the issue was identified, addressed, and verified through a unit test. However, a potential boundary case the reviewer might miss is if the engineer only tested logging in with valid credentials but not with invalid ones. This could lead to a false sense of security as the authentication system might still be vulnerable to attacks using incorrect credentials.

## 4) Context minimization

> **3.2.4 · Jules Reed · Implementation handoff**
>
> Define how `CURRENT_CONTEXT` is chosen (2–3 files) and why this prevents “brain overload”.
>
> **automatic** · Bound the assignment to three named context files.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

Define `CURRENT_CONTEXT` — Before starting any micro-step, identify the two to three files directly relevant to the task. This forms your `CURRENT_CONTEXT`.

For example, if you need to implement a new button layout on a shared tablet, your `CURRENT_CONTEXT` might include the CSS file controlling the button styles and the JavaScript file handling button click events.

This selection prevents "brain overload" by focusing your attention on a manageable subset of code. A larger context can lead to confusion and errors as you juggle too many variables simultaneously.

Verify Context Selection — Ensure your chosen files are indeed necessary for the task. Review the original brief and any relevant documentation. If unsure, consult with Iris, the independent code reviewer, or raise a GitHub issue for clarification.

The verification process relies on clear communication and shared understanding of the project scope. Missing evidence can be addressed by revisiting the original brief, discussing with stakeholders, and documenting the rationale behind your context selection in the relevant GitHub issue.

Micro-Step Execution Loop — Once `CURRENT_CONTEXT` is defined, proceed with the micro-step execution loop — pick one micro-task from the project backlog, edit one file within `CURRENT_CONTEXT`, verify the change, commit the changes, log the completed task, and stop.

For instance, if your micro-task is to adjust the button size in the shared tablet's interface, you would modify the relevant CSS file within `CURRENT_CONTEXT`. After making the change, test the UI to ensure the button size is adjusted as expected.

Verification Process — The verification step ensures that your code changes produce the intended results. This can involve running unit tests, inspecting the output visually, or performing other relevant checks depending on the nature of the micro-task.

If a change fails verification after two attempts, stop the loop and raise a GitHub issue for further discussion. Jules, the engineer, should provide detailed logs and evidence to support their actions. Iris will review the issue and propose solutions or escalate it to the CTO for final decision.

Plausible Failure — Imagine you modify the button size in CSS but accidentally introduce a typo that breaks the layout of other elements on the shared tablet. This failure can be identified during the verification step when the UI renders incorrectly.

To recover, revert your changes and carefully review the code to identify the source of the error. Ensure all syntax is correct and that any dependencies are properly addressed. Repeat the verification process until the issue is resolved.

Evidence for Review — The evidence a colleague can inspect includes — the original brief outlining the micro-task, the modified CSS file with diffs highlighting changes, the logs generated during the verification process, and the GitHub issue documenting the task, its completion status, and any encountered issues or resolutions.

## 5) Spec anchoring

> **3.2.5 · Jules Reed · Implementation handoff**
>
> Define which spec artifacts must be loaded to prevent drift for the current micro-task.
>
> **automatic** · Require a current approved specification before dispatch.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

Before starting any micro-task, identify the relevant spec artifacts needed to prevent drift. Spec anchoring ensures that your work aligns with the current specifications and avoids introducing unintended changes. This step is crucial for maintaining project consistency and preventing conflicts later in development.

To begin, open the GitHub issue assigned to your micro-task. Within the issue description, locate the "Spec Anchoring" section. This section lists the required spec artifacts for your specific task. These artifacts could include design documents, user stories, API specifications, or test cases.

Next, retrieve each listed artifact from the designated repository. Ensure that you are using the latest version of each document. If any versions are outdated, raise a comment in the issue to inform Jules and Iris about the discrepancy. They will then update the spec anchoring list accordingly.

For example, imagine your micro-task involves adding a new feature to allow trail guides to share draft routes as previews with colleagues. The "Spec Anchoring" section might require the latest version of the "Trail Guide Interface Specification" document and the "Route Sharing Feature User Story." Retrieve these documents from the designated repositories before proceeding with coding.

If you encounter missing or outdated artifacts, immediately raise a comment in the issue to alert Jules and Iris. They will investigate the situation and either provide the necessary information or update the spec anchoring list accordingly. Remember, never proceed without ensuring that all required spec artifacts are readily available and up-to-date.

Once you have successfully retrieved all required artifacts, they can be used as references throughout your coding process. Regularly cross-reference your code with these documents to ensure alignment with specifications and prevent unintended changes. This practice promotes transparency and facilitates effective code reviews by Jules and Iris.

Consider a micro-task where you need to modify the preview functionality for trail guide routes. The "Spec Anchoring" section lists the "Trail Guide Interface Specification" document, which outlines the expected behavior of route previews. You retrieve this document and begin coding, but during testing, you discover that the preview displays an incorrect elevation profile for the shared route. This discrepancy indicates a potential issue with your implementation not adhering to the specifications outlined in the "Trail Guide Interface Specification."

Upon further investigation, you notice that your code inadvertently uses the average elevation of the entire trail instead of dynamically calculating the elevation profile based on waypoints defined in the route data. The "Trail Guide Interface Specification" clearly states that previews must display an accurate elevation profile derived from individual waypoints. This discrepancy highlights a critical failure to anchor your implementation to the specified requirements.

To rectify this defect, you update your code to dynamically calculate the elevation profile based on the waypoint data, ensuring alignment with the "Trail Guide Interface Specification." After implementing this fix, you retest the preview functionality and confirm that it now accurately displays the elevation profile for shared routes. The reviewer can inspect the original code, the updated code, and the relevant section of the "Trail Guide Interface Specification" to verify the resolution. A potential boundary case the reviewer might miss is if the trail guide defines a route with no waypoints, leading to an unexpected behavior in the preview display.

## 6) Pre-flight checklist

> **3.2.6 · Jules Reed · Implementation handoff**
>
> Define checks before editing: reproduce baseline, confirm step goal, confirm touch file.
>
> **human review** · Compare the requested step with its files, Git diff, verification command and result.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before editing any file, perform a pre-flight checklist to ensure a smooth and deterministic micro-step execution. This checklist helps prevent regressions, misinterpretations, and wasted effort by establishing a clear understanding of the task at hand.

The pre-flight checklist consists of three key steps — reproduce the baseline, confirm the step goal, and confirm the touch file. Reproducing the baseline involves recreating the current state of the system before making any changes. This ensures that you are starting from a known good point and that any observed differences after editing are directly attributable to your modifications.

To reproduce the baseline, execute the relevant test cases or scenarios that demonstrate the expected behavior before editing. Document the results of these tests clearly and concisely. If any discrepancies exist between the reproduced baseline and the documented expectation, investigate and resolve them before proceeding.

Confirming the step goal involves verifying that you understand the specific objective of the micro-step. Review the original brief and any associated documentation to ensure a clear understanding of the desired outcome. Discuss any ambiguities or uncertainties with the relevant stakeholders, such as the CTO or independent code reviewer, to obtain clarification.

The touch file is the single file that will be modified during this micro-step. Confirm that the chosen file accurately reflects the target of your modification. If multiple files are involved, break down the task into separate micro-steps, each focusing on a single file. This granular approach ensures focused effort and reduces the risk of unintended consequences.

Consider a hypothetical scenario where a research team needs to restore a specific item from an archived collection. The micro-step goal is to modify the database schema to accommodate the restored item. Before editing any files, the engineer would reproduce the baseline by running test cases that validate the current database structure. They would then confirm the step goal by reviewing the original brief outlining the required schema changes. Finally, they would confirm the touch file, which in this case is the database schema definition file.

If evidence of the reproduced baseline is missing, re-run the relevant test cases and document the results. If the step goal remains unclear, seek clarification from the CTO or independent code reviewer. If the touch file cannot be identified, consult the original brief and any associated documentation to determine the appropriate target file.

Imagine an engineer needs to implement a new sorting algorithm for a list of research papers based on publication date. The micro-step goal is to modify the `sort_papers` function in the `research_library.py` file. Before making any changes, they reproduce the baseline by running unit tests that verify the existing sorting functionality. These tests include cases with different paper lists and expected sorted outputs.

The engineer then confirms the step goal by reviewing the brief which specifies the new sorting criteria – ascending order based on publication date. They also confirm the touch file as `research_library.py`. If a test case fails, for example, a list of papers is sorted incorrectly, the engineer would investigate the root cause and fix the existing code before proceeding with the new implementation.

A reviewer might miss a boundary case where the input paper list contains duplicate publication dates. The pre-flight checklist helps identify this potential issue by requiring the engineer to thoroughly test the existing sorting functionality. If the tests don't cover this scenario, the reviewer should prompt the engineer to add a test case specifically addressing duplicate dates. This ensures that the new sorting algorithm handles all possible input scenarios correctly and prevents regressions.

## 7) Edit procedure

> **3.2.7 · Jules Reed · Implementation handoff**
>
> Define how to make minimal, focused edits that satisfy acceptance criteria.
>
> **human review** · Compare the requested step with its files, Git diff, verification command and result.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Engineer Jules — When editing code for a micro-step, focus on making the smallest change possible to meet the acceptance criteria. Avoid unnecessary modifications that don't directly address the task at hand. Each edit should be self-contained and logically isolated from other parts of the codebase.

For example, let's say the acceptance criteria for a micro-step is "Ensure the conference schedule displays correctly on mobile devices." Jules might identify a specific HTML element responsible for displaying the schedule and edit its styling properties to ensure it renders responsively on smaller screens. The edit would focus solely on that element and its associated styles, avoiding any changes to unrelated code sections.

Reviewer Iris — After receiving a pull request from Jules, Iris will review the proposed edits against the acceptance criteria. Her primary concern is ensuring that the changes are minimal, focused, and effectively address the stated requirement. She might use her browser's developer tools to inspect the modified HTML element and verify that its styling meets the mobile-friendly specifications outlined in the original brief.

Iris can also run automated tests specific to the modified functionality to ensure that the code behaves as expected after the edit. If she finds any inconsistencies or areas of concern, Iris will leave detailed comments within the pull request, requesting clarification or suggesting alternative solutions.

CTO Decision — The CTO has final authority on approving changes based on the review process and technical merit. They will consider all feedback from Jules and Iris, along with any additional information provided in the GitHub issue and pull request. If the CTO approves the changes, they will merge the pull request into the main codebase.

Failed Verification — If a verification step fails three times consecutively, work on that micro-step stops. Jules must create a new GitHub issue detailing the failed verification attempts and any troubleshooting steps taken. The issue should include a clear description of the expected behavior and the observed outcome, along with relevant logs or error messages.

This issue will be reviewed by Iris and the CTO to determine the next course of action. They might request additional information from Jules, suggest alternative approaches, or escalate the issue to a higher level for further investigation.

Evidence Inspection — All evidence related to a micro-step is tracked in a private GitHub issue and its associated pull request. This includes the original brief outlining the acceptance criteria, proposed edits made by Jules, comments and feedback from Iris, the CTO's decision, verification results, and any troubleshooting steps taken.

A colleague reviewing this information can trace the entire process, understand the rationale behind each decision, and assess the quality of the implementation based on the available evidence. This transparent and auditable approach ensures accountability and promotes continuous improvement within the development process.

## 8) Verification procedure (mandatory)

> **3.2.8 · Jules Reed · Implementation handoff**
>
> Define how to run `VERIFICATION_COMMAND` and what constitutes PASS/FAIL.
>
> **automatic** · Run the approved examples separately from the submitted module.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

Read the verification command from the approved task before making the edit. Identify the exact repository revision, one permitted file, working directory and runtime that the command expects. Jules checks that the command is present in the approved runner profile and that the required inputs are available. If the instruction names an unavailable command, stop the step and ask the owner to correct the profile. Trying a different script might produce a reassuring message while skipping the behavior that matters.

Record the baseline in a clean disposable environment. Preserve the process result, the number of checks selected and any known failure. A new test that is supposed to demonstrate a missing behavior needs an explicit prediction. Name the input, expected result and observed failure that would confirm the gap. A missing executable or an interpreter that cannot start supplies no evidence about that behavior. Treat a missing dependency as an environment problem. Recover the pinned environment before continuing with the experiment.

Suppose a librarian needs labels normalized before lookup. The accepted example supplies the text “ Guide ” and expects the lowercase word “guide” with no extra spaces. Run the approved unit case against the baseline implementation. It might yield “Guide” because the code handles surrounding spaces and leaves the case unchanged. Record that exact discrepancy. A separate implementation step can now change the allowed source file. Compare the actual diff with the assignment, confirm the change stays within its line limit and execute the same unit case in a clean worker. Require the returned value to match the entire expected string. An assertion that checks only its length would miss the original defect.

The verification receipt belongs to the tested commit. Record the command, base revision, candidate revision, runtime identity, environment identifier, start and completion times, exit status and a short summary of the assertions. For a normal passing step the command must finish successfully, select the intended checks and produce all required results. Treat missing output, cancellation, skipped mandatory cases and a timeout as incomplete evidence. Preserve enough sanitized detail for a reviewer to distinguish a broken assertion from an unavailable worker. Keep sensitive paths, personal input and access credentials outside shared logs.

When a test identifies an implementation error, pass the failed input, actual behavior, expected behavior and relevant source location back to the engineer. A fresh attempt needs a new environment and new evidence. Retain earlier failures on the historical revision. Apply the step's failure counter and stop at the defined limit. If the target branch moves, rebuild against the new base and repeat the relevant checks before counting the change toward completion.

Iris can now inspect the diff and reproduce the case independently. Nina checks a different input, such as a label made entirely of whitespace, to catch overfitting to the familiar example. Record each independent outcome under its own role and target revision. Conclude the current invocation after saving its receipt. The coordinator chooses the next permitted action only after confirming the current approvals, dependencies and outstanding decisions.

## 9) Failure handling (retry protocol)

> **3.2.9 · Jules Reed · Implementation handoff**
>
> Define retry behavior: read error, change approach, retry, increment attempts.
>
> **human review** · Compare the requested step with its files, Git diff, verification command and result.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a micro-step execution encounters a read error, follow the retry protocol outlined below. This protocol aims to ensure reliable data retrieval by attempting multiple reads before escalating the issue for human intervention.

A successful micro-step requires reading data from a source file. The input is the file path specified in the step definition. Prerequisites include a functioning network connection and access permissions to the target file. The action sequence begins with attempting to read the data from the file. If the read operation succeeds, the retrieved data is used for the micro-step's intended purpose.

If a read error occurs, the protocol dictates a retry attempt. The system increments a counter tracking the number of retries. A second attempt reads the data again. If this attempt also fails, the counter is incremented further. A third failed attempt triggers an escalation to human intervention.

Consider a micro-step designed to update a user's profile picture. The input file path points to the user's existing image. The first read attempt might encounter a network timeout. The retry protocol would then attempt to read the data again. If successful, the image is used to generate the updated profile picture.

If the second read attempt also fails due to a corrupted file on the server, the retry counter reaches two. A third attempt would be made. If this fails, the issue is escalated to a human reviewer for investigation and resolution. The reviewer could examine the file logs for clues about the corruption and potentially contact system administrators to address the underlying issue.

Evidence of these actions can be found in the private GitHub issue associated with the micro-step. This issue contains logs detailing each read attempt, including timestamps, error messages, and the retry counter value. The reviewer can analyze this evidence to understand the nature of the read errors and determine the appropriate course of action for resolution.

Imagine a micro-step tasked with updating a user's email address. The input file path points to a configuration file containing the user's details. During the first read attempt, the system encounters an "IOError — File not found" message. This indicates that the configuration file is missing from its designated location. The retry protocol kicks in, incrementing the retry counter to one. A second attempt reads the data again, but the same error occurs. The counter is incremented to two.

A third attempt is made, and this time, the system successfully retrieves the user's details from a backup configuration file. This indicates that the primary configuration file was indeed missing, likely due to a recent system update or accidental deletion. The retrieved data includes the user's current email address, which is then updated in the system's database. The GitHub issue logs record all three read attempts, including the specific error messages and the retry counter value. After recovery, the logs also reflect the successful retrieval of user details from the backup file and the subsequent update to the database.

A reviewer might miss a boundary case where the primary configuration file is present but corrupted. This could lead to an incorrect reading of the user's email address, resulting in potential issues with communication or account verification. To mitigate this risk, the system should include additional checks for data integrity during the read operation. This could involve validating the format and content of the retrieved data against predefined rules or using checksums to ensure data authenticity.

## 10) 3-strike failsafe (mandatory)

> **3.2.10 · Jules Reed · Implementation handoff**
>
> After 3 serious attempts, mark blocked and request human input.
>
> **automatic** · Pause on the third failed verification of one step.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

Start each micro-step execution loop by reading the private GitHub issue assigned to you. This issue contains the original brief, architecture approval, and any relevant documentation. The brief defines a single, atomic task like "change meeting time across time zones" in our event planner example.

The prerequisite for starting this loop is a valid, approved GitHub issue with clear instructions and a defined scope. If an issue lacks these elements, stop the loop and request clarification from the CTO through a new comment on the existing issue. To verify this, check the issue's status, comments, and approval labels. If any are missing, raise the concern.

Your first action is to edit a single file relevant to the task. In our example, you might modify the event database schema to accommodate time zone information. Keep changes within 50 lines, ensuring each commit addresses only one specific aspect of the task. After editing, run your automated tests specific to this change. If they pass, proceed to the next step.

Consider a scenario where you need to update the user interface to display meeting times in different time zones. You edit the relevant HTML and JavaScript files, write unit tests for these changes, and run them. The tests pass. This indicates successful completion of the micro-step. Commit your changes with a clear message describing the modification, like "Update UI to display meeting times in user's timezone."

A potential failure occurs if your automated tests fail after making the code change. If this happens three times for the same micro-step, stop the loop and mark the issue as "blocked" on GitHub. Create a new comment explaining the issue, attaching logs and test results. This triggers an automatic notification to Iris, the independent code reviewer, who will investigate the problem and provide guidance.

The evidence your colleague can inspect includes the private GitHub issue with all comments, the modified code files, commit messages, automated test logs, and any additional information you've attached to the "blocked" comment. This allows for transparent review and collaborative debugging, ensuring that even failed attempts contribute to the overall project understanding.

Let's say you're implementing a new feature to calculate meeting durations based on time zones. During your first attempt, the automated tests fail because of an incorrect calculation for daylight saving time transitions. You debug and fix the issue, but in your second attempt, the tests still fail due to a logic error when handling meetings spanning multiple days. You revise the code again, but the third attempt also results in test failures, this time because of an unhandled edge case where a meeting starts at midnight in one timezone and ends at noon in another.

At this point, you've hit the three-strike failsafe. You mark the GitHub issue as "blocked" and provide a detailed explanation in the comments, including the error messages from the tests and screenshots of the failing test cases. You also attach your code changes for review. Iris, the independent code reviewer, examines your work and notices that you've missed a boundary case where a meeting starts at 11:59 PM in one timezone and ends at 12:01 AM in another, potentially leading to incorrect duration calculations. She suggests adding a specific check for this scenario within your code.

Iris's observation highlights the importance of thorough testing and edge case consideration, even when the initial symptoms seem straightforward. The evidence available for review – the "blocked" issue comment with detailed explanations, test logs, code changes, and Iris's feedback – allows for a transparent understanding of the problem and its resolution. This collaborative approach ensures that even seemingly minor issues are identified and addressed effectively.

## 11) Sanity/context refresh on retries

> **3.2.11 · Jules Reed · Implementation handoff**
>
> If attempts > 0, reload relevant engineering/data docs to avoid repeating the same mistake.
>
> **human review** · Compare the requested step with its files, Git diff, verification command and result.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a micro-step fails, reload relevant engineering and data documents before retrying. This ensures you have the latest information and avoid repeating mistakes.

The input for this action is a failed micro-step execution. Prerequisites include access to the relevant engineering documentation (e.g., API specifications, design documents) and data sources (e.g., database schema, sample datasets).

1. Identify the specific micro-step that failed.
2. Determine which engineering and data documents are relevant to this micro-step.
3. Access these documents and refresh your understanding of the requirements, constraints, and expected behavior.
4. If necessary, consult with colleagues or subject matter experts for clarification on any ambiguous points.

Consider a scenario where a field worker records a measurement when the device loses connectivity. The micro-step might involve updating a database record with this measurement. If the update fails due to a network error, reload the relevant API documentation and database schema. This ensures you understand the expected format of the data and any retry mechanisms in place.

A plausible failure scenario is encountering outdated information in the engineering documents. For example, the API documentation might not reflect recent changes to the endpoint used for updating the database record.

In this case, verify the document's version number and compare it with the latest known version. If discrepancies exist, consult with the relevant team or use a version control system to access older revisions. If evidence of outdated information is missing, escalate the issue to the CTO for further investigation and decision-making.

Colleagues can inspect the following evidence

* A record of the failed micro-step execution, including error messages and timestamps.
* The relevant engineering documents accessed before retrying, along with their version numbers.
* Any communication logs or notes documenting discussions with colleagues or subject matter experts.

Imagine a micro-step tasked with updating a user's profile picture based on a new file upload. The attempt fails with a cryptic "invalid image format" error. The engineer consults their cached copy of the API documentation, which states that only JPG, PNG, and GIF formats are accepted. They reload the documentation from the version control system and discover a recent update specifying support for WebP images as well. This updated information clarifies the cause of the failure – the uploaded file was a WebP image, not explicitly mentioned in the cached documentation.

Before recovery, the engineer's understanding of acceptable image formats was limited to JPG, PNG, and GIF due to outdated documentation. They might have attempted to force the upload into one of those formats or investigated other potential causes unrelated to the file type itself. The evidence before recovery would include the failed micro-step execution log with the "invalid image format" error, the cached API documentation mentioning only JPG, PNG, and GIF, and possibly debugging logs showing attempts to convert the uploaded file to a supported format.

After refreshing their understanding of acceptable formats, the engineer successfully updates the user's profile picture. The evidence after recovery includes the successful micro-step execution log, the updated API documentation reflecting WebP support, and potentially modified code handling the image upload process to accommodate the new format. A boundary case a reviewer might miss is if the uploaded file is indeed corrupted despite being in a supported format. This highlights the need for robust error handling and validation beyond simply checking the file type.

## 12) Commit policy

> **3.2.12 · Jules Reed · Implementation handoff**
>
> Define when to commit and what must be included (tests run, step id, status).
>
> **human review** · Compare the requested step with its files, Git diff, verification command and result.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Commit when you finish a micro-step. This means the task is complete and verified. A micro-step changes one file with no more than 50 lines of code. Each commit must include a short description, the step ID from your issue tracker, and its status (passed/failed).

Before committing, ensure tests for the modified code pass. Run all relevant unit tests and integration tests to verify functionality. If any tests fail, address the issues before committing. The test results should be documented in your commit message along with a brief explanation of any failures and how they were resolved. You can use automated testing frameworks to run these tests and generate reports for easy review.

Commit messages should follow a consistent format. Use clear and concise language to describe the changes made in the micro-step. Include the step ID, status (passed/failed), and a brief summary of the work completed. Example — "Step 12 — User authentication - passed." The commit message serves as documentation for future reference.

Suppose you're implementing a new user registration feature (Step 17). You edit the `registration.py` file to add validation logic. After making the changes, run all relevant tests. If they pass, create a commit with the following message — "Step 17 — User registration validation - passed." This commit includes the step ID, status, and a brief description of the implemented functionality.

If a test fails during verification, stop work immediately. Analyze the error messages and logs to identify the cause. Fix the issue in your code and rerun the tests. If the issue persists, create an issue in your issue tracker describing the problem and attach relevant logs or screenshots. A colleague can review this issue and provide assistance.

Once you resolve the test failure, commit again with a revised message reflecting the corrected status — "Step 17 — User registration validation - passed (resolved previous error)." This ensures transparency and traceability of changes made to address issues.

Let's say you're working on Step 23, which involves adding a new API endpoint for retrieving user data. You modify the `api_handler.py` file to implement this functionality and run all relevant tests. However, during testing, you notice that the API returns an incorrect user ID when retrieving data for a specific user with an unusual character in their username. This indicates a potential bug in your code.

The commit message before the fix would read "Step 23 — User data API endpoint - passed." However, this is misleading because it doesn't reflect the issue encountered during testing. After fixing the bug, you should update the commit message to include details about the defect and its resolution. The revised message could be — "Step 23 — User data API endpoint - passed (resolved incorrect user ID retrieval for usernames with special characters)." Attaching a screenshot or log output showing the original error and the corrected behavior would further strengthen this evidence.

A boundary case that a reviewer might miss is the handling of very long usernames. While your fix addresses unusual characters, it's important to ensure that the API can handle usernames exceeding a certain length without causing errors or data truncation. This could be overlooked if the test suite doesn't include scenarios with excessively long usernames. Encourage reviewers to consider edge cases and suggest additional tests to cover these scenarios.

## 13) Commit message standard

> **3.2.13 · Jules Reed · Implementation handoff**
>
> Define the exact commit message format and what “PASS” means.
>
> **human review** · Compare the requested step with its files, Git diff, verification command and result.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Every commit message must follow this exact format — `[TYPE] [SHORT_SUMMARY]`. The type can be one of these — `FEAT`, `FIX`, `PERF`, `DOCS`, `TEST`. The short summary is a concise description of the change, limited to 50 characters. After the summary, provide a more detailed explanation of the changes in a separate paragraph.

The “PASS” status indicates that all tests related to the commit have successfully passed. This includes unit tests, integration tests, and any other relevant test suite. If a test fails, the commit message should clearly state which test failed and provide details about the issue.

Assume a catalog editor imports a list containing duplicate product codes. The engineer needs to write code that identifies and handles these duplicates. They will use this format — `FEAT Duplicate Product Code Handling`. The short summary could be `Prevent duplicate entries` followed by a detailed explanation of how the code works, including any specific algorithms or data structures used.

If the engineer successfully implements the code and all tests pass, they would commit with the message — `FEAT Duplicate Product Code Handling. Prevents duplicate product codes from being imported into the catalog. All unit and integration tests passed.` This message clearly identifies the type of change, provides a concise summary, and explicitly states that all tests have passed.

If the engineer encounters an issue during implementation, such as a bug in the code or a failing test, they should adjust the commit message accordingly. For example — `FEAT Duplicate Product Code Handling. Implemented logic to identify duplicate product codes but encountered a bug during testing. Further investigation required.` This message clearly indicates that the implementation is incomplete and requires further attention.

A colleague reviewing this pull request can verify the claims made in the commit message by inspecting the code changes, running the tests, and examining any logs or error messages generated during the process. If evidence is missing, the reviewer should raise a question to the engineer responsible for the change, requesting clarification or additional information.

Imagine the catalog editor encounters an unexpected error when attempting to import a large list of products. The symptom is that the program crashes with a stack trace indicating an out-of-memory exception. The engineer investigates and discovers a memory leak in the code responsible for processing product data. They fix the leak by optimizing the way product objects are stored and released, ensuring efficient memory management.

The engineer would commit this change with the message — `FIX Memory Leak in Product Import. Resolved an out-of-memory exception occurring during large product imports. Implemented optimized memory management techniques to prevent future leaks. All unit and integration tests passed.` This commit message clearly identifies the type of change as a bug fix, provides a concise summary of the issue and resolution, and explicitly states that all tests have passed after the fix.

A reviewer examining this pull request could verify the fix by looking at the code changes related to product object management and running the integration test suite with a large product import dataset. They might miss the boundary case where a very specific combination of product attributes causes a different memory-related issue, highlighting the need for thorough testing across diverse input scenarios.

## 14) Log update policy

> **3.2.14 · Jules Reed · Implementation handoff**
>
> Define how continuation logs are appended and how “next action” is captured.
>
> **human review** · Compare the requested step with its files, Git diff, verification command and result.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Every micro-step in the software development process needs a clear log entry. This log acts like a recipe for future bakers who need to reload the project. The log must record the exact action taken, the file modified, and any relevant context. A well-defined log update policy ensures consistency and traceability across all micro-steps.

Before updating the log, ensure you have access to the current log file. This file is typically stored in a designated location within the project repository. You will also need the details of the completed micro-step — the specific task performed, the name of the modified file, and any relevant changes made.

To update the log, append a new entry at the end of the existing log file. Each log entry should follow a consistent format, including the timestamp, user name, micro-step description, modified file name, and a brief summary of the changes made. For example — "2023-10-26 14:35:02 - Jules - Implemented user authentication logic - auth.py - Added new function for password hashing."

Consider this hypothetical scenario — a baker needs to scale a recipe for a larger batch of cookies. The original recipe calls for 2 cups of flour, but the baker wants to make double the amount. To ensure consistency, the baker updates their log with the following entry — "2023-10-26 14:35:02 - Jules - Adjusted cookie recipe - recipe.txt - Increased flour quantity from 2 cups to 4 cups."

If a colleague reviewing the changes notices an inconsistency in the log, they should investigate further. For example, if the log entry states that "auth.py" was modified but no changes are visible in the file, this discrepancy needs addressing. The colleague can compare the log entry with the actual file content to identify the issue and escalate it to Jules for clarification or correction.

The evidence a colleague can inspect is the updated log file itself. This file should clearly document each micro-step taken, ensuring transparency and accountability throughout the development process.

Imagine Jules is working on a new feature for user profile management. During the "Implement user password reset functionality" micro-step, they update the `profile_service.py` file to include a new function for sending password reset emails. They commit their changes, log the action in the standard format, and move onto the next step. However, during Iris's code review, she notices that the log entry doesn't mention any changes made to the email template used for password resets.

To investigate further, Iris checks the `email_templates/password_reset.html` file. She finds no modifications within this file, which contradicts Jules's log entry claiming a change was made to `profile_service.py`. This discrepancy suggests a potential error in logging or an oversight during the implementation. Iris raises this issue with Jules, prompting them to review their work and ensure the log accurately reflects the changes made. After further investigation, Jules realizes they forgot to update the email template file during the micro-step. They promptly correct the `email_templates/password_reset.html` file, add a new log entry reflecting the change, and re-commit the code.

A boundary case Iris might miss is if Jules had made changes to the email template but only commented out existing code instead of directly modifying it. This subtle change wouldn't be immediately apparent during a simple file comparison. To address this, reviewers should not solely rely on file comparisons but also scrutinize the code itself for any logical inconsistencies or missing elements that might have been overlooked during the logging process.

## 15) Log truncation strategy

> **3.2.15 · Jules Reed · Implementation handoff**
>
> Define how active logs are rotated into archives when they exceed limits.
>
> **human review** · Compare the requested step with its files, Git diff, verification command and result.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Start by defining the log truncation strategy for this project. The logs record every action within the system, including user interactions and internal processes. These logs can grow very large over time, potentially impacting storage space and performance.

The primary input is the current size of the active log file. This information is retrieved from the operating system's file system API. A prerequisite for this process is a designated archive directory where truncated logs will be stored. This directory should have sufficient free space to accommodate archived logs.

When the active log file exceeds a predefined size limit, the truncation strategy is activated. The first action is to create a new archive file in the designated directory. The new archive file name follows a specific pattern, incorporating the current date and time. Next, the content of the active log file is copied into the newly created archive file.

Consider a scenario where the active log file reaches 10GB. The strategy would create an archive file named "logs_2023-10-26_14:30.log" and copy the entire contents of the active log file into this new archive. The active log file is then truncated to zero size, effectively starting a fresh log for future events.

A potential failure scenario involves insufficient disk space in the archive directory. This could prevent the creation of the new archive file. In such a case, the system should log an error message and halt the truncation process. A human intervention would be required to resolve this issue by freeing up disk space or adjusting the archive strategy.

Evidence of successful log truncation can be inspected through several means. The size of the active log file will reflect its truncated state. Additionally, the presence of a new archive file in the designated directory with the expected naming convention confirms the completion of the process. Finally, the system logs should record the timestamp and details of the truncation operation.

Imagine a user selects a high-contrast view on a shared tablet running our application. They return to the same tablet later that day, but now the logs show no record of their previous interaction. Further investigation reveals that the active log file has grown beyond its defined size limit, triggering the truncation strategy. However, the archive directory is full due to previously archived logs not being deleted. This prevents the creation of a new archive file, effectively halting the log truncation process. Consequently, new log entries are not written, leading to the missing interaction record.

Before recovery, the active log file would be at its maximum size limit, and no new archive files would exist within the designated directory. The system logs might indicate an error related to insufficient disk space in the archive directory. After recovery, a human intervention would free up space in the archive directory, allowing the truncation strategy to successfully create a new archive file and truncate the active log file. This would enable the system to continue logging new events, including future interactions with the high-contrast view setting.

A boundary case that a reviewer might miss is the scenario where the archive directory is full due to an unusually large number of archived logs, exceeding the expected volume for a typical usage pattern. This could lead to a persistent log truncation failure even if there is sufficient disk space available on the overall system. To address this, the review process should include a thorough analysis of the historical log size trends and the archive strategy's capacity to handle potential future growth.

## 16) Tech debt capture

> **3.2.16 · Jules Reed · Implementation handoff**
>
> Define when to write to the tech debt log vs when to fix immediately.
>
> **human review** · Compare the requested step with its files, Git diff, verification command and result.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a colleague requests a preview of a draft trail route, immediately create a new GitHub issue to track this specific request. Use the issue template provided for code reviews and clearly state "Tech Debt Capture — Trail Preview Request" in the title. This ensures all relevant information is captured and accessible to the team.

Before proceeding with any changes, thoroughly review the existing draft trail route documentation for potential tech debt items. These could include outdated information, unclear instructions, or areas requiring improvement for user experience. Document each identified tech debt item in the GitHub issue, providing a concise description of the issue and its potential impact.

For each documented tech debt item, decide whether it requires immediate fixing or can be addressed later. If the tech debt significantly impacts the preview functionality or user experience, fix it immediately. Otherwise, add the tech debt item to the "To-Do" list within the GitHub issue.

Consider this example — The draft trail route mentions a landmark that has been demolished. This outdated information needs immediate fixing to avoid user confusion and potential safety hazards. Therefore, update the trail route documentation accordingly and commit the changes with a clear commit message explaining the fix.

However, if the draft route lacks detailed descriptions of certain sections, this could be considered a minor tech debt item that can wait for future improvements. Add it to the "To-Do" list in the GitHub issue and explain its potential impact on user experience. A colleague reviewing the issue can then assess the priority and decide whether immediate action is required.

If evidence is missing for a documented tech debt item, such as user feedback or performance metrics, reach out to relevant stakeholders for information. This could involve contacting users who have previously explored the trail route or gathering data on website traffic patterns. Once the missing evidence is obtained, update the GitHub issue accordingly and re-evaluate the decision on whether to fix the tech debt immediately or defer it.

Imagine the trail route draft includes a section describing a scenic viewpoint accessible via a steep path. User feedback indicates that the path is often slippery when wet, posing a safety hazard for inexperienced hikers. This symptom suggests potential tech debt related to user safety and clarity of information.

Before addressing this issue, review existing documentation and website analytics. Evidence might include past incident reports mentioning slips on the path, user forum discussions highlighting concerns about the steepness, or website traffic data showing a decrease in visits to the viewpoint section during rainy periods. This evidence supports the claim that the tech debt is impacting user experience and safety.

To recover from this tech debt, update the trail route documentation to clearly warn hikers about the slippery path conditions, especially after rain. Suggest alternative routes for those uncomfortable with steep climbs and provide clear instructions on appropriate footwear and safety precautions. Commit these changes with a detailed commit message explaining the issue, the evidence gathered, and the implemented solution. A reviewer might miss the boundary case where the viewpoint is accessible only during specific seasons due to weather conditions. Ensure the documentation reflects this seasonal accessibility and advises hikers accordingly.

## 17) Blocking questions capture

> **3.2.17 · Jules Reed · Implementation handoff**
>
> Define where P0 questions live and how they block plan steps.
>
> **human review** · Compare the requested step with its files, Git diff, verification command and result.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When you encounter a blocking question during the micro-step execution loop, immediately create a new GitHub issue. This issue should be tagged with "blocking_question" and clearly state the specific question that is preventing you from proceeding.

The input to this process is a clear description of the problem encountered during the micro-step execution loop. The prerequisites are understanding the micro-step execution loop workflow and access to the private GitHub repository for your project.

When you encounter a blocking question, stop all work on the current micro-step. Create a new issue in the private GitHub repository, titled with a concise description of the question, e.g., "Database Query — How to Filter by Date Range?". In the issue body, provide a detailed explanation of the context surrounding the question, including the specific step being blocked and the nature of the problem.

Consider this example — imagine you are tasked with implementing a feature that allows users to search for archived research items by date range. During the micro-step where you edit the database query to filter by date, you realize you're unsure about the correct syntax for filtering by date range in your chosen database system. You would create a GitHub issue titled "Database Query — How to Filter by Date Range?" and explain the context — "During the implementation of user search by date range, I need to filter the database query but am unsure about the correct syntax for filtering by a date range."

A plausible failure scenario is that the CTO doesn't respond to your blocking question within a reasonable timeframe. In this case, you should follow up with the CTO after 2 business days via a comment on the existing GitHub issue. If there's still no response after another 2 business days, escalate the issue to the project manager for assistance.

A colleague reviewing your work can inspect the private GitHub repository and access the "blocking_question" tagged issues. They can verify the accuracy of your description by examining the code you were working on and comparing it to the question raised in the issue. If evidence is missing, they can request clarification from you through a comment on the issue.

Let's say you're working on a micro-step to update the user interface for displaying archived research items. You encounter an issue where the date format displayed in the UI doesn't match the format stored in the database. You create a GitHub issue titled "UI Date Format Discrepancy" and explain that the UI displays dates as "MM/DD/YYYY" while the database stores them as "YYYY-MM-DD". You then ask for clarification on how to handle this format discrepancy during the data retrieval process. This issue is tagged with "blocking_question."

Before recovery, the evidence in your GitHub issue clearly states the problem — a mismatch between UI display and database storage formats. Your code comments might also reflect confusion about handling date formatting. The reviewer can see that you've stopped working on the micro-step and explicitly raised the question in a dedicated issue. After Iris reviews the issue, she suggests using a function to convert the database format to the desired UI format. This solution is documented in the comment section of your code and reflected in the GitHub issue as a resolved blocking question. The evidence now includes Iris's suggestion and your updated code reflecting the conversion function.

A boundary case the reviewer might miss is if you assume that all dates are consistently stored and displayed in the same format throughout the application. If there are other parts of the system using different date formats, this assumption could lead to further issues down the line. The reviewer should check for any inconsistencies in date handling across different modules or components of the application. They can do this by reviewing relevant code snippets and documentation related to date formatting.

## 18) Drift check before DONE

> **3.2.18 · Jules Reed · Implementation handoff**
>
> Before marking DONE, verify the change still matches the product spec.
>
> **automatic** · Invalidate dependent review when scope changes.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

Start each micro-task by reading the original product specification for the conference organizer's accessible mobile view schedule export. Identify the specific requirement this task addresses.

The input for this step is a clearly defined product specification outlining the desired functionality of the mobile view schedule export. This specification should detail the format, content, and accessibility features required for the exported schedule. Prerequisites include a working understanding of the existing codebase and familiarity with relevant design documents. The engineer must also have access to the private GitHub repository containing the project's source code and documentation.

The first action is to carefully review the product specification, paying close attention to the requirements related to the specific micro-task. Next, identify the files that will be directly affected by this change. These files may include code responsible for generating the schedule export or managing its accessibility features. Once identified, open the relevant files in your preferred code editor.

For example, if the micro-task is to ensure the exported schedule includes accessible font sizes, you would review the product specification for specific font size requirements and then locate the code responsible for generating the text within the exported schedule. You might find a section of code that sets default font sizes for different elements in the schedule.

A plausible failure scenario occurs when the identified code does not accurately reflect the specified requirements. For instance, the code might set default font sizes that are not compliant with accessibility guidelines. In this case, you would need to modify the relevant code to ensure it adheres to the product specification's font size requirements.

The evidence for this step is a pull request on GitHub containing the updated code changes along with a clear description of the modifications made and their rationale. The pull request should also include unit tests verifying that the changes meet the specified requirements. A colleague reviewing your pull request can inspect the code changes, test results, and product specification to verify the accuracy and completeness of the implementation.

Imagine the micro-task is to add support for displaying session times in both 12-hour and 24-hour formats within the mobile view schedule export. The product specification clearly states that users should be able to select their preferred time format during configuration. After implementing this change, the engineer commits their code, logs the task completion, and marks it as DONE. However, before formally closing the issue, Iris, the independent code reviewer, performs a Drift check.

Iris notices that while the code correctly displays session times in both formats when selected by the user, it defaults to displaying times in 24-hour format even if the user has chosen 12-hour format. This discrepancy violates the product specification, leading to an incorrect display of session times for some users. The evidence before recovery includes the engineer's commit message stating that the task was completed successfully and the code itself, which shows the default time format set to 24-hour regardless of user preference.

After identifying this defect, Iris raises a comment on the pull request highlighting the discrepancy between the implemented code and the product specification. The engineer acknowledges the error and quickly modifies the code to ensure it correctly reflects the user's chosen time format. They re-commit their changes, update the log entry, and provide evidence of the fix in the form of updated unit tests demonstrating that the code now accurately displays session times based on user preference. A boundary case Iris might miss is a situation where the user selects both 12-hour and 24-hour formats simultaneously. The engineer should ensure the system gracefully handles this scenario, perhaps displaying both formats in separate sections or offering a clear error message.

## 19) Stop condition per invocation

> **3.2.19 · Jules Reed · Implementation handoff**
>
> Define why the agent stops after a micro-task (predictability, cost control, human steering).
>
> **automatic** · Accept a completed lease once and stop the worker.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

When an agent completes a micro-task, it must stop execution. This ensures predictable behavior and prevents unintended side effects. The agent's stop condition is defined by the micro-task itself. Each task has a clear objective and once achieved, the agent halts.

The input for defining a stop condition is the micro-task description. This document outlines the specific actions required to complete the task. For example, a micro-task might involve editing a single file, adding a unit test, and running the test suite. The stop condition would be triggered upon successful completion of all these steps.

Before defining a stop condition, ensure you have access to the relevant documentation and codebase. Review the existing micro-tasks and their corresponding stop conditions for guidance. Consult with Jules, the engineer responsible for implementing the micro-task, to clarify any ambiguities in the task description.

Consider this example — A micro-task involves editing a configuration file to adjust logging levels. The stop condition would be triggered upon successful saving of the modified file. Verification could involve comparing the saved file with the expected content using a diff tool.

A potential failure scenario occurs when the agent encounters an error while attempting to save the file. In this case, the agent should log the error message and halt execution. This allows for human intervention to diagnose and resolve the issue. Jules can review the log files to identify the specific error and take appropriate action.

Evidence of a correctly defined stop condition includes the micro-task description, the code implementing the stop condition, and any relevant log files. These artifacts should be tracked in a private GitHub issue and reviewed pull request for transparency and accountability.

Imagine a micro-task involves updating a unit test file to reflect a recent code change. The stop condition is triggered upon successful compilation of the modified test suite. However, during execution, the agent encounters a syntax error in another unrelated test file. Instead of halting after encountering the error, the agent continues processing and attempts to execute all remaining tests, ultimately failing due to the unresolved syntax issue.

This defect manifests as an unexpected failure even though the micro-task's primary objective – updating the specific unit test file – was successfully completed. Examining the log files before recovery reveals a sequence of successful actions followed by the syntax error message and subsequent test failures. After recovery, the agent should now halt execution immediately upon encountering the syntax error, logging the issue clearly. The revised code would include a robust error handling mechanism that specifically checks for compilation errors and halts execution if any are detected.

A boundary case the reviewer might miss is when the syntax error occurs in a test file unrelated to the micro-task's objective but still within the same directory. The agent should still halt execution based on the first encountered error, regardless of its relevance to the specific micro-task. This requires careful consideration of the stop condition's scope and implementation to ensure it accurately reflects the intended behavior.

## 20) Execution loop exit checklist

> **3.2.20 · Jules Reed · Implementation handoff**
>
> Define what must be true to advance to the next micro-task.
>
> **human review** · Compare the requested step with its files, Git diff, verification command and result.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Engineers must define the conditions that allow the micro-step execution loop to exit. This ensures each step is fully completed before moving on to the next. The loop's purpose is to break down complex tasks into manageable units, allowing for focused work and easier tracking of progress.

The execution loop starts with a defined micro-task, such as "implement feature X in file Y." This task is documented in a private GitHub issue. Before starting, engineers must review the relevant documentation and architecture plans approved by the CTO. Code changes are limited to 50 lines per step and should modify only one file.

Once an engineer makes the necessary code edits, they run automated tests specific to the changed functionality. These tests verify that the modification works as intended and doesn't introduce new issues. If all tests pass, the engineer commits the changes to a private branch in GitHub. This creates a snapshot of their work for review.

Next, Iris, the independent code reviewer, examines the commit and related documentation. She checks if the implemented functionality aligns with the original task description and approved architecture. Iris also reviews the code for style and potential bugs. If she finds issues, she provides feedback to the engineer through comments on the pull request.

Let's consider a hypothetical case — an engineer needs to implement a new logging function in file "logger.py." They write the code, run unit tests, commit their changes, and create a pull request. Iris reviews the code and finds a minor syntax error. She leaves a comment explaining the issue and suggesting a fix. The engineer addresses Iris's feedback, commits the corrected code, and re-opens the pull request for review.

If all tests pass after Iris's review and the CTO approves the pull request, the engineer merges their changes into the main branch. This integrates the implemented functionality into the overall project. If any test fails or Iris raises concerns that cannot be resolved within a reasonable timeframe, the loop stops. The engineer must then discuss the issue with Iris and potentially seek guidance from the CTO before proceeding.

The evidence for successful execution loop completion is tracked in GitHub issues and pull requests. A colleague can inspect these records to verify each step — the initial task description, code changes, test results, reviewer feedback, and final approval. These records provide a transparent and auditable trail of the entire process.

Imagine an engineer implements a new feature to display user comments on a webpage. They write code for this functionality in "comments_display.html," run unit tests, commit their changes, and create a pull request. Iris reviews the code and finds that the comment display works correctly when there are multiple comments but fails to render any comments if there's only one. This indicates a potential logic error in the conditional statement responsible for displaying the comments.

Before recovery, the evidence shows that unit tests passed for scenarios with multiple comments, but failed for cases with a single comment. The code review also revealed no obvious issues with the HTML structure or CSS styling. After Iris raises this issue, the engineer debugs their code and discovers a missing closing bracket in the conditional statement, causing it to malfunction when handling a single comment. They fix the code, re-run the tests, and update the pull request. Now, all tests pass for both scenarios – multiple comments and a single comment.

A reviewer might miss this boundary case if they only focus on testing with a large number of comments, assuming that the logic would handle any quantity correctly. This highlights the importance of thorough testing across different input scenarios, including edge cases like a single comment, to ensure robust functionality.

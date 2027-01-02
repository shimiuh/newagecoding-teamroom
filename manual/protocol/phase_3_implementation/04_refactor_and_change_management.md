# Phase 3.4 — Refactor & Change Management

Teamroom working edition · Draft for independent review

Define how to change code safely over time without breaking specs, tests, or user expectations.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Jules Reed · Software engineer

## 1) Change classification

> **3.4.1 · Jules Reed · Implementation handoff**
>
> Classify changes: bugfix, refactor, feature, performance, security, docs.
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before making any code changes, classify the change type accurately. This ensures appropriate review and testing. The classification system includes bugfix, refactor, feature, performance, security, and documentation updates. Each category has distinct goals and impacts.

To classify a change, consider its purpose and effect on the existing codebase. A bugfix addresses a known issue that causes unexpected behavior or violates specifications. A refactor improves code structure without altering its functionality. Feature additions introduce new capabilities. Performance changes optimize execution speed or resource usage. Security updates enhance protection against vulnerabilities. Documentation updates clarify existing code or add information about new features.

For example, if you discover a function incorrectly calculates values leading to inaccurate results, this is a bugfix. If you restructure a complex module to improve readability without changing its behavior, this is a refactor. Adding a new API endpoint to allow users to upload files would be classified as a feature. If you optimize database queries to reduce response times, this falls under performance improvements.

Each classification requires different levels of scrutiny and testing. Bugfixes typically undergo thorough testing to ensure the issue is resolved without introducing new problems. Refactors might require unit tests to verify unchanged functionality and integration tests for broader system impact. Features necessitate comprehensive testing to validate their intended behavior and interaction with existing code. Security updates demand rigorous review and penetration testing to confirm vulnerabilities are effectively addressed. Documentation updates should be reviewed for clarity and accuracy.

If evidence is missing or unclear, consult the original project brief or relevant stakeholders for clarification. If discrepancies arise, escalate the issue to the CTO for resolution. All decisions regarding change classification should be documented in private GitHub issues linked to the corresponding pull requests.

Assume two engineers need to reserve a study room for their work. The first engineer reserves it for a specific time slot, but another engineer also chooses that same time slot. This situation highlights the importance of clear communication and coordination. In this case, the CTO would be responsible for resolving the conflict by considering factors like project deadlines, individual needs, and available alternatives.

Consider a scenario where users report an issue — after logging in, their profile picture is not displayed correctly. Upon investigation, you discover that the code responsible for fetching and displaying the profile picture incorrectly handles image file extensions. It attempts to display all images as PNGs, regardless of the actual extension. This results in some images appearing broken or displaying a generic placeholder image.

The evidence before recovery includes user reports detailing the issue, logs showing incorrect file extensions being used, and visual inspection confirming the incorrect image display. After implementing a fix that correctly identifies and handles different image extensions, user reports cease, logs accurately reflect the file types, and the profile pictures are displayed correctly for all users. This change would be classified as a bugfix because it addresses a defect causing unexpected behavior.

However, a reviewer might miss a boundary case — what happens if a user uploads an image with an invalid or non-standard extension? The code should gracefully handle such cases by displaying a default placeholder or providing a clear error message to the user. This requires additional testing beyond simply verifying correct display for known extensions.

## 2) Spec-first updates

> **3.4.2 · Jules Reed · Implementation handoff**
>
> Define when specs must be updated before code changes (behavioral changes).
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before making any code changes that alter the behavior of your software, you must update the specifications first. This ensures that all stakeholders are aligned on the desired outcome and minimizes the risk of introducing unintended consequences.

The input for this process is a proposed change to the software's functionality. This could be anything from adding a new feature to fixing a bug. The prerequisite is a clear understanding of the current specifications and how the proposed change will impact them. You must also have access to the relevant documentation, codebase, and testing framework.

To begin, document the proposed change in detail within the private GitHub issue dedicated to the task. Clearly state the problem you are addressing, the desired outcome, and any assumptions made. Next, update the specifications to reflect the proposed change. This may involve adding new sections, modifying existing ones, or clarifying ambiguous language. Ensure that the updated specifications are unambiguous, complete, and consistent with the overall design goals.

Consider this example — a feature request to allow users to sort search results by date. The initial specification might state "Search results should be displayed in a relevant order." The proposed change would require updating the specification to explicitly define "relevant order" as "descending chronological order by creation date." This ensures clarity and prevents misunderstandings during implementation.

If evidence is missing, such as outdated specifications or unclear requirements, stop work immediately and raise this issue with Iris, the independent code reviewer. They will guide you in gathering the necessary information or escalating the matter to Jules, the engineer responsible for the task, or the CTO for a formal decision.

A potential failure could occur if the updated specifications are not thoroughly reviewed and approved before coding begins. This might lead to discrepancies between the intended behavior and the implemented code. To recover from this, immediately halt all development work related to the change. Re-engage with Iris and Jules to review the specifications and identify any inconsistencies. Revise the specifications as needed and ensure they are fully aligned with the desired outcome before proceeding with coding.

All plans, documentation, code changes, reviews, tests, and evidence are tracked in private GitHub issues and reviewed pull requests. This allows for transparency, accountability, and a clear audit trail of all decisions and actions taken throughout the process. A colleague reviewing your work can access these records to verify each claim and understand the rationale behind the proposed change and its implementation.

## 3) Backward compatibility rules

> **3.4.3 · Jules Reed · Implementation handoff**
>
> Define what breaks compatibility and how to avoid it.
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When changing code, ensure backward compatibility. This means your changes should not break existing functionality for users who rely on the current system. If a user interacts with the software before and after a change, their experience should remain consistent.

Before making any changes, understand the potential impact on existing users. Review the software's documentation, user stories, and bug reports to identify how different features are used. Analyze code dependencies and data structures to pinpoint areas that might be affected by your changes. This analysis helps you define clear backward compatibility rules for your project.

Define specific rules for what constitutes a backward incompatible change. For example, changing the format of a data file without providing a migration tool would break existing applications that rely on the old format. Similarly, removing a public API endpoint without offering an alternative could disrupt third-party integrations. Document these rules clearly and make them accessible to all developers working on the project.

Consider a hypothetical scenario — A small event planner application needs to change how meeting times are displayed across different time zones. The current system uses UTC as the primary time reference, but users have requested displaying times in their local time zone. To maintain backward compatibility, you could introduce a new setting that allows users to choose their preferred time zone display. This way, users who don't change their settings continue to see meetings in UTC, while those who opt for local time zones get the desired experience.

If evidence is missing about how a feature is used, assume it's important. Run user acceptance tests with different use cases and gather feedback from stakeholders. Analyze logs and error reports to identify potential issues that might arise from your changes. If you encounter conflicting requirements or uncertainties, escalate the issue to the CTO for guidance.

If a change inadvertently breaks backward compatibility, implement a rollback strategy. This could involve reverting to the previous version of the code, providing a temporary fix, or offering users a way to switch back to the old behavior. Thoroughly document the rollback procedure and communicate it clearly to all affected parties. Always aim to minimize disruption and restore functionality as quickly as possible.

Imagine an e-commerce platform that allows users to purchase products from different vendors. A change is needed to update the payment processing system for improved security. The new system uses a different API endpoint for handling transactions. During testing, it's discovered that some older browser versions fail to process payments correctly due to incompatibility with the new API format. Users in these browsers receive an error message and are unable to complete their purchases.

Before recovery, logs show a spike in payment processing errors specifically from users accessing the site on older browsers. Network traffic analysis reveals that requests made by these browsers are being rejected by the updated payment gateway due to the incompatible API format. The evidence points directly to the change in the API endpoint as the root cause of the issue.

After implementing a fix, which involves providing fallback logic for older browser versions using the previous API endpoint, logs show a significant reduction in payment processing errors. Network traffic analysis confirms that requests from older browsers are now successfully processed through the appropriate API. However, a boundary case the reviewer might miss is the scenario where a user has both an old and a new browser installed on their system. If they accidentally use the old browser to access the site after the change, they could still encounter the payment processing issue. This highlights the importance of thorough testing across various browser versions and configurations to ensure complete backward compatibility.

## 4) Migration/rollout strategy

> **3.4.4 · Jules Reed · Implementation handoff**
>
> Define how to roll out changes safely (migrations, flags, progressive rollout).
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When changing code that affects how the system handles offline data recording, use a phased rollout strategy to minimize risk. This involves gradually introducing the change to a subset of users before making it available to everyone.

Before starting a migration, ensure you have a clear understanding of the current behavior and the desired outcome. Review existing documentation, talk to stakeholders, and analyze relevant code. Define success criteria for each phase of the rollout, including metrics like data accuracy, system performance, and user feedback. Track all changes in private GitHub issues and pull requests.

The first step is to implement the change in a staging environment that mirrors production as closely as possible. This allows you to test the functionality thoroughly and identify any potential issues before deploying it to users. Once testing is complete and the change meets the defined success criteria, initiate a pilot rollout to a small group of users. Monitor their experience closely and gather feedback.

Imagine the field worker records a measurement when the device loses connectivity. The new code handles this scenario by storing the data locally and syncing it with the server once a connection is restored. In the first phase of the rollout, only 1% of users are affected. If the system performs as expected, with no reported issues or data discrepancies, proceed to the next phase.

A potential failure could occur if the new code introduces a bug that causes data loss or corruption. To recover from this, immediately halt the rollout and investigate the issue thoroughly. Review logs, analyze error messages, and reproduce the problem in the staging environment. Once the root cause is identified, implement a fix and retest the change before resuming the rollout.

Evidence of successful migration can be found in several places — private GitHub issues documenting the rationale, design decisions, and testing results. pull requests containing the code changes and accompanying tests. logs from the staging and production environments showing system performance and error messages. and user feedback gathered during the pilot rollout phase.

Consider a scenario where the field worker's device records measurements even when offline, but these measurements are not properly tagged with timestamps. The new code aims to add timestamping functionality to ensure accurate recording of data points. During the pilot rollout affecting 10% of users, reports surface indicating that some recorded measurements lack timestamps, leading to confusion and potential inaccuracies in analysis.

Analyzing logs from affected devices reveals a pattern — timestamps are missing for measurements taken within a specific time window after the device reconnects to the network. Further investigation shows that the code fails to update the timestamp when processing offline data if the connection is restored within 15 seconds of the last measurement being recorded. This missed boundary case could easily be overlooked during initial testing, as most typical usage scenarios involve longer periods of disconnection.

To recover from this defect, the code is adjusted to ensure timestamps are updated regardless of the time elapsed since the last measurement. The fix is thoroughly tested in the staging environment and a new pilot rollout is initiated with a smaller user group (1%). This time, monitoring shows consistent timestamping across all recorded measurements, resolving the issue. Evidence of this defect includes user reports, logs showing missing timestamps within the specific timeframe, and the updated code reflecting the fix.

## 5) Refactor triggers

> **3.4.5 · Jules Reed · Implementation handoff**
>
> Define when refactors are justified and how to avoid “refactor for fun”.
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When code changes become necessary, it's crucial to ensure these changes are made safely and effectively. This process involves identifying the right time to refactor code, understanding the potential impact of changes, and implementing a controlled change management system.

Refactoring is the process of restructuring existing code without changing its external behavior. It aims to improve the code's readability, maintainability, and efficiency. However, refactoring should not be done for the sake of making changes. There are specific triggers that indicate when refactoring is justified. These triggers can include technical debt accumulation, performance bottlenecks, complex or confusing code structures, and the introduction of new requirements that necessitate code restructuring.

Before initiating any refactoring effort, it's essential to assess the potential impact on existing functionality and user experience. This involves reviewing relevant documentation, discussing with stakeholders, and conducting thorough testing after each change.

Consider a scenario where a team is working on an application that manages tasks. A developer notices that the code responsible for handling task priority is convoluted and difficult to understand. This complexity could lead to future development challenges and potential bugs. Based on this observation, the developer identifies refactoring as a necessary step to improve code clarity and maintainability.

To proceed with the refactoring, the developer creates a private GitHub issue outlining the proposed changes, their rationale, and the expected outcome. The issue includes details about the specific code sections to be modified and the potential impact on existing functionality. This issue serves as a central point for communication and collaboration throughout the refactoring process.

The CTO reviews the issue, considering the technical justification provided by the developer. If approved, the developer proceeds with implementing the changes in a controlled manner. Each step of the refactoring process is tracked in separate pull requests, allowing for code review and verification at each stage. The developer ensures that all tests pass before merging the changes into the main codebase.

Imagine a team is working on an e-commerce platform where users can create shopping lists. One day, reports start surfacing that users are experiencing issues adding items to their lists. Some users report that items are duplicated, while others claim they cannot add any new items at all. Investigating further, the development team discovers that the code responsible for handling list item additions is riddled with duplicate logic and inefficient data structures. This complexity has introduced bugs, leading to the observed symptoms of duplication and inability to add items.

The evidence points towards a clear need for refactoring. Logs show repeated calls to the same function for adding items, indicating redundant processing. Database queries reveal inconsistencies in how list items are stored, suggesting a flawed data structure. Analyzing the code itself reveals overlapping logic blocks and a lack of modularity, further confirming the technical debt accumulated over time.

The developer proposes refactoring the code to improve its clarity, efficiency, and maintainability. This involves streamlining the logic for adding items, implementing a more efficient data structure for storing list items, and separating concerns into distinct modules. The reviewer should carefully examine the proposed changes, ensuring that they address the identified issues without introducing new bugs or unintended consequences. A potential boundary case that the reviewer might miss is how the refactoring handles edge cases like duplicate item names in different lists.

## 6) Safe refactor patterns

> **3.4.6 · Jules Reed · Implementation handoff**
>
> Define patterns like “extract function”, “introduce adapter”, “add tests first”.
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When encountering duplicate product codes during import, the catalog editor should apply safe refactor patterns to ensure data integrity without disrupting existing functionality.

This process assumes the codebase contains functions for importing product lists and handling potential duplicates. The prerequisite is a comprehensive suite of tests covering product import and validation. Before implementing any changes, review the existing code and test coverage related to duplicate product handling. Identify areas that need improvement or refactoring.

The first step involves extracting the duplicate detection logic into a separate function. This improves code readability and maintainability. Next, introduce an adapter pattern to handle different data formats used in product imports. This allows for flexible integration with various data sources without modifying core import functionality. Finally, add tests before implementing any changes to ensure that the refactored code functions as expected.

Consider a scenario where the catalog editor imports a list containing duplicate product codes "ABC123". The extracted function would identify this duplication and trigger an appropriate action, such as logging the error or flagging the duplicate for manual review. The adapter pattern would handle the specific data format of the imported list, ensuring seamless integration regardless of its source.

A potential failure could occur if the refactored code fails to correctly identify duplicates or triggers unintended actions. This can be verified by running unit tests that cover various input scenarios, including those with duplicate product codes. If evidence of a failure is found, revert the changes and investigate the root cause. Retest after addressing the issue and ensure all test cases pass before merging the changes.

The colleague reviewing this change can inspect the private GitHub issue containing the original brief, proposed changes, and associated tests. They can also review the pull request with the implemented code and verify that it adheres to established coding standards and best practices. The evidence of successful refactoring includes passing unit tests, clear documentation, and a well-structured codebase.

A catalog editor reports that product descriptions sometimes display incorrectly when using certain special characters like é or ü. Upon investigation, it is found that the existing code attempts to sanitize these characters by replacing them with their ASCII equivalents. This introduces inconsistencies in the displayed text, causing some descriptions to appear truncated or contain unwanted substitutions. The symptom manifests as a visual inconsistency between the product description stored in the database and the one presented on the website.

Before implementing a fix, the developer examines the existing code and identifies a function responsible for sanitizing product descriptions. This function uses a hardcoded list of special characters and their ASCII replacements. The evidence reveals that this approach is brittle and prone to errors as it fails to account for a wide range of international characters. The developer proposes using an established library designed for Unicode normalization, which offers a more robust solution for handling diverse character sets. This involves introducing an adapter pattern to integrate the library with the existing codebase.

The implemented solution utilizes the Unicode normalization library to correctly handle special characters, ensuring consistent and accurate product descriptions across all platforms. The reviewer can verify this by testing various product descriptions containing international characters, confirming that they are displayed accurately without any truncation or substitutions. A boundary case the reviewer might miss is the handling of emoji characters. While the chosen library handles most Unicode characters, it may not cover all emoji variations. Therefore, the reviewer should test a sample of emoji-containing product descriptions to ensure consistent rendering and avoid potential visual inconsistencies.

## 7) Incremental refactor planning

> **3.4.7 · Jules Reed · Implementation handoff**
>
> Define how large refactors are broken into micro-steps.
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Plan large refactoring tasks as a series of small, independent steps. Each step should focus on a single, well-defined change within the codebase. This approach minimizes risk by allowing for incremental testing and verification at each stage.

Before initiating any refactor, gather all relevant information about the desired outcome. Define the specific problem you are trying to solve and the expected behavior after the refactor. Analyze existing code and identify potential dependencies or areas that might be affected by the changes. Create a clear plan outlining each step of the refactoring process, including the specific modifications to be made in each iteration.

Start with a small, non-critical section of the codebase. Make incremental changes, focusing on improving readability, maintainability, and efficiency without altering core functionality. Each step should ideally modify only one file and limit the number of changed lines to 50 or less. This promotes granular control and reduces the complexity of each change.

Imagine a baker scaling a recipe for a larger batch of cookies. Instead of doubling all ingredients at once, they might start by adjusting the flour quantity, then the sugar, and so on. Each adjustment is tested individually before moving to the next ingredient. Similarly, in software development, each refactor step should be treated as an independent unit of work, thoroughly tested before proceeding to the next step.

If a verification test fails during any step, investigate the cause immediately. Analyze the error messages and debug the code to identify the source of the issue. If the problem cannot be resolved independently, escalate it to the CTO for further guidance. Remember, each failed verification triggers a pause in the process, allowing for careful analysis and resolution before proceeding.

Once all steps are successfully completed and verified, the refactored code is ready for integration into the main repository. However, access to the repository should be granted only after formal approval from the CTO. This ensures that changes are reviewed and validated before being merged into the production codebase. All evidence, including plan documentation, code changes, test results, and communication logs, should be tracked in private GitHub issues and pull requests for future reference and auditing.

Consider a scenario where an application has a function calculating discounts based on customer loyalty points. The function's logic is complex and intertwined with other calculations, making it difficult to understand and modify. The symptom is that applying a discount for a specific customer tier results in unexpected values, sometimes leading to incorrect billing amounts. Investigating the code reveals inconsistencies in how points are accumulated and applied, potentially due to outdated logic or unaddressed edge cases.

To address this issue, we can break down the refactoring into several micro-steps. The first step might involve extracting the discount calculation logic into a separate function, improving readability and modularity. This function would take customer loyalty points as input and return the calculated discount amount. The second step could focus on validating the input parameters for the discount function, ensuring that points are within a valid range and accounting for potential null values. Each step should be thoroughly tested to ensure it doesn't introduce new bugs or break existing functionality.

A reviewer might miss a boundary case where a customer has zero loyalty points. The current logic might not handle this scenario gracefully, potentially leading to an incorrect discount or unexpected behavior. During the review process, it's crucial to test for such edge cases and ensure that the refactored code handles them appropriately. After implementing the changes and verifying their correctness through testing, the updated code would be more maintainable, robust, and less prone to errors in future updates.

## 8) Golden behavior tests

> **3.4.8 · Jules Reed · Implementation handoff**
>
> Define how to capture behavior with tests before changing internals.
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before making any code changes that affect user-facing behavior, create "golden behavior tests". These tests record the expected output for specific inputs. They act as a baseline to compare against after you've made changes. This helps ensure your modifications don't introduce unintended consequences.

Golden behavior tests capture how the software should work in various scenarios. For example, consider a user choosing a high contrast view on a shared tablet. We assume the system remembers this preference across sessions and displays content accordingly. A golden behavior test for this scenario would define the expected visual appearance of the content when viewed with the high contrast setting enabled.

To create a golden behavior test, first identify the specific user action or input that triggers the desired behavior. In our example, it's the user selecting "High Contrast" from the view settings menu. Next, define the expected output based on this input. This could involve specifying the colors used for text and background, font sizes, and any other visual elements affected by the high contrast setting.

Let's say the golden behavior test for our example specifies that when a user selects "High Contrast," all text should appear in white against a black background. The test would then record this expected outcome visually or through programmatic assertions. This captured output serves as the baseline against which future changes can be compared.

If you modify the code related to high contrast view implementation, run the golden behavior test again. If the recorded output doesn't match the expected outcome, it indicates a potential issue. Analyze the discrepancy and identify the root cause of the deviation. This could involve reviewing your code changes, debugging the software, or revisiting the original definition of the expected behavior.

Once you've identified and resolved the issue, rerun the golden behavior test to verify that the output now aligns with the expected outcome. Document all changes made to the code, the golden behavior tests, and the reasons behind any modifications in a private GitHub issue. This creates a transparent record of the evolution of the software and helps ensure accountability throughout the development process.

Let's say a user reports that after updating their profile picture, it doesn't display correctly on their own profile page. Investigating this issue reveals that the new image is being displayed as a generic placeholder instead of the uploaded file. This discrepancy suggests a problem with how the system handles profile pictures.

Before implementing a fix, we create a golden behavior test for uploading and displaying a profile picture. The test defines the expected outcome — when a user uploads a valid image file, it should be displayed correctly on their profile page. We record this expectation visually, capturing a screenshot of a profile page with a correctly displayed profile picture. After implementing the fix, we run the golden behavior test again. This time, the recorded output matches our expectation – the uploaded image is now displayed correctly on the user's profile page.

However, a reviewer might miss a boundary case — what happens if a user uploads an unsupported file type? Our initial golden behavior test focuses on successful uploads. We need to expand it to include this scenario. A new test would define the expected outcome for an unsupported file type – perhaps displaying an error message or reverting to the default profile picture. This ensures that our code handles unexpected inputs gracefully and prevents potential vulnerabilities or data corruption.

## 9) Dependency change control

> **3.4.9 · Jules Reed · Implementation handoff**
>
> Define how dependency updates are proposed, validated, and rolled back.
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a dependency update is needed, create a new GitHub issue. Clearly state the current dependency version, the proposed new version, and the reason for the change. Link to any relevant documentation from the dependency's maintainers. This issue serves as the central hub for all discussions and decisions related to this specific dependency update.

Before proposing a change, ensure you have thoroughly reviewed the dependency's release notes and potential breaking changes. Verify that your project's tests are compatible with the proposed new version. If compatibility issues arise, document them in the GitHub issue and propose solutions. This proactive approach minimizes the risk of introducing unexpected behavior after the update.

To proceed, request a code review from Iris. Provide a pull request containing only the necessary code changes to update the dependency. Include clear commit messages explaining the modifications made. Iris will carefully examine your code, assess its impact on existing functionality, and ensure it adheres to our coding standards.

Consider this example — A trail guide wants to update the mapping library used in their app from version 3.1 to version 3.2. They create a GitHub issue outlining the reason for the update (improved performance) and link to the release notes from the mapping library's maintainers. The guide then requests a code review from Iris, providing a pull request with the necessary changes to update the dependency in their app's codebase.

If Iris identifies potential issues during the review, they will communicate them to Jules through comments on the pull request. For instance, if version 3.2 introduces a breaking change requiring a modification in how the trail guide's app interacts with the map, Iris would highlight this and suggest solutions. Jules then addresses these concerns, potentially revising the code or proposing alternative approaches.

If three consecutive verifications fail during any step of the process – for example, tests failing after a dependency update – work stops immediately. Jules must raise the issue in the GitHub issue thread, prompting a discussion with Iris and ultimately seeking guidance from the CTO. This escalation ensures that any significant roadblocks are addressed promptly and effectively, preventing potential disruptions to the project.

A trail guide updates their app's dependency on a weather API from version 1.2 to version 1.3. After deployment, users report that temperature readings are consistently off by 5 degrees Celsius. Further investigation reveals that version 1.3 introduced a new unit conversion function which incorrectly assumes all temperatures are in Fahrenheit. The trail guide's app, however, expects Celsius input and outputs. This discrepancy causes the reported temperature to be inflated by 5 degrees.

Before recovery, the GitHub issue logs detailed user complaints about inaccurate temperatures. The app's test suite, designed primarily for functionality rather than unit conversion accuracy, passed all tests. The pull request contained the updated dependency version but lacked specific documentation regarding the new unit conversion function in version 1.3. After recovering from the defect, the trail guide added a unit conversion check to their app's code to ensure compatibility with the new API version. The GitHub issue now includes detailed logs of the temperature discrepancies and the implemented fix.

A boundary case Iris might miss is if the weather API introduces a new data format for temperature readings in version 1.3, but this change is documented only in a less-visible section of the release notes. If the trail guide's app relies on parsing the data based on the previous format, it could lead to inaccurate readings without triggering any immediate errors. To mitigate this risk, Iris should not solely rely on the release notes and instead verify that the app's code correctly handles all potential data formats returned by the updated API.

## 10) CI impact management

> **3.4.10 · Jules Reed · Implementation handoff**
>
> Define how to keep CI green and reduce flaky tests.
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before making any code changes that could impact your Continuous Integration (CI) pipeline, analyze the potential consequences. Identify which tests might be affected by the change and assess the risk of introducing new failures.

To ensure a smooth CI workflow, review your existing test suite. Look for flaky tests – those that sometimes pass and sometimes fail without a clear reason. Flaky tests can lead to false positives and negatives, making it difficult to determine if your code changes are truly working as expected. Address any identified flaky tests by investigating their root cause and implementing fixes.

When modifying code, follow the principle of least change. Focus on making small, targeted changes that address a specific issue or requirement. This approach minimizes the risk of introducing unintended side effects and makes it easier to track down any problems that arise. For example, if you need to modify a function's logic, consider creating a new function with the updated logic and gradually phasing out the old one.

Assume a research team needs to restore an archived item from their collection. This restoration process requires updating the code responsible for retrieving data from the archive. Before making any changes, analyze which tests might be affected by this modification. The team should identify tests that verify the retrieval of specific items and those that test the overall functionality of the archive system.

Once you've identified potentially affected tests, update them to reflect the new code behavior. This ensures your tests remain accurate and reliable after the changes are implemented. In our example, the research team would need to modify their existing tests to verify that the restored item is retrieved correctly and that other archive functionalities remain unaffected.

After making any code changes, thoroughly test your modifications in a staging environment before deploying them to production. This allows you to catch any regressions or unexpected behavior early on and prevent potential issues from impacting users. The research team should deploy their updated code to a staging environment and run all relevant tests to ensure the restoration process functions as expected without disrupting other archive operations.

Consider a scenario where you're modifying a function that processes user input data. The function sanitizes the input to prevent malicious code injection. During development, your tests pass successfully, indicating that the sanitized output is as expected. However, after deploying the changes to production, you notice an increase in error logs related to unexpected input formats.

Upon investigation, you discover that a specific boundary case – very long strings exceeding a predetermined limit – was not adequately handled by the updated function. This resulted in the function crashing and causing the observed errors. Before recovery, the evidence might include increased error logs mentioning "input string too long" or similar messages. You'd also see failing tests related to processing these boundary cases. After fixing the issue by implementing a check for input length and handling it appropriately, the error logs would clear up, and the affected tests would pass again.

A reviewer might miss this boundary case if they primarily focus on testing common input scenarios. To prevent such oversights, reviewers should encourage developers to consider edge cases and test their code with various inputs, including those that are unusually long, short, or contain unexpected characters. This thorough testing approach helps ensure that the changes address all potential issues and maintain the system's robustness.

## 11) Handling flaky tests

> **3.4.11 · Jules Reed · Implementation handoff**
>
> Define how to detect, quarantine, and fix flaky tests deterministically.
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a test fails intermittently, it is called a flaky test. Flaky tests are unreliable and can lead to false positives or negatives. This makes it difficult to determine if code changes have introduced bugs or if existing functionality is working correctly. Flaky tests also waste developer time as they require repeated investigation and debugging.

Before addressing a flaky test, ensure you understand the context of the failing test. Review the test case description, input data, expected output, and any relevant documentation. Identify the specific lines of code that are being executed during the test and examine their behavior. Use a debugger to step through the code execution and observe variable values at each stage.

If a test is consistently failing in a predictable manner, investigate the underlying cause. This may involve analyzing logs, monitoring system resources, or inspecting network traffic. If the issue is related to external dependencies, contact the relevant team for assistance. Once the root cause is identified, implement a fix that addresses the problem directly.

For instance, imagine a test case where a conference organizer exports a schedule for an accessible mobile view. The test fails intermittently when generating the HTML output. After investigation, you discover that the issue stems from a timing discrepancy between two API calls. One call retrieves event details, and the other fetches speaker information.

The fix involves introducing a small delay between the API calls to ensure that both sets of data are available before the HTML is generated. This resolves the flakiness and ensures consistent test results. After implementing the fix, re-run the test case and verify that it passes consistently.

If the flaky test persists after implementing a fix, consider quarantining the test. This involves temporarily disabling the test until the issue can be fully resolved. Document the quarantined test in a separate issue tracker, including details about the symptoms, proposed fixes, and any relevant logs or error messages. A colleague reviewing your work can inspect these logs and the code changes to understand the problem and the attempted resolution.

Consider a test case for a feature that allows users to upload images to their profiles. The test fails intermittently when uploading large image files. The error message is vague, stating "Image processing failed." Examining the logs before the fix reveals repeated instances of the process hitting an unexpected memory limit during image resizing. This suggests a resource contention issue. Further investigation shows that the code lacks proper memory management and repeatedly allocates large chunks of memory without releasing them.

To address this, the developer implements a strategy to release unused memory after each image processing step. They also adjust the maximum memory allocation for the process. After implementing these changes, the logs now consistently show successful image uploads even with large files. The error message disappears, and the test passes reliably. A colleague reviewing this change can verify the success by uploading large images through the application interface and observing that they are processed without errors.

However, a boundary case the reviewer might miss is the scenario where multiple users attempt to upload large images simultaneously. This could overwhelm system resources even with improved memory management. To catch this potential issue, the reviewer should add a test case that simulates concurrent uploads of large files. This ensures that the fix adequately handles high-load scenarios and prevents regressions in performance under stress.

## 12) Regression prevention

> **3.4.12 · Jules Reed · Implementation handoff**
>
> Define regression test additions based on bug class and risk.
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When changing code, always add new regression tests to cover the modified functionality and any related areas that might be impacted. The goal is to ensure that existing features continue working as expected after the change.

Determine the level of testing required based on the type and severity of the bug being addressed. Minor bugs, like typos or formatting issues, usually require minimal testing. Major bugs affecting core functionality need extensive regression testing. Use a standardized classification system for bug types (e.g., critical, major, minor) to guide your testing strategy.

For each new regression test, clearly document its purpose and expected outcome in the associated GitHub issue. The test should be concise, focused, and easily reproducible. Use descriptive names for tests that reflect the functionality being tested.

Imagine a bug fix for a feature that allows users to search for books by title. If the fix involves modifying the search algorithm, add regression tests to ensure that

1. Existing valid searches still return the correct results. 2. Invalid searches produce the expected error messages. 3. The search function handles special characters and edge cases correctly. Each test should have a clear description of the input (search query) and the expected output (list of matching books or error message).

If a new regression test fails after being implemented, investigate the cause immediately. Review the test code, the bug fix, and any related documentation to identify the issue. It's possible that the test itself is flawed or that the bug fix introduced an unintended side effect.

Once the root cause is identified, fix the problem and re-run the test. If the test still fails, escalate the issue to the CTO for further review and guidance. Document all steps taken, including the initial failure, the investigation process, the resolution, and any subsequent retests in the GitHub issue. This detailed record allows for transparency and traceability throughout the change management process.

Consider a scenario where a bug is reported regarding the user login functionality. Users are experiencing an issue where their accounts become locked after entering incorrect passwords multiple times. Upon investigation, it's discovered that the code responsible for handling failed login attempts was not correctly incrementing the lock counter. This resulted in users being incorrectly locked out even after entering valid credentials a few times.

To address this bug, a developer implements a fix to ensure the lock counter is incremented accurately. Before the fix, evidence of the defect would include user reports detailing account lockouts despite using correct passwords and logs showing an incorrect lock counter value. After implementing the fix, user reports should cease, and logs should reflect the accurate incrementing of the lock counter for each failed attempt.

However, a reviewer might miss a boundary case where a user enters their password correctly but accidentally clicks the "login" button multiple times in quick succession. This could trigger the lock counter to increase even though the password was valid. A thorough review should include testing scenarios like this to ensure that the fix handles all possible edge cases and prevents unintended account lockouts.

## 13) Performance regression prevention

> **3.4.13 · Jules Reed · Implementation handoff**
>
> Define performance checks, budgets, and how to detect regressions.
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before making any code change that could affect performance, define clear performance budgets for the affected functions or modules. These budgets should specify acceptable limits for execution time, memory usage, and other relevant metrics. Use existing monitoring tools to establish baseline performance measurements for these targets before implementing changes.

Next, implement thorough unit tests that specifically target performance aspects of your code. These tests should simulate realistic usage scenarios and measure the actual performance of the functions under test against the predefined budgets. For example, if a function sorts a list of 1000 elements, a performance test would measure its execution time for various input sizes and compare it to the established budget.

When implementing changes that could impact performance, always perform regression tests after each step. These tests should re-run the existing unit tests to ensure that no unintended performance degradation has occurred. If a regression is detected, immediately investigate the root cause and revert any recent code changes until the issue is resolved.

Consider this hypothetical scenario — you are modifying a function that processes user data. Before making changes, establish a budget for execution time, say 50 milliseconds. Write unit tests that measure the function's performance with different input sizes and compare it to the budget. After implementing the change, rerun the unit tests and monitor the execution time. If the average execution time exceeds 50 milliseconds, investigate the cause.

A potential failure scenario might involve introducing a new algorithm that inadvertently increases memory usage. During regression testing, you observe that memory consumption has significantly increased compared to the baseline. To recover, analyze the code changes and identify the source of the memory leak. This could involve reviewing data structures used, function calls, or object creation patterns. Once identified, refactor the code to minimize memory allocation and optimize resource usage.

To verify these actions, a colleague can inspect the following evidence — the established performance budgets documented in a private GitHub issue, the unit tests with measured execution times, the regression test results indicating any performance regressions, and the commit history showing the implemented changes and subsequent refactoring steps.

Imagine you're modifying a function that caches frequently accessed data from a database to improve application responsiveness. After implementing your changes, users report slower loading times for certain pages, particularly when dealing with large datasets. Monitoring tools reveal that the average execution time of the caching function has increased by 20%, exceeding the previously defined budget of 10 milliseconds.

Inspecting the commit history and code changes reveals that you introduced a new data structure to store cached information, which inadvertently led to increased memory consumption and slower access times. The original implementation used a simple dictionary for caching, but your change opted for a more complex tree-based structure to handle larger datasets. While this might be beneficial in some scenarios, it introduces additional overhead for smaller datasets, negatively impacting performance.

Before recovery, the evidence points to increased execution time and memory usage. After refactoring the code back to the original dictionary-based caching approach, both metrics return to within acceptable limits. However, a reviewer might miss the potential issue with boundary cases involving extremely large datasets that could still benefit from the more complex data structure. To address this, add additional performance tests that specifically target scenarios with massive datasets and re-evaluate the trade-offs between different caching strategies based on real-world usage patterns.

## 14) Security regression prevention

> **3.4.14 · Jules Reed · Implementation handoff**
>
> Define security checks and guardrails against reintroducing vulnerabilities.
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before making any change to the codebase that could affect security, create a new GitHub issue detailing the proposed modification and its potential impact on existing security measures. Clearly state the reason for the change and how it aligns with project goals.

The input for this process is a clearly defined scope of work for the proposed change. This scope should explicitly outline what code will be modified and why. The prerequisite for initiating this process is the approval from the CTO, based on the submitted issue and its supporting documentation.

Once the CTO approves the issue, Jules, the engineer responsible for the change, must perform a thorough security review of the existing codebase relevant to the proposed modification. This review should identify any potential vulnerabilities that could be exacerbated by the change. Jules then needs to design and implement mitigation strategies to prevent the introduction or reintroduction of these vulnerabilities.

Let's consider a hypothetical scenario — an event planner application needs to update its meeting time display across different time zones. Jules, after receiving CTO approval for the issue, identifies that the current code handling time zone conversions could be vulnerable to a timezone offset manipulation attack. Jules implements a new function using a trusted third-party library for accurate time zone calculations and enforces input validation to prevent malicious timezone offsets.

If a security test fails during this process, indicating a potential regression, Iris, the independent code reviewer, will investigate the issue. She will analyze the changes made by Jules, compare them against the original security review, and identify the root cause of the failure. Iris then collaborates with Jules to rectify the issue, ensuring that the implemented solution effectively mitigates the identified vulnerability.

Evidence of this process is documented in the GitHub issue and pull request. This includes the initial security review document outlining potential vulnerabilities, the mitigation strategies implemented by Jules, the results of all security tests, and Iris's review comments and feedback. These artifacts are available only to authorized members of the project. A team member can trace a change to its requirement, the reported failure and the test that demonstrates the repair.

Imagine the event planner application needs to add a new feature allowing users to upload files for meeting agendas. During implementation, Jules adds functionality to store uploaded files in a dedicated directory on the server. However, during testing, Iris discovers that an attacker can manipulate file extensions to execute malicious code disguised as harmless documents.

The symptom of this defect is successful execution of arbitrary code by uploading a specially crafted file with a hidden script embedded within its content. The evidence before recovery shows logs indicating successful file uploads with unusual extensions and subsequent system commands being executed. After Iris flags the issue, Jules identifies that the file validation logic only checked for common document extensions without verifying the actual file contents. He implements a new step in the process that utilizes a trusted library to scan uploaded files for known malware signatures and prevent execution of potentially harmful code. The updated logs now clearly show blocked uploads with suspicious content and no evidence of malicious command execution.

A boundary case Iris might miss is an attacker uploading a seemingly harmless file with embedded Javascript code within a legitimate document format like PDF or Word. This could bypass the initial file extension check and require additional analysis of the file's contents to detect the hidden script. To address this, Jules can implement a more comprehensive content scanning mechanism that utilizes techniques like sandboxing to safely execute potentially suspicious code snippets and identify malicious behavior.

## 15) Documentation drift prevention

> **3.4.15 · Jules Reed · Implementation handoff**
>
> Define how docs are updated alongside code changes.
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Update documentation when you change code. This prevents users from following outdated instructions and causes confusion. Assume the user manual is a live document that changes with the software. Always update it after making any code changes, even small ones.

Before updating documentation, check your latest code changes. Understand what was changed and how it affects the system's functionality. If a new feature was added, describe its usage in the manual. If a bug was fixed, mention the issue and the solution in the documentation. Refer to the original brief for context on the project's goals.

To update the documentation, use clear and concise language. Explain each change in a way that is easy for users to understand. Provide examples and screenshots where necessary. Follow the established style guide for formatting and grammar. Always review your changes before publishing them. Ask an independent code reviewer to check your work for accuracy and clarity.

Consider this example — A field worker records a measurement when the device loses connectivity. The original code did not handle this scenario, but now it does. Update the user manual to reflect this change. Explain how the device handles lost connectivity and what actions the user should take. Include screenshots of the relevant screens in the updated documentation.

If evidence is missing for a documented feature or functionality, stop work immediately. Create a GitHub issue detailing the missing information. Discuss the issue with your team and determine the best way to gather the necessary evidence. This could involve reviewing old code commits, talking to stakeholders, or conducting user testing. Do not proceed until you have sufficient evidence to support the documentation.

Once you have gathered the required evidence, update the documentation accordingly. Ensure that all changes are clearly documented and reviewed by an independent code reviewer. All documentation updates should be tracked in private GitHub issues and reviewed pull requests. This allows for transparency and accountability throughout the process.

A user reports that the device fails to record measurements when the signal strength is below a certain threshold. They claim the manual states the device can record measurements under any conditions. Investigating this issue, you discover the code was updated to limit recording functionality based on signal strength. However, the documentation did not reflect this change. The original manual stated "The device records all measurements regardless of signal strength." This is a clear case of documentation drift.

Before recovery, the evidence pointed to a discrepancy between the code and the user manual. Reviewing the commit history revealed a recent update that introduced the signal strength limitation. Examining the code confirmed this functionality was implemented. However, the user manual remained unchanged. This mismatch caused confusion and frustration for the user. The evidence of the defect included the user report, the outdated documentation, and the code changes reflecting the new functionality.

After recovery, you updated the user manual to accurately reflect the device's behavior. The revised manual now states — "The device records measurements when the signal strength is above a certain threshold. When the signal strength falls below this threshold, recording will be paused until a stronger signal is detected." This update ensures consistency between the code and documentation. A reviewer might miss the boundary case where a user expects continuous recording even with intermittent weak signals. To address this, include a statement in the manual about how the device handles fluctuating signal strengths.

## 16) Decision logging (ADR)

> **3.4.16 · Jules Reed · Implementation handoff**
>
> Define when to create/update ADRs for non-trivial decisions.
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When making non-trivial decisions about code changes, create a new Decision Record (ADR). This document captures the rationale behind the decision and its potential impact on the project. ADRs ensure transparency and facilitate future reference when revisiting or discussing these choices.

To create an ADR, first clearly define the problem you are addressing. What specific issue or opportunity is driving this decision? Next, outline the proposed solution and its expected benefits. Consider alternative solutions and explain why the chosen approach was deemed most suitable. Document any assumptions made during the analysis and potential risks associated with the implementation.

Once drafted, share the ADR for review by Iris, the independent code reviewer. Their feedback should focus on the clarity of the problem statement, the soundness of the proposed solution, and the completeness of the rationale. Incorporate their suggestions and finalize the ADR before submitting it to Jules, the engineer responsible for implementing the change.

For example, imagine a scenario where the team needs to modify how user data is stored in the database. An ADR would detail the current limitations of the existing storage system, propose a new schema design, explain the benefits (e.g., improved performance, enhanced security), and outline potential risks (e.g., migration complexities, compatibility issues).

If the implementation encounters unexpected issues, revert to the original state and update the ADR accordingly. Clearly document the encountered problems, the steps taken to address them, and any changes made to the proposed solution. This iterative approach ensures that decisions are continuously refined based on real-world feedback and challenges.

Evidence of this process can be found in private GitHub issues and pull requests. Each ADR is linked to a corresponding issue where discussions, revisions, and final approvals are documented. Code changes are reviewed within pull requests, allowing for scrutiny of the implementation details against the outlined decision rationale captured in the ADR.

Consider a scenario where users report intermittent errors when attempting to upload files larger than 5MB. The error message is vague, stating "Upload failed — Internal server error." Initial investigation reveals that the file upload process occasionally throws an exception related to memory exhaustion. An ADR is created to address this issue, outlining the current file size limit, the observed symptoms (intermittent upload failures with large files), and the proposed solution – increasing the maximum allowed upload size and optimizing memory usage during the upload process.

The ADR includes a detailed analysis of potential risks, such as increased server load or security vulnerabilities if improper input validation is implemented. It also proposes unit tests to verify the new functionality and regression tests to ensure existing features remain unaffected. After review and approval by Iris, Jules implements the changes outlined in the ADR, including code modifications, updated configuration settings, and new test cases. The updated system successfully handles larger file uploads without encountering memory errors. Evidence of this recovery includes successful upload logs, performance metrics demonstrating improved handling of large files, and passing unit and regression tests.

A potential boundary case that a reviewer might miss is the scenario where a user attempts to upload a file larger than the new limit but with malicious content disguised as a legitimate file type. This could bypass security checks if the focus solely remains on memory management optimization. To address this, the ADR should explicitly mention the need for robust input validation and file type verification, ensuring that even large files are scanned for potential threats.

## 17) Rollback plan requirement

> **3.4.17 · Jules Reed · Implementation handoff**
>
> Define what constitutes a rollback plan and when it’s required.
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Engineers must create a rollback plan before making any code change that could impact production systems. This plan details how to reverse the change if it causes unintended consequences. The CTO ultimately approves all rollback plans.

A rollback plan is required whenever a change might affect how users interact with the software, introduce bugs, or disrupt existing functionality. For example, if a new feature relies on an updated database schema, a rollback plan would be needed to revert the schema changes in case of errors. This ensures that the system can return to a stable state quickly and efficiently.

To create a rollback plan, engineers must first identify all potential impacts of the proposed change. They should then outline specific steps to reverse each impact. These steps might include deleting new database entries, reverting file modifications, or disabling newly added code. The plan should also specify who is responsible for executing each step and the communication channels to be used during a rollback.

Consider this scenario — A catalog editor imports a list containing duplicate product codes. This change could lead to inaccurate product listings and user confusion. Before implementing the change, the engineer must create a rollback plan. This plan might include steps like deleting the duplicate entries from the database and restoring the previous version of the product list file.

If the change introduces unexpected behavior, such as displaying incorrect product information, the rollback plan can be executed to restore the system to its previous state. The engineer responsible for implementing the initial change would follow the documented steps outlined in the rollback plan. This could involve running specific scripts or commands to revert database changes and file modifications.

A colleague reviewing the rollback plan can verify its completeness by checking if it addresses all potential impacts of the change. They should also ensure that the rollback steps are clear, concise, and feasible to execute. If any evidence is missing, such as detailed instructions for executing rollback steps or documentation of potential risks, the engineer responsible should be asked to provide the missing information.

A user reports that product descriptions are missing from certain listings on the website. Investigating this issue, an engineer discovers that a recent change to the product display logic incorrectly excludes descriptions for products belonging to a specific category. The affected users experience incomplete product information, potentially leading to dissatisfaction and reduced sales.

To rectify this situation, the engineer implements a rollback plan that involves reverting the faulty code changes responsible for excluding descriptions from the specified category. Before implementing the rollback, the engineer documents the current state of the system, noting the specific products lacking descriptions and the corresponding error messages in the application logs. After executing the rollback, the engineer verifies that product descriptions are now correctly displayed for all products within the affected category. They also update the application logs to reflect the successful recovery and document any remaining discrepancies.

A reviewer examining this rollback plan might overlook a boundary case — what happens if multiple code changes were implemented around the same time as the faulty logic affecting product descriptions? While the engineer's plan focuses on reverting the specific change causing the issue, it doesn't explicitly address potential conflicts or unintended consequences arising from other simultaneous modifications. The reviewer should encourage the engineer to consider this scenario and outline a strategy for resolving any dependencies or conflicts that might arise during the rollback process.

## 18) Change review checklist

> **3.4.18 · Jules Reed · Implementation handoff**
>
> Define a checklist to run before marking a change DONE.
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before marking any code change as DONE, both the engineer and the independent code reviewer must complete a thorough review using the Change Review Checklist. This checklist ensures that all necessary checks are performed to guarantee the stability and quality of the codebase.

The inputs for this process are the pull request containing the proposed changes, the associated test suite results, and any relevant documentation submitted by the engineer. The prerequisites include a clear understanding of the original project brief and the specific requirements outlined in the pull request description.

First, verify that all tests pass successfully after the code change is applied. This includes both unit tests and integration tests, ensuring that the functionality remains as expected and no unintended side effects have been introduced. If any tests fail, investigate the cause and address it before proceeding. Next, review the commit messages for clarity and accuracy. They should concisely describe the changes made and their purpose.

Consider a hypothetical scenario where a baker needs to scale a recipe that requires fractional quantities of ingredients. The engineer implements this change by adjusting numerical values in the code. Using the Change Review Checklist, the reviewer would verify that all unit tests related to ingredient calculations pass after the change is applied. They would also review the commit message to ensure it accurately reflects the scaling adjustments made to the recipe.

A plausible failure scenario could occur if the baker accidentally introduces a typo while scaling the recipe, leading to incorrect ingredient quantities in the code. This could result in failed tests and unexpected behavior in the application. To recover from this situation, the engineer would need to identify the typo, correct it, and re-run the tests. The reviewer would then re-evaluate the changes and ensure that all tests pass successfully before marking the change as DONE.

The evidence a colleague can inspect includes the pull request with the proposed code changes, the test suite results demonstrating successful execution after the change, and the commit messages providing clear descriptions of the modifications made. This transparent approach allows for continuous scrutiny and ensures that all code changes meet the required standards of quality and correctness.

Imagine a scenario where a web application displays product prices based on user location. The engineer implements a change to update the pricing logic, incorporating new tax rates for different regions. After applying the changes, the engineer runs the test suite, which initially shows all tests passing. However, during a subsequent review, the independent code reviewer notices that the displayed price for a specific product in a particular region is incorrect.

Upon further investigation, the reviewer discovers a defect in the logic handling boundary cases where the user's location falls on the border between two regions with different tax rates. The current implementation incorrectly assigns the tax rate of one region instead of calculating the appropriate tax based on the precise location. This discrepancy leads to an inaccurate price display for users in this specific scenario.

To recover from this situation, the engineer revises the pricing logic to accurately handle boundary cases by implementing a more precise geolocation lookup and tax rate calculation algorithm. After making these changes, the engineer re-runs the test suite, ensuring that all tests, including those covering boundary cases, pass successfully. The reviewer then verifies the updated code and confirms that the price display for the specific product in the affected region is now accurate. However, a potential oversight the reviewer might miss is a scenario where the user's location data is incomplete or ambiguous. This could lead to inaccurate tax rate calculations if the system relies solely on the provided location information without implementing robust error handling and fallback mechanisms.

## 19) Change communication

> **3.4.19 · Jules Reed · Implementation handoff**
>
> Define release note expectations and stakeholder notifications (if applicable).
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before making any code change, document the intended impact on users in a clear and concise manner. This document should be written as a release note entry that accurately reflects the change being implemented.

Release notes are essential for communicating changes to stakeholders, including developers, testers, and potentially end-users. They provide a record of what has been modified and how it affects the system's functionality. This ensures transparency and allows stakeholders to understand the rationale behind the changes.

To create a release note entry, describe the specific change being made in plain language. Avoid technical jargon that may be unfamiliar to non-developers. Clearly state the purpose of the change and its intended outcome for users. For example, if a user chooses a high contrast view and returns on a shared tablet, a release note might state — "Implemented a new feature allowing users to switch to a high contrast theme for improved accessibility."

Once the release note is drafted, share it with Iris, the independent code reviewer, for feedback and approval. Iris will review the note to ensure it accurately reflects the change and its potential impact on users. Any discrepancies or areas requiring clarification should be addressed before proceeding with the code implementation. This collaborative process helps ensure that all stakeholders are informed about the changes being made.

If evidence of stakeholder notification is missing, immediately contact the relevant parties to obtain confirmation of their awareness of the release note. Document this communication and update the issue tracker accordingly. If a stakeholder cannot be reached or refuses to acknowledge receipt of the release note, escalate the issue to the CTO for further guidance. This demonstrates a commitment to transparency and accountability throughout the change management process.

Remember that effective communication is crucial for successful software development. By clearly documenting changes in release notes and ensuring stakeholders are informed, we can minimize disruptions and maintain user satisfaction.

A user reports that the high contrast theme is not correctly applied when returning to a shared tablet after switching devices. They describe seeing standard colors instead of the expected high contrast scheme, even though they had previously selected it. Upon investigation, the developer discovers that the theme selection is being stored in local storage on each individual device rather than persistently across sessions. This means that when a user switches devices, their theme preference is lost.

Before implementing a fix, the developer drafts a release note stating — "Resolved an issue where high contrast theme settings were not persisting across device sessions. Now, users will maintain their chosen theme even after switching devices." This updated release note clearly communicates the nature of the defect and the solution implemented. The developer shares this with Iris for review. Iris approves the release note, acknowledging its accuracy and clarity.

After implementing the fix, the developer verifies that the high contrast theme is now correctly applied across different devices. They test this by switching between a tablet and a phone, ensuring that the theme setting remains consistent. A boundary case Iris might miss is whether the theme persists across different user accounts on the same device. The developer should add testing for this scenario to ensure complete coverage.

## 20) Change management exit checklist

> **3.4.20 · Jules Reed · Implementation handoff**
>
> Define what must be true to consider the change safely integrated.
>
> **human review** · Check the changed contract, compatibility, rollback and open risks before QA.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before publishing any code change, ensure it meets the defined criteria outlined in this checklist. This process guarantees a safe and reliable integration of changes into our existing codebase.

The primary input for this checklist is a completed pull request containing all necessary files, documentation, tests, and evidence related to the proposed change. The prerequisite for running this checklist is that the pull request has successfully passed all automated checks and received approval from the designated code reviewer.

First, verify that the original brief remains unchanged. This ensures that the implemented solution aligns with the initial requirements and goals outlined in the project's documentation. If any discrepancies exist between the original brief and the implemented changes, consult with the CTO for guidance and resolution. Next, confirm that all affected code files adhere to our coding standards and conventions. This includes proper indentation, naming conventions, and comments. Utilize static analysis tools to identify potential violations and address them accordingly.

Consider a scenario where an engineer implements a feature allowing trail guides to save routes as drafts. A colleague requests a preview of this functionality. The engineer submits a pull request with updated code files, unit tests demonstrating the new draft saving behavior, and clear documentation explaining the implementation details. The code reviewer verifies that the changes adhere to our coding standards, effectively implement the requested feature, and are well-documented.

A potential failure scenario occurs when the implemented changes introduce unintended side effects or regressions in existing functionality. For example, the draft saving feature might inadvertently modify other routes or cause data inconsistencies. In such cases, immediately halt further development and initiate a discussion with the CTO and code reviewer to analyze the issue and determine the appropriate course of action. This may involve reverting the changes, implementing corrective measures, or revising the original requirements.

The evidence a colleague can inspect includes the pull request itself, which contains all relevant files, documentation, tests, and communication history. Additionally, automated checks and review comments provide insights into the code quality, functionality, and adherence to standards. By meticulously following this checklist and ensuring that each criterion is met, we can confidently integrate changes into our codebase, minimizing the risk of introducing errors or regressions while maintaining the integrity and reliability of our software.

Consider a scenario where an engineer implements a change to improve performance by optimizing database queries for a specific user action. The initial symptom observed is a noticeable slowdown in the application's response time when users perform this particular action. The engineer investigates further and discovers that the optimized queries, while intended to improve efficiency, are inadvertently causing unintended side effects on other unrelated data retrieval operations. This results in unexpected delays and inconsistencies across different parts of the application.

Before recovery, the evidence reveals that the pull request contains updated database schema files and code modifications affecting the relevant queries. Automated tests initially pass, but manual testing reveals the performance degradation and data inconsistency issues. The code review focuses primarily on the technical implementation details of the optimized queries, potentially overlooking the broader impact on other data access operations. A boundary case the reviewer might miss is a scenario where a user performs both the optimized action and another unrelated action simultaneously. This complex interaction could expose the unintended side effects more clearly, highlighting the need for thorough testing across various use cases.

After recovery, the engineer revises the database schema and queries to address the unintended side effects, ensuring that performance improvements are achieved without compromising data integrity or introducing regressions in other areas. The updated pull request includes revised code files, corrected database schema changes, and additional tests specifically designed to verify the fix and prevent similar issues in the future. The code review now scrutinizes both the technical implementation and the broader impact on application functionality, emphasizing the importance of considering all potential use cases and edge scenarios during the review process.

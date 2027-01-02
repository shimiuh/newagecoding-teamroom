# Phase 4.4 — Drift & Regression Controls

Teamroom working edition · Draft for independent review

Prevent long-term divergence between specs, code, and tests; define regression controls that keep the system coherent.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Nina Brooks · QA lead

## 1) Drift definition

> **4.4.1 · Nina Brooks · Verification report**
>
> Define drift types: spec drift, behavior drift, interface drift, data drift.
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a field worker records a measurement while the device loses connectivity, track this event as an instance of data drift. Data drift occurs when the system's input data changes over time in unexpected ways. This can happen due to environmental factors, user behavior, or changes in the underlying hardware.

To understand the scope and impact of data drift, identify the specific type of drift affecting your system. Spec drift refers to discrepancies between the original specifications and the current implementation. Behavior drift describes deviations in the expected system output, even when inputs are consistent. Interface drift happens when communication protocols or data structures change unexpectedly between different parts of the system or external entities. Finally, data drift involves changes in the nature, format, or volume of input data received by the system.

Verify each type of drift through concrete evidence. For spec drift, compare the original design documents with the current codebase. Analyze commit logs and pull requests to identify any modifications that might have introduced discrepancies. For behavior drift, conduct thorough testing against a range of inputs, comparing actual outputs to expected results documented in test cases. Interface drift can be detected by examining communication logs and analyzing data structures exchanged between different components. Data drift manifests through changes in input data patterns, requiring analysis of historical data sets and comparison with baseline expectations.

If evidence for a particular type of drift is missing, conduct further investigation. Review relevant documentation, communicate with developers and stakeholders who might possess valuable insights, and explore log files or system metrics that could shed light on the issue.

Assume a field worker records a measurement when the device loses connectivity. This scenario illustrates data drift because the input data (measurement) is affected by an unexpected event (connectivity loss). The original specification likely did not anticipate this situation.

To address this, update the system's specifications to account for potential connectivity issues. Modify the code to handle such events gracefully, perhaps by storing the measurement locally and transmitting it once connectivity is restored. Implement unit tests to verify that the updated code functions correctly under different connectivity scenarios. Document these changes in a pull request, providing clear explanations and rationale for the modifications.

Consider a scenario where users report that certain search queries are returning irrelevant results. Initially, this appears to be a spec drift issue, as the system's specifications define specific criteria for matching search terms with relevant documents. However, further investigation reveals that the underlying database schema has changed recently, introducing new fields and altering data relationships. This change in data structure directly impacts how search queries are processed, leading to the observed discrepancies between expected and actual results.

Before recovery, evidence points towards spec drift — user feedback highlighting irrelevant results, test cases failing due to mismatches between search queries and returned documents, and a lack of obvious code changes that could explain the issue. After addressing the data drift, evidence shifts — updated database schema documentation reflecting the new fields and relationships, revised search algorithms incorporating these changes, and successful test cases demonstrating accurate retrieval of relevant documents for previously problematic queries.

A reviewer might miss the boundary case where a very specific, niche search query relies on an outdated field that has been removed from the database. This scenario highlights the need to thoroughly analyze both code and data structures when investigating potential drift issues, ensuring that all aspects of the system are considered and tested adequately.

## 2) Drift detection mechanisms

> **4.4.2 · Nina Brooks · Verification report**
>
> Define checks that detect drift (contract tests, spec review, snapshots, invariants).
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a software system evolves, discrepancies can emerge between its specifications, the actual code implementation, and the associated tests. This divergence, known as "drift," can lead to unforeseen bugs, inconsistencies, and ultimately, a decline in software quality. To mitigate this risk, we implement robust drift detection mechanisms.

The primary goal of these mechanisms is to identify deviations from the intended behavior defined in the specifications. They act as early warning systems, alerting us to potential issues before they escalate into major problems. Effective drift detection relies on several key techniques — contract tests, spec reviews, snapshots, and invariants.

Contract tests verify that the interactions between different components of the system adhere to predefined agreements. These agreements outline expected inputs and outputs for each interaction, ensuring that components function as intended in relation to each other. Spec reviews involve a thorough examination of the specifications by multiple team members. This collaborative process aims to identify any ambiguities, inconsistencies, or potential gaps in the defined behavior.

Snapshots capture the current state of the system at specific points in time. By comparing snapshots taken at different stages of development, we can detect changes that deviate from the expected evolution. Invariants are fundamental properties that must always hold true within the system. They represent essential constraints and rules governing the system's behavior. Monitoring these invariants throughout development helps ensure that the system remains consistent and reliable.

Consider a hypothetical scenario where a team is developing a feature to add user authentication to an existing application. During development, a developer implements a new login function. To detect potential drift, contract tests can be used to verify that the login function correctly interacts with the database and returns the expected response. Spec reviews can ensure that the implementation aligns with the defined specifications for user authentication. Snapshots can capture the state of the system before and after implementing the new login function, allowing us to identify any unexpected changes.

If a drift is detected, it is crucial to investigate its root cause and take corrective action. For instance, if contract tests reveal that the login function is not returning the expected response, we would need to examine the code implementation to identify the issue. This might involve debugging the code, reviewing relevant documentation, or seeking assistance from other team members. Once the root cause is identified, a fix can be implemented and tested to ensure that the drift is resolved.

All evidence related to drift detection, including test results, spec reviews, snapshots, and any corrective actions taken, should be documented and tracked in private GitHub issues and reviewed pull requests. This ensures transparency and accountability within the development process. By adhering to these practices, we can effectively prevent long-term divergence between specifications, code, and tests, ultimately maintaining a coherent and reliable software system.

## 3) Spec-as-source-of-truth rule

> **4.4.3 · Nina Brooks · Verification report**
>
> Define when specs must be updated and when code must be changed back to match spec.
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a catalog editor imports a list containing a duplicate product code, the specifications must be updated to reflect the new information. The code should then be changed to match the updated specifications. This process ensures that the system remains coherent and accurate.

Inputs for this process include the original product catalog specification document and the imported list containing the duplicate product code. Prerequisites include access to the product catalog specification document, the code repository, and authorization to make changes to both. The QA lead (Nina) will be responsible for verifying the accuracy of the changes made.

The first action is to review the imported list and identify the duplicate product code. Next, update the product catalog specification document to reflect the presence of the duplicate product code. This may involve adding a new entry or merging existing entries. Once the specifications are updated, the code must be changed to match the new specifications.

For example, if the imported list contains a duplicate product code "ABC123," the product catalog specification document should be updated to reflect this. The code responsible for displaying product information should then be modified to handle the duplicate product code correctly. This may involve adding logic to display both entries or identifying the primary entry based on additional criteria.

A plausible failure scenario occurs when the code is changed without updating the specifications. This can lead to inconsistencies and errors in the system. To recover from this, the QA lead should identify the discrepancy between the code and the specifications. The developer responsible for making the changes should then update the specifications to match the code.

Evidence of these actions includes updated versions of the product catalog specification document and the code repository. Changes made to both documents should be tracked through version control. Each change should include a clear description of the modification made and the reason for the change. A colleague can inspect these changes to verify that the Spec-as-source-of-truth rule was followed.

A user reports that the system displays an incorrect price for a specific product. Upon investigation, it is discovered that the code displays a discounted price even though the product catalog specification document states the full price. The imported list containing the product information does not contain any discrepancies. Reviewing the code history reveals a recent change made by a developer to implement a new discount logic feature. However, this change was not accompanied by an update to the specifications to reflect the implementation of the discount feature.

Before recovery, the evidence shows that the code implements the discount logic, while the product catalog specification document still lists the full price for the product. This discrepancy indicates a violation of the Spec-as-source-of-truth rule. To recover from this defect, the QA lead (Nina) will need to update the specifications to reflect the implementation of the discount feature. The developer responsible for implementing the discount logic should then review and approve the updated specifications. Once the specifications are updated, the code can be reviewed to ensure it aligns with the new specifications.

A boundary case a reviewer might miss is when the discount logic only applies under specific conditions, such as during promotional periods or for certain customer segments. The reviewer should carefully examine the code and specifications to ensure that the discount logic is implemented correctly and consistently across all scenarios. Additionally, the reviewer should verify that the updated specifications clearly define the conditions under which the discount applies.

## 4) “Before DONE” drift check (mandatory)

> **4.4.4 · Nina Brooks · Verification report**
>
> Before marking a task done, verify implementation matches the current product spec.
>
> **automatic** · Rebuild the candidate and compare its tree at handoff.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

Before marking a task as done, verify the implementation matches the current product specification. This “Before DONE” drift check ensures code aligns with expectations and prevents long-term divergence between specifications, code, and tests.

To perform this check, you need access to the relevant product specification document and the completed code for the task. Assume the original brief is immutable and serves as the single source of truth. The current product specification may evolve through formal change requests documented in private GitHub issues.

Start by reviewing the completed code against the specific requirements outlined in the product specification. Pay close attention to any new functionality introduced, existing features modified, or dependencies established. Compare each line of code to its corresponding requirement and ensure a clear mapping exists. If any discrepancies arise, document them clearly in the relevant GitHub issue.

Consider this example — A task requires adding a "Save Draft" button to the user interface. The product specification states that clicking the button should save the current user input as a draft, allowing users to resume editing later. You'd verify the code implements this functionality by inspecting the button click handler and confirming it saves the user input correctly. If the saved data is not accurately reflected or the UI does not display an indication of successful saving, you’ve identified a drift issue.

A potential failure scenario occurs when the implemented functionality deviates from the specification without proper documentation or communication. For instance, the code might save the draft in a different format than specified, leading to unexpected behavior later. In such cases, immediately halt work on the task and raise a flag in the relevant GitHub issue. Discuss the discrepancy with the CTO and other stakeholders involved to determine the best course of action – revising the implementation, updating the specification, or exploring alternative solutions.

To ensure transparency and traceability, all evidence related to the “Before DONE” drift check must be documented in the private GitHub issue associated with the task. This includes — a clear description of the discrepancy, any relevant code snippets, communication logs with stakeholders, and the final resolution reached. This documentation allows for easy review by colleagues, fostering collaboration and preventing future misunderstandings.

Let’s say a task involves implementing a new search functionality for the product catalog. The product specification states that users can search by product name, category, or brand. After development, the QA lead performs the “Before DONE” drift check. They notice that while searching by product name and category works correctly, searches by brand return irrelevant results. Upon investigation, they find that the code implementing the brand search functionality incorrectly uses a different database table than specified in the product specification. This discrepancy leads to the retrieval of unrelated data, causing the search to fail.

The QA lead documents this issue in the relevant GitHub issue, attaching screenshots demonstrating the incorrect search results and highlighting the specific code snippet responsible for the error. They also include a comparison of the intended database table usage as defined in the product specification and the actual implementation used by the developer. This detailed documentation provides clear evidence of the drift and facilitates communication with the development team. The CTO reviews the issue, approves the proposed fix, and assigns it to the developer responsible for the original implementation.

The developer corrects the code to use the correct database table for brand searches, ensuring that relevant data is retrieved and displayed accurately. They also update the documentation to reflect the change and commit their modifications to the private repository. After the fix is implemented, the QA lead verifies that the brand search functionality now operates as expected, returning accurate results based on user input. A boundary case the reviewer might miss is searching for a brand with a very uncommon name or one containing special characters. This could expose potential issues with the code's handling of edge cases and necessitate further testing to ensure robustness in all scenarios.

## 5) Traceability enforcement

> **4.4.5 · Nina Brooks · Verification report**
>
> Define how features map to tests and plan steps; identify gaps.
>
> **automatic** · Require a task for every numbered requirement.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

Operational Instruction — Before writing any code for a new feature, create a GitHub issue that links to the relevant specifications and outlines the planned tests.

Traceability enforcement ensures every piece of functionality has a clear connection to its specification and corresponding test cases. This prevents features from drifting away from their original intent and helps identify gaps in coverage early on. Without traceability, it becomes difficult to understand how code changes impact the system as a whole, leading to potential regressions and inconsistencies.

To begin, you need access to the project specifications and existing test suite. These are typically stored in our private GitHub repository. Familiarize yourself with the specific requirements for the new feature and identify any relevant existing tests that might need updating or extending.

Next, create a new GitHub issue dedicated to the feature implementation. Clearly state the feature's name and its corresponding specification document within the issue description. Then, outline the planned test cases in detail. Each test should have a clear objective, input data, expected output, and any relevant code paths it will cover.

Consider this example — A user chooses a high contrast view on a shared tablet. The specifications might state that "Users can toggle between standard and high contrast views," while the test case could be — "Given a user on a shared tablet, when they select the 'High Contrast' option, the displayed text and background colors should invert to ensure readability."

If evidence is missing for any of these elements – specifications, tests, or their connections – raise this as an issue in the corresponding GitHub repository. This ensures that the development team is aware of potential gaps and can take steps to address them before proceeding with implementation.

A plausible failure scenario would be a developer implementing a new feature without creating a corresponding test case. This could lead to undetected bugs or regressions later on. To recover from this, the developer should immediately create the missing test case and ensure it passes before merging their changes into the main branch.

Inspecting the GitHub issue for the feature will reveal the linked specifications, planned test cases, and any discussions regarding traceability. Each step of the process is documented within the issue, allowing colleagues to track progress and verify adherence to these guidelines.

Let's consider a scenario where a user reports that they can no longer log in after updating their password. Investigating this issue reveals that the login functionality is now failing to validate passwords correctly, leading to an infinite loop of failed login attempts. Examining the code changes made recently, we find a new function responsible for password validation. However, there's no corresponding test case explicitly covering password updates and validation within the existing test suite.

Before recovery, the evidence points towards a lack of traceability between the new password validation function and its impact on user login behavior. The GitHub issue for the password update feature lacks a dedicated test case outlining password validation scenarios, specifically focusing on updated passwords. This gap in traceability allowed the bug to slip through unnoticed during development and testing.

After addressing this issue, a new test case is added to the existing suite, explicitly verifying the functionality of updating passwords and validating them against the correct hash. The GitHub issue for the password update feature now includes this newly created test case, clearly demonstrating the connection between the code change and its intended behavior. A reviewer might miss a boundary case where the user enters an invalid character in their new password, leading to unexpected error messages or system crashes. Addressing this requires adding a test case specifically covering such edge cases to ensure comprehensive validation of the password update functionality.

## 6) Regression test policy

> **4.4.6 · Nina Brooks · Verification report**
>
> Define how new bugs require new tests and how to keep them targeted.
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a new bug is found, write a new regression test to prevent it from recurring. This test must clearly define the steps to reproduce the bug and the expected outcome when the bug is fixed. The goal is to create a focused test that only checks for the specific issue addressed.

Before writing a new test, review existing tests to ensure there isn't already one covering the same scenario. If you find a suitable existing test, update it instead of creating a new one. This helps maintain consistency and avoids redundancy.

To write a new regression test, start by documenting the steps to reproduce the bug in detail. Include all inputs, system state, and actions required to trigger the issue. Next, define the expected outcome when the bug is fixed. This should be a clear and concise description of how the system should behave after the fix is implemented.

Consider the following example — A trail guide creates a route draft and a colleague requests a preview. The preview displays an incorrect elevation for one point on the route. A new regression test would document the steps to access the route draft, select the specific point in question, and verify that the displayed elevation matches the actual value. This ensures that future changes to the system do not reintroduce this elevation error.

If a regression test fails unexpectedly, investigate the cause immediately. Check for any recent code changes that might have introduced the issue. Review the test steps carefully to ensure they are still accurate. If the problem persists, escalate it to the appropriate team for further analysis and resolution.

All evidence related to bug reports, regression tests, and their outcomes is tracked in private GitHub issues and reviewed pull requests. This includes detailed descriptions of the bugs, steps to reproduce them, expected outcomes, test scripts, and any relevant logs or error messages. These records provide a clear audit trail for reviewing past issues and ensuring that regressions are effectively addressed.

A user reports that when they attempt to upload an image larger than 10MB, the system displays an error message stating "File size exceeds limit." They also mention that sometimes, despite this error, the image is uploaded successfully, but appears distorted. Investigating this issue reveals a defect in the file size validation logic. The code incorrectly compares the file size in bytes to the allowed limit (10MB) without considering the byte unit conversion. This results in an incorrect comparison and allows larger files to be processed, leading to potential data corruption and distortion.

Before the fix, uploading a 12MB image resulted in the error message "File size exceeds limit," but sometimes the image was uploaded successfully, albeit distorted. After the fix, the file upload process consistently rejects images exceeding 10MB with an accurate error message. The code now correctly converts both the user-provided file size and the allowed limit to bytes before performing the comparison. This ensures that all files are validated accurately, preventing successful uploads of oversized files and potential data corruption.

A reviewer might miss a boundary case where a user attempts to upload a file exactly equal to 10MB. The code should still reject this file as per the defined limit. The test should include cases with both slightly larger and slightly smaller file sizes than the allowed limit to ensure that the validation logic handles these boundary cases correctly.

## 7) Golden files and fixtures

> **4.4.7 · Nina Brooks · Verification report**
>
> Define when golden files are appropriate and how to update them safely.
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When developing new features or modifying existing code, ensure you create golden files to capture the expected output of your changes. Golden files act as a baseline against which future test runs can be compared, helping identify regressions and maintain system consistency.

Golden files are particularly useful when dealing with complex systems where manual verification is time-consuming or prone to human error. They provide a clear and unambiguous definition of the desired outcome, reducing ambiguity and improving test accuracy.

Before creating golden files, understand your specific requirements. Identify critical functionalities and scenarios where a precise output is essential. Define the format for storing golden files, considering factors like readability, maintainability, and compatibility with existing tools. Ensure all team members are aware of the golden file naming convention and location within the project repository.

To create a golden file, run your code or test case against the initial implementation and capture the expected output. Store this output in a dedicated file with a descriptive name that reflects the functionality being tested. For example, "login_success_response.json" could represent the expected JSON response for a successful user login.

Consider a research team archiving a collection of historical data. They later need to restore a specific document from the archive. By using golden files, they can define the expected content and structure of the restored document. When restoring the document, they can compare its actual content against the golden file. Any discrepancies indicate potential issues during the restoration process, allowing for timely intervention and resolution.

If evidence is missing or incomplete, consult with the original developer or review relevant commit messages and discussions. If further clarification is needed, raise a GitHub issue to initiate a discussion and gather necessary information. Remember, maintaining accurate golden files is crucial for ensuring system coherence and preventing regressions over time.

Imagine a team develops a feature to automatically generate invoices based on customer orders. During testing, they discover that the generated invoices sometimes include incorrect line item descriptions. For instance, an order containing "Widget A" and "Widget B" might list "Widget C" as a line item. To address this, they create a golden file named "invoice_example.json" capturing the expected invoice structure for a sample order. This file defines the correct line item descriptions, quantities, and prices.

When running automated tests against the updated code, the team observes that the issue persists. They compare the actual generated invoices with the "invoice_example.json" golden file and find discrepancies in the line item descriptions. Further investigation reveals a bug in the code responsible for mapping order items to invoice line items. The incorrect mapping logic was causing the substitution of "Widget A" with "Widget C" in certain cases.

After fixing the bug, the team re-runs the tests and verifies that the generated invoices now accurately reflect the order details. They compare the updated invoices with the golden file and confirm that all line item descriptions are correct. However, a reviewer might miss a boundary case where an order contains multiple instances of the same product with different variations (e.g., "Widget A - Red" and "Widget A - Blue"). The bug fix might not account for this scenario, potentially leading to incorrect line item descriptions in such cases.

## 8) Schema drift controls

> **4.4.8 · Nina Brooks · Verification report**
>
> Define how schema changes are reviewed and verified; require migration tests.
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When adding new fields to the conference schedule database schema, first create a migration script that defines the changes. This script should clearly outline the added field(s), their data type, and any default values. The script must also specify how existing records will be handled if applicable.

Before deploying the migration script, it must undergo a formal review process. Nina, the QA lead, will review the script for accuracy and potential impact on existing functionality. The CTO will make the final decision on whether to approve the migration based on Nina's assessment and any other relevant factors. All documentation, code reviews, and test results related to schema changes are tracked in private GitHub issues and reviewed pull requests.

Once approved, the migration script should be executed against a development environment first. This allows for testing the impact of the schema change without affecting production data. After successful testing, the migration script can then be deployed to the staging environment for further validation.

Consider adding a new field to the conference schedule database to store speaker biographies. The migration script would define this new field as a text type with no default value. It should also specify that existing records will not be affected by this change. Nina would review the script to ensure it accurately reflects the desired change and does not introduce any unintended consequences.

If a deployed migration script causes unexpected issues, immediate action is required. The first step is to identify the root cause of the problem. This may involve reviewing logs, examining database schema changes, and testing affected functionality. Once the issue is identified, a rollback strategy should be implemented to restore the system to its previous state.

Evidence of successful schema change management can be found in the private GitHub issues and reviewed pull requests. These repositories contain all documentation, code reviews, test results, and communication related to schema changes. A colleague can inspect these records to verify that each schema change was properly reviewed, tested, and documented before deployment.

Imagine a new field is added to the conference schedule database to store speaker affiliations. The migration script accurately defines the field as a text type with no default value and specifies that existing records will not be affected. However, during testing in the staging environment, it's discovered that some conference sessions now display an incorrect affiliation for speakers. Investigation reveals that the migration script inadvertently modified a related table used to link sessions to speakers, causing the wrong affiliations to be displayed.

Before recovery, the evidence points to a mismatch between the expected and actual speaker affiliations in the session listings. Examining the database logs shows the migration script executed successfully, but reviewing the schema changes reveals an unintended modification to the linking table. The error stemmed from a poorly worded comment within the migration script that led to confusion during development.

A reviewer might miss this boundary case if they solely focus on the direct impact of the new field on the conference schedule table. A thorough review should encompass all related tables and their potential interactions with the schema change. In this case, paying closer attention to comments within the migration script and carefully analyzing the dependencies between tables could have prevented the error. After recovery, the linking table is corrected, and the session listings accurately display speaker affiliations. The database logs now reflect a successful rollback of the erroneous changes, and the issue is documented in the private GitHub issue for future reference.

## 9) Data invariants in production

> **4.4.9 · Nina Brooks · Verification report**
>
> Define invariant checks (constraints, background validators) and what happens on violation.
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Operational Instruction — Define data invariants for your software system and implement checks to ensure these invariants are maintained in production.

Data invariants describe fundamental truths about your application's state that must always hold true. For example, a user account balance cannot be negative, or an order status can only transition between predefined states (e.g., pending, processing, shipped). Violations of data invariants can lead to unpredictable behavior, errors, and even security vulnerabilities.

Before defining data invariants, you need a clear understanding of your system's architecture, data models, and business logic. Analyze how data flows through your application and identify critical points where consistency must be maintained. Consider potential sources of data corruption, such as external integrations, user input validation failures, or concurrent operations. Document each identified invariant clearly and concisely, specifying the conditions that must always be met.

To enforce data invariants in production, implement checks at appropriate stages within your application's workflow. These checks can take various forms, including constraint validations during database interactions, background validators that periodically scan for inconsistencies, or assertions within code logic to detect violations at runtime. When a violation is detected, the system should handle it appropriately. This might involve logging the error, rolling back transactions, raising an alert, or taking other corrective actions.

Consider this example — An e-commerce platform has a data invariant stating that a product's stock quantity cannot fall below zero. When processing an order, the system can implement a constraint validation to ensure that the requested quantity is less than or equal to the available stock. If the constraint is violated, the system could display an error message to the user indicating insufficient stock and prevent the order from being placed.

A potential failure scenario could involve a race condition where two concurrent operations attempt to update the same product's stock quantity. One operation might decrement the stock while the other increments it, leading to an inconsistent state where the stock quantity becomes negative. To recover from this, the system could implement optimistic locking mechanisms or use transactional operations to ensure that only one operation modifies the stock quantity at a time.

A colleague reviewing your work can inspect the code implementing data invariant checks, the database schema with defined constraints, and any logs or alerts generated when violations are detected. They can also analyze test cases that specifically target these invariants to ensure comprehensive coverage.

Consider an online banking system where a data invariant states that a user's account balance cannot be negative. A customer reports being able to withdraw more money than their available balance, resulting in a negative account balance. Upon investigation, logs reveal multiple instances of successful withdrawals exceeding the current balance. Examining the database reveals several accounts with negative balances. This indicates a defect in the system's withdrawal processing logic that failed to enforce the data invariant.

Before recovery, evidence points to a faulty implementation of the withdrawal process. Code reviews show that the check for sufficient funds was bypassed due to an incorrect conditional statement. The database schema lacked a constraint enforcing positive account balances. Logs captured numerous withdrawals exceeding the available balance, followed by error messages indicating insufficient funds, but these were not properly handled or escalated.

After recovery, the withdrawal logic was corrected to strictly enforce the data invariant. A database constraint was added to prevent negative account balances. The system now logs all failed withdrawals due to insufficient funds and sends notifications to users attempting such transactions. A boundary case a reviewer might miss is the scenario where a user transfers money from their account to another, resulting in a temporary negative balance before the transfer is finalized. This requires additional logic to handle these edge cases and ensure the data invariant is maintained throughout the entire transaction process.

## 10) Interface versioning

> **4.4.10 · Nina Brooks · Verification report**
>
> Define interface versioning rules to avoid breaking clients.
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define clear interface versioning rules before implementing any new feature that interacts with existing code. This prevents breaking changes to clients relying on the current interface. Each version must be backward compatible, ensuring clients using older versions can continue functioning without modification.

Interface versioning requires understanding the project's architecture and identifying all potential client dependencies. Analyze existing interfaces, including data structures, function signatures, and communication protocols. Document these details thoroughly to establish a baseline for future versions.

When introducing a new interface version, increment the version number and clearly document any changes made. For example, if the current version is 1.0, the next version would be 1.1. Changes could include adding new functions, modifying existing ones, or altering data structures. Always ensure backward compatibility by providing mechanisms for older clients to handle new features gracefully.

Consider a hypothetical scenario where an API exposes a function `calculateSum(int a, int b)` in version 1.0. In version 1.1, the function signature changes to `calculateSum(int a, int b, int c)`, adding a third parameter. To maintain backward compatibility, implement a default value for the third parameter in the new function, ensuring that clients using version 1.0 can still call it successfully without encountering errors.

A potential failure scenario arises when implementing a new interface version and neglecting to document all changes thoroughly. This could lead to confusion among developers and clients, resulting in unexpected behavior or compatibility issues. To recover from such a situation, immediately update documentation to reflect the implemented changes. Communicate these changes to all stakeholders and provide guidance on adapting existing code to the new version.

Evidence of successful interface versioning can be found in the project's documentation repository. Review the API specifications for each version, ensuring they clearly document all functions, data structures, and communication protocols. Examine commit messages and pull requests related to interface changes, verifying that they adhere to the defined versioning rules and maintain backward compatibility.

Consider a scenario where an application exposes a REST API endpoint `/users` that returns a list of users in JSON format. Version 1.0 of this endpoint returns a simple array of user objects, each containing `id`, `name`, and `email`. In version 1.1, the application introduces a new field `active` to indicate whether a user is currently active or not.

Initially, clients using version 1.0 attempt to access `/users` in version 1.1 and receive unexpected JSON data with an additional `active` field. This causes errors as the client code expects only `id`, `name`, and `email`. Examining the API documentation before recovery reveals no mention of this change. However, reviewing commit messages and pull requests related to version 1.1 shows a discussion about adding the `active` field but lacks clear communication about potential impact on existing clients.

After recovery, the developers update the API documentation to reflect the new `active` field in version 1.1. They also add a deprecation warning within the `/users` endpoint response for clients using older versions, suggesting they upgrade to version 1.1 or modify their code to handle the new field. A reviewer might miss the boundary case where a client uses an older API library that does not support handling JSON objects with dynamic fields. This could lead to unexpected behavior and require additional safeguards within the application logic to accommodate such scenarios.

## 11) Backward compatibility checks

> **4.4.11 · Nina Brooks · Verification report**
>
> Define checks for compatibility and what “breaking change” means.
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before implementing any change, verify backward compatibility. A breaking change alters how existing software interacts with the system. This can cause unexpected behavior or data loss for users relying on previous functionality. Define what constitutes a breaking change for your project.

A "breaking change" is any modification that impacts — 1) API endpoints, including their parameters and return values. 2) Data formats used for storage or communication. 3) Core functionalities relied upon by external systems or integrations. For example, if the event planner system changes how meeting times are stored, this could be a breaking change because other systems might rely on the old format.

To assess backward compatibility, conduct thorough testing against existing code and data. Use automated tests to simulate scenarios where previous functionality is used. Manually test critical workflows that depend on unchanged behavior. Document all assumptions about how existing systems interact with your software.

Consider a scenario where the event planner system needs to adjust meeting times across different time zones. This change could introduce a breaking change if the data format for storing meeting times changes. To verify backward compatibility, you would need to test — 1) Existing code that retrieves meeting times. 2) Integrations with external calendar systems. and 3) User workflows that rely on accurate meeting time displays.

If evidence of backward compatibility is missing, halt development and consult with stakeholders. Gather requirements for testing scenarios and data samples. Collaborate with developers to implement tests that cover potential breaking changes. Document the rationale behind each test case and expected outcome.

Evidence of backward compatibility checks should be tracked in private GitHub issues and reviewed pull requests. Include detailed test plans, executed test results, and any identified issues or regressions. Link relevant code changes and documentation for context. This allows colleagues to review your work, identify potential problems, and ensure the system remains coherent over time.

Imagine the event planner system needs to introduce a new field for storing dietary restrictions. While this seems straightforward, it could lead to backward compatibility issues if not handled carefully.

A user reports that after updating the system, their previously saved meeting invitations no longer display correctly. Upon investigation, you discover that the updated code attempts to retrieve dietary information from meetings created before the new field was introduced. This results in an error because the older data lacks this field. The symptom is a broken UI displaying incomplete meeting details. Before recovery, the evidence points to the new code attempting to access a non-existent field in older meeting records. The test suite lacked a scenario simulating such a case. After fixing the issue by adding a conditional check for the existence of the dietary restriction field in older meetings, the symptom disappears. The updated test suite now includes a boundary case scenario testing for missing fields in legacy data.

A reviewer might miss the boundary case where a user attempts to view a meeting invitation created before the new field was introduced. This could lead to unexpected behavior and data loss if not addressed during review. The evidence needed here is clear — both the code changes introducing the new field and the corresponding test cases should explicitly address how older data is handled.

## 12) Deprecation policy

> **4.4.12 · Nina Brooks · Verification report**
>
> Define how features/APIs are deprecated and how users are migrated.
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a feature or API is deemed obsolete, it must be deprecated according to this policy. This ensures a smooth transition for users and prevents disruption to the system. The process involves clearly communicating the deprecation timeline, providing alternative solutions, and eventually removing the outdated functionality.

Before initiating the deprecation process, gather all relevant information about the feature or API. This includes its current usage patterns, dependencies on other components, and potential impact on users. Analyze user feedback and support requests to understand any concerns or issues associated with the feature. Consult with stakeholders, including developers, product managers, and QA engineers, to ensure a comprehensive understanding of the implications.

To formally deprecate a feature or API, submit a detailed proposal outlining the reasons for deprecation, the proposed timeline, and the recommended alternative solutions. This proposal should be reviewed by the CTO and approved before proceeding. Once approved, create clear documentation explaining the deprecation process, including the timeline, reasons, and available alternatives.

Publish the deprecation notice on relevant platforms where users access information about the system. Communicate the changes to developers through code comments, release notes, and internal documentation. Provide ample time for users to migrate their applications or workflows to the recommended alternatives. Consider offering support resources and tutorials to assist users during the transition period.

Suppose a field worker's device records measurements even when connectivity is lost. This functionality might be deprecated due to potential data corruption or security risks. The deprecation process would involve documenting the issue, proposing an alternative solution (e.g., storing measurements locally until connectivity is restored), and communicating the change to users through software updates and support channels.

If evidence of user impact is missing during the deprecation process, conduct further analysis. Review usage statistics, monitor support tickets, and gather feedback from users. This additional information can help assess the actual impact of the deprecated feature and refine the migration strategy accordingly. All documentation, proposals, communication materials, and user feedback should be tracked in private GitHub issues and reviewed pull requests for transparency and accountability.

Consider an API that allows users to upload files directly to a server. Over time, this API becomes outdated due to security vulnerabilities and performance limitations. A new, more secure and efficient API is introduced as a replacement. To deprecate the old API, a clear announcement is published on the developer portal outlining the reasons for deprecation, the timeline, and instructions for migrating to the new API. Developers are encouraged to update their applications before the deprecated API is finally removed.

After several months of the deprecation process, some developers fail to migrate their applications in time. When they attempt to upload files using the old API, they encounter a "404 Not Found" error. This indicates that the server no longer responds to requests made through the deprecated API. Further investigation reveals that the old API endpoints have been removed from the server configuration, as planned during the deprecation process. Examining logs before and after the removal shows a clear decrease in requests targeting the deprecated API endpoint, confirming the successful migration of most users.

However, a boundary case might be overlooked — applications that rely on specific legacy features provided by the old API. These features may not be directly replicated in the new API. A reviewer might miss this scenario if they only focus on the general functionality and not on the specific functionalities offered by the deprecated API. To address this, thorough documentation of all deprecated features and their alternatives is crucial. Additionally, a dedicated support channel should be available to assist developers encountering issues during the migration process.

## 13) Rollback readiness

> **4.4.13 · Nina Brooks · Verification report**
>
> Define what must exist to rollback safely (artifacts, flags, migrations).
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before any code change, ensure a rollback strategy exists for the affected system components. This means having clear steps to revert to a known good state in case of unintended consequences. A rollback plan should address both software and configuration changes.

Input — A proposed code change with defined scope and impact on system components. Prerequisite — A documented understanding of the current system state, including configurations, dependencies, and recent changes.

Action — Define the steps required to revert the code change. This includes identifying the specific files affected, the version control commit hash to revert to, and any necessary configuration adjustments. Document these steps clearly and concisely. For example, if a function's logic is modified, specify the original function code and how to re-implement it.

Example — Suppose a team modifies a payment processing API endpoint. The rollback plan would include reverting the specific API code files, restoring the previous database schema version (if applicable), and updating any related configuration files. Each step should be testable to ensure it successfully returns the system to the pre-change state.

Failure Scenario — During implementation, a critical dependency is inadvertently broken, causing a cascading failure. Recovery — Immediately halt further development. Consult the rollback plan to revert the code changes and restore the dependent component to its previous state. Verify functionality through automated tests and manual checks.

Evidence — A colleague can inspect the documented rollback plan within the private GitHub issue associated with the code change. They can verify the steps outlined, the version control commit hashes referenced, and any supporting documentation such as configuration files and test cases.

Consider a scenario where developers modify an authentication system's password reset functionality. After deployment, users report receiving unexpected error messages during password resets. Further investigation reveals that certain special characters in passwords are causing validation errors, preventing successful reset attempts.

Analyzing the code changes, it's discovered that the updated password validation regex was overly restrictive, inadvertently blocking valid characters. The rollback plan for this scenario includes reverting the specific file containing the modified regex to its previous version and re-deploying the corrected code. Before recovery, logs show an increased number of authentication failures with error messages mentioning invalid password format. Additionally, test cases designed to cover special character handling in password resets would have failed due to the introduced bug.

After implementing the rollback, the error messages disappear from logs, and the test cases successfully pass again. However, a reviewer might miss a boundary case — what happens if a user attempts to reset their password with an empty string? The rollback plan should explicitly address this scenario by ensuring that the reverted code handles empty passwords appropriately, preventing potential security vulnerabilities or unexpected behavior.

## 14) Incident → regression loop

> **4.4.14 · Nina Brooks · Verification report**
>
> Define how incidents result in prevention steps and tests.
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When an incident occurs involving the catalog editor importing a duplicate product code, immediately create a private GitHub issue to document the event. Describe the steps taken by the user, the observed error message, and any relevant system logs. This issue serves as the starting point for analyzing the incident and defining necessary regression controls.

Before addressing the incident, ensure you have access to the relevant documentation, including the product specifications, codebase, and existing test suite. Verify that the test suite includes scenarios covering duplicate product code handling. If missing, document this gap and prioritize its resolution as part of the regression control definition. This step ensures a comprehensive understanding of the current system state and identifies areas requiring improvement.

To prevent future occurrences of this incident, define clear regression controls based on the identified issue. These controls should encompass both preventative measures and corrective actions. For instance, implement input validation within the catalog editor to detect duplicate product codes before import. Additionally, establish a workflow for handling detected duplicates, such as flagging them for manual review or suggesting alternative actions to the user.

Consider the following scenario — a user attempts to import a list containing a duplicate product code. The implemented input validation should flag this error, preventing the import of incorrect data. If the duplicate is not flagged, investigate potential issues with the validation logic and correct them accordingly. Once the validation is in place, ensure it's thoroughly tested through unit tests and integration tests.

A plausible failure scenario involves a false positive during the validation process, where a valid product code is incorrectly identified as a duplicate. This can lead to legitimate data being rejected, disrupting normal operations. To recover from such a situation, implement a review mechanism for flagged duplicates, allowing human intervention to resolve potential errors. This could involve comparing the flagged code with existing records or consulting relevant documentation.

Colleagues can verify each claim by inspecting the private GitHub issue documenting the incident and its resolution. The issue should contain detailed descriptions of the steps taken, the implemented regression controls, and any evidence supporting their effectiveness. Additionally, review the code changes related to the input validation and the test suite additions covering duplicate product code handling. This provides a transparent and auditable trail for assessing the impact of the incident and the implemented solutions.

A user reports that after adding a new product category, some existing products are incorrectly categorized as belonging to this new category. Investigating further reveals that the product categorization logic is incorrectly using the last modified date instead of the assigned category field. This discrepancy leads to products updated recently being incorrectly placed in the newly added category, regardless of their actual category assignment. Examining the relevant code shows a misplaced comparison operator within the categorization function, causing it to prioritize the modification date over the designated category.

Before implementing a fix, there's no evidence of this logic error in existing tests. The test suite primarily focuses on adding new products and assigning them to categories, but lacks scenarios simulating changes to existing product information. This gap highlights the importance of regression testing, especially after modifying core functionalities like categorization. After fixing the code by correcting the comparison operator and ensuring it prioritizes the assigned category field, a new test case is added to specifically verify the behavior when updating existing products and their categories. This updated test suite now includes scenarios covering both adding new products and modifying existing ones, effectively mitigating the risk of similar errors in future development cycles.

A reviewer might miss a boundary case where a product's modification date coincides with its assigned category update. This scenario could lead to unexpected behavior if the code still prioritizes the modification date even after the fix. To address this potential oversight, the test suite should include scenarios simulating such edge cases, ensuring that the categorization logic consistently relies on the designated category field regardless of the modification date.

## 15) Tech debt drift controls

> **4.4.15 · Nina Brooks · Verification report**
>
> Define how tech debt is tracked and how it is prevented from silently growing.
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Track tech debt as separate GitHub issues linked to the relevant code changes. Each issue must clearly describe the nature of the debt, its potential impact, and proposed mitigation strategies. The QA lead assigns priority levels based on risk and urgency. This ensures visibility into accumulating technical debt and allows for informed decision-making regarding its management. Verify this by examining GitHub issues tagged with "tech debt". If an issue lacks a clear description or proposed mitigation, the developer should be notified to provide the missing information.

Before implementing any code changes that might introduce or exacerbate tech debt, developers must create a pull request outlining the proposed modifications and their rationale. This pull request should include a thorough explanation of how the changes address the identified technical debt, along with relevant documentation and unit tests. The QA lead reviews these pull requests to ensure that they adhere to established guidelines for managing tech debt.

Assume a developer needs to implement a new feature that requires modifying existing code to accommodate a different data structure. To prevent tech debt drift, they should create a pull request outlining the proposed changes. They must clearly explain how the modifications address potential technical debt, such as increased complexity or reduced maintainability. The QA lead reviews the pull request and assesses the proposed solution for its impact on overall system coherence.

If evidence of tech debt accumulation is detected during code reviews or automated testing, immediate action is required. The developer responsible for the affected code must collaborate with the QA lead to identify the root cause of the issue and develop a mitigation plan. This plan should outline specific steps to address the technical debt, including refactoring existing code and improving documentation. The plan should be documented in a new GitHub issue linked to the original pull request.

For example, if automated testing reveals that a recent code change has introduced unexpected behavior due to an overly complex function, the developer and QA lead would work together to refactor the function into smaller, more manageable units. This refactoring would reduce complexity and improve maintainability, thereby mitigating the identified tech debt. The changes would be documented in a new GitHub issue, outlining the problem, solution, and impact on system coherence.

A colleague can verify this process by examining the relevant GitHub issues and pull requests. They should look for clear descriptions of technical debt, proposed mitigation strategies, and evidence of collaboration between developers and QA leads. If any steps are missing or unclear, the colleague should raise these concerns with the responsible parties to ensure proper documentation and adherence to established procedures.

## 16) Verification consistency across runs

> **4.4.16 · Nina Brooks · Verification report**
>
> Define how verification commands are kept stable and recorded.
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Operational Instruction — Maintain consistent verification commands across all runs of the system to ensure reliable and reproducible results.

Verification commands are the specific instructions used to test different aspects of the software. Consistency in these commands is crucial because any changes, even minor ones, can lead to unexpected outcomes and make it difficult to track down issues.

To achieve consistency, each verification command must be clearly documented and versioned. This documentation should include a detailed description of the command's purpose, the expected input and output, and any specific conditions that need to be met for successful execution. The version number helps identify which iteration of the command is being used, allowing for easy tracking of changes over time.

Before executing a verification command, ensure it aligns with the current system specifications and codebase. Any discrepancies should be addressed and resolved before proceeding. This step helps prevent unexpected failures due to outdated or incompatible commands.

Consider this scenario — A user selects a high-contrast view on a shared tablet. Upon returning later, they expect the view setting to persist. To verify this functionality, a specific command could be used to toggle the high-contrast view and then check if the display reflects the change. This command should remain consistent across all runs to ensure accurate testing of the feature.

If evidence of a failed verification is missing, investigate the cause immediately. Review the logs for any error messages or exceptions that might provide clues about the failure. Check the documentation for the verification command and ensure it is being executed correctly. If necessary, consult with other team members who may have more insights into the issue.

All verification commands, their documentation, and the results of each run should be tracked in a centralized repository. This allows for easy access to historical data and facilitates collaboration among team members. The CTO has final authority on all decisions related to system specifications, code changes, and verification procedures.

A user reports that after switching to a dark theme, text on certain pages becomes unreadable due to insufficient contrast. Initial investigation reveals that the verification command for checking text contrast is not consistently applied across all page types. The command used for the homepage correctly measures the contrast between foreground and background colors, but for other pages like product listings, it relies on outdated code that fails to account for dynamic styling changes.

Before the fix, running the verification command on a product listing page with the dark theme enabled would return a "Pass" result despite the low contrast issue. The evidence log showed successful test runs with no mention of contrast problems. However, examining the actual webpage displayed during testing revealed that the text was indeed difficult to read. This discrepancy highlighted the inconsistency in the verification command and its failure to accurately reflect the user experience.

After updating the verification command to consider dynamic styling changes and applying it consistently across all page types, running the test on the same product listing page now correctly identified the contrast issue. The evidence log now reflected a "Fail" result with detailed information about the specific contrast violation. This change ensured that future testing accurately captured potential accessibility problems, preventing them from reaching users. A reviewer might miss the boundary case where a user customizes their theme settings beyond the predefined options, potentially introducing new contrast issues that require further verification adjustments.

## 17) Change review constraints

> **4.4.17 · Nina Brooks · Verification report**
>
> Define what changes require extra review and/or explicit user approval.
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a trail guide saves a route as a draft, it triggers a change review process. This ensures the new route aligns with established standards and user expectations. Before publishing the draft, the trail guide must submit it to the QA lead for review. The QA lead assesses the proposed changes against pre-defined criteria.

Change review constraints define which modifications necessitate additional scrutiny or explicit user approval. These constraints help maintain consistency and prevent unintended alterations to existing trails. They ensure that changes adhere to established guidelines, minimize potential disruptions, and promote a collaborative development process. The trail guide's draft route is the primary input for this review.

To initiate the review, the trail guide creates a GitHub issue detailing the proposed changes. This issue should clearly outline the modifications made to the existing route, including any new points of interest, altered distances, or adjusted difficulty levels. The QA lead then examines the submitted documentation and verifies that the proposed changes comply with established change review constraints.

For example, if the trail guide proposes a significant deviation from the original route, such as adding a new section through uncharted territory, the QA lead would require additional information and potentially seek user feedback before approving the change. This ensures that any modifications to existing trails are well-considered, thoroughly vetted, and meet user expectations.

A potential failure scenario arises when the trail guide submits a draft route without adequately addressing the required review constraints. If the documentation is incomplete or fails to provide sufficient justification for the proposed changes, the QA lead might reject the submission. This necessitates further communication between the trail guide and the QA lead to clarify the proposed modifications and ensure compliance with established guidelines.

The evidence a colleague can inspect consists of the GitHub issue created by the trail guide, containing the proposed route changes and supporting documentation. The QA lead's comments and feedback within the issue provide insights into the review process and any necessary revisions. This transparent record allows for accountability and promotes a collaborative approach to change management.

Imagine a trail guide proposes adding a new section to an existing route, connecting two popular viewpoints. The proposed path traverses a steep incline known for loose gravel and slippery conditions during rain. The trail guide submits a draft outlining the new section's length, elevation gain, and estimated time required. However, they neglect to mention the potential hazards associated with the incline. This omission constitutes a violation of the change review constraint requiring thorough risk assessment for any modifications affecting safety or user experience.

Upon reviewing the draft, the QA lead notices the absence of hazard information. They reach out to the trail guide, requesting a detailed analysis of the proposed section's potential risks and mitigation strategies. The trail guide then provides evidence of their research, including local weather patterns, soil stability reports, and alternative route options in case of adverse conditions. They also propose installing warning signs and providing hikers with recommended footwear choices. This revised documentation addresses the missing information and demonstrates a proactive approach to safety, satisfying the change review constraint.

A boundary case the reviewer might miss is an indirect impact on user experience. The new section, while safe, adds significant time to the overall hike. This extended duration could negatively affect hikers with limited time or physical capabilities. While not directly a safety hazard, it influences the user experience and requires consideration. A thorough review should encompass both immediate risks and potential long-term consequences for users.

## 18) Documentation sync rules

> **4.4.18 · Nina Brooks · Verification report**
>
> Define when docs must change with code (behavior changes, new flags, config).
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Developers must update documentation whenever code changes behavior, introduces new flags, or modifies configuration settings. This ensures that the documentation accurately reflects the current state of the system and prevents confusion for users and maintainers.

Documentation sync rules are defined by Nina, the QA lead, in consultation with developers and the CTO. The CTO makes final decisions regarding documentation updates. These rules should be clear, concise, and easily understood by all team members. They must specify which types of code changes require documentation updates and provide guidance on how to update the documentation accordingly.

Before making any code changes that affect documentation, developers must create a new GitHub issue to track the proposed changes. This issue should include a detailed description of the changes being made, the rationale behind them, and the proposed documentation updates. The issue should also be tagged with relevant keywords to ensure it is easily searchable.

Once the GitHub issue has been created, developers can proceed to make the necessary code changes. After completing the changes, they must submit a pull request for review by other team members. The pull request should include the updated documentation alongside the code changes. All reviewers must approve the pull request before it can be merged into the main branch.

Consider a scenario where a new configuration flag is introduced to control the behavior of a specific feature. Developers would create a GitHub issue describing the new flag, its purpose, and the required documentation updates. They would then implement the code changes and update the relevant documentation accordingly. The pull request would include both the code changes and the updated documentation for review by other team members.

If evidence is missing during a review, such as incomplete documentation or unclear rationale for code changes, reviewers should flag the issue and request clarification from the developer. This ensures that all necessary information is available for informed decision-making. The developer must then provide the requested evidence to address the concerns raised by the reviewers.

A user reports that the system no longer displays search results when using certain keywords. Investigation reveals that a recent code change introduced a new configuration flag to control keyword filtering. However, the documentation did not reflect this change, leading users to believe that all keywords were supported. The evidence before recovery included the user's report, the code change introducing the new flag, and the outdated documentation stating that all keywords were searchable.

After identifying the issue, developers updated the documentation to clearly explain the new configuration flag and its impact on keyword filtering. They also added a warning message within the system interface informing users about the new restriction. The evidence after recovery included the updated documentation, the revised system interface message, and confirmation from testers that search results now functioned correctly with keywords not explicitly blocked by the new flag.

A reviewer might miss the boundary case where the keyword filtering is applied inconsistently across different parts of the system. For example, while the main search function respects the new configuration flag, a separate internal tool might still accept all keywords without any filtering. This inconsistency could lead to confusion and unexpected results for users interacting with both functionalities. The reviewer should verify that the documentation accurately reflects the keyword filtering behavior in all relevant parts of the system to avoid such oversight.

## 19) Audit trail requirements

> **4.4.19 · Nina Brooks · Verification report**
>
> Define what logs/commit history must contain to explain why a change happened.
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Every commit must include a clear description explaining the change and its rationale. This description should directly address why the change was made, what problem it solves, and how it aligns with the project's overall goals. For example, if a developer modifies the conference schedule export function to improve accessibility for mobile users, the commit message should explicitly state this intention.

Before making any changes, developers must consult the existing documentation and specifications to ensure their work aligns with current requirements. This includes reviewing design documents, user stories, and API specifications relevant to the task. If inconsistencies are found, they should be documented and addressed before proceeding with development. For instance, if a developer wants to add a new feature to the schedule export function, they must first verify that it is consistent with the defined scope and functionality outlined in the project's documentation.

When implementing changes, developers must adhere to the established coding conventions and style guidelines. This ensures code readability and maintainability across the entire project. For example, variable naming should follow a consistent pattern, comments should explain complex logic clearly, and indentation should be used consistently. If a developer deviates from these standards, they must provide a clear justification for their choices in the commit message.

Consider the scenario where a conference organizer wants to export a schedule for an accessible mobile view. A developer modifies the code to ensure the exported schedule is formatted correctly for smaller screens and uses semantic HTML tags for improved accessibility. The commit message should clearly state — "Modified schedule export function to improve accessibility for mobile users by using semantic HTML tags and adjusting formatting for smaller screens."

If a colleague finds that a commit lacks a clear explanation or justification, they should initiate a discussion with the developer who made the change. This allows for clarification and ensures that all stakeholders understand the rationale behind the modification. If the developer cannot provide a satisfactory explanation, the CTO may need to intervene and make a decision regarding the validity of the change.

The audit trail for this scenario would include the commit message described above, any relevant design documents or user stories that influenced the change, and the code changes themselves. A colleague reviewing these artifacts can verify that the developer adhered to the specified requirements and provided a clear explanation for their modifications.

Imagine a developer implements a new feature to allow users to filter conference schedules by speaker name. During testing, it's discovered that filtering by certain names, like "John Smith," returns an empty list even though relevant entries exist in the database. The developer investigates and finds a bug — the search function was case-sensitive and wasn't properly handling variations in capitalization. They fix the code to make the search case-insensitive.

Before the fix, the commit history would show a message like "Added speaker name filter functionality." However, it wouldn't explicitly mention the case sensitivity issue or how it was resolved. The code itself might not have clear comments explaining the logic behind the search function before the fix. After the recovery, the commit message should now read something like — "Fixed speaker name filter bug — Search function was case-sensitive, causing issues with names like 'John Smith'. Modified search logic to be case-insensitive."

A reviewer might miss a boundary case where special characters or unusual spacing in speaker names cause unexpected behavior. To ensure thoroughness, the reviewer should examine edge cases and test the filter with various input strings, including those containing special characters, multiple spaces, or punctuation. The audit trail should reflect these tests and any additional fixes implemented to address such boundary cases.

## 20) Drift/regression exit checklist

> **4.4.20 · Nina Brooks · Verification report**
>
> Define what must be true to consider drift controlled for release.
>
> **human review** · Check for stale evidence, regression risk and any owner still needed.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When code changes, it might subtly diverge from the original specifications. This "drift" can lead to unexpected behavior and make future development harder. To prevent drift, we use a formal checklist to ensure that changes are controlled and regressions (unintentional breaks) are caught.

This checklist is Nina's responsibility as QA Lead. She uses it to assess if code changes are ready for release. The CTO makes the final decision on releases. All work is tracked in private GitHub issues and pull requests. This allows for transparency and review by the team.

The Drift/Regression Exit Checklist ensures that all critical aspects of a change are verified before it's considered stable. It starts with confirming that the original specifications haven't changed. If they have, those changes must be documented and approved separately. Next, Nina verifies that all code changes directly address the specified requirements and don't introduce unintended side effects. This involves reviewing the code itself and running automated tests to ensure it behaves as expected.

For example, imagine a change to the login system. Nina would first check if the original specifications for user authentication have been updated. If not, she'd then review the code changes to make sure they only modify the necessary parts of the login functionality. Automated tests would be run to confirm that users can log in correctly and that existing login behavior remains unchanged.

If evidence is missing for any step on the checklist, Nina stops the process and raises a GitHub issue. This forces a discussion with the developers to clarify the situation and gather the necessary information. The issue will remain open until all requirements are met. If automated tests fail, Nina investigates the cause and works with developers to fix the issues.

A colleague reviewing Nina's work can inspect the private GitHub issues and pull requests associated with the code change. They can see the original specifications, the proposed changes, the code review comments, and the test results. This transparency allows for peer review and ensures that all decisions are well-documented and justifiable.

Let's say a developer implements a new feature that allows users to filter search results by date. During testing, it's discovered that searches for "recent" results sometimes return older items. This is unexpected behavior and could be considered a regression. Nina investigates the issue and finds that the code incorrectly handles edge cases where the start and end dates of the search range are very close together.

Before the fix, the evidence showed that users searching for "recent" results within a short time frame were getting mixed results. Automated tests failed, specifically those designed to verify the accuracy of date filtering. The developer's code review lacked sufficient attention to boundary cases like this, highlighting a potential oversight in their testing strategy. Nina documents these findings in a GitHub issue and requests a code fix.

After the fix, automated tests now consistently pass for all date ranges, including those close together. The evidence shows that searches for "recent" results accurately return items within the specified time frame. The developer's revised code includes additional checks to handle boundary cases, demonstrating their understanding of the issue and a commitment to robust testing. A reviewer might miss the potential impact on very specific date ranges if they only focus on common use cases. Thorough review of test cases covering a wide range of scenarios is crucial to prevent such oversights.

# Phase 4.1 — Verification Strategy

Teamroom working edition · Draft for independent review

Define how correctness is proven, what commands are canonical, and how verification stays consistent across runs.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Nina Brooks · QA lead

## 1) Verification philosophy

> **4.1.1 · Nina Brooks · Verification report**
>
> Define what “verified” means for this protocol (repeatable, automated, spec-aligned checks).
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When developing software for this protocol, "verified" means the code reliably implements its specification and can be automatically checked against that specification. Verification ensures each step produces the expected outcome, preventing unexpected behavior and errors. This requires repeatable tests and a clear definition of what constitutes a successful run.

The protocol's specification defines the desired behavior for every operation. Each command has a canonical form, meaning there is only one valid way to express it. These specifications are documented in plain English and include examples. Verification focuses on ensuring that the code generates the expected output when given the specified input, following the defined canonical forms.

To verify a specific step, you need the step's specification, the implemented code, and a test case demonstrating its usage. The test case should provide clear inputs and expected outputs based on the specification. For example, consider a step that archives a collection of data. The specification might state that archiving creates a new file containing all the data in a specific format.

A test case would then input a sample collection and expect an output file with the correct data in the specified format. Automated tools can compare the generated output to the expected output, flagging any discrepancies. If the automated test fails, it indicates a mismatch between the code's behavior and the specification. This failure triggers a human review of the code and specification to identify the root cause.

A plausible failure could occur if the code incorrectly formats the archived data. The automated test would detect this mismatch by comparing the generated output file with the expected format. Upon failure, the developer would need to examine the code responsible for formatting the data and correct any errors. They might also need to revisit the specification to ensure clarity on the expected format.

The evidence a colleague can inspect includes the original specification document, the implemented code, the test case definition, and the automated test results. The test results clearly show whether the step passed or failed, providing valuable insight into the correctness of the implementation. Reviewing these artifacts allows for collaboration and ensures transparency in the verification process.

Consider a step that retrieves a single item from an archived collection. The specification states that the retrieval command must include the unique identifier of the desired item and should return only that specific item in its original format. A defect might manifest as the retrieval command returning multiple items, even when only one is requested. This could happen if the code incorrectly parses the identifier or fails to filter the retrieved data properly.

Before recovery, the evidence would include a failed automated test showing the retrieval command returning more than one item despite requesting only one. The test case logs would detail the input command and the unexpected output. Examining the code responsible for parsing the identifier and filtering the retrieved data might reveal a logical error or a missing conditional statement.

After recovery, the corrected code would pass the automated test, consistently returning only the requested item. The updated code comments would clarify the logic used for parsing the identifier and filtering the data. A boundary case a reviewer might miss is requesting an item with an invalid or non-existent identifier. The code should handle this scenario gracefully by returning an appropriate error message instead of crashing or retrieving unexpected data.

## 2) VERIFICATION_COMMAND (canonical)

> **4.1.2 · Nina Brooks · Verification report**
>
> Define the single canonical command that must pass for a step to be considered PASS.
>
> **automatic** · Retain unit and acceptance commands in the exported README.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

Every software development step must have a VERIFICATION_COMMAND (canonical) that defines its success. This command provides a single, unambiguous way to prove the step's correctness. If the canonical command passes, the step is considered successful. If it fails, the step requires further investigation and correction.

For instance, consider a conference organizer exporting a schedule for an accessible mobile view. A key requirement is that the exported schedule adheres to WCAG guidelines for accessibility. The VERIFICATION_COMMAND (canonical) for this step could be — "Run the WAVE Accessibility Evaluation Tool on the exported schedule and ensure it reports no major or severe accessibility issues." This command clearly defines the tool, its purpose, and the acceptable outcome.

Before executing the VERIFICATION_COMMAND (canonical), prerequisites must be met. In our example, the developer needs to have the WAVE tool installed and configured correctly. They also need a valid exported schedule file generated from the system. These prerequisites ensure that the verification process is reliable and meaningful.

To execute the VERIFICATION_COMMAND (canonical), the developer runs the WAVE Accessibility Evaluation Tool on the exported schedule file. The tool analyzes the file and generates a report highlighting any accessibility issues found. If the report indicates no major or severe issues, the step passes. The developer records this success in the relevant GitHub issue, attaching the WAVE report as evidence.

Imagine the WAVE report identifies several minor accessibility issues, but no major or severe ones. This scenario requires further investigation and potentially code modifications to address the identified issues. Once the issues are resolved, the developer re-runs the WAVE tool and verifies that the report now shows no accessibility issues. This iterative process ensures that the exported schedule meets the required accessibility standards.

If the VERIFICATION_COMMAND (canonical) consistently fails, indicating a persistent problem, the developer raises a GitHub issue to alert the team. They provide detailed logs, error messages, and any relevant context to aid in troubleshooting. The QA lead investigates the issue, collaborates with the developer, and ultimately escalates it to the CTO for resolution if necessary. This collaborative approach ensures that issues are addressed promptly and effectively.

Let's say the conference organizer also requires users to be able to filter the schedule by specific topics. A VERIFICATION_COMMAND (canonical) for this feature could be — "Input 'Networking' as a topic filter and ensure the exported schedule only displays events tagged with 'Networking'." To verify this, the developer would run a script that simulates user input, filters the schedule based on 'Networking', and compares the resulting list of events to a predefined list known to contain only 'Networking' events.

If the verification fails, the developer might observe that some irrelevant events are still displayed in the filtered schedule. Examining the log files could reveal an issue with the filtering logic, perhaps incorrectly matching event tags or failing to exclude non-networking events. The developer would then debug and fix the code responsible for applying the filter. After the fix, re-running the VERIFICATION_COMMAND (canonical) should now correctly display only 'Networking' events in the exported schedule.

A boundary case a reviewer might miss is testing with an empty topic filter. While the system should ideally return all events when no filter is applied, it's crucial to verify this behavior explicitly. The VERIFICATION_COMMAND (canonical) could be expanded to include — "Input an empty string as the topic filter and ensure the exported schedule displays all events." This additional test case ensures that the system handles empty filters correctly and avoids potential issues with data display or unintended filtering behavior.

## 3) RUN_COMMAND (manual validation)

> **4.1.3 · Nina Brooks · Verification report**
>
> Define the canonical run command used for manual checks and demos.
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

To manually validate software behavior, execute the command `RUN_COMMAND <input>`. This command takes a string as input representing the data to be processed by the software and outputs the resulting output. The output should be compared against the expected result documented in the corresponding GitHub issue.

Manual validation is crucial for verifying core functionality before automated testing can be implemented. It allows engineers to quickly assess if the software behaves as intended with simple inputs. This process relies on clear documentation of expected behavior within the private GitHub repository. Every step, including manual validation, requires a dedicated GitHub issue for tracking and review.

Before executing `RUN_COMMAND`, ensure you have access to the relevant codebase and documentation in the private GitHub repository. This includes the source code responsible for processing the input data and the corresponding GitHub issue detailing the expected output for the given input. The input string should be carefully constructed according to the specifications outlined in the documentation.

For example, if the software processes a mathematical expression, `RUN_COMMAND "2 + 3"` should result in the output "5". The expected outcome is documented in the GitHub issue associated with this specific functionality. If the output differs from the expected result, investigate the discrepancy by comparing the input string against the documentation and examining the source code responsible for processing the input.

A potential failure scenario arises when the software crashes or produces an unexpected output. In such cases, capture the error message and any relevant logs generated during execution. Report this issue in the corresponding GitHub issue, providing detailed information about the steps taken and the observed outcome. This allows the QA lead to investigate the issue further and determine the appropriate course of action.

A colleague reviewing your work can inspect the following evidence — the executed `RUN_COMMAND` with input and output, the relevant code snippet responsible for processing the input, and the corresponding GitHub issue documenting the expected outcome and any reported failures. These artifacts provide a complete picture of the manual validation process and enable collaborative troubleshooting.

Consider a scenario where the software processes text input and converts it to uppercase. The `RUN_COMMAND` for this functionality would be — `RUN_COMMAND "hello world"`. The expected output is "HELLO WORLD". During manual validation, the engineer executes this command and observes the output as "HELLO world". This discrepancy indicates a defect where the software fails to convert all characters to uppercase.

The engineer investigates further by examining the source code responsible for converting the text to uppercase. They discover that a specific character encoding issue is preventing the proper conversion of lowercase 'w' to uppercase 'W'. The engineer corrects this issue in the code and re-runs `RUN_COMMAND "hello world"`. This time, the output correctly displays "HELLO WORLD", confirming the resolution of the defect. The evidence for this defect includes the initial incorrect output ("HELLO world"), the identified character encoding issue in the source code, and the corrected code along with the successful execution of `RUN_COMMAND "hello world"` resulting in the expected output ("HELLO WORLD").

A reviewer might miss a boundary case where the input contains special characters like accented letters or emojis. These characters may require specific handling to ensure proper uppercase conversion. The engineer should test `RUN_COMMAND` with such inputs to ensure comprehensive coverage and identify any potential issues related to character encoding or handling of non-ASCII characters.

## 4) Verification scope per change type

> **4.1.4 · Nina Brooks · Verification report**
>
> Define which verification steps apply to doc changes, code changes, and config changes.
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When making changes to the software, always define the verification scope based on the type of change. This ensures that the correct checks are performed and that correctness is proven. There are three main change types — documentation, code, and configuration. Each requires a distinct set of verification steps.

For documentation changes, the primary focus is on content accuracy and clarity. Reviewers should ensure that the updated documentation accurately reflects the current software state and is written in a clear and concise manner. This typically involves comparing the new documentation with existing documentation and relevant code. If discrepancies are found, they must be addressed before the change is approved.

Code changes require more rigorous verification. Unit tests should be updated or created to cover the modified functionality. These tests should be automated and executed frequently throughout the development process. Additional testing may be needed depending on the complexity of the change, such as integration tests or system tests. Code reviews are also essential for code changes, ensuring adherence to coding standards and identifying potential issues.

Configuration changes can affect various aspects of the software's behavior. Verification should focus on ensuring that the updated configuration settings are valid and achieve the desired outcome. This may involve testing specific functionalities affected by the change and comparing the actual behavior with the expected behavior. Configuration changes often require manual review and approval due to their potential impact on the system.

Consider a scenario where a developer modifies a function responsible for data validation. The verification scope would include updating unit tests to cover the modified logic, performing code reviews to ensure adherence to coding standards and identify potential issues, and potentially running integration tests to verify that the change does not negatively affect other functionalities.

If evidence is missing during any stage of the verification process, it must be addressed promptly. This may involve requesting additional information from the developer, conducting further testing, or seeking guidance from senior engineers. Missing evidence can lead to delays in the development cycle and potentially introduce bugs into the software.

A colleague reviewing a pull request for a configuration change can inspect the updated configuration files, test results demonstrating the desired behavior after the change, and any relevant documentation explaining the rationale behind the modification. These artifacts provide concrete evidence of the verification process and allow for informed decision-making regarding the approval of the change.

A developer updates a documentation page describing how to integrate the software with a third-party API. The updated documentation includes a new step for authenticating with the API using an API key. However, during testing, it is discovered that users are still encountering errors when attempting to authenticate. The error message indicates that the API key is invalid. Reviewing the old documentation reveals that it lacked any mention of API authentication.

After investigating further, it is found that the developer had inadvertently omitted a crucial line of code in the integration module responsible for handling API key validation. This missing code prevented the software from correctly verifying the API key provided by users. The developer corrected the code and updated the documentation to reflect the necessary steps for API authentication.

The evidence before recovery includes the error logs showing invalid API key errors, the old documentation lacking any mention of API authentication, and the integration module's source code missing the validation line. After recovery, the error logs now show successful authentication, the updated documentation clearly outlines the API key usage, and the integration module's source code includes the corrected validation line. A boundary case a reviewer might miss is if the API requires specific formatting for the API key, which isn't explicitly mentioned in the documentation or reflected in the code. This could lead to further errors down the line.

## 5) Unit vs integration vs e2e strategy

> **4.1.5 · Nina Brooks · Verification report**
>
> Define which behaviors require which test levels and why.
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Engineers must define which tests verify each part of the software. This chapter outlines our strategy for unit, integration, and end-to-end testing. It clarifies what behaviors require each test level and why.

Unit tests focus on individual functions or modules. They ensure that each piece works correctly in isolation. Integration tests check how different units interact with each other. End-to-end tests simulate the entire user flow to verify the system behaves as expected from start to finish.

Consider a scenario where an event planner needs to change a meeting time across time zones. A unit test might focus on verifying that the function for converting times between zones works correctly. An integration test could check how this conversion interacts with other functions, such as scheduling and sending notifications. An end-to-end test would simulate a user changing a meeting time, ensuring all relevant systems are updated accurately and notifications are sent to attendees in their respective time zones.

To determine the appropriate test level for each behavior, consider the complexity of the function or interaction. Simple functions often only require unit tests. More complex interactions involving multiple units necessitate integration testing.

For example, if a function simply calculates the sum of two numbers, a unit test is sufficient. However, if a function involves database queries and API calls to update user information, both integration and end-to-end tests would be necessary.

If evidence for a specific behavior is missing, developers must investigate further. This could involve reviewing code, tracing execution flow, or running additional tests with specific inputs. In cases where the issue remains unresolved, escalating to senior engineers or the QA lead is crucial for guidance and support.

All verification strategies are documented in private GitHub issues linked to relevant pull requests. These issues contain detailed descriptions of the test cases, expected outcomes, and any evidence collected during testing. This ensures transparency and allows for peer review and collaboration.

For example, a unit test for the time zone conversion function would be documented in an issue with clear steps on how to execute the test, the expected output for different input values, and any relevant code snippets. If a test fails, the issue would include details about the failure, potential causes, and proposed solutions.

This documentation serves as a valuable resource for developers, QA engineers, and anyone involved in the software development lifecycle. It promotes consistency, traceability, and accountability throughout the verification process.

Imagine a function that calculates meeting duration based on start and end times, considering time zone differences. A unit test for this function would verify its accuracy for various input combinations, ensuring it correctly handles different time zones and edge cases like meetings spanning midnight. The evidence could be a log file showing successful duration calculations for diverse inputs, including those crossing time zone boundaries.

An integration test might focus on how this duration calculation interacts with other functions, such as scheduling the meeting or sending reminders. For example, it would verify that the calculated duration is correctly used to generate reminder notifications at appropriate times in attendees' respective time zones. Evidence here could include logs showing successful notification generation with accurate timing based on the calculated duration.

An end-to-end test would simulate a complete user workflow, like selecting meeting times across different time zones, scheduling the meeting, and receiving reminders. It would verify that the entire system behaves as expected, ensuring the duration calculation is consistent throughout the process. Evidence could be screenshots of the user interface showing accurate meeting details and reminder notifications, along with logs confirming successful communication between various system components. A reviewer might miss a boundary case where a meeting starts in one time zone and ends in another on a different day. This requires testing for scenarios like meetings spanning midnight and ensuring the duration calculation correctly handles date changes.

## 6) Coverage expectations (optional)

> **4.1.6 · Nina Brooks · Verification report**
>
> Define coverage expectations (if any) and how to avoid “coverage theater”.
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Verify each software update meets the defined coverage expectations before release. Coverage expectations define which code paths and functionalities must be tested to ensure proper operation. This prevents "coverage theater," where tests superficially appear comprehensive but fail to adequately assess critical aspects of the software.

Coverage expectations are documented in a dedicated section within the project's requirements document. They specify the minimum percentage of code lines, branches, functions, and external API calls that must be covered by automated tests. For example, a coverage expectation might state that at least 80% of all code lines must have corresponding test cases. These expectations are reviewed and approved by the CTO before any development work commences.

To verify coverage, use static analysis tools to assess the percentage of code covered by existing tests. These tools analyze the source code and compare it to the test suite. The results provide a quantitative measure of coverage and highlight areas where additional testing is required. If the coverage falls short of the defined expectations, developers must write new test cases to address the uncovered code paths.

Consider the scenario of a field worker recording a measurement when their device loses connectivity. A critical requirement is that the software gracefully handles this situation, preventing data loss and ensuring user experience remains smooth. The coverage expectation for this functionality might specify testing scenarios where connectivity is intentionally disrupted during data recording.

Automated tests should simulate this scenario by triggering a network disconnection while the field worker simulates data entry. The expected outcome is that the software captures the recorded data locally, displays an appropriate notification to the user, and resumes normal operation upon re-establishing connectivity. If the test fails, indicating that the software mishandles the disconnection, developers must investigate and rectify the issue.

Evidence of successful verification includes the static analysis report showing the achieved coverage percentage, the detailed test case specifications outlining the scenarios tested, and the logs from executed tests demonstrating successful completion in both normal and interrupted connectivity scenarios. All evidence is documented within private GitHub issues and reviewed pull requests for transparency and traceability.

A field worker reported that the device failed to record measurements when switching between different measurement units (e.g., meters to feet). Upon investigation, it was discovered that the unit conversion logic within the software contained a critical flaw. During the transition between units, the code incorrectly reset the internal data buffer used for storing measurements, leading to data loss. This defect manifested as missing recorded values in the device's log and inconsistencies when comparing measurements taken in different units.

Before the fix, static analysis tools revealed insufficient test coverage for unit conversion scenarios. The existing test suite primarily focused on individual unit operations but lacked comprehensive testing of transitions between units. This gap allowed the defect to slip through undetected during development. After implementing a fix that ensured proper data buffer handling during unit conversions, both static analysis and dynamic testing confirmed full code coverage for all unit conversion paths.

A boundary case the reviewer might miss is the scenario where the user switches units immediately after starting a measurement session. This edge case requires additional testing to ensure that the software correctly handles the initial measurement capture in one unit and then seamlessly transitions to another without data loss or inconsistencies. Reviewers should carefully analyze test cases for completeness, ensuring they cover all potential scenarios, including boundary conditions like this one.

## 7) Determinism and flake control

> **4.1.7 · Nina Brooks · Verification report**
>
> Define how to keep tests deterministic and how to handle flaky tests.
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a test fails, move the card to the "flaky tests" queue. This signals that the test needs further investigation before it can be considered reliable.

Before addressing a flaky test, ensure you understand its purpose and expected outcome. Review the test's code and inputs to identify potential sources of non-determinism. Common causes include random number generation, network interactions, or external dependencies like file systems.

To make a test deterministic, eliminate any sources of randomness. Replace random number generators with fixed values or seed them consistently. For network interactions, use mock servers or pre-recorded responses to control the environment. If external dependencies are involved, consider using isolated environments or mocking their behavior.

For example, imagine a test that interacts with a database. If the test relies on randomly generated data inserted into the database, this can lead to flakiness. To make it deterministic, use predefined, consistent data for each test run. This ensures that the database state is always predictable, eliminating variations caused by random data insertion.

If a test remains flaky after these steps, document the issue in detail within the GitHub issue. Include the test's name, description, expected outcome, and observed behavior. Record any error messages or logs related to the failure. If possible, provide a minimal reproducible example that demonstrates the flakiness.

A colleague reviewing the issue can inspect the code, inputs, and recorded evidence to understand the problem. They can then offer suggestions for further investigation or propose solutions to address the root cause of the flakiness. Remember, addressing flaky tests is crucial for maintaining confidence in our testing framework and ensuring software quality.

Consider a test that simulates user login behavior. The test randomly generates a username within a predefined set of allowed usernames. However, during execution, it occasionally fails due to an unexpected "Username already exists" error message. This suggests a potential race condition where another process might be creating the same random username concurrently. The test's flakiness stems from the inherent randomness in generating usernames, leading to unpredictable interactions with other processes.

Before addressing this issue, examine the test logs and database records. You'll likely find instances where the generated username appears in the database before the test completes its execution. This evidence points towards a race condition where another process successfully creates the same username during the test's run. To resolve this, introduce deterministic username generation by using a fixed seed value for the random number generator. This ensures that the same username is generated consistently across multiple test runs, eliminating the possibility of collisions with other processes.

After implementing the fix, re-run the test and analyze the logs again. You should observe consistent usernames being generated and no longer encounter the "Username already exists" error. However, a reviewer might miss a boundary case where the set of allowed usernames is exhausted. If this happens, the deterministic username generation could lead to a different type of failure, such as an "Invalid username" error. To prevent this, ensure the test handles cases where all allowed usernames have been used, either by expanding the set or implementing a fallback mechanism.

## 8) Performance verification

> **4.1.8 · Nina Brooks · Verification report**
>
> Define when performance testing is required and what constitutes acceptable results.
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When developing new features or making significant changes to existing code, performance testing is mandatory. This ensures the software remains responsive and efficient under expected workloads. Acceptable performance depends on user experience expectations and the specific application's requirements. For example, a real-time chat application needs extremely low latency, while a data analysis tool might prioritize fast query execution times.

Performance verification begins with defining clear performance goals based on these user experience expectations. These goals should be quantifiable metrics like response time, throughput, or resource utilization. Next, choose appropriate testing tools and techniques that align with the specific performance goals. Load testing tools can simulate high user traffic to assess system stability and identify bottlenecks. Profiling tools help pinpoint code sections consuming excessive resources.

Before conducting performance tests, ensure the test environment accurately reflects the production setup. This includes using similar hardware configurations, software versions, and network conditions. Establish baseline performance metrics for existing functionality to compare against after introducing changes. A catalog editor imports a list containing a duplicate product code. The system should identify the duplicate without impacting overall performance.

To verify this, simulate a scenario where the editor imports a large list with intentional duplicates. Measure the time taken to process the import and flag the duplicates. Expected outcome — The system identifies and flags duplicates within an acceptable timeframe (e.g., less than 5 seconds for a list of 1000 items).

If the system takes longer than expected or fails to identify duplicates, analyze logs and performance metrics to pinpoint the issue. Potential causes include inefficient database queries, inadequate memory allocation, or code logic errors. Remediate the identified issues and repeat the performance test until the desired outcome is achieved.

Evidence of successful performance verification includes test scripts, log files, performance reports, and any code changes made to address performance bottlenecks. These artifacts should be documented in a private GitHub issue linked to the relevant pull request for review and traceability. This ensures transparency and allows for independent verification by team members.

Imagine the catalog editor imports a list of products with varying attributes like name, description, price, and category. After importing, users expect to quickly search for specific products based on these attributes. A performance regression occurs where searching by product name takes significantly longer than before. Users report noticeable delays, impacting their workflow efficiency. Investigating this issue reveals that the database query responsible for searching by product name is inefficient due to a missing index on the "product_name" column.

Before fixing the issue, searches take an average of 5 seconds to return results for a list of 1000 products. Analyzing the database logs shows numerous full table scans, indicating the system is examining every row instead of efficiently targeting relevant data. After adding the missing index, the search time drops to under 2 seconds. The database logs now demonstrate targeted data retrieval, significantly reducing query execution time.

A reviewer might miss a boundary case where searching for products with very specific and uncommon names becomes slow despite the index. This could occur if the indexed "product_name" column is too short to effectively handle long or complex product names. In this scenario, the performance regression wouldn't be immediately apparent during typical testing scenarios but would surface under specific usage patterns. It highlights the need for comprehensive performance testing that encompasses various input data types and edge cases to ensure robustness across all use cases.

## 9) Security verification

> **4.1.9 · Nina Brooks · Verification report**
>
> Define security checks (lint, dependency scanning) and what blocks releases.
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before writing any code, perform a security check using the automated linting tool. This identifies common vulnerabilities like SQL injection and cross-site scripting. The tool analyzes your code against a predefined set of rules and flags potential issues.

The input to this step is your source code files. Prerequisites include a properly configured linting environment with the latest security ruleset. Run the linting tool on all relevant code files. The output will be a list of flagged vulnerabilities, each with a description and location in the code.

For example, if you write `$user_input = $_POST['username'];` without proper sanitization, the linter might flag it as vulnerable to SQL injection. It would suggest using parameterized queries or escaping user input to prevent malicious code execution. If the linter reports no issues, proceed to the next step.

If the linter flags vulnerabilities, you must fix them before proceeding. Review each flagged issue carefully and implement the suggested solution. Re-run the linting tool to ensure all issues are resolved.

A plausible failure scenario is a false positive from the linter, where a legitimate code snippet is flagged as a vulnerability. To recover from this, investigate the flagged issue further. Understand why the linter raised the flag and determine if it's a genuine security risk or a harmless coding style difference. If it's a false positive, you can safely ignore it.

The evidence a colleague can inspect includes the original code files, the linting report with flagged issues and their descriptions, and your implemented fixes. This allows for transparency and review of the security verification process.

Next, perform a dependency scanning to identify potential vulnerabilities in third-party libraries used in your project.

Run a dedicated dependency scanner on your project's `package.json` or equivalent file. The tool analyzes the dependencies listed in this file and checks them against known vulnerability databases.

The output is a report listing all identified vulnerabilities, their severity levels (e.g., low, medium, high), and affected packages. For example, if your project uses a library with a known SQL injection vulnerability, the scanner will flag it as a high-severity issue.

If the scanner reports vulnerabilities, you must address them before proceeding. This may involve upgrading to newer versions of vulnerable libraries or finding alternative libraries that are not affected by these vulnerabilities.

A plausible failure scenario is an outdated dependency database used by the scanner, leading to missed vulnerabilities. To recover from this, update the scanner's database to ensure it has the latest information on known vulnerabilities. You can also manually check the security advisories of your dependencies for recent updates.

The evidence a colleague can inspect includes the original `package.json` file, the dependency scanning report with flagged vulnerabilities and their severity levels, and any documentation about implemented fixes or alternative libraries used.

## 10) Accessibility verification (UI)

> **4.1.10 · Nina Brooks · Verification report**
>
> Define accessibility checks and minimal manual validation steps.
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Perform accessibility checks on all UI elements after each code change. This includes color contrast, text size and spacing, keyboard navigation, screen reader compatibility, and interactive element functionality. Use automated tools like Axe or Lighthouse to scan the UI for common accessibility issues. These tools provide a comprehensive report highlighting potential problems and their severity levels.

Before running accessibility checks, ensure your development environment is configured correctly. This includes having the necessary browser extensions and plugins installed. Additionally, make sure the website or application you are testing is deployed on a staging server that mirrors the production environment as closely as possible. This ensures accurate results and identifies issues specific to the target platform.

To verify color contrast, use an online tool like WebAIM's Contrast Checker. Input the foreground and background colors of UI elements and ensure the resulting contrast ratio meets WCAG guidelines (at least 4.5:1 for normal text, 3:1 for large text). For example, if a button has a white background and blue text, check the contrast ratio between these colors. If the ratio is below the minimum requirement, adjust the colors until it meets the guideline.

Keyboard navigation should allow users to navigate through all interactive elements on the page in a logical order. Test this by using only the keyboard to access menus, buttons, links, and form fields. Ensure that focus indicators are clear and visible, and that users can easily understand the current focus state. If an element cannot be reached or activated via keyboard, it may need to be redesigned for better accessibility.

Consider a user choosing a high contrast view on a shared tablet. They return later and find the text is now too large or the colors are jarring. This could be due to a conflict between the system's default settings and your application's UI adjustments. To recover, review your code for any hardcoded font sizes or color schemes that override user preferences. Implement dynamic sizing and color adjustments based on user-selected accessibility options.

Document all accessibility checks performed, including the tools used, the results obtained, and any issues identified. Store these documents in a private GitHub repository accessible only to authorized personnel. This ensures transparency and traceability of accessibility efforts throughout the development lifecycle. If evidence is missing for a specific claim, document the reason why it was not possible to obtain the evidence and outline plans for future verification.

A user reported that they were unable to navigate through a multi-step form using only the keyboard. They could tab between input fields, but some buttons like "Next" and "Previous" were not focusable. This indicated a potential issue with ARIA attributes or JavaScript logic handling keyboard events. Using the Chrome DevTools' accessibility panel, we inspected the elements on the form page. The "Next" and "Previous" buttons lacked the `role="button"` attribute, which is crucial for indicating that they are interactive elements accessible via keyboard. Additionally, no event listeners were bound to handle `keydown` events for these buttons.

To recover from this defect, we added the `role="button"` attribute to both "Next" and "Previous" buttons in the HTML code. We then implemented JavaScript event listeners to capture `keydown` events on these buttons. This allowed users to press the Tab key to navigate to them and use the Enter or Space keys to trigger their actions. After implementing these changes, we retested the form using keyboard navigation and confirmed that all elements were focusable and interactive as expected.

A reviewer might miss a boundary case where the user attempts to access the "Next" button while already on the last step of the form. In this scenario, the button should be disabled or grayed out visually to indicate its inactivity. We need to ensure our code handles this edge case by dynamically updating the state and accessibility attributes of the "Next" button based on the current form progress. This prevents users from inadvertently triggering actions that lead to unexpected behavior.

## 11) Data correctness verification

> **4.1.11 · Nina Brooks · Verification report**
>
> Define how to validate migrations, schema changes, and invariants.
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Verify data correctness after schema changes. This means checking that the new database structure works as expected and that existing data is migrated correctly. Before starting, ensure you have a clear understanding of the schema change and its impact on the application. Review the relevant documentation and discuss any uncertainties with the development team.

Prepare for verification by setting up a test environment. This should mirror your production environment as closely as possible. Populate it with representative data before applying the schema changes. You can use existing data or create sample datasets. Ensure all necessary dependencies are installed and configured correctly.

Apply the schema change to the test environment. Follow the established procedures for deploying database updates. This might involve running SQL scripts, using a migration tool, or updating configuration files. After applying the change, ensure the database is accessible and functioning properly.

Validate data integrity after the schema change. Run queries against the updated database to verify that data is stored correctly and can be retrieved as expected. Compare the results with your pre-change data and documentation to identify any discrepancies. For example, if you changed a column type from text to integer, ensure all values in that column are now valid integers.

Consider a failure scenario. What happens if data migration fails? Imagine a scenario where a foreign key constraint is added during a schema change. If existing data violates this constraint, the migration will fail. In such cases, identify the root cause of the failure and determine the appropriate recovery steps. This might involve fixing corrupted data, rolling back the schema change, or adjusting application logic.

Document your findings. Record all verification steps, queries used, observed results, and any issues encountered. For example, if a query returned unexpected results, document the specific query, input data, expected output, and actual output. This documentation serves as evidence for future reference and can be shared with colleagues via a private GitHub issue or pull request.

Consider a scenario where a trail guide application allows users to create routes with multiple waypoints. A recent schema change introduced a new field "elevation" to store the elevation of each waypoint. After applying the schema change, some existing routes display incorrect elevations for certain waypoints. Upon investigation, you discover that the migration script failed to update the elevation values for waypoints created before the schema change. The script assumed all existing waypoints had an elevation value, leading to unexpected results when encountering waypoints without this information.

Before recovery, queries retrieving route information would display "null" for the elevation of affected waypoints. Examining the database logs revealed that the migration script skipped updating these specific records due to a missing default value assumption. The evidence pointed towards a logic error in the migration script. To recover, you need to manually update the missing elevation values for all existing waypoints. This can be achieved by running a separate SQL query that populates the "elevation" field with a suitable default value for each affected waypoint.

After recovery, queries retrieving route information now display accurate elevations for all waypoints, including those created before the schema change. A reviewer might miss the boundary case where a user deletes a waypoint from an existing route after the schema change but before the migration script runs. In this scenario, the deleted waypoint's elevation value would not be updated, potentially leading to inconsistencies in future route displays.

## 12) Contract verification

> **4.1.12 · Nina Brooks · Verification report**
>
> Define how API/contracts are tested (schema validation, golden tests, pact tests).
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Verify API contracts before every code change. This ensures that new code interacts correctly with existing systems and adheres to defined expectations. We use a combination of schema validation, golden tests, and pact tests to achieve this.

Schema validation uses predefined schemas to check the structure and format of data exchanged between APIs. Tools like JSON Schema or Avro can be used for this purpose. The input is an API request or response payload, and the expected output is a pass/fail indication based on schema compliance.

Golden tests record expected API responses for specific inputs and compare them against actual responses. This approach captures the complete behavior of an API endpoint, including formatting and content. Inputs are predefined test cases with specific requests, and the expected output is a matching response captured in a golden file. Any discrepancy between the golden response and the actual response indicates a failure.

Pact tests define contractual agreements between different services within our system. They specify the interactions and expectations between these services. Inputs for pact tests include definitions of API endpoints, request payloads, and expected responses. The output is a pact file that outlines the agreed-upon contract. Pact verification tools then compare actual API behavior against the defined contract.

Consider a hypothetical scenario where a research team archives a collection of scientific papers. Each paper has metadata like title, author, and publication date stored in a JSON format. Before deploying a new feature to retrieve specific papers by author, we would first perform schema validation on the metadata schema. The input is the metadata schema definition, and the expected output is a confirmation that it adheres to the defined structure.

If the schema validation fails, we need to investigate the discrepancy and correct any issues in the metadata schema. This ensures that the new feature can correctly interpret and process the paper metadata. We would then create golden tests for retrieving papers by author, recording expected responses for various input scenarios. The input is a request to retrieve papers by a specific author, and the expected output is the corresponding list of papers with accurate details.

If a golden test fails, we need to identify the cause of the discrepancy and update the golden file accordingly. This could involve fixing bugs in the retrieval logic or updating the expected response format. Finally, we would use pact tests to define the contract between our paper retrieval service and any other systems that interact with it.

The input for pact tests is a description of the API endpoints and their expected behavior. The output is a pact file that outlines the agreed-upon contract between services. Pact verification tools then ensure that actual API behavior adheres to the defined contract.

A colleague can inspect the schema definition files, golden test files, and pact files to verify the implementation of contract verification. This allows for transparency and accountability in ensuring API correctness.

## 13) Regression prevention strategy

> **4.1.13 · Nina Brooks · Verification report**
>
> Define how new bugs produce new tests and how regressions are avoided.
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write new tests when a bug is found. These tests must reproduce the bug reliably and demonstrate that it is fixed after a fix is implemented. Tests should be written in a way that can be easily understood by other developers.

Assume a conference organizer exports a schedule for an accessible mobile view. The schedule includes event names, times, locations, and speaker information. A bug is found where the time format on mobile devices is incorrect. This might display 10:30 AM as 10:30 PM. Create a new test case that inputs a sample event with a specific time (e.g., 10:30 AM) and verifies that it displays correctly on a simulated mobile device.

To fix this, the developer will need to adjust the code responsible for formatting the time display. After implementing the fix, run the newly created test case again. This should now display the time correctly (e.g., 10:30 AM). Document the bug, the fix, and the new test case in a private GitHub issue.

If the fix does not resolve the bug, investigate further. Check for unintended side effects of the fix or potential conflicts with other parts of the code. Refine the fix as needed and rerun the test case until it passes. If the problem persists, escalate the issue to the CTO for guidance.

The evidence a colleague can inspect includes

1. The private GitHub issue documenting the bug report, the proposed fix, and the new test case.
2. The code changes made to address the bug.
3. The test results demonstrating that the bug is fixed after the implementation of the fix.

A regression occurs when a previously fixed bug reappears or a new bug is introduced that causes unintended behavior. To prevent regressions, follow these steps

1. Thorough Testing — Each code change should be accompanied by comprehensive tests that cover all relevant functionalities and potential edge cases.
2. Automated Testing — Implement automated test suites to run regularly and catch regressions early in the development cycle. These tests should be designed to exercise different parts of the application and simulate various user scenarios.

3. Code Reviews — Encourage peer code reviews to identify potential issues and ensure that changes adhere to coding standards and best practices.

For example, imagine a scenario where a new feature is added to allow users to upload images to their profiles. During testing, it's discovered that this feature inadvertently causes the application to crash when certain image file types are uploaded.

A regression prevention strategy would involve

* Identifying the root cause — Analyzing logs and debugging to determine why specific image file types trigger the crash.
* Implementing a fix — Modifying the code to handle these problematic file types appropriately, potentially by adding validation checks or implementing alternative processing methods.
* Creating new test cases — Developing tests that specifically target the upload functionality with various image file types, including those that previously caused issues.

If a regression is detected, immediately stop work on the feature and investigate the cause. Analyze logs, review recent code changes, and retest the affected functionality. Once the root cause is identified, implement a fix and ensure it is thoroughly tested before re-integrating the change. The evidence of this process would be documented in the private GitHub issue including — bug report, proposed fix, test results, and any relevant log files or debugging information.

## 14) Drift verification

> **4.1.14 · Nina Brooks · Verification report**
>
> Define how to verify implementation remains aligned with the product spec.
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When implementing new features or making changes to existing code, ensure the implementation remains aligned with the product specification. This process is called drift verification and is crucial for maintaining software quality and preventing unintended consequences.

Drift verification requires access to the product specification document and the implemented code. The specification outlines the desired behavior of the software, while the code represents the actual implementation. Comparisons between these two artifacts reveal any discrepancies or deviations from the intended design.

To perform drift verification, first identify all key claims made in the product specification. These claims define the expected functionality and behavior of the software. Next, examine the implemented code to determine if it fulfills each claim. For instance, if the specification states that a button should display "Submit" when clicked, verify that the code correctly changes the button's text to "Submit" upon user interaction.

Consider this hypothetical scenario — The product specification mandates that a search function returns results sorted by relevance. During drift verification, you would inspect the code responsible for implementing the search functionality and ensure it incorporates a sorting mechanism based on relevance criteria. The expected outcome is that searching for a term produces results ranked according to their relevance to the query.

If evidence supporting a claim in the product specification is missing from the implemented code, initiate a discussion with the development team responsible for the change. This could involve reviewing design documents, understanding the rationale behind certain decisions, or requesting additional code comments to clarify functionality. It's crucial to document these discussions and any agreed-upon solutions within the private GitHub issue associated with the specific feature implementation.

A plausible failure scenario occurs when a developer implements a new feature but inadvertently introduces a bug that contradicts the product specification. For example, a change intended to improve search performance might unintentionally alter the sorting algorithm, leading to incorrect results. In this case, thorough testing and regression analysis are essential to identify the root cause of the discrepancy. Once identified, the development team should rectify the issue by modifying the code to align with the original specifications.

Consider a scenario where the product specification dictates that a user profile page should display the user's email address only if they have explicitly chosen to make it public. During drift verification, you notice that a user's email address is displayed on their profile page even though they have not selected the "Public Email" option in their settings. This discrepancy indicates a defect where the code is not correctly enforcing the visibility rule.

Inspecting the relevant code reveals a logical error within the function responsible for rendering the user profile. The function incorrectly assumes that all users want their email address displayed publicly, bypassing the visibility check altogether. Before recovery, the evidence would show the user's email address being displayed on their profile page despite the "Public Email" option being unchecked in the settings. This inconsistency between the product specification and the implemented code highlights a significant drift.

After resolving the defect, the code is updated to correctly implement the visibility check. The function now accurately retrieves the user's "Public Email" setting from the database and only displays their email address if this setting is enabled. A boundary case a reviewer might miss is a scenario where a user has an empty email address in their profile. The code should still respect the "Public Email" setting even in this case, ensuring that no sensitive information is inadvertently exposed.

## 15) Failure triage procedure

> **4.1.15 · Nina Brooks · Verification report**
>
> Define how to read failures, isolate root cause, and choose the smallest fix.
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a verification step fails, stop the process immediately. Read the failure message carefully. It usually points to the specific test case that failed and the reason for the failure. The failure message may also include details about the input data used in the test case and the expected output.

Before attempting to fix a failure, ensure you understand the context of the verification step. Review the relevant documentation, including the design specifications and the code implementation. Familiarize yourself with the purpose of the verification step and the expected outcome. If necessary, consult with the team lead or other developers for clarification.

To isolate the root cause of a failure, start by examining the input data used in the test case. Verify that the input data is valid and conforms to the expected format. If the input data is incorrect, correct it and rerun the verification step. Next, inspect the code implementation responsible for processing the input data. Look for any logical errors or bugs that could be causing the failure.

If you suspect a problem with the external dependencies of the verification step, such as databases or APIs, check their status and connectivity. Ensure that they are responding correctly and providing the expected data. If an external dependency is failing, contact the relevant support team for assistance.

Consider this example — a verification step checks if a user can successfully log in to the system. The failure message indicates that the test case failed due to an incorrect password. Examining the input data reveals that the test case used an invalid password. Correcting the password and rerunning the verification step resolves the issue.

A plausible failure scenario involves a database connection error during a verification step. If this occurs, check the database server status and connectivity. Verify the database credentials used in the code. Ensure that the user account has the necessary permissions to access the required data. If the issue persists, contact the database administrator for further assistance.

In such cases, colleagues can inspect the private GitHub issues and reviewed pull requests associated with the verification step. They can review the failure messages, the input and output data used in the test case, the code implementation, and any communication logs related to the issue. This evidence allows them to understand the nature of the failure, the steps taken to diagnose and resolve it, and the final outcome.

A verification step checks if a user can successfully upload a file of a certain type (e.g., .pdf). The failure message states — "Test Case 'Upload PDF' failed. Expected response status code 200, received 400." Examining the input data reveals that the test case used a valid .pdf file with correct metadata. Reviewing the code implementation shows that the file type validation logic incorrectly rejects files larger than 5MB, even if they are of the permitted type. The system logs show a 400 error response from the server and a message indicating "File size exceeds limit."

To recover, the developer modifies the file size check to only apply to specific file types (e.g., images) and adjusts the allowed maximum size for .pdf files. They rerun the verification step, which now successfully completes with a 200 response code. The system logs now show a successful upload with the correct status code and no size-related errors.

A reviewer might miss the boundary case where a user attempts to upload a very large .pdf file (e.g., 10MB) that is technically valid but exceeds the intended limit for all files. This could lead to unexpected behavior or security vulnerabilities if not addressed. The reviewer should check for such edge cases by testing with various file sizes and types beyond the typical scenarios covered in the verification step.

## 16) Retry protocol integration

> **4.1.16 · Nina Brooks · Verification report**
>
> Define how retries interact with verification (attempt counting and different approaches).
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When an event planner changes a meeting time across time zones, the system must send updates to all attendees. This change might involve multiple API calls and could potentially face network issues or temporary server unavailability. To ensure successful delivery of the updated information, we need a robust retry protocol integrated with our verification strategy.

Before implementing any retry logic, clearly define what constitutes a "successful" operation. For instance, a successful API call returns a specific status code (e.g., 200 OK) and contains expected data. Document these criteria in the relevant GitHub issue for this feature. This establishes a baseline for our verification process.

The retry protocol should be modular and configurable. Define parameters like the maximum number of retries, the backoff period between attempts, and the conditions that trigger retries (e.g., specific HTTP status codes). These parameters can be adjusted based on the sensitivity and criticality of the operation. For example, updating a meeting time might warrant more retries than sending a notification.

Consider a scenario where an event planner changes a meeting from 10:00 AM PST to 11:00 AM PST. The system sends API requests to update attendee information across different time zones. If the first attempt encounters a temporary network issue, the retry protocol should automatically reattempt the request after a short delay (e.g., 5 seconds). If this second attempt is successful, the verification process flags it as complete.

However, if all retries fail within the defined limit, the system must escalate the issue. This could involve logging detailed error information and notifying relevant personnel. For example, if three consecutive attempts to update an attendee's time zone fail, a notification should be sent to the development team for further investigation. The notification should include details like the API endpoint, the attempted action, and the specific error encountered.

To ensure consistency and traceability, all verification steps, including retry attempts and their outcomes, must be logged and documented in the corresponding GitHub issue. This allows for easy review, analysis, and debugging of potential issues. For instance, a colleague can inspect the log entries to see if a particular API call was successful or failed, how many retries were attempted, and the reason for any failures. This transparency fosters collaboration and helps maintain the integrity of our verification strategy.

Imagine an event planner schedules a meeting for 2:00 PM EST but accidentally inputs 1:00 PM EST due to a typo. The system sends out updates across time zones, encountering a temporary network outage while attempting to update attendees in Europe. The retry protocol kicks in, making two more attempts before ultimately failing after the third attempt. The user receives an error message indicating that the meeting update failed and suggests contacting support.

Upon investigation, the developer examines the relevant GitHub issue for this feature. They find log entries documenting three API calls made to update attendee information. The first call succeeds, but the second and third calls both return a "503 Service Unavailable" status code due to the network outage. The logs also indicate that the retry protocol attempted these calls with increasing backoff periods (e.g., 5 seconds, then 10 seconds).

However, the developer notices something peculiar — the meeting time in the log entries for the failed attempts is still 1:00 PM EST, despite the event planner having corrected their input before submitting the update. This discrepancy suggests a potential bug where the system isn't correctly retrieving or updating the meeting time during retries. A boundary case that a reviewer might miss is if the network outage persists longer than the maximum retry limit, leading to a permanent failure and no notification about the incorrect meeting time.

## 17) Human validation points

> **4.1.17 · Nina Brooks · Verification report**
>
> Define when the user must validate UX/behavior even if tests pass.
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When tests pass but user experience (UX) or behavior seems off, you must validate it manually. This ensures the software meets user needs and functions as intended even if automated tests don't catch subtle issues.

Your primary input is a reported issue from a user or QA tester. The prerequisite for this validation is a failed test case that doesn't clearly pinpoint the UX/behavior problem. For example, a test might pass but fail to capture how a field worker records measurements when the device loses connectivity.

First, reproduce the reported issue in your development environment. This involves simulating the scenario where the device loses connectivity and observing how the software handles it. Next, compare the observed behavior with the expected UX/behavior documented in the project specifications. If there is a discrepancy, document the observed behavior in detail, including screenshots or screen recordings if applicable.

Let's say a user reports that they cannot record measurements when their device loses connectivity. The test case might pass because it doesn't simulate network loss. You would reproduce this scenario by disconnecting your device from the internet and attempting to record a measurement. If the software allows recording despite the lack of connectivity, you would document this unexpected behavior and report it as an issue.

A plausible failure in this scenario is misinterpreting the user feedback or failing to accurately reproduce the reported issue. This could lead to overlooking a genuine UX/behavior problem. To recover from this, ensure clear communication with the user by asking clarifying questions to understand their experience fully. Double-check your reproduction steps and compare them to the reported issue to avoid misinterpretation.

The evidence you can share with a colleague includes the documented observed behavior, screenshots or screen recordings, and any relevant communication logs with the user. This allows them to review your findings, assess the situation, and provide feedback or guidance.

Consider a scenario where users report that the software displays an incorrect error message when attempting to upload data with a large file size. The reported symptom is a generic "Upload failed" message instead of a specific error indicating the file size limit exceeded. Automated tests might pass because they use small files for uploads, failing to trigger this issue.

Before recovery, evidence would include user feedback describing the incorrect message, screenshots capturing the error display, and logs showing successful data transfer attempts with smaller files. The absence of any specific error code or file size-related information in these logs further strengthens the case for manual validation. You might also find that the documentation doesn't explicitly mention a file size limit for uploads.

After implementing a fix to display a specific "File size exceeds limit" message, the evidence would change. User feedback should now reflect the accurate error message, and logs would include a clear error code indicating the file size violation. A reviewer might miss the boundary case where a user attempts to upload a slightly larger file than the limit. This could result in an unexpected behavior like partial data upload or a misleading "Upload successful" message despite incomplete transfer. To address this, manual validation should involve testing with files just above and below the defined limit, ensuring consistent error handling and clear feedback for all scenarios.

## 18) Verification logging

> **4.1.18 · Nina Brooks · Verification report**
>
> Define how verification results are recorded in commit logs and continuation logs.
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Log all verification results in commit logs. Use clear and concise language to describe the test case, its expected outcome, and the actual result. For example, "Unit test 'calculate_discount' passed" or "Integration test 'order_processing' failed due to unexpected database error."

Verification logging must record information about each step of the verification process. This includes the specific test case executed, the input data used, the expected output, and the actual output obtained. Additionally, log any errors encountered during the execution of the test cases and the actions taken to resolve them.

Before logging a result, ensure you have all necessary information about the verification step. This involves understanding the test case's purpose, identifying the relevant input data, defining the expected outcome, and executing the test case according to the defined procedure. If any of this information is missing, consult the relevant documentation or team members before proceeding.

Consider a scenario where a team moves a card between queues while another person edits it simultaneously. In this situation, log each change made to the card separately, including the user who made the change and the time of modification. This ensures that all changes are tracked and can be easily traced back to their origin. If evidence of a specific change is missing, review the commit logs and continuation logs for any relevant entries.

A plausible failure scenario involves a test case failing unexpectedly due to an unforeseen bug in the system under test. In this case, log the following information — the name of the failed test case, the input data used, the expected output, the actual output obtained, and a detailed description of the error encountered. Additionally, record any steps taken to diagnose and resolve the issue.

A colleague reviewing your work can inspect the commit logs and continuation logs for evidence of the verification process. These logs should contain clear and concise descriptions of each test case executed, the input data used, the expected outcome, and the actual result obtained. If a test case failed, the logs should also include a detailed description of the error encountered and the steps taken to resolve it.

Let's say a developer is working on a feature that calculates discounts based on order size. During testing, they encounter a bug where the discount calculation produces incorrect results for orders exceeding a certain threshold. The symptom is an unexpected discount amount applied to large orders. The developer logs this issue in the commit log with the following message — "Unit test 'calculate_discount' failed for orders exceeding $1000. Expected discount 20%, actual discount 10%." They then investigate further, tracing the issue to a misplaced conditional statement within the discount calculation logic. After fixing the code and re-running the test case, they log the resolution — "Unit test 'calculate_discount' now passes for all order sizes after fixing the conditional statement in the discount calculation function."

The evidence before recovery shows the failed test result with specific input data (order size exceeding $1000) and the discrepancy between expected and actual discount amounts. The commit log entry clearly states the nature of the defect, the affected test case, and the observed symptoms. After recovery, the updated log entry confirms the successful resolution of the issue with a clear explanation of the fix implemented. A colleague reviewing this evidence can readily understand the problem encountered, the debugging process undertaken, and the effectiveness of the solution applied.

However, a boundary case that a reviewer might miss is testing orders exactly at the threshold ($1000). While the developer focused on orders exceeding the threshold, it's crucial to verify if the discount calculation behaves correctly at the exact threshold value. A thorough review should encourage the inclusion of such boundary cases in test suites to ensure comprehensive coverage and prevent potential edge-case failures.

## 19) Verification exit criteria

> **4.1.19 · Nina Brooks · Verification report**
>
> Define what must be true to consider the project verified enough for release.
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Verify that each product code in the imported catalog is unique before publishing. This means no two products can have the same code.

Before starting, assume the catalog editor has a list of products with their codes. Each product code must be a string of alphanumeric characters and unique within the entire catalog. The verification process should handle potential duplicates gracefully.

The first step is to sort the product codes alphabetically. This simplifies finding duplicates as they will appear consecutively. Next, compare each code with the one preceding it. If a match is found, a duplicate exists. Record this finding along with the affected product codes.

Imagine the editor imports a list with the following codes — "ABC123", "DEF456", "GHI789", "ABC123". After sorting, the process would reveal "ABC123" appearing twice. This indicates a duplicate and needs addressing before publishing.

A potential failure could be an incorrect comparison algorithm leading to false positives or negatives. To recover, re-implement the comparison function using a robust method like hashing. Test this new implementation with known good and bad data to ensure accuracy.

Colleagues can inspect the sorted product list, the recorded duplicates, and the implemented comparison function in the private GitHub repository. They can also review the pull request containing the verification steps for further clarity. This evidence trail allows for transparency and accountability throughout the process.

Consider a scenario where users report an issue — adding a product with a code starting with "Z" results in an error message, while other codes work fine. Investigating reveals that the catalog editor's validation function incorrectly rejects codes beginning with "Z", causing this defect. The symptom is a specific error for a certain prefix, not a general failure.

Before recovery, evidence shows the validation function contains a hardcoded check for codes starting with "A" to "Y". This rule, likely intended to prevent invalid inputs, inadvertently blocks legitimate codes. The code review would reveal this hardcoded restriction and its impact on product import. The pull request discussing the fix should clearly show the problematic line removed and replaced with a more flexible validation approach, perhaps using regular expressions or predefined patterns.

A reviewer might miss the boundary case where a user enters a code like "Z001" followed by special characters. The validation function's scope needs to encompass not just the first letter but also potential subsequent characters, ensuring it handles all valid and invalid inputs correctly. This requires testing with various edge cases beyond simple prefixes.

## 20) Verification strategy exit checklist

> **4.1.20 · Nina Brooks · Verification report**
>
> Define the checklist for moving from build complete → release ready.
>
> **human review** · Trace every requirement to a test result at the reviewed commit.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before releasing any software build, the QA lead must ensure all verification steps have been completed successfully. This checklist guarantees that the software meets the defined correctness criteria and functions as intended.

The primary input is a completed build of the software. This build should be free of compilation errors and pass all automated tests defined in the project's test suite. Prerequisites include a finalized architecture document outlining the system's design and behavior, and approved code reviews for all implemented features.

The first step is to execute the full suite of unit tests. These tests verify that individual components of the software function correctly in isolation. The QA lead should review the test results and ensure that all tests pass without errors or warnings. If any tests fail, investigate the cause and address it before proceeding.

Next, perform integration tests. These tests check how different parts of the software interact with each other. For example, if the system involves a database, integration tests would verify that data is correctly stored and retrieved. The QA lead should analyze the results and ensure all integrations function as expected. If any issues arise, they must be documented and resolved before moving forward.

Consider a hypothetical scenario where the software manages user accounts. A unit test might verify that a new user can be created with valid credentials. An integration test could then check if the newly created user can successfully log in and access their profile. The expected outcome is that both tests pass, confirming that user account creation and login functionality work correctly.

A potential failure scenario could involve an integration test failing due to a database connection issue. The recovery process would involve identifying the root cause of the connection problem, such as incorrect credentials or network connectivity issues. Once identified, the issue should be addressed and the integration test re-run. If successful, proceed with the remaining verification steps.

The evidence for each step is documented in private GitHub issues and pull requests. These entries contain detailed descriptions of the executed tests, their results, any encountered errors, and the actions taken to resolve them. This allows for a transparent and auditable trail of the verification process, ensuring that all claims are supported by concrete evidence.

Imagine a scenario where the software implements a feature allowing users to share recipes. During integration testing, a QA engineer discovers that when a user attempts to share a recipe containing specific ingredients, like "1/4 teaspoon of cinnamon," the system fails to display it correctly in the shared recipe. Instead, it shows an empty field or displays an error message. This defect symptom indicates a problem with how the software handles fractional quantities during data serialization and deserialization.

Before recovery, the evidence would include screenshots of the broken user interface displaying the missing ingredient, logs indicating a failed data transfer, and the specific recipe content that triggered the issue. The QA engineer could also run debugging tools to inspect the data being transmitted and received, revealing inconsistencies in how fractional quantities are represented.

After addressing the defect, the evidence would show corrected recipe displays with the "1/4 teaspoon of cinnamon" accurately reflected. Logs should now demonstrate successful data transfer without errors, and debugging outputs would confirm consistent representation of fractional quantities throughout the system. A boundary case a reviewer might miss is testing recipes containing extremely small fractional amounts, like "1/1024 teaspoon of salt." This subtle edge case could expose underlying issues in how the software handles very precise measurements, requiring additional tests to ensure robustness across all potential input values.

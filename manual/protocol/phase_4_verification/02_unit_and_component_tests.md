# Phase 4.2 — Unit & Component Tests

Teamroom working edition · Draft for independent review

Define how to write, structure, and maintain unit/component tests that anchor behavior and prevent regressions.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Nina Brooks · QA lead

## 1) What qualifies as a unit test

> **4.2.1 · Nina Brooks · Verification report**
>
> Define what is in-scope for unit tests vs not (pure functions, small modules).
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write unit tests for each function that manipulates user preferences. These tests should isolate the function's behavior and ensure it produces the expected output given specific inputs.

A unit test focuses on a single, well-defined unit of code—typically a function or a small module. Its purpose is to verify that this unit operates as intended in isolation from other parts of the system. Consider a function called `apply_contrast_mode` which takes a user's preference (high contrast or standard) and updates the display accordingly. This function would be a suitable candidate for a unit test.

Before writing a unit test, ensure you have a clear understanding of the function's inputs and expected outputs. For `apply_contrast_mode`, inputs could include "high contrast" or "standard", while the output might involve modifying variables controlling display settings. Document these inputs and outputs clearly in the function's docstring.

To write a unit test for `apply_contrast_mode`, you would create a separate test function that calls `apply_contrast_mode` with specific input values. The test function should then assert that the output matches the expected result. For example, calling `apply_contrast_mode("high contrast")` should modify display settings to reflect high contrast mode.

Imagine a scenario where a user selects "high contrast" on a shared tablet. Upon returning later, they expect the display to remain in high contrast mode. A unit test for `apply_contrast_mode` could simulate this scenario by calling the function with "high contrast" and then verifying that the relevant display settings are indeed updated accordingly.

If a test fails, carefully analyze the error message and the test code itself. The failure might indicate a bug in the `apply_contrast_mode` function or an issue with the test setup. Debugging tools can help pinpoint the source of the problem. Once identified, correct the issue and re-run the tests to ensure they now pass.

Evidence for successful unit tests is stored in the private GitHub repository. Each pull request includes a suite of automated tests that run against the modified code. If all tests pass, the change is considered stable and ready for integration into the main codebase.

Consider a function named `calculate_total_price` which takes a list of items with their respective prices and calculates the total cost. This function could be tested with various inputs, such as a list containing only one item, multiple items with different prices, or an empty list. A unit test for this function might check if it correctly handles each of these scenarios. For example, a test case could provide a list with two items priced at $10 and $20, expecting the function to return $30 as the total price.

Now imagine a scenario where `calculate_total_price` incorrectly sums the prices when dealing with negative values. The symptom would be an incorrect total price calculation when the input list contains items with negative prices. Before fixing this defect, running a test case with a list containing an item priced at -$5 alongside other positive-priced items would result in an unexpected and incorrect total price. The evidence of this defect would be a discrepancy between the expected output (based on correct summation) and the actual output produced by the function.

After resolving the issue, the same test case should now return the expected result, demonstrating that the `calculate_total_price` function accurately handles negative values during summation. A boundary case a reviewer might miss is testing with zero-priced items. A thorough unit test suite would include cases where items have a price of $0 to ensure that the function correctly accounts for these scenarios and doesn't produce unexpected results.

## 2) Component test definition (UI)

> **4.2.2 · Nina Brooks · Verification report**
>
> Define what component tests cover and where they sit between unit and e2e.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write component tests for UI elements in isolation before integrating them into larger views. These tests focus on the behavior of individual components, ensuring they function correctly without relying on other parts of the application. Think of a component test as verifying that a single gear works properly before assembling it into a complex machine.

Component tests bridge the gap between unit tests and end-to-end (E2E) tests. Unit tests examine tiny pieces of code in isolation, while E2E tests simulate user interactions across the entire application. Component tests provide a middle ground, validating that individual UI elements respond correctly to inputs and produce expected outputs within their specific context.

To write component tests for UI elements, you need access to the component's source code and a testing framework that allows mocking dependencies and simulating user events. Assume your team uses React and Jest for this purpose. You would import the component into your test file, render it in a controlled environment, and then trigger events like clicks or form submissions.

Consider a scenario where you have a "Save Draft" button within a trail guide editor. A component test for this button would involve rendering the button, simulating a click event, and verifying that the expected action occurs – perhaps saving a draft version of the trail guide to the database. You can use assertions provided by Jest to confirm that the correct data is saved or that a success message is displayed.

If your component test fails, carefully analyze the error messages and logs. The framework might indicate an unexpected input, a missing dependency, or a mismatch between the expected and actual output. Adjust your test code based on the feedback and re-run the test. If the issue persists, consult with other developers or refer to the documentation for guidance.

Evidence of successful component testing can be found in the form of passing test reports generated by Jest. These reports detail each test case executed, its status (passed or failed), and any relevant error messages. Furthermore, code reviews conducted on pull requests containing UI changes allow for peer feedback and validation of test coverage.

Imagine a scenario where a trail guide editor includes a "Share Link" button that generates a unique URL for sharing the guide. A component test for this button should simulate a click event, verify that a new URL is generated, and ensure it's displayed correctly. A developer might initially write a test that only checks if a URL is present without considering potential errors in its construction.

During testing, an unexpected symptom arises — clicking the "Share Link" button doesn't produce a valid URL. The generated string contains invalid characters or lacks essential components. Examining the test code reveals that it only asserts the existence of a URL but doesn't validate its format. This oversight allows for potential defects to slip through unnoticed.

Adding a validation step to the component test, like ensuring the URL adheres to a specific pattern or checking if it resolves successfully, prevents such issues. Before recovery, the evidence would be a failing test case with an assertion error indicating an invalid URL format. After implementing the validation step, the test passes, confirming that the generated URL is now correctly formatted. A reviewer might miss the boundary case where the share link generation fails due to insufficient permissions or database errors. Addressing this requires additional tests that simulate these scenarios and handle potential exceptions gracefully.

## 3) Test naming conventions

> **4.2.3 · Nina Brooks · Verification report**
>
> Define naming patterns that communicate behavior and scope.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write unit tests with names that clearly describe the tested behavior. Each test should focus on a single, well-defined aspect of the code.

Test names should be concise and informative. Use verbs to indicate the action being tested, followed by the object or context of the action. For example, `calculate_total_price` or `validate_user_input`. Avoid using generic terms like `test`, `function`, or `method`.

A well-named test should immediately convey its purpose when read. This makes it easier for developers to understand the test's intent and identify potential issues. It also helps with test discovery and organization. Consider a hypothetical scenario where a research team archives a collection of digital artifacts. Later, they need to restore a specific item from the archive.

The testing process for this restoration functionality should include unit tests that verify individual components responsible for retrieving and validating the restored artifact. A test named `retrieve_artifact_by_id` clearly describes its purpose — retrieving an artifact based on its unique identifier.

If a test fails, examine the error message and the test's input and expected output. Compare the actual result with the expected outcome to pinpoint the issue. For example, if `validate_user_input` fails, check if the input data meets the defined criteria. If necessary, adjust the test case or the code under test to resolve the discrepancy.

To verify that a colleague understands the naming convention, ask them to suggest names for hypothetical unit tests based on specific code snippets. Review their suggestions and provide feedback on clarity, conciseness, and adherence to the established pattern.

The evidence of this process is tracked in private GitHub issues and reviewed pull requests. Each issue should contain a clear description of the test case, its expected outcome, and any relevant logs or error messages. The pull request should include the proposed changes to the code and tests, along with a rationale for the modifications. This documentation allows for transparent review and collaboration among team members.

Consider a function named `calculate_discount` that determines a discount amount based on an order's total price and customer loyalty tier. A test naming convention violation occurs when a test is named `test_discount_calculation`. This name is vague and doesn't clearly specify the tested behavior or input context.

A developer reports a defect where discounts are not applied correctly for customers in the "Gold" loyalty tier. Debugging reveals that the `calculate_discount` function incorrectly handles the discount calculation for Gold tier customers. The evidence before recovery shows inconsistent discount amounts for Gold tier orders, with some receiving no discount at all while others receive an incorrect amount.

After fixing the bug and renaming the test to `calculate_discount_for_gold_tier`, a colleague reviewing the change might miss a boundary case — calculating discounts for orders with a total price of zero. A more robust test name like `calculate_discount_for_zero_price_orders` would explicitly address this edge case, ensuring thorough test coverage and preventing regressions in the future.

## 4) Test structure conventions

> **4.2.4 · Nina Brooks · Verification report**
>
> Define Arrange/Act/Assert or Given/When/Then structure and why consistency matters.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write unit tests using the Arrange/Act/Assert (AAA) structure. This structure clearly defines the setup, execution, and verification of each test case.

Arrange sets up the necessary objects and data required for the test. Act executes the code under test with the arranged inputs. Assert verifies that the output or state after the code execution matches the expected outcome.

Using a consistent structure like AAA makes tests easier to read, understand, and maintain. It also helps in identifying the cause of failures quickly as each step is clearly defined. For example, when testing a function that calculates the sum of two numbers, Arrange would set up two variables with specific values. Act would call the function with these variables as input. Assert would verify that the returned value from the function equals the expected sum.

Consider a hypothetical scenario where a conference organizer exports a schedule for an accessible mobile view. A unit test might focus on verifying that dates in the exported schedule are formatted correctly for mobile display. Arrange would set up a sample schedule with specific date values. Act would call the function responsible for formatting dates for mobile display, passing the sample schedule as input. Assert would verify that the formatted dates match the expected mobile-friendly format.

If a test fails, analyze the "Assert" step first. Check if the expected outcome matches the actual result. If discrepancies exist, review the "Act" step to ensure the function was called correctly with the arranged inputs. Finally, revisit the "Arrange" step to confirm that the setup is accurate and meets the test's requirements.

To recover from a failed test, identify the source of the failure based on the error message or log output. Debug the code snippet responsible for the failure by stepping through it line by line using a debugger. Fix the identified issue and re-run the test. If the test still fails, repeat the debugging process until the test passes successfully.

A colleague can inspect the unit test file, which contains the AAA structure clearly defined within each test case. They can also review the log output generated during test execution to identify any errors or discrepancies. This allows for transparent collaboration and understanding of the testing process.

Consider a function that calculates the total price of an order, including discounts. A unit test for this function could use the AAA structure as follows — Arrange — Set up sample order items with different prices and discount percentages. Act — Call the calculate_total_price function with the arranged order items. Assert — Verify that the returned total price matches the expected value, taking into account all discounts applied.

A colleague might observe a defect where the function incorrectly calculates the total price for orders with multiple discounts. The symptom is an inaccurate final price displayed to the user. Examining the test suite reveals a missing boundary case — an order with multiple discounts of different types (e.g., percentage-based and fixed amount). The "Arrange" step might only set up scenarios with single discount types, failing to cover the complex interaction between multiple discounts.

After identifying this gap, the colleague modifies the Arrange step to include a test case with multiple discount types. The Act and Assert steps remain unchanged. This new test case reveals that the function incorrectly applies the discounts when they overlap. The evidence before recovery is a failed assertion in the newly added test case, indicating an incorrect calculation for the order with multiple discounts. After fixing the issue in the function logic, the colleague re-runs the tests, and the assertion passes successfully, confirming the recovery.

## 5) Deterministic fixtures

> **4.2.5 · Nina Brooks · Verification report**
>
> Define fixture strategy to avoid time/network randomness.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write unit tests that use deterministic fixtures to avoid randomness in time and network operations.

Deterministic fixtures ensure your tests produce consistent results each time they run. This is crucial because unpredictable factors like timestamps or network latency can lead to flaky tests, where a test passes one run and fails the next for reasons unrelated to the code under test.

Before writing deterministic unit tests, you need to understand how randomness might affect your code. Analyze functions that rely on time-based operations (like timestamps) or network requests. Identify any variables or data structures that could be influenced by these random factors.

To create deterministic fixtures, mock out any external dependencies like time sources and network interfaces. Use libraries designed for mocking to replace these real-world components with controlled versions. For example, if your code uses a library to fetch data from an API, you can use a mocking library to return predefined responses instead of making actual network calls.

Consider this scenario — Your unit test checks a function that calculates the time difference between two events. Without deterministic fixtures, the test might fail because the system clock varies slightly each run. To fix this, mock the `datetime` module and set a fixed timestamp for both events within your test fixture. This ensures a consistent input and predictable output, regardless of the actual system time.

If a test fails unexpectedly despite using deterministic fixtures, carefully review the test code and the mocked dependencies. Double-check that you have correctly mocked all relevant external factors. Ensure that the mock responses accurately reflect the expected behavior for your test case. If the issue persists, analyze the logs and stack traces to pinpoint the exact location of the failure.

A colleague reviewing your work can inspect the unit tests themselves, looking for clear descriptions of the fixture setup and assertions. They can also examine the mocked dependencies to verify their implementation and ensure they align with the expected behavior.

Imagine a function that sends an email notification using a third-party service. The test for this function relies on checking if the notification is successfully sent. However, due to network fluctuations, the test might sometimes fail even though the function itself works correctly. This could lead to wasted time debugging and confusion about the root cause of the issue.

To address this, we can use deterministic fixtures to mock the email service. Before implementing the fix, the test would likely exhibit symptoms like intermittent failures, with no clear pattern or reason for the inconsistency. The logs might show successful function calls but indicate an error from the email service. After applying the deterministic fixture, the test consistently passes regardless of network conditions. The logs will now reflect a successful call to the mocked email service, confirming that the function itself is working as expected.

A boundary case a reviewer might miss is the scenario where the email service returns an unexpected error code. While mocking the service can handle most common cases, it's important to ensure that the fixture also handles unusual responses from the external API. This could involve adding specific assertions within the test to check for these edge cases and ensuring the function gracefully handles them. The reviewer should look for tests that cover a range of potential error codes returned by the mocked service to ensure comprehensive coverage.

## 6) Mocking guidelines

> **4.2.6 · Nina Brooks · Verification report**
>
> Define what to mock vs what to keep real; avoid over-mocking.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write unit tests that focus on the behavior of individual functions or methods. These tests should be isolated and independent, meaning they don't rely on external systems or data sources.

To achieve this isolation, you often need to mock dependencies. A dependency is anything your function relies on but isn't directly part of its core logic. This could include databases, APIs, file systems, or even other functions within your codebase. Mocking replaces these dependencies with controlled stand-ins that behave predictably.

Decide what to mock based on the specific needs of your test. A good rule of thumb is to mock anything that introduces complexity or variability into your function's behavior. For example, if your function interacts with a database to retrieve data, you might mock the database connection to ensure the focus remains solely on the function's logic for processing the retrieved data.

Conversely, avoid over-mocking by keeping real dependencies where appropriate. If a function relies on a complex external service that is crucial to its functionality, mocking it entirely might not accurately reflect its behavior in production. In such cases, consider using test harnesses or stubs that simulate the essential interactions without fully replacing the external service.

Let's illustrate this with an example. Imagine you have a function called `calculate_discount` that takes a product price and a discount percentage as input and returns the discounted price. This function might rely on a database to fetch the current tax rate, which could vary depending on the product category. In this scenario, you would mock the database interaction to isolate the `calculate_discount` function's logic.

You could create a mock database object that always returns a fixed tax rate for testing purposes. This way, your test can focus solely on verifying that the `calculate_discount` function correctly applies the provided discount percentage to the product price, regardless of the actual tax rate. The expected outcome would be a discounted price calculated accurately based on the input parameters.

If the test fails, it could indicate an issue with the `calculate_discount` function's implementation or a mismatch between the mocked data and the function's expectations. To recover, you would need to debug the function's code or adjust the mock database object to provide more accurate data. Evidence for this process can be found in the unit test code itself, which clearly defines the inputs, expected outputs, and any assertions used to verify the function's behavior.

Consider a function called `send_email` responsible for sending notifications to users. This function relies on an external email service API to actually send the emails. During development, you notice that the `send_email` function consistently fails when attempting to send emails with large attachments. The error messages indicate that the email service API is rejecting these requests due to size limits.

You suspect that the issue lies within the `send_email` function's logic for handling file uploads and attachment sizes. To isolate this problem, you decide to mock the email service API using a library that allows you to define specific responses based on different input parameters. In your mock implementation, you configure it to always accept emails regardless of their size. This way, you can focus solely on testing the `send_email` function's behavior without being hindered by the limitations of the real email service API.

Running your unit tests with this mocked API reveals that the `send_email` function correctly handles large attachments when they are passed as input parameters. The test cases now pass successfully, indicating that the issue was indeed related to the interaction with the external API and not a flaw within the `send_email` function itself. A reviewer might miss the boundary case where an attachment size is slightly larger than the email service API's limit but smaller than what triggers an explicit error message. This could lead to false confidence in the test results, as the function might still fail unexpectedly in production.

## 7) Time and randomness control

> **4.2.7 · Nina Brooks · Verification report**
>
> Define how to freeze time, seed randomness, and avoid flaky tests.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write unit tests that freeze time to ensure consistent behavior when your code interacts with time-sensitive operations. This prevents unexpected results due to variations in system clock or real-time events.

Assume a meeting planner application needs to adjust meeting times across different time zones. The application relies on the current time for calculations and scheduling. A unit test should isolate this functionality by freezing time at a specific point, allowing you to verify the expected outcome without interference from external factors.

To achieve this, use a mocking library to replace the system clock with a controlled environment. Define a fixed timestamp within your test setup and ensure all time-dependent functions in your code utilize this mocked clock instead of the real system time. This isolates the behavior of your time-handling logic, ensuring predictable results regardless of the actual system time.

Consider a scenario where your application needs to calculate meeting duration based on start and end times across different time zones. By freezing time at a specific point, you can input consistent start and end times for each zone and verify that the calculated duration aligns with your expectations. For example, if the start time is 10:00 AM in UTC and the end time is 11:00 AM UTC, the duration should be one hour regardless of the target time zone.

If a test fails due to unexpected time-related behavior, first review the mocked clock implementation to ensure it's correctly configured to freeze time at the desired point. Then, examine your code to identify any potential issues with how it interacts with the mocked clock. If necessary, debug your code step-by-step under controlled conditions to pinpoint the source of the discrepancy.

A colleague can verify this by inspecting the test code and its assertions. They should see clear instructions on how time is frozen and how the mocked clock is used within the unit test. The test should also include specific inputs and expected outputs, allowing for a direct comparison between actual results and desired behavior.

Randomness can introduce flakiness in tests, leading to unpredictable pass/fail outcomes. To mitigate this risk, seed your random number generators before each test run. This ensures that the same sequence of "random" numbers is generated consistently across multiple executions, promoting reliable test results.

Before implementing a unit test involving randomness, ensure you have a clear understanding of how randomness is used within your code. Identify any functions or libraries that rely on random number generation and determine the specific points where these are called. Understand the potential impact of randomness on your test case and define the expected behavior under different scenarios.

Seed your random number generators using a deterministic value, such as a timestamp or a unique identifier for each test run. This ensures that the same sequence of "random" numbers is generated every time the test is executed. Utilize libraries or frameworks that provide built-in mechanisms for seeding random number generators to simplify this process.

Consider a unit test verifying the functionality of a game where characters have randomly assigned attributes. By seeding the random number generator, you can ensure that each test run produces the same set of attribute values for the characters. This allows for consistent and reproducible test results, making it easier to identify bugs or unexpected behavior.

If a test fails due to inconsistent randomness, review your code to ensure that all random number generators are properly seeded before each test execution. Verify that the seeding mechanism is deterministic and produces unique values for each run. If necessary, adjust your test setup to handle potential variations in random number generation more effectively.

A colleague can verify this by examining the test code and observing how randomness is handled. They should see clear instructions on how the random number generator is seeded before each test execution. The test should also include specific inputs and expected outputs, allowing for a comparison between actual results and desired behavior across multiple runs with consistent seeding.

## 8) Error-path testing

> **4.2.8 · Nina Brooks · Verification report**
>
> Define required coverage of error states and invalid inputs.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write unit tests that cover all possible error states your function might encounter. This includes invalid input types, unexpected data formats, and network failures. A field worker records a measurement when the device loses connectivity. Assume this scenario involves sending the measurement data to a server.

Before writing any tests, carefully analyze the function's code. Identify every point where an error could occur. Consider potential causes — incorrect user input, missing data fields, or issues connecting to the server. For each potential error, define the expected behavior of the function. Should it return an error message? Log the issue? Attempt a retry?

Start by writing tests for common error scenarios. For example, test what happens when the user enters an invalid data type for the measurement (e.g., text instead of a number). Then, test cases where essential data fields are missing from the input. Finally, write tests that simulate network failures and check how the function handles these situations.

Let's consider a specific example — if the function expects a numerical value for "temperature" but receives "hello world" as input, the test should verify that the function correctly identifies this as an error and returns an appropriate error message. The expected outcome is a clear error message indicating that the "temperature" field must be a number.

If a test fails, carefully analyze the error message and the code's execution path. The failure might indicate a logic flaw in your code or a missing error handling mechanism. If the problem stems from network connectivity, ensure you have implemented appropriate retry mechanisms or fallback options within the function.

Document each test case with clear input values, expected outcomes, and any relevant details about the scenario being tested. For example, "Test Case — Invalid Temperature Input - Input — 'hello world' - Expected Outcome — Error message stating 'Temperature must be a number'." This documentation allows other developers to understand the purpose of each test and verify its correctness. All evidence should be accessible through the private GitHub issue and reviewed pull request for that unit.

Consider a scenario where the function processes user data, including their name and email address. A user enters an invalid email format (e.g., "johndoe"). The system should detect this error and return a clear message indicating that the email address is not valid. A test case should verify this behavior by providing an invalid email as input and checking if the function returns an appropriate error message.

Before fixing the defect, the symptom was that the system accepted the invalid email address without any indication of an error. The user could proceed through the registration process with a faulty email, leading to potential issues later on. Examining the code revealed that the validation logic for email addresses was missing. A simple regular expression could have been used to check if the input string followed a valid email format. This oversight allowed invalid emails to slip through unnoticed.

After implementing the fix, the test case now successfully identifies the error. The function correctly returns an error message stating "Invalid email address" when provided with an incorrect format. A boundary case that a reviewer might miss is an extremely long email address. While most email clients have limits on the length of addresses, it's important to ensure that the validation logic can handle very long inputs without failing or producing unexpected results. A test case should include an unusually long valid email address to verify that the system can process it correctly.

## 9) Boundary and edge-case coverage

> **4.2.9 · Nina Brooks · Verification report**
>
> Define how to choose edge cases that are likely to break.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write unit tests that cover the boundary conditions and edge cases of your code. These tests ensure your software functions correctly in all expected scenarios, preventing regressions when changes are made.

Boundary conditions refer to the limits of input values. For instance, if a function expects an integer between 1 and 10, boundary conditions include testing with values of 1, 10, and potentially negative or very large numbers. Edge cases are unusual or unexpected inputs that could cause your code to malfunction. Examples include empty strings, null values, or invalid data formats.

To choose relevant edge cases, consider potential user errors, system limitations, or unexpected input sources. Analyze the function's purpose and identify inputs that might lead to unexpected behavior. For example, if a function processes text, test with empty strings, special characters, or very long strings.

Let's illustrate this with a hypothetical scenario — imagine a function that calculates the total price of items in a shopping cart. A boundary condition would be testing with an input of zero items (the minimum number). An edge case could be adding an item with a negative price, which is unlikely but needs to be handled gracefully.

If your test fails, analyze the error message and debug your code. Review the input values used in the failed test and ensure they are correctly handled by your function. If necessary, modify your function's logic to handle the specific edge case causing the failure.

Document each test case with a clear description of the input, expected output, and any assumptions made. This documentation helps other developers understand the purpose and functionality of the tests. For example, a test case for our shopping cart function might be titled "Calculate total price with zero items" and describe the input (an empty array of items) and the expected output (a total price of zero).

Consider a function that validates user input for an email address. A seemingly straightforward requirement, but it can quickly become complex when considering boundary and edge cases. One scenario involves testing the maximum length of an allowed email address. The function might assume a limit of 255 characters, which is common practice. However, without explicitly testing this boundary case, unexpected behavior could arise if a user enters an email address slightly longer than 255 characters.

The symptom of this defect would be a failure to validate the email address, potentially displaying an error message or preventing the user from proceeding. Examining the code before recovery might reveal a simple length check without considering potential character encoding variations or special symbols that could inflate the apparent length. The evidence after recovery would show the addition of specific tests for maximum length scenarios, including edge cases with various character sets and encodings.

A boundary case that a reviewer might miss is testing the minimum length allowed for an email address. While most systems have a minimum length requirement to ensure a meaningful email address, it's often overlooked during testing. A user could enter an email address like "a" or "user", which technically adheres to the format but lacks substance. Testing this boundary case ensures that the validation function handles these minimal inputs appropriately, preventing potential issues down the line.

## 10) Test data builders

> **4.2.10 · Nina Brooks · Verification report**
>
> Define patterns for building test objects consistently.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write consistent test data objects using predefined builders. These builders generate specific inputs based on defined scenarios. This ensures that tests are reproducible and isolate the behavior under test.

Test data builders simplify the process of creating complex test objects with diverse states. Instead of manually constructing each object, builders encapsulate logic for generating valid and meaningful data instances. For example, when testing a catalog editor, you might use a builder to create a product list containing duplicates. This builder would generate lists with varying numbers of products, some with duplicate codes, and others without.

To define a test data builder, identify the key attributes of your objects and the scenarios you want to test. Then, write code that generates instances based on these attributes and scenarios. For instance, for a product object, attributes might include name, code, price, and category. Scenarios could involve valid products, invalid products (e.g., missing code), or products with duplicates.

Consider a scenario where you're testing the behavior of a catalog editor when it encounters duplicate product codes. A test data builder for this scenario could generate lists containing a varying number of products, some with identical codes and others unique. The builder would ensure that each list adheres to predefined rules, such as consistent formatting and valid code lengths.

For example, the builder might generate a list like this — ['Product A', 'Product B', 'Product C', 'Product A'], where 'Product A' appears twice. This list represents a scenario where the editor encounters a duplicate product code. The expected outcome of this test would be that the editor flags the duplicate and prevents it from being added to the catalog.

If a test fails due to unexpected behavior, analyze the generated data to identify potential issues. Verify that the builder produced the intended input based on the defined scenarios. If discrepancies exist, refine the builder logic to ensure accurate data generation. Review the test case and adjust its assertions accordingly.

Evidence for successful implementation can be found in the private GitHub issue tracking this topic. The issue contains a description of the test data builder approach, code examples demonstrating its usage, and test cases showcasing successful execution.

Consider a scenario where you're testing a function that calculates discounts based on customer loyalty levels. A test data builder for this scenario could generate objects representing customers with different loyalty tiers (e.g., bronze, silver, gold) and corresponding discount percentages. The builder would ensure that each customer object has valid attributes like name, tier, and purchase amount.

During testing, a defect emerged where the discount calculation was incorrect for gold-tier customers. Upon investigation, it was discovered that the test data builder was inadvertently assigning a discount percentage of 0 to all gold-tier customers instead of the expected 15%. This discrepancy led to failed tests and inaccurate results. The evidence before recovery included logs showing the incorrect discount values being applied and failing assertions in the test cases.

After identifying the issue, the test data builder was updated to correctly assign a 15% discount to gold-tier customers. The revised builder logic was thoroughly tested, and the affected test cases were re-run. The evidence after recovery included successful test executions with accurate discount calculations for all customer tiers. A boundary case that a reviewer might miss is testing for edge scenarios like zero purchase amounts or negative loyalty tiers. These cases should be explicitly addressed in the test data builder to ensure comprehensive coverage.

## 11) Snapshot tests policy

> **4.2.11 · Nina Brooks · Verification report**
>
> Define when snapshot tests are allowed and how to keep them meaningful.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write unit tests that verify the expected output of your code. These tests should be isolated and focus on a single function or component. Before writing a snapshot test, ensure you have solid unit tests covering the core functionality. Snapshot tests are a valuable tool when dealing with complex outputs, like HTML rendered by a template engine, where direct assertion of every element is impractical.

Snapshot tests capture a "golden" example of expected output and compare it to future runs. This allows for quick detection of regressions, even if the underlying code logic remains unchanged. However, snapshot tests can become brittle if not managed carefully. Any change in the input data or the system's internal state could trigger a false positive. Therefore, use them sparingly and only when other testing approaches are insufficient.

When deciding to use a snapshot test, consider its purpose. Is it capturing a complex visual output that is difficult to assert directly? Or is it testing a specific behavior that can be better verified with traditional unit tests? If you choose to use a snapshot test, ensure the input data is well-defined and consistent across runs. Treat the snapshot as a contract – any deviation from it should be carefully reviewed and potentially addressed through code changes.

Imagine a scenario where you're building a system that generates invoices. A function might render an invoice as HTML, including dynamic elements like product names and prices. While unit tests can verify individual calculations, a snapshot test could capture the entire rendered invoice structure. This ensures consistency in the invoice layout and prevents regressions caused by subtle changes in the template engine or data structures.

A failure in a snapshot test indicates a discrepancy between the captured "golden" output and the current output. Analyze the difference carefully. Is it due to a change in the input data, an update to the system's logic, or a bug in the rendering process? If the change is intentional, update the snapshot accordingly. If it's unintentional, investigate and fix the underlying issue.

A colleague reviewing your work can inspect the snapshot test code, including the captured output and the comparison logic. They can also examine the input data used to generate the output. By analyzing these artifacts, they can understand the purpose of the snapshot test, assess its validity, and identify potential issues. Remember, clear documentation and version control are crucial for maintaining the integrity of snapshot tests over time.

## 12) Assertion quality rules

> **4.2.12 · Nina Brooks · Verification report**
>
> Define how to assert behavior without being overly brittle.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write unit tests to verify how your code handles user preferences. Assume the system stores user settings like contrast mode in a database. Each user has a unique ID and can choose between standard and high-contrast views.

A well-written test asserts expected behavior without being overly specific to implementation details. This makes tests more robust against future changes. For example, instead of asserting that a specific function sets a particular database value directly, assert that the function correctly updates the user's preference in the database.

To write effective assertions, focus on the "what" rather than the "how". Describe the desired outcome without dictating the internal mechanisms used to achieve it. This approach allows for flexibility in implementation while maintaining test coverage.

Consider a scenario where a user selects high contrast mode and returns to the application later on a shared tablet. The test should verify that the system correctly loads the user's preferred view setting. Input — User ID, previously selected high-contrast mode. Expected outcome — The application displays content in high-contrast mode for the specified user.

A potential failure could occur if the database fails to load the user's preference or if there is a mismatch between the stored setting and the displayed view. In this case, the test should fail and provide clear information about the discrepancy. This allows developers to investigate and resolve the issue promptly.

Evidence for successful testing includes logs indicating successful database interaction, screenshots demonstrating the correct display of content in high-contrast mode, and error messages if any failures occur during the test execution. These artifacts provide concrete evidence of the test's outcome and facilitate debugging efforts.

Imagine a function that calculates the total price of an order, including applicable discounts. A poorly written assertion might check if the calculated price equals a specific hardcoded value. This approach is brittle because any change in the discount logic or product prices would necessitate updating the assertion, increasing maintenance overhead and risk of regressions.

A better approach is to assert that the calculated price accurately reflects the applied discounts based on the order details. For instance, instead of asserting "total_price equals 150", the test could assert "total_price equals (item_price * quantity) - discount". This focuses on the relationship between input parameters and output rather than a specific numerical value, making it more resilient to changes in implementation details.

Consider a scenario where a customer receives a 20% discount on an order with two items priced at $50 each. A poorly written test might fail if the final price calculation includes shipping costs or taxes, even though the core discount logic is functioning correctly. A well-written assertion would isolate the discount calculation and verify it independently of other factors like shipping or taxes. This prevents false failures due to external influences and ensures that the focus remains on the specific behavior under test. Reviewers should pay attention to boundary cases, such as orders with zero items or negative prices, to ensure comprehensive test coverage.

## 13) Refactor-safe tests

> **4.2.13 · Nina Brooks · Verification report**
>
> Define how to write tests that survive refactors without hiding regressions.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write tests that focus on the public interface of your code, not its internal workings. Refactor-safe tests describe what a function should do, not how it does it. If you change the implementation details, as long as the public behavior remains the same, your tests will still pass.

Assume a trail guide creates a route with steps like "Start at marker A," "Climb to peak B," and "Descend to marker C." A colleague asks for a preview of this route. Your test should verify that the route leads from A to C, regardless of how the guide chooses to describe the climb to B.

Before writing tests, understand the public interface of your code unit or component. Identify the inputs it accepts and the outputs it produces. These are the points of interaction your tests will focus on. For example, if a function takes two numbers as input and returns their sum, your test should verify that this behavior holds true for various input combinations.

To write a refactor-safe test, describe the expected outcome based on the inputs. Don't rely on specific implementation details or variable names. Use descriptive test names that clearly state the intended behavior. For our trail guide example, a test could be named "Route from A to C" and verify that following the steps leads to marker C.

Let's say your function calculates the area of a rectangle. A refactor-safe test might look like this — "Given length 5 and width 3, calculateArea returns 15." If you later change how the area is calculated internally, as long as the output remains 15 for the given inputs, the test will still pass.

If a test fails after a refactor, investigate the cause. Did your changes inadvertently alter the public behavior of the code? Review the test case and identify the discrepancy between the expected and actual outcome. If the test is failing due to an unexpected change in behavior, it might indicate a need to revise the function's interface or documentation. Once you understand the issue, address it by adjusting the code or the test accordingly.

A colleague can inspect the test cases in your private GitHub repository. They can see the specific inputs used and the expected outcomes. By comparing these with the actual results after a refactor, they can assess the impact of the changes on the functionality. If evidence is missing, it means the tests were not comprehensive enough to cover all potential scenarios or that the refactoring was not thoroughly reviewed against existing tests.

## 14) Performance of test suite

> **4.2.14 · Nina Brooks · Verification report**
>
> Define how to keep unit tests fast and how to split slow tests.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write unit tests that execute quickly. A slow test suite slows down development and makes it harder to find issues. Tests should run in under a second each. If a test takes longer than this, split it into smaller, more focused tests.

To ensure your tests are fast, profile them regularly. Use profiling tools to identify bottlenecks and areas for improvement. Refactor slow code within tests and consider breaking down complex logic into multiple, smaller tests.

Always measure the execution time of each test after refactoring. If a test remains slow, investigate further. Analyze the call stack and identify any unnecessary operations or dependencies that contribute to the slowdown.

Imagine you have a unit test that simulates archiving and restoring a large collection of data. This test takes several minutes to complete because it involves reading and writing many files. Split this test into smaller tests — one for archiving, another for restoring, and possibly additional tests for specific data types or operations within the process.

A plausible failure scenario is a test that relies on an external service becoming unavailable during execution. This can cause the test to hang indefinitely. To recover from this, implement retries with exponential backoff. If the service remains unavailable after several attempts, log the failure and consider skipping the test in this case.

Evidence of test performance can be found by reviewing the test suite's execution logs. These logs should record the time taken for each test to complete. Additionally, code comments within the tests can document any profiling results or optimizations made to improve performance.

Consider a unit test that calculates the price of an order, factoring in discounts and shipping costs. Initially, this test takes 5 seconds to complete due to a complex calculation involving nested loops and multiple API calls. After profiling, it's discovered that most time is spent on redundant calculations within the loop. Refactoring the code to store intermediate results significantly reduces the execution time to under 1 second.

Before refactoring, the test logs showed an average execution time of 5 seconds with occasional spikes up to 7 seconds, indicating performance inconsistencies. After refactoring, the logs consistently report execution times below 1 second, demonstrating a significant improvement in performance. Furthermore, the code comments now include details about the profiling results and the optimization strategy implemented.

A boundary case a reviewer might miss is testing the scenario where the order contains numerous items with complex discounts. This could potentially trigger the original performance bottleneck again if the refactoring didn't fully address edge cases involving large datasets. To catch this, add a specific test case that simulates a large order with multiple discounted items and monitor its execution time closely.

## 15) Coverage measurement (optional)

> **4.2.15 · Nina Brooks · Verification report**
>
> Define how to measure coverage and what to do with results.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write unit tests for every function in your codebase that modifies state or interacts with external systems. Each test should have a clear name describing its purpose and focus on testing a single behavior.

A unit test's input defines the scenario you want to test, while its expected output is the desired result after executing the function. For example, if you have a function `calculateTotalCost` that takes an item price and quantity as input and returns the total cost, your unit test would define specific prices and quantities and expect the function to return the correct calculated cost.

Consider a hypothetical scenario where a conference organizer needs to export a schedule for an accessible mobile view. The `generateAccessibleSchedule` function might take event data and accessibility requirements as input, producing an XML file suitable for mobile rendering. A unit test could define sample event data with varying accessibility needs and expect the function to generate a valid XML file adhering to accessibility guidelines.

To measure code coverage, use a tool like JaCoCo that analyzes your source code and identifies which lines are executed during your test runs. Aim for high code coverage, typically above 80%, to ensure most parts of your codebase are tested. However, remember that coverage alone doesn't guarantee quality. tests should also be comprehensive and cover various edge cases.

If your code coverage analysis reveals gaps, prioritize writing new tests for the uncovered areas. Focus on critical functions and logic paths that haven't been thoroughly tested. Analyze the reasons behind low coverage in specific sections of your code. It might indicate complex logic requiring additional test scenarios or potential design flaws needing refactoring.

A colleague reviewing your work can inspect the unit tests themselves, the generated XML output files from the `generateAccessibleSchedule` function, and the code coverage report provided by JaCoCo. These artifacts provide concrete evidence of your testing efforts and the effectiveness of your unit tests in covering critical functionalities.

Let's say your `calculateTotalCost` function has two scenarios — calculating the cost of a single item and applying a discount for multiple items. Initial tests cover both scenarios, achieving good overall code coverage. However, during a later review, a colleague discovers that the discount logic only applies to whole numbers of items.

If you examine the code coverage report before this discovery, you'll likely see high coverage for both single-item and multi-item calculations. This is because your tests covered these common use cases. However, the report might miss the boundary case where a user orders 2.5 items. The `calculateTotalCost` function would incorrectly calculate the cost without applying the discount in this scenario, leading to an inaccurate final bill.

After fixing the issue, your code now correctly handles fractional item quantities and applies the discount accordingly. Your updated coverage report will now show increased coverage for boundary cases involving non-whole numbers. This demonstrates that your test suite has evolved to catch previously missed scenarios, ensuring a more robust implementation. A reviewer might miss this boundary case if they solely focus on typical input values and don't consider edge scenarios like fractional quantities or unusual combinations of inputs.

## 16) Test failure triage

> **4.2.16 · Nina Brooks · Verification report**
>
> Define how to interpret failures and identify likely causes.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a unit or component test fails, immediately report it as a private GitHub issue. Attach the failing test output and any relevant logs. Describe the expected behavior and the observed outcome clearly.

Before investigating a failure, ensure you have the necessary context. Review the code changes associated with the failed test. Understand the purpose of the test and the functionality it verifies. Familiarize yourself with the project's architecture and dependencies. If the test is part of a larger integration suite, check if other tests in that suite are also failing.

Start by verifying the inputs to the tested function or component. Ensure they match the expected values defined in the test case. Compare the actual input values received during execution with the intended values. Use debugging tools to inspect the state of variables and objects at various points within the code. If the inputs are incorrect, correct them and rerun the test.

Consider the potential causes of failure based on the observed output. Is the function returning an unexpected value? Are there any runtime errors or exceptions being thrown? Analyze the call stack and error messages to pinpoint the source of the issue. Examine the logs for any clues about the execution flow and potential problems encountered during runtime.

Let's illustrate with a hypothetical example. Imagine a function `calculate_discount(price, discount_percentage)` that calculates the discounted price. A failing test might report an incorrect discounted price. By inspecting the inputs (price and discount percentage) and the function's logic, you might find a calculation error or an issue with type conversion. Fixing the error and rerunning the test should yield the expected outcome.

If the failure persists after verifying inputs and analyzing potential causes, consider reaching out to your colleagues for assistance. Share the failing test output, logs, and any insights you've gathered. They might have valuable experience or perspectives that can help pinpoint the root cause. If necessary, escalate the issue to the CTO for formal decision-making. Remember to document all steps taken during the triage process in the private GitHub issue for future reference and collaboration.

Consider a unit test for a function `process_payment(amount, currency)`. The test expects to receive a payment amount in USD and return the equivalent amount in Euros based on the current exchange rate. A failing test reports that the returned value is significantly lower than expected, indicating an issue with the currency conversion logic. Examining the test output reveals that the function is consistently returning the incorrect Euro equivalent for all USD amounts.

Analyzing the code, you notice a discrepancy in how the exchange rate is being fetched and applied. The function relies on a hardcoded exchange rate value instead of dynamically retrieving the current rate from an external API. This suggests a potential bug where the hardcoded rate is outdated or incorrect. Inspecting the project's documentation confirms that currency conversion should utilize a live API for accurate results.

To recover, you update the function to fetch the latest exchange rate from the designated API before performing the conversion. After implementing this change and rerunning the test suite, all payment processing tests now pass with the expected Euro equivalents. However, a reviewer might overlook a boundary case — what happens when the input currency is not USD? The code should handle various currencies gracefully and update its logic accordingly. Ensuring that the API call supports multiple currencies and incorporating appropriate handling for different currency pairs would further strengthen the test coverage and prevent potential regressions in future development cycles.

## 17) Test maintenance rules

> **4.2.17 · Nina Brooks · Verification report**
>
> Define when to update vs delete tests and how to prevent dead tests.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Review existing unit tests before writing new code. This helps identify potential overlaps and ensures you're not duplicating testing efforts. If a test already covers the functionality you intend to add, update it instead of creating a new one.

To determine if a test needs updating, consider whether the code it targets has changed. Any modification, even minor, could affect the test's outcome. For example, if a function's input parameters are altered, the existing test might no longer accurately reflect its behavior. Analyze the change logs and commit messages to understand the scope of modifications.

If a test is outdated or no longer relevant due to code changes, it should be deleted. Dead tests clutter your testing suite and can lead to confusion during reviews. Before deleting a test, ensure there's no other existing test covering the same functionality.

Consider this scenario — you're updating a function that calculates the total price of an order. The function now includes a new parameter for shipping costs. If an existing unit test only verifies the original calculation without shipping costs, it needs to be updated to reflect the new functionality.

If a test consistently fails despite code changes, investigate the root cause. This could indicate a bug in your testing framework or an underlying issue with the code itself. Examine the error messages and logs for clues. In some cases, you might need to temporarily disable the failing test while you debug the problem.

Document all test updates and deletions in private GitHub issues linked to the relevant pull requests. This creates a clear audit trail for future reference. A colleague reviewing your work can inspect these issues to understand the rationale behind any changes made to the testing suite.

A unit test for a function that parses user input consistently failed, reporting an incorrect result even though the code hadn't changed recently. The symptom was a mismatch between the expected output and the actual output of the function when parsing a specific string containing multiple spaces. Examining the test case revealed it used a hardcoded string with spaces separated by tabs for its input.

After reviewing the code, the issue became apparent — the function relied on whitespace trimming before processing the input, which wasn't accounted for in the original test case. Updating the test to reflect this behavior by removing the extra tabs and using a string with only standard spaces resolved the failure. The evidence of the recovery was a successful test run with the updated input, now producing the expected output.

A potential boundary case a reviewer might miss is the handling of leading or trailing whitespace in the user input. While the initial fix addressed internal spacing, it didn't explicitly account for extra spaces at the beginning or end of the string. Adding a test case with both leading and trailing whitespace would ensure comprehensive coverage and prevent regressions if future code changes affect whitespace handling.

## 18) “Bug → test” policy

> **4.2.18 · Nina Brooks · Verification report**
>
> Define how every fixed bug yields a regression test when feasible.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Every bug fix must include at least one regression test. This ensures the fix works as intended and doesn't introduce new problems. Before fixing a bug, understand its root cause and how it impacts system behavior.

A "regression test" checks that existing functionality still works after changes are made. It focuses on verifying the specific behavior affected by the bug fix.

Assume an event planner application needs to change meeting times across time zones. A bug is found where changing a meeting time from New York to London incorrectly sets it to the previous day. To fix this, you'd need to understand how the time zone conversion function works and identify the error causing the incorrect result.

Once fixed, create a test case that specifically checks the time zone conversion for meetings between New York and London. The input would be a meeting scheduled in New York at a specific time. The expected outcome is the meeting time correctly converted to London time, considering the time difference. If the test fails, it indicates the fix didn't work as intended or introduced a new issue.

In this case, if the test still shows an incorrect conversion after fixing the bug, you need to review your code changes and identify the remaining error. This could involve double-checking the logic for time zone calculations or looking for unintended side effects from the fix. Once identified, correct the error and re-run the test.

All tests, including regression tests, should be documented in a private GitHub issue linked to the bug report. The issue should clearly state the purpose of the test, the expected outcome, and any actual results obtained. If evidence is missing, such as failed test runs or incorrect code snippets, this should also be noted in the issue. This allows for transparency and traceability throughout the development process.

Consider a scenario where a user reports an issue — when they try to add two events overlapping by less than 15 minutes, the system refuses to create the second event, displaying an error message stating "Events cannot overlap." However, this behavior seems inconsistent as users have reported successfully adding overlapping events in similar situations. Investigating further reveals that the error arises only when both events involve different time zones.

The evidence before recovery shows a failed test case attempting to add two overlapping events, one in New York and another in London, with a less than 15-minute overlap. The test fails, displaying the "Events cannot overlap" error message. Examining the code reveals that the time zone conversion function is not being applied correctly within the overlap check logic. This leads to an inaccurate calculation of the overlap duration, triggering the error even when events technically don't overlap after considering the time difference.

After fixing the bug, the test case now successfully adds two overlapping events in different time zones with a less than 15-minute overlap. The "Events cannot overlap" message no longer appears. However, a potential boundary case that a reviewer might miss is the scenario where one event spans across midnight and the other starts just after. The revised logic might not correctly handle this situation, leading to unexpected behavior. A test case specifically designed to cover this boundary case would ensure that the fix addresses all potential scenarios involving overlapping events across time zones.

## 19) Minimal test bar

> **4.2.19 · Nina Brooks · Verification report**
>
> Define the minimum set of tests required per feature for “done”.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Every feature needs a minimal set of tests to prove it works as expected and doesn’t break existing functionality. This “minimal test bar” ensures each new addition is reliable and prevents regressions.

Before writing any tests, understand the user story and its acceptance criteria. What does the feature do? How should it behave in different situations? Document these clearly. For example, a field worker needs to record a measurement even when the device loses connectivity. This means the recording function must work offline and sync data later.

Start by writing tests that cover the core functionality of the feature. In our example, this would be a test for the “record measurement” function, ensuring it saves the data correctly, both online and offline. Assume the system uses an SQLite database to store measurements locally. The test should verify that a new entry is added to the database when a measurement is recorded, even if there’s no network connection.

Let’s say the input is a temperature reading of 25 degrees Celsius. The expected outcome is a new database entry with the timestamp, sensor ID, and value "25". You can verify this by querying the database after recording the measurement. If the entry doesn't exist or has incorrect data, the test fails.

What if the database connection fails during the recording process? The system should handle this gracefully, perhaps displaying an error message and allowing the user to retry later. Write a test that simulates a failed database connection and checks that the error is displayed correctly and the measurement isn't lost. The test could log the error message or return a specific status code indicating a database issue.

A colleague reviewing your work can inspect the test code, the database queries used for verification, and any logs generated during the test execution. They can then assess whether the tests adequately cover the core functionality of the feature and handle potential failures appropriately.

Consider a feature allowing users to set custom notification frequencies for different events. A user reports that changing the frequency for email notifications has no effect. they continue receiving emails at the default interval. Investigating reveals that while the UI updates successfully, the backend doesn't store the new frequency setting.

Before fixing this defect, the minimal test bar would have lacked a test specifically verifying the persistence of notification settings. After implementing the fix, a new test is added to simulate changing the email notification frequency and then querying the database for the updated value. The expected outcome is that the database reflects the newly set frequency. Evidence includes the test code, the database query used to retrieve the setting, and the log output confirming the successful update.

However, a reviewer might overlook a boundary case — what happens when a user attempts to set an invalid frequency, like "zero" or "negative"? A robust minimal test bar should include a test for this scenario. It would simulate setting an invalid frequency, check if the UI displays an appropriate error message, and ensure that the database doesn't store the incorrect value. This prevents unexpected behavior and reinforces data integrity within the system.

## 20) Unit/component exit checklist

> **4.2.20 · Nina Brooks · Verification report**
>
> Define the checklist for considering unit/component coverage sufficient.
>
> **human review** · Inspect unit inputs, expected values, observed results and independent reproduction.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before moving a card to the "In Development" queue, ensure your unit/component tests meet the exit criteria outlined in this checklist. This process guarantees robust behavior and prevents regressions when integrating changes into the larger codebase.

The primary input for this checklist is the set of unit/component tests you've written for the specific functionality implemented in your code. These tests should cover all critical paths and edge cases within your unit or component. Prerequisites include a clear understanding of the unit/component's intended behavior, defined acceptance criteria, and familiarity with the testing framework used by the team.

The first step involves verifying that all core functionalities of the unit/component are covered by at least one test case. Each test should focus on a specific aspect of the functionality and clearly demonstrate its expected outcome. For instance, if your component handles user authentication, you'd have tests for successful logins, failed login attempts, password reset workflows, etc.

Next, ensure that each test case thoroughly covers both positive and negative scenarios. This means testing with valid inputs as well as invalid or unexpected inputs to identify potential vulnerabilities or unexpected behavior. For example, a test for data validation within your component should include cases where the input is valid, partially valid, and completely invalid.

If you encounter a scenario where evidence of adequate test coverage is missing, immediately halt development and address the gaps before proceeding. This could involve writing new test cases, refining existing ones, or seeking clarification from senior developers or the QA lead regarding the specific requirements for testing this unit/component.

Let's consider a hypothetical example — you're developing a component responsible for calculating discounts based on customer loyalty levels. A test case might input a customer's loyalty level and expected discount percentage, verifying that the calculated discount matches the expected value. If the test fails, it indicates a potential issue in the discount calculation logic, requiring debugging and code refinement before proceeding.

The colleague reviewing your work can inspect the unit/component tests within the private GitHub repository linked to the relevant issue. They can analyze the test cases, their inputs, expected outcomes, and the actual results generated by the tests to assess the completeness and effectiveness of the coverage.

Imagine your component processes user input for a search query. A test case should cover the scenario where the user enters an empty string. A colleague reports that the system crashes when an empty string is submitted, indicating a potential null pointer exception within the component's logic. Examining the existing tests reveals a gap – there's no explicit test case handling an empty input string.

To address this, you add a new test case specifically designed to submit an empty string as the search query. The test verifies that the component correctly handles this scenario without crashing and returns an appropriate response indicating no results or suggesting alternative search terms. After implementing this fix and running the tests again, the empty string input now successfully triggers the expected behavior without causing a crash. The evidence of this recovery is captured in the updated test logs within the private GitHub repository, clearly demonstrating the successful execution of the new test case with an empty string input.

A reviewer might miss the boundary case where the user enters only whitespace characters (e.g., multiple spaces or tabs). While technically not an empty string, this scenario could still lead to unexpected behavior if the component doesn't properly handle it. Adding a test case specifically designed to submit whitespace-only input would ensure that the component correctly identifies and processes such scenarios, preventing potential issues in production.

# Phase 4.3 — Integration & E2E Tests

Teamroom working edition · Draft for independent review

Define integration and end-to-end testing strategy that validates component interactions and real user journeys.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Nina Brooks · QA lead

## 1) Integration test definition

> **4.3.1 · Nina Brooks · Verification report**
>
> Define what integration tests cover (component boundaries, DB, real network stack).
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write integration tests to verify how components interact with each other. These tests go beyond unit tests which focus on individual functions. Integration tests connect multiple components and simulate real-world scenarios.

Integration tests should cover interactions between different software modules, databases, and external systems like APIs or message queues. For example, an integration test for the catalog editor component might verify how it interacts with the product database and returns accurate results when a user searches for a product by code.

Before writing integration tests, ensure you have a clear understanding of the system architecture and component boundaries. Identify which components need to be tested together and define the inputs and expected outputs for each test case. A well-defined test plan outlines these scenarios and helps guide the development process.

To illustrate, consider a scenario where a catalog editor imports a list containing duplicate product codes. An integration test could simulate this action, verifying that the system correctly identifies the duplicates and prevents them from being added to the database. The input would be a file containing duplicate product codes, and the expected outcome would be an error message indicating the duplicates and preventing their insertion into the database.

If the test fails, analyze the error messages and logs to identify the root cause. It might indicate a problem with data validation, database connectivity, or communication between components. Debugging tools can help pinpoint the exact location of the issue. Once identified, fix the underlying problem and re-run the integration test.

Evidence for successful integration tests includes passing test results, log files showing successful interactions between components, and database snapshots confirming expected data changes. A colleague reviewing these artifacts can verify that the system behaves as intended under different scenarios. This ensures that components work together seamlessly and deliver the desired functionality.

Imagine an integration test scenario where a user attempts to place an order for multiple products from different categories. The system should correctly calculate the total price, including shipping costs based on the product types and delivery address. However, during testing, it was observed that the system incorrectly calculated the shipping cost for orders containing both heavy and lightweight items.

The defect symptoms were a consistently inflated shipping cost compared to the expected amount. Examining the logs revealed that the system was applying the shipping rate for heavy items to the entire order regardless of the presence of lighter products. This indicated a failure in the logic responsible for determining the appropriate shipping rate based on the weight distribution within the order. After identifying the issue, the developers corrected the algorithm to accurately calculate the shipping cost by considering the total weight of all items in the order.

Post-recovery, the integration test successfully passed, confirming that the system now correctly calculates shipping costs for orders containing a mix of product types. A potential boundary case a reviewer might miss is an order with only one item exceeding the weight threshold for heavy shipping. In this scenario, the system should still apply the standard shipping rate to the entire order. Ensuring the test cases cover such edge cases helps ensure that the system handles all possible order configurations accurately.

## 2) E2E test definition

> **4.3.2 · Nina Brooks · Verification report**
>
> Define what e2e tests cover (full user journey through UI/API/storage).
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write clear E2E test definitions for each user journey you want to validate. These define the full path a user takes through your application, interacting with its UI, APIs, and potentially underlying storage.

A well-defined E2E test begins with the user's initial interaction with your system, like logging in or accessing a specific feature. It then traces their actions through each step of their intended workflow, including data input, processing, and output. Think of it as simulating a real user session from start to finish.

To define these tests effectively, you need clear understanding of your application's functionalities and the typical user journeys they support. Imagine a user wants to create an account, fill out a profile, and then post a message. An E2E test for this journey would cover each step — navigating to the signup page, entering details, confirming the account, logging in, accessing the posting interface, composing and submitting a message, and finally viewing their published content.

Let's take a specific example — a user wants to add items to their shopping cart and checkout. An E2E test for this would involve navigating to product listings, selecting items, adding them to the cart, reviewing the cart contents, proceeding to checkout, entering shipping and payment details, confirming the order, and finally receiving an order confirmation.

If an E2E test fails, it's crucial to identify the root cause. This might involve checking logs for error messages, inspecting the application's state at different stages of the test execution, or even running a debugger to step through the code line by line. Once you pinpoint the issue, you can address it by fixing bugs, adjusting configurations, or refining the test definition itself.

Evidence for these tests is stored in private GitHub issues and pull requests. These contain detailed descriptions of the user journey being tested, the expected outcomes at each stage, and any observed deviations from the expected behavior. This allows for transparent review and collaboration between team members, ensuring that E2E tests are comprehensive, accurate, and effectively validate the intended user experience.

Consider an e-commerce website where users can create wishlists and share them with friends. An E2E test for this feature would involve a user creating an account, adding items to their wishlist, sharing it with a friend (another simulated user), and then verifying that the friend can view the shared wishlist. The test definition should clearly outline each step, including the expected behavior at each stage — successful login, proper wishlist creation, accurate item addition, successful sharing, and confirmation of the shared list by the friend.

Now imagine a scenario where a user adds an item to their wishlist but it doesn't appear on the shared list for their friend. This could be due to a bug in the sharing mechanism or a database issue preventing the wishlist data from being updated correctly. Before recovery, evidence might include logs showing an unsuccessful attempt to update the shared wishlist, and screenshots capturing the empty shared list viewed by the friend. After fixing the bug, the evidence would show successful log entries indicating successful wishlist update, and screenshots demonstrating the shared list now containing the added item.

A reviewer might miss a boundary case where a user attempts to share their wishlist with an invalid email address. The test definition should explicitly address this scenario, outlining the expected behavior — displaying an error message to the user indicating an invalid email format or non-existent account. This ensures that the E2E test comprehensively covers potential edge cases and doesn't inadvertently overlook critical functionalities.

## 3) Choosing integration vs e2e

> **4.3.3 · Nina Brooks · Verification report**
>
> Define decision rules for what gets which level of test.
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Decide which tests to make for each new feature. This is integration testing or end-to-end (E2E) testing. Integration tests check how parts of the system work together. E2E tests simulate a real user journey, going through multiple components.

The CTO makes the final decision on testing strategy after reviewing your plan. You must document your reasoning in a private GitHub issue and get approval before starting any code. This ensures everyone understands why we choose one type of test over another.

Consider this — A user selects high contrast view and then returns to the shared tablet later. For integration tests, focus on how the view setting interacts with the display component. The input is a user selecting "high contrast" and the expected outcome is the display changing accordingly. Verification involves observing the change in display color scheme after the selection. If the display doesn't change, investigate if the view setting is being correctly applied to the display component's configuration.

For E2E testing, simulate the entire user journey — selecting high contrast, using the tablet for a while, then returning and expecting the high contrast view to persist. The input is the user interacting with the system, including switching views and returning later. The expected outcome is the system remembering the high contrast setting upon return. Verification involves observing if the display remains in high contrast mode after the user returns. If not, investigate potential issues with data persistence or session management.

A possible failure scenario is a database error preventing the view setting from being saved. Recovery involves identifying and fixing the database issue. Evidence for this could include log entries showing the database error and code changes addressing the issue.

Remember to document all decisions, test plans, and results in private GitHub issues with clear explanations and evidence. This ensures transparency and allows for easy review by your colleagues.

Imagine a new feature — users can now upload profile pictures. An integration test could focus on how the file upload component interacts with the database component responsible for storing the images. The input is a user selecting an image file and clicking "upload." The expected outcome is the image being successfully stored in the database, associated with the correct user account. Verification involves checking the database for the uploaded image file and confirming it's linked to the appropriate user record. If the image isn't stored or is linked incorrectly, investigate potential issues with file handling, data validation, or database interactions within those two components.

An E2E test would simulate a complete user journey — selecting an image, uploading it, then viewing the uploaded profile picture on their own profile page. The input is the user interacting with the entire system, from selecting the image to viewing the result. The expected outcome is the user seeing their uploaded image displayed correctly on their profile page. Verification involves observing if the uploaded image appears as expected and confirming that it's associated with the correct user account. If the image isn't displayed or is incorrect, investigate potential issues across all involved components — file upload, database storage, user profile display logic, and session management.

A boundary case a reviewer might miss is what happens when the uploaded image size exceeds the system limit. An integration test focusing solely on the file upload component might not catch this issue. A robust E2E test would simulate uploading an oversized image and should capture the error message displayed to the user, preventing potential data corruption or system instability caused by exceeding storage limits.

## 4) Test environment requirements

> **4.3.4 · Nina Brooks · Verification report**
>
> Define what environments are needed (local, docker, ephemeral DB) and how they are created.
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Set up a test environment that mirrors the production system as closely as possible. This ensures tests accurately reflect real-world conditions and identify potential issues before deployment.

The test environment needs several components — a local development setup, a Docker containerized environment for application dependencies, and an ephemeral database to simulate user data. Local development allows individual engineers to run tests independently. Docker containers ensure consistent application configurations across different environments. Ephemeral databases are discarded after each test run, preventing data conflicts and maintaining a clean slate for testing.

To create the local development setup, follow the instructions in the [link to relevant documentation] document. For Docker, use the provided `docker-compose` file to spin up containers based on your application's requirements. Define an ephemeral database configuration within the test environment setup script. This script should create and manage the database instance for each test run.

Consider a scenario where a trail guide saves a draft route and a colleague requests a preview. In this case, the test environment would simulate a user requesting a route preview. The local development setup allows an engineer to modify the route data locally. Docker ensures consistent application behavior when accessing the database. The ephemeral database simulates user-generated routes, including the newly saved draft.

A potential failure could occur if the Docker container fails to start or the ephemeral database connection is lost. To recover, check the Docker logs for errors and restart the container. Verify the database connection by attempting a simple query. If the issue persists, escalate it to the DevOps team for further assistance.

Evidence of successful test environment setup includes — (1) A working local development environment with access to necessary libraries and tools. (2) A running Docker containerized environment with defined application dependencies. (3) An ephemeral database instance successfully created and connected to the application. This evidence can be inspected through logs, configuration files, and database connection status reports.

Imagine a trail guide creates a new route that includes several waypoints, each with specific elevation data. During testing, a colleague requests a preview of this route. However, instead of displaying the correct elevations for each waypoint, the preview shows random values. This indicates an issue with the integration between the application, the database storing elevation data, and the display logic.

Before recovery, evidence points to a problem within the test environment's database connection. Database logs reveal failed queries attempting to retrieve elevation information for waypoints. Examining the `docker-compose` file reveals that the ephemeral database is configured with an incorrect port number. This misconfiguration prevents the application from successfully connecting to the database and retrieving accurate elevation data.

After correcting the port number in the `docker-compose` file, the database connection is restored. Subsequent test runs now display the correct elevations for each waypoint on the preview. The colleague can verify this by comparing the displayed elevations with the original route data entered by the trail guide. A boundary case a reviewer might miss is testing the scenario where a waypoint has no elevation data associated with it. This edge case could expose additional issues within the application's handling of missing data or potential database queries that fail gracefully in such situations.

## 5) Test data seeding

> **4.3.5 · Nina Brooks · Verification report**
>
> Define how integration/e2e data is created and cleaned up.
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Create test data that mirrors real-world scenarios for integration and end-to-end (E2E) testing. This data should populate databases, API endpoints, and other systems relevant to the tests.

The input for test data seeding comes from various sources — existing production data anonymized for privacy, predefined schemas defining the structure of test data, and scripts that generate realistic data values based on these schemas. Prerequisites include a secure environment for storing and managing test data, tools for generating and manipulating data, and access to the target systems where data will be seeded.

The first action is to define the required data sets for each integration and E2E test scenario. This involves identifying the specific tables, fields, and relationships that need to be populated with realistic values. Next, choose a suitable method for generating test data. Options include using existing production data anonymized to protect sensitive information, employing predefined schemas to structure the data, or writing scripts to generate random but plausible values based on real-world distributions.

For example, consider an E2E test scenario where a user registers an account, logs in, and purchases a product. The test data seeding process would involve creating a new user record with realistic details like name, email address, and password. It would also generate a product listing with attributes such as name, description, price, and inventory. Finally, it would create a transaction record reflecting the purchase made by the user.

A potential failure scenario occurs when test data generation scripts encounter errors or produce invalid data. This could result from incorrect schema definitions, unexpected database interactions, or faulty logic within the scripts. To recover from such failures, implement robust error handling mechanisms in the test data seeding process. These mechanisms should log errors, attempt to repair corrupted data, and provide clear feedback to developers about the nature of the failure.

Evidence of successful test data seeding can be found in the following — logs documenting the execution of data generation scripts, database snapshots capturing the populated tables, and automated verification tests confirming the accuracy and completeness of the seeded data. If evidence is missing for any step, investigate potential causes such as failed script executions, corrupted data files, or insufficient logging.

Consider an integration test scenario where two systems, a user management system and an order processing system, need to interact. The test aims to verify that a newly registered user can successfully place an order. During test execution, it's observed that the order processing system fails to recognize the newly created user account, resulting in an error message stating "User not found." This indicates a potential issue with data synchronization between the two systems during the test data seeding process.

Before recovery, evidence points towards a misconfigured mapping between user identifiers in both systems. Examining the logs from the test data seeding script reveals that it attempts to create a user record in the order processing system using a unique identifier generated by the user management system, but this identifier format is not recognized by the order processing system. Furthermore, inspecting the database schema of the order processing system confirms that it expects a different type of user identifier.

After implementing a fix, the test data seeding script now correctly maps user identifiers between the two systems based on their respective schemas. Subsequent test runs successfully place orders for newly registered users, with no "User not found" errors. The logs now show successful synchronization of user information between both systems. A boundary case that a reviewer might miss is testing the scenario where a user account already exists in the order processing system but is not yet synchronized with the user management system. This requires additional test cases to ensure that the seeding process handles duplicate users gracefully and avoids data conflicts.

## 6) Isolation and parallelization

> **4.3.6 · Nina Brooks · Verification report**
>
> Define how tests avoid cross-talk and how they can run in parallel safely.
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write integration tests that verify the mobile view of the conference schedule exports correctly. Assume a database stores the schedule data and an API serves it. The mobile view needs to display events with title, time, location, and speaker.

Each integration test should focus on a single component interaction. For example, one test might check if the API returns the correct event data for a given ID. Another test could verify that the mobile view displays the retrieved data accurately. Tests should be isolated so they don't interfere with each other. This means using separate database instances or mocking dependencies to prevent cross-talk.

Run integration tests in parallel whenever possible. This speeds up the testing process by allowing multiple tests to execute concurrently. To ensure safe parallelization, use techniques like test data isolation and synchronization mechanisms. For instance, assign unique IDs to test data for each test run or employ locks to protect shared resources.

Consider a test that checks if the mobile view displays event details correctly. The input would be an event ID. The test should fetch the event data from the API using the given ID, then render it in the mobile view and verify that all fields (title, time, location, speaker) are displayed accurately. If the output doesn't match the expected format or content, the test fails.

A potential failure scenario is if two tests attempt to modify the same database record concurrently. This could lead to inconsistent data and inaccurate test results. To recover from this, implement proper synchronization mechanisms like database transactions or locks. Transactions ensure that changes to a record are atomic, preventing partial updates. Locks prevent multiple tests from accessing and modifying a resource simultaneously.

Verify each claim by inspecting the test code, logs, and output files. The test code should clearly define the input, expected output, and any assertions used for validation. Logs should capture any errors or warnings encountered during test execution. Output files can contain the actual rendered mobile view for comparison with the expected output. If evidence is missing, investigate further to identify the cause and ensure proper documentation and logging practices are followed.

Imagine two integration tests, Test A and Test B, both interacting with a database to store conference speaker data. Test A inserts a new speaker record while Test B attempts to retrieve all speakers from the database. If these tests run in parallel without proper isolation, Test B might read incomplete or corrupted data due to Test A's ongoing insertion operation. This could lead to a defect where the mobile view displays an incomplete list of speakers or shows incorrect information about a newly added speaker.

Before recovery, logs would show Test B encountering an error while fetching speaker data, possibly indicating a database inconsistency. The output file from Test B might display a truncated list of speakers or missing speaker details. Upon investigation, the database schema and queries used by both tests could reveal the lack of isolation. To recover, implement database transactions for Test A to ensure that all operations related to inserting a new speaker are atomic. This guarantees data integrity and prevents Test B from reading partially updated records.

A boundary case a reviewer might miss is when Test A inserts a large number of speakers concurrently with Test B's retrieval operation. While the transaction mechanism addresses individual insertions, it might not be sufficient if the volume of data inserted by Test A overwhelms the database's capacity for concurrent transactions. This could still lead to performance issues and inaccurate results. The reviewer should consider stress testing scenarios involving high data volumes to ensure the chosen isolation strategy effectively handles such boundary cases.

## 7) API contract verification

> **4.3.7 · Nina Brooks · Verification report**
>
> Define how integration tests confirm API contracts and error models.
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write integration tests to confirm each API endpoint's behavior adheres to its defined contract. This includes validating the expected HTTP status codes, response body structure (using JSON schema), and data types for both successful requests and error scenarios.

API contracts define how different software components interact through APIs. Each endpoint should have a clear contract outlining the expected input parameters, output format, and possible error responses. These contracts are typically documented using tools like OpenAPI or Swagger. Integration tests ensure that each API endpoint behaves as specified in its contract.

Before writing any tests, ensure you have access to the API documentation outlining the contract for each endpoint. You'll also need a testing framework capable of making HTTP requests and validating responses. Familiarize yourself with the chosen framework's syntax for making requests, asserting expected responses, and handling errors.

To test an API endpoint, first craft a request according to its contract. This includes specifying the correct HTTP method (GET, POST, PUT, DELETE), URL path, headers, and body parameters. Then, send this request using your testing framework and capture the response. Next, assert that the response status code matches the expected value for the given request type.

For example, if an API endpoint is designed to return a list of users with a 200 OK status code on successful requests, your test should send a GET request to the appropriate URL and assert that the response status code is 200. Additionally, validate the structure of the response body against the defined JSON schema for user data. If the schema specifies that each user object must have an "id", "name", and "email" property, your test should ensure that these properties are present in each response object.

If a test fails, analyze the error message and inspect the actual response received from the API. This may reveal discrepancies between the expected and actual data, incorrect status codes, or unexpected error messages. If the issue stems from a misinterpretation of the API contract, review the documentation and clarify any ambiguities. If the problem lies within your code, debug it and re-run the test.

A colleague reviewing your work can inspect the integration test code itself, which should clearly define the expected input parameters, output format, and assertions for each API endpoint. They can also examine the actual responses captured during test execution to verify that they match the expected values. This ensures transparency and allows for collaborative debugging and refinement of the API contract verification process.

## 8) UI journey verification (if UI exists)

> **4.3.8 · Nina Brooks · Verification report**
>
> Define how e2e tests verify navigation, forms, and error handling.
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When UI elements exist, write end-to-end tests to verify user journeys through the interface. These tests simulate real user interactions with forms, navigation, and error handling scenarios.

UI journey verification requires a working application with a functional UI and pre-existing integration tests ensuring individual components function correctly. This assumes your project already has an established testing framework and basic UI automation setup.

Begin by identifying key user journeys within the application. These could involve registration, login, product browsing, checkout, or any other significant interaction path. For each journey, define a series of steps that represent a typical user flow. Document these steps clearly, including specific actions (e.g., clicking buttons, entering text), expected outcomes (e.g., page redirection, data display), and any error handling scenarios.

Consider a user registration journey as an example. The steps might include — navigating to the registration page, filling out a form with required details (name, email, password), submitting the form, and receiving a confirmation message. Define expected outcomes for each step, such as displaying a valid registration form, correctly processing entered data, and redirecting to a success page upon successful submission.

If an e2e test encounters a failure during execution, analyze the error message and logs carefully. Identify the specific step where the failure occurred and review the recorded interactions. If necessary, debug the failing code or adjust the test steps to reflect any unexpected behavior. Retest the scenario after addressing the issue. For instance, if a form submission fails due to an invalid email format, update the test to include valid email patterns and re-run the registration flow.

Evidence of successful UI journey verification is captured through automated test reports and logs. These records document each step executed during the test run, including inputs provided, observed outcomes, and any errors encountered. These reports should be stored in a centralized location accessible to all team members for review and analysis.

Consider a user attempting to purchase a product online. The e2e test simulates adding an item to the cart, proceeding to checkout, entering shipping details, selecting a payment method, and confirming the order. The expected outcome is a successful order confirmation page displaying the order summary and a unique order ID. However, if the payment processing fails due to an invalid credit card number, the user should be presented with an error message explaining the issue and prompting them to correct the information.

If the test encounters a failure where the system displays a generic "payment failed" message without specifying the reason or providing clear instructions for correction, this indicates a defect in the UI error handling. The evidence before recovery would show the test reaching the payment confirmation step, entering an invalid credit card number, and receiving a vague error message instead of a specific indication of the problem. This could be captured in screenshots of the error page and the test log recording the failed transaction.

After resolving the defect, the updated test should now receive a more informative error message clearly stating "Invalid Credit Card Number" or similar, guiding the user to re-enter the information correctly. The evidence after recovery would demonstrate this specific error message appearing in the test logs and screenshots, confirming that the UI now provides clear feedback on payment failures. A boundary case the reviewer might miss is testing with an expired credit card, which should also trigger a specific error message instead of the generic "payment failed" scenario.

## 9) Authentication in tests

> **4.3.9 · Nina Brooks · Verification report**
>
> Define how auth is handled in integration/e2e without leaking secrets.
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Developers must handle authentication securely in integration and end-to-end tests. Exposing real credentials risks data breaches and compromises the entire system.

Assume a small event planner application where users can schedule meetings across time zones. When a user changes a meeting time, the system needs to verify their authorization before updating the schedule. This process involves authentication to ensure only authorized users can modify events.

To test this, we'll use a dedicated testing environment with isolated databases and minimal real-world dependencies. This setup prevents accidental data modification in production and ensures test results are reliable. Before writing tests, developers need access to the application's API documentation and any relevant authentication libraries or frameworks. This knowledge is crucial for understanding how authentication works within the system.

Developers should create a separate set of test credentials. These credentials should have limited permissions, ideally only granting access to the specific resources required for testing. This minimizes the potential impact of compromised test credentials. During integration tests, developers can use these test credentials to simulate user logins and verify that authorized actions are permitted. For example, a test case might involve a user logging in with valid test credentials, then attempting to modify an event. The system should allow the modification if the user has the necessary permissions.

Consider this scenario — a user attempts to change a meeting time in a different time zone. The system needs to verify their identity and ensure they have permission to modify that specific event. A successful test would involve the user logging in with valid test credentials, selecting the desired meeting, changing the time, and receiving confirmation of the successful update.

If the system fails to allow the modification, developers should analyze the error messages and logs for clues. This might indicate a problem with the authentication process, insufficient permissions, or an issue with the database connection. Developers can then adjust their test case or investigate the underlying code to identify and resolve the problem.

Evidence of successful authentication testing includes detailed test reports documenting each test case, input values, expected outcomes, and actual results. These reports should be stored in a secure repository accessible only to authorized personnel. Additionally, developers should document any identified issues and their resolutions within the same repository, ensuring transparency and traceability throughout the testing process.

Imagine a scenario where a user attempts to access a restricted section of the event planner application, such as viewing detailed attendee information for a specific meeting. During integration testing, we observe that even after successful login using valid test credentials, the user is redirected to an unauthorized access page. This indicates a potential issue with role-based permissions or authentication logic within the system.

Analyzing the error logs and network traffic reveals that the request includes an incorrect authorization token. The token should contain specific permissions granted to the logged-in user, but it appears to be missing or invalid. This suggests a problem with how the system generates or handles authentication tokens during the login process. After investigating further, we discover that a recent code change inadvertently removed a crucial step in generating the authorization token based on the user's role.

To rectify this issue, developers implemented a fix by restoring the missing step within the token generation logic. Post-fix testing confirms that users with appropriate permissions can now access restricted sections of the application successfully. The updated logs and network traffic now show correctly formatted authorization tokens included in the requests. A boundary case a reviewer might miss is the scenario where a user attempts to access unauthorized data after logging out or their session expires. This highlights the importance of thoroughly testing authentication across various user states and scenarios.

## 10) External dependencies in tests

> **4.3.10 · Nina Brooks · Verification report**
>
> Define how third-party services are stubbed or sandboxed.
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When testing software components that interact with external services, you must ensure these interactions are accurately simulated in a controlled environment. This prevents real external systems from being impacted by test failures and allows for isolation of issues within the tested component.

To effectively stub or sandbox third-party services during testing, we rely on dedicated mocking frameworks. These frameworks provide tools to define expected interactions with external services and return predefined responses. This ensures consistent behavior regardless of the actual state of the external service. For instance, if a component relies on an API for user authentication, we can mock this API to return predefined user data without requiring a real user account.

The process begins by identifying all external dependencies within the software component under test. This involves analyzing code to pinpoint calls to APIs, databases, or other external systems. Once identified, you define mock objects that mimic the behavior of these dependencies. These mock objects should capture essential interactions like method calls and data passed between the component and the external service.

Consider a scenario where a field worker app records measurements even when the device loses connectivity. The app might rely on an API to upload these measurements once connectivity is restored. To test this functionality, we would mock the API. The mock object would simulate successful uploads upon receiving data, regardless of actual network status. This allows us to verify that the app correctly stores measurements locally and initiates uploads when connectivity returns.

A potential failure scenario involves incorrect configuration of the mocked dependencies. If a mock object does not accurately reflect the expected behavior of the external service, it can lead to misleading test results. For example, if the mock API always returns success regardless of input data, the component might pass tests despite faulty logic for handling invalid data.

To address this, thorough testing and verification are crucial. We should verify that mocked objects respond as expected under various scenarios, including successful interactions, errors, and different input types. Additionally, code reviews can help identify potential issues with mock configuration and ensure alignment with the intended behavior of the external service.

Evidence for these claims can be found in test cases, documentation, and code comments within the private GitHub repository. Each step in the process is tracked through dedicated GitHub issues and pull requests, ensuring transparency and accountability. All changes to mock configurations are documented and reviewed by peers before being merged into the main branch.

## 11) Flaky test prevention

> **4.3.11 · Nina Brooks · Verification report**
>
> Define patterns that cause flake (timing, animations, concurrency) and how to avoid.
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write integration tests that move a card between queues while another person edits it simultaneously. Assume the system is designed to handle concurrent operations safely.

Integration tests should verify how components interact. In this case, we're testing the interaction between the queue management component and the card editing component. Two test scenarios are needed — one where the card moves first, followed by an edit, and another where the edit occurs before the move. These scenarios ensure both orderings function correctly.

Before writing tests, review the system architecture documentation for details on concurrency handling. This document should outline how the system prevents race conditions and ensures data consistency during concurrent operations. If specific details about concurrency are missing from the documentation, raise a GitHub issue to request clarification from the relevant engineers.

For each test scenario, create a setup that initializes a card in a starting queue. Then, simulate the card move operation using the integration testing framework. Immediately after the move, trigger an edit on the same card by another simulated user. Finally, verify that both operations completed successfully and the card reflects the combined changes. For example, if the card's title is "Task A" initially, moving it to a different queue should not affect its title. Subsequently, editing the title to "Updated Task A" should reflect in the final state of the card regardless of the move order.

A potential failure scenario involves a race condition where one operation overwrites changes made by the other due to timing issues. This can lead to inconsistent data states or unexpected behavior. To recover from this, implement retry mechanisms within the test framework. If a test fails due to a race condition, it should automatically retry the operations with a short delay before failing completely.

Evidence of successful test execution can be found in the GitHub issue associated with the specific integration tests. This evidence includes logs capturing the steps taken during each test run, including the card's state before and after each operation. If a test fails due to a race condition, the log will indicate the number of retries attempted and the reason for failure.

Consider an integration test that simulates user interaction with a feature involving animations. The test observes a card transitioning between different visual states as it's moved between queues. Initially, the test consistently fails due to timing issues. It reports that the final state of the card doesn't match the expected state because the animation hasn't fully completed before the test asserts its completion. This suggests a flaky test caused by asynchronous operations and unpredictable animation durations.

To address this flakiness, introduce explicit waiting mechanisms within the test framework. Instead of immediately asserting the final state after triggering the animation, add a pause that allows sufficient time for the animation to complete. Monitor the card's visual state during the pause using assertions or logging. Once the desired visual state is consistently observed, proceed with the final assertion. This ensures that the test verifies the correct outcome only after the animation has finished, eliminating the timing dependency and preventing future failures.

A reviewer might overlook a boundary case where the system experiences performance degradation, potentially slowing down animations. In this scenario, the added waiting time might not be sufficient to accommodate the prolonged animation duration. To address this potential issue, implement adaptive waiting mechanisms that dynamically adjust the pause duration based on observed animation speeds. This can involve monitoring animation durations across multiple test runs and adjusting the waiting time accordingly. Alternatively, consider using a timeout mechanism that terminates the test if the animation doesn't complete within a predefined threshold, indicating a potential performance bottleneck requiring further investigation.

## 12) Observability of tests

> **4.3.12 · Nina Brooks · Verification report**
>
> Define how test failures produce useful logs/screenshots/traces.
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a test fails, it must produce useful logs, screenshots, and traces to help diagnose the problem. This information should be captured automatically and made available to developers immediately. The goal is to provide enough context to quickly understand what went wrong and how to fix it.

To achieve this, each test should log relevant details about its execution, including input data, expected output, and any errors encountered. Screenshots of the user interface at key points in the test can also be helpful for visualizing the problem. Traces, which show the flow of execution through the system, can help pinpoint where the failure occurred.

For example, consider a test case where a catalog editor imports a list containing a duplicate product code. The test should log the input list, including the duplicate product code. It should also log the expected outcome, which is an error message indicating that a duplicate product code exists. If the test fails, it should capture a screenshot of the error message and generate a trace showing how the system handled the duplicate product code.

The technical reasoning behind this approach is that detailed logs, screenshots, and traces provide a comprehensive view of what happened during the test execution. This information allows developers to quickly identify the root cause of the failure and take appropriate corrective action.

If evidence is missing, it indicates a problem with the test setup or configuration. For instance, if a screenshot is not captured, it could mean that the code responsible for taking screenshots is not working correctly. In such cases, developers should investigate the issue and ensure that all necessary components are functioning properly.

This information can be tracked in private GitHub issues and reviewed pull requests. Each coding task step normally changes one file with a hard limit of 50 changed lines. A third failed verification on a step stops work for a human decision. Publishing always needs separate permission. These boundaries ensure that changes are made incrementally and thoroughly reviewed, reducing the risk of introducing errors.

If a colleague wants to verify the observability of a test, they can inspect the logs, screenshots, and traces generated by the test execution. For example, if a test fails when importing a list with a duplicate product code, they can look at the logs to see the input list and expected outcome. They can also view the screenshot to see the error message displayed to the user. Finally, they can examine the trace to understand how the system processed the duplicate product code and where the failure occurred.

## 13) Performance checks (optional)

> **4.3.13 · Nina Brooks · Verification report**
>
> Define whether performance tests exist and where they run.
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Perform performance checks (optional) as part of the integration and end-to-end testing strategy. These checks help ensure that the software system performs well under expected load conditions.

Define whether performance tests exist for your project. Check existing documentation, code repositories, or communication channels to determine if performance tests are already in place. If no tests exist, consider implementing them based on the system's requirements and anticipated user traffic.

Determine where performance tests run. This could be on a dedicated testing environment mirroring production, a cloud-based platform, or even within the development environment. The chosen location should provide realistic conditions for simulating user load and measuring performance metrics.

If performance tests exist, outline their scope and objectives. Specify which components or functionalities are tested, the expected load levels, and the key performance indicators (KPIs) monitored. For example, a performance test for an e-commerce website might focus on page load times, transaction processing speed, and server response times under high traffic conditions.

If evidence of existing performance tests is missing, assume they do not exist and document this assumption. This allows for informed decision-making regarding the need to implement new performance tests. Consider factors such as system complexity, user expectations, and potential impact on business operations when deciding whether to include performance testing in your strategy.

A hypothetical example — If a website's checkout process is known to be sensitive to load, a performance test might simulate hundreds of users attempting to complete purchases simultaneously. The test would measure average checkout time, error rates, and server resource utilization. The expected outcome is a low average checkout time, minimal errors, and efficient server resource usage even under high load.

If the test reveals slow checkout times or frequent errors, investigate potential bottlenecks in the code or database queries. Optimize database indexing, improve code efficiency, or scale up server resources to address performance issues. Document all findings, including any identified problems and their resolutions, in a dedicated GitHub issue for transparency and traceability.

Consider a scenario where an API endpoint responsible for fetching user data experiences performance degradation under heavy load. Users report slow response times, leading to a frustrating experience. Analyzing logs reveals that the API consistently takes longer than expected to return data during peak hours.

Inspecting the code, you discover that the API query fetches all user attributes, even though only a few are required for the current task. This excessive data retrieval contributes to slow response times. The evidence before recovery is the observed slow performance and log entries indicating long query execution times. After optimizing the query to retrieve only necessary attributes, the API responds significantly faster, with reduced query durations reflected in the logs.

A boundary case a reviewer might miss is the impact of caching on performance. While optimizing data retrieval addresses immediate concerns, it's crucial to ensure that frequently accessed user data is cached effectively. This prevents redundant database queries and further improves response times. The reviewer should verify if caching mechanisms are in place for frequently used user attributes and assess their effectiveness.

## 14) Security checks (optional)

> **4.3.14 · Nina Brooks · Verification report**
>
> Define security scanning and dynamic checks in the pipeline.
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Perform security scanning on all code before merging it into the main branch. This step ensures that potential vulnerabilities are identified and addressed early in the development cycle. Use a static analysis tool to scan the code for common security flaws such as SQL injection, cross-site scripting (XSS), and buffer overflows. The tool will generate a report highlighting any detected issues along with recommendations for remediation.

Integrate dynamic security checks into the continuous integration pipeline. These checks simulate real-world attacks against the running application to identify vulnerabilities that may not be detectable through static analysis alone. For example, use a vulnerability scanner to test for common web application vulnerabilities such as insecure direct object references and authentication bypasses. The scanner will generate a report detailing any discovered vulnerabilities and their severity levels.

Consider implementing security checks for user input validation. This involves ensuring that user-provided data is sanitized and validated before being used in the application. For instance, if a user enters text into a search field, validate that it only contains allowed characters and does not exceed a predefined length. This helps prevent attacks such as SQL injection by preventing malicious code from being executed.

Assume a user selects a high contrast view on a shared tablet. When they return to the application later, the chosen setting should persist. Implement security checks to ensure that this user preference is stored securely and cannot be tampered with. Store sensitive data such as user preferences in an encrypted database or use secure session management techniques to prevent unauthorized access.

If evidence of successful security checks is missing, investigate the root cause immediately. Review the logs for any errors or warnings related to the security scans. Check the configuration settings of the security tools to ensure they are properly configured and functioning correctly. If necessary, consult with a security expert to assist in identifying and resolving the issue.

Document all security checks performed, including the tools used, the results obtained, and any remediation actions taken. This documentation serves as evidence of compliance with security standards and helps track the progress of security improvements over time. All documentation should be stored securely and accessible only to authorized personnel.

A user reports that they can bypass the login system by entering specific characters into the username field. Upon investigation, it is discovered that the input validation for the username field is inadequate. The application does not properly sanitize user input, allowing attackers to inject malicious code or exploit vulnerabilities. For example, entering a string containing special characters like `'`, `"`, or `;` can disrupt the intended functionality of the login system, potentially granting unauthorized access.

Before remediation, the security scan report indicates a high-risk vulnerability related to insecure input validation in the login module. The logs show multiple failed login attempts using unusual character sequences. Examining the source code reveals that the username field is not properly sanitized before being used in a SQL query. After implementing stricter input validation rules and sanitizing user input, the security scan report now shows no vulnerabilities related to this issue. The logs no longer display failed login attempts with suspicious characters, and the source code reflects the implemented changes.

A boundary case a reviewer might miss is testing for empty usernames. While the focus is on preventing malicious characters, ensure that an empty username field also triggers an appropriate error message or prevents login altogether. This prevents potential exploits where attackers attempt to bypass authentication by submitting an empty username.

## 15) CI integration

> **4.3.15 · Nina Brooks · Verification report**
>
> Define how integration/e2e tests run in CI and what blocks merges/releases.
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Run integration tests before merging code changes into the main branch. These tests check how different software components work together. They ensure that when a user saves a trail guide as a draft, and a colleague requests a preview, the system functions correctly.

This process relies on several prerequisites. The development environment must be set up with all necessary dependencies. A continuous integration (CI) server needs to be configured to automatically trigger tests upon code changes. Lastly, integration tests themselves need to be written and maintained. These tests should cover various scenarios, including saving a draft trail guide and generating a preview.

When a developer makes changes to the codebase, they push their changes to a dedicated branch. This triggers the CI pipeline. The pipeline first builds the software from the new code. Then, it executes the integration tests. Each test case simulates a specific user action or workflow. For example, one test might simulate saving a trail guide draft and another might simulate requesting a preview of that draft.

Consider this scenario — a developer adds a feature to allow users to add photos to their trail guides. They write an integration test that checks if the photo upload functionality works correctly. When they push their changes, the CI pipeline runs the test. The test simulates a user adding a photo to a draft trail guide and then requesting a preview. If the photo appears in the preview, the test passes.

However, there's always a possibility of failure. Imagine the developer accidentally introduces a bug that prevents photos from displaying correctly in the preview. In this case, the integration test would fail. The CI pipeline will halt the merge process and notify the developer about the failure. They need to investigate the issue, fix the bug, and rerun the tests.

Evidence of successful integration testing is tracked within private GitHub issues and pull requests. A colleague can inspect these records to see which tests passed or failed, along with any associated logs or error messages. This transparency ensures accountability and allows for collaborative debugging when necessary.

Let's say a developer implements a new feature allowing users to share trail guides via email. They write an integration test that simulates a user saving a trail guide as a draft, then requesting a sharing link, and finally verifying if an email containing the link is sent successfully. When they push their changes, the CI pipeline runs this test. The test passes, indicating that the new feature works as expected.

However, during a subsequent deployment, users report that sharing links generated for trail guides with photos don't work. Investigating further, it's discovered that the email sending logic fails when a photo is included in the shared guide. The integration test previously passed because it didn't include a photo in the shared guide. This highlights a potential issue – the test case didn't cover all boundary conditions.

A colleague reviewing this scenario can check the CI logs before and after the fix. Before the fix, they'd see the email sending step failing with an error message indicating a problem processing the image data. After the fix, the logs should show successful email delivery even when a photo is included in the shared guide. The reviewer might miss the boundary case of sharing guides with photos if they don't manually test this scenario themselves or if the integration tests aren't comprehensive enough to cover all possible combinations of user actions and data types.

## 16) Test selection strategy

> **4.3.16 · Nina Brooks · Verification report**
>
> Define how to run targeted subsets locally vs full suite in CI.
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Run integration tests locally before submitting changes to the shared repository. This helps identify potential issues early and avoids disrupting the CI pipeline. The goal of this procedure is to define a strategy for selecting which tests to run during local development and in the continuous integration (CI) environment.

The inputs for this process are the project's test suite, defined as a collection of individual unit, integration, and end-to-end tests, and the developer's understanding of the specific changes being made. The prerequisite is that all developers have access to the project's documentation, including the test suite structure and any relevant guidelines for test selection.

The first action is to analyze the code changes. Identify which modules or components are affected by the changes. Then, select integration tests that directly interact with these affected components. This ensures that the tests cover the specific areas impacted by the development work. For example, if a developer modifies a user authentication module, they should run integration tests focused on login and registration functionality.

Consider a hypothetical scenario where a research team develops a system for archiving digital collections. A later update involves restoring a single item from the archive. The developer focuses solely on the restoration functionality within the application's codebase. Therefore, they would select only integration tests related to the restoration process, such as verifying that a specific item can be retrieved successfully and its metadata is accurate.

A potential failure scenario occurs when a developer inadvertently introduces a bug during their changes. This could lead to unexpected behavior in the affected components, causing integration tests to fail. In this case, the developer should first analyze the failed test reports to pinpoint the exact issue. They then need to debug their code and fix the underlying problem. After resolving the bug, they should re-run the relevant integration tests to ensure that the issue is resolved.

Evidence of this process can be found in the private GitHub issues and pull requests associated with the development work. The developer's comments within these issues should clearly explain the rationale behind their test selection strategy and any encountered failures along with their resolution steps. This allows for transparency and traceability, enabling colleagues to review the decision-making process and verify the effectiveness of the implemented solution.

Consider a scenario where a developer implements a new feature allowing users to upload multiple images simultaneously. After making the changes, they run integration tests focused on user profile creation and image uploads. During testing, they notice that while individual images upload correctly, attempting to upload more than five images results in an error message stating "Maximum upload limit exceeded." This indicates a defect where the system is not handling the new multi-image upload functionality as intended.

Analyzing the failed test logs reveals that the error occurs within the image processing module responsible for validating and storing uploaded files. The developer then inspects the code and discovers that the maximum upload limit was hardcoded to five images, failing to account for the new feature's capability. To resolve this, they modify the code to dynamically determine the allowed number of uploads based on user permissions or other relevant factors. After implementing the fix, they re-run the integration tests, which now successfully handle uploading multiple images without encountering any errors.

The evidence of this defect and its resolution can be found in the private GitHub issue associated with the feature implementation. The developer's comments clearly describe the observed symptoms, the root cause identified through code analysis, and the implemented solution to address the issue. However, a reviewer might miss a boundary case where a user attempts to upload images exceeding the allowed limit but within a specific timeframe (e.g., during a promotional period). This scenario highlights the importance of considering various edge cases during test selection and execution to ensure comprehensive coverage of potential issues.

## 17) Maintenance and refactors

> **4.3.17 · Nina Brooks · Verification report**
>
> Define how tests are updated when flows change without turning into busywork.
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a conference organizer exports a schedule for an accessible mobile view, update integration and end-to-end tests to reflect the change. Assume the existing system has tests verifying individual components like user authentication, event listing, and filtering. The new feature adds a specific layout optimized for small screens and screen readers.

Before making changes, review existing test cases. Identify which ones need adjustment due to the schedule export functionality interacting with the mobile view component. For example, a test verifying event filtering might require an additional step to check if filtered results are correctly displayed on the mobile view.

Update integration tests by adding new assertions that validate data flow between components involved in the mobile schedule export process. This could involve checking if the exported data includes relevant information for the mobile view, such as event titles, times, and locations formatted appropriately.

Consider a test case where a user filters events by category on the mobile view. The updated integration test should assert that the filtered results are correctly displayed in the mobile layout and accessible to screen reader users. For example, the test could verify that the filtered events are listed with appropriate headings and descriptions, using semantic HTML elements for accessibility.

If a test fails during this process, analyze the error message and logs to pinpoint the issue. This might involve checking if the data being exported is accurate, if the mobile view component is rendering the data correctly, or if there are any conflicts between different components. If the problem persists after debugging, create a private GitHub issue detailing the failure and its potential causes.

Document all changes made to tests in a pull request with clear explanations of the modifications and their purpose. This allows for code review by other team members who can verify the correctness and completeness of the updates. The evidence that a colleague can inspect includes the updated test cases, the private GitHub issue detailing any failures and their resolution, and the pull request containing the documentation of the changes made.

Imagine a scenario where the conference organizer requests adding a new filter option for events based on "speaker popularity." This requires updating both the backend data structure storing speaker popularity scores and the front-end interface to display this filter. During development, it's discovered that an existing integration test, which verifies event filtering by category, now fails intermittently due to inconsistent population of the speaker popularity scores in the database.

Upon investigating, it's found that a previous refactor, unrelated to this new feature, inadvertently introduced a bug where the data update script for speaker popularity was not always executing correctly. This resulted in some events lacking speaker popularity scores, leading to unpredictable behavior during filtering. The evidence before recovery includes test logs showing intermittent failures with vague error messages related to missing data. After resolving the issue by fixing the data update script and re-running the tests, the logs now consistently show successful event filtering across all categories, including those based on speaker popularity.

A reviewer might miss a boundary case where a user filters events by both category and "speaker popularity," selecting a very niche category with few speakers. In this scenario, there's a chance that no events match the criteria, leading to an empty results page. The test suite should include cases covering edge scenarios like these to ensure robust functionality even with limited data.

## 18) Minimal e2e “golden paths”

> **4.3.18 · Nina Brooks · Verification report**
>
> Define the minimal set of e2e tests required to prove the product works end-to-end.
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the minimal set of end-to-end (e2e) tests needed to show the product works as a whole. These are called "golden paths" because they represent the most important user journeys.

To define these golden paths, review user stories and acceptance criteria. Identify the core workflows that users need to complete successfully. Focus on scenarios with high impact or complexity. For example, if the product is an online store, a golden path might be the process of adding items to a cart, checking out, and completing a purchase.

Once you've identified the golden paths, design e2e tests that cover each step. These tests should simulate real user interactions, such as clicking buttons, filling out forms, and navigating between pages. Use tools like Selenium or Cypress to automate these tests. Each test should have a clear input and an expected outcome.

Consider this example — A user logs in, searches for a specific product, adds it to their cart, proceeds to checkout, enters shipping and payment information, and confirms the order. The e2e test would simulate all these actions and verify that the order is successfully placed and confirmed. If the test fails, investigate the issue carefully. Check logs, browser console errors, and network requests for clues. Sometimes, a failed test might indicate a bug in a specific component or an integration issue between different parts of the system.

To recover from a failure, fix the underlying issue and re-run the test. If the problem persists, consult with developers and other team members to identify the root cause. Document all failures and resolutions in GitHub issues for future reference.

Evidence of these tests includes

* Test scripts — These define the steps each e2e test takes and the expected outcomes.
* Test reports — These summarize the results of each test run, including any failures or errors.
* Logs and screenshots — These provide detailed information about what happened during each test execution.

Reviewers can examine these artifacts to understand how the golden paths are defined and tested, and to assess the overall quality of the e2e testing strategy.

Imagine a library website where users can reserve study rooms. Two people try to book the last available slot for the afternoon. One user successfully reserves the room, while the other sees an error message saying the room is already booked. This discrepancy indicates a potential issue with the reservation system's concurrency handling.

The e2e test for "booking a study room" would simulate two users attempting to reserve the same last slot simultaneously. The expected outcome is that one user successfully reserves the room, while the other receives an appropriate error message indicating the room is unavailable. Evidence of this scenario includes the test script capturing the actions of both users, the error message displayed to the second user, and logs showing the successful reservation for one user and the conflict resolution for the other.

After fixing the bug, which involved implementing proper concurrency controls, the e2e test should now consistently show that only one user can successfully reserve the room while the other receives an accurate "room already booked" message. A boundary case a reviewer might miss is testing with more than two users attempting to book simultaneously. This could expose further issues with the system's ability to handle high concurrency loads, highlighting the need for thorough test coverage beyond simple scenarios.

## 19) Failure triage workflow

> **4.3.19 · Nina Brooks · Verification report**
>
> Define how to debug failures (re-run, collect artifacts, isolate).
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When an integration or end-to-end test fails, immediately re-run the failed test to ensure it wasn't a transient issue. If the failure persists, collect artifacts such as logs, error messages, and any relevant system metrics. These artifacts provide insights into the nature of the failure and help pinpoint the source.

To isolate the failing component, systematically analyze the test execution flow. Identify which components were interacting at the time of the failure. Review the input data and expected outputs for each component involved. This analysis helps narrow down the potential culprits and focus debugging efforts.

Consider a scenario where an integration test between a user authentication service and a product catalog service fails. The test logs indicate an error message from the product catalog service stating "Invalid user ID." By analyzing the test flow, we can see that the authentication service successfully returned a valid user ID to the product catalog service.

Therefore, the failure likely originates within the product catalog service itself. Further investigation of the product catalog service logs and code might reveal an issue with how it processes the received user ID. In this case, the evidence collected would include the error message from the product catalog service, the user ID returned by the authentication service, and any relevant logs from both services.

A plausible failure scenario could involve a database connection issue within the product catalog service. This could prevent the service from retrieving the correct user information, leading to an "Invalid user ID" error. To recover from this, we would need to check the database connection status and ensure that it is functioning correctly.

This might involve restarting the database service or resolving any network connectivity problems. Once the database connection is restored, re-run the integration test to verify that the issue has been resolved. The evidence supporting this recovery would include confirmation of a successful database connection, logs indicating the resolution of the connectivity problem, and a passing result for the re-run integration test.

An end-to-end test simulating a user checkout process fails with an "Insufficient funds" error message, even though the user's account balance is clearly sufficient. Examining the test logs reveals that the payment gateway API call returns a 403 Forbidden error code along with an ambiguous message — "Action not permitted." Further investigation shows that the application sends the user's full credit card number to the payment gateway API, instead of just the last four digits as required by security protocols.

This discrepancy between expected and actual behavior indicates a bug in the payment processing logic within the application. The evidence points to incorrect data sanitization or masking before sending sensitive information to the API. Reviewing the relevant code snippet confirms that the full credit card number is being passed without any masking or anonymization. After correcting the code to send only the last four digits of the card number, the payment gateway API call succeeds, and the checkout process completes successfully. The logs now reflect a 200 OK response from the API with no errors.

A reviewer might overlook the boundary case where the user's account balance is exactly zero. In this scenario, the application should prevent the checkout process instead of triggering an "Insufficient funds" error. This requires additional logic to handle cases where the available balance is insufficient, even if it's technically not negative. Adding a check for zero balance and displaying an appropriate message would ensure a more robust and user-friendly experience.

## 20) Integration/e2e exit checklist

> **4.3.20 · Nina Brooks · Verification report**
>
> Define what must be true to consider end-to-end behavior verified.
>
> **human review** · Exercise an integrated flow, a failure and a recovery on a clean build.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When integrating new code changes that affect multiple components, ensure all interactions function as expected across the system. This requires both integration tests focusing on component-level communication and end-to-end (E2E) tests simulating real user journeys through the entire application.

Before starting E2E testing, review the relevant feature specifications and user stories to understand the intended behavior for each scenario. Identify all components involved in these scenarios and define clear inputs and expected outputs for each interaction. This understanding forms the basis for creating comprehensive test cases that cover various aspects of the system's functionality.

To verify end-to-end behavior, execute automated tests that simulate a complete user workflow. For example, consider a scenario where a user changes a meeting time across different time zones. The E2E test should initiate the process by having the user select a meeting and then modify its time, ensuring the change reflects accurately in all relevant components, including calendars, notifications, and attendee lists.

If the test fails to produce the expected outcome, analyze the logs and error messages to pinpoint the source of the issue. This could involve debugging individual components or investigating communication failures between them. Once the root cause is identified, implement the necessary fixes and retest the scenario until it passes.

For instance, if the time change doesn't update across all affected components, check the database for inconsistencies or investigate potential issues within the time zone conversion logic. If a notification fails to send, examine the communication channels and ensure proper configuration.

Document each test case with its inputs, expected outputs, and any observed deviations during execution. Store this evidence in a centralized repository accessible to all team members. This documentation serves as a valuable resource for future reference, troubleshooting, and ensuring consistent testing practices across the development cycle.

Consider an E2E test simulating a user scheduling a meeting across multiple time zones. The user selects participants from different locations, sets the meeting time in their local timezone, and confirms the scheduling. The expected outcome is that all participants receive invitations with the correct meeting time displayed in their respective timezones. However, during testing, some participants report receiving invitations with an incorrect meeting time.

Analyzing the logs reveals that the time zone conversion logic within the invitation generation component was incorrectly handling daylight saving time transitions. This resulted in invitations displaying the meeting time one hour off for users located in regions undergoing a DST shift. The evidence before recovery included log entries showing the incorrect time zone conversions and user reports detailing the misaligned meeting times. After fixing the time zone conversion logic, subsequent tests successfully generated invitations with accurate meeting times across all participating time zones.

A boundary case a reviewer might miss is when a user schedules a meeting at the exact moment of a DST transition. The system should accurately handle this scenario by adjusting the meeting time accordingly to reflect the new timezone offset. Verifying this requires testing meetings scheduled precisely at the transition time and ensuring all participants receive invitations with the correct meeting time in their local timezone, considering the DST shift.

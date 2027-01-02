# Phase 3.3 — Coding Standards & Style

Teamroom working edition · Draft for independent review

Define coding conventions so autonomous changes remain consistent and maintainable.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Iris Patel · Code reviewer

## 1) Readability-first rule

> **3.3.1 · Iris Patel · Implementation handoff**
>
> Prefer explicit, boring code over cleverness; prioritize maintainability.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When changing code, always prioritize readability over cleverness. This means choosing clear, explicit solutions even if they seem less elegant. The goal is to make your code easy for anyone, including yourself in the future, to understand and maintain.

To ensure this principle is followed, all code changes must undergo a review process. Before submitting a pull request, developers should carefully consider whether their solution prioritizes clarity over cleverness. This involves asking questions like — Is the logic immediately understandable? Are variable names descriptive and meaningful? Does the code follow established naming conventions?

Consider a scenario where an event planner needs to update meeting times across different time zones. A developer might be tempted to write a complex formula to handle the time conversions. However, a more readable approach would be to use a dedicated library or function designed for this purpose. This library likely already includes error handling and timezone support, making the code simpler and more reliable.

Let's assume the developer chooses to use a time zone library. The expected outcome is that the code accurately updates meeting times in all relevant time zones while remaining clear and concise. The specific input would be the original meeting time and the target time zones. The output should be the updated meeting times in each time zone, clearly formatted for display.

A potential failure scenario could occur if the developer incorrectly configures or uses the time zone library. This might result in inaccurate meeting times or unexpected errors. To recover from this, the developer would need to carefully review the library documentation and ensure they are using it correctly. They should also test their code thoroughly with different input values to verify accuracy.

A colleague reviewing the pull request can verify these claims by examining the code itself. They should look for clear variable names, descriptive comments, and adherence to established coding conventions. Additionally, they can run tests to ensure that the time zone conversions are accurate across different scenarios.

Consider a scenario where a developer needs to calculate the total price of an order, including shipping costs. They could write a complex formula that incorporates multiple variables and conditional statements. However, a more readable approach would be to break down the calculation into smaller, more manageable steps.

Let's say the defect symptoms are unexpected prices for orders with free shipping or incorrect calculations when applying discounts. Reviewing the code reveals a tangled formula where discount logic is intertwined with shipping cost calculations. Variable names like "x" and "y" lack clarity, making it difficult to understand the flow of the calculation. The evidence before recovery shows a confusing mix of arithmetic operations and conditional statements within a single line of code.

After applying the Readability-first rule, the developer refactors the code into separate functions for calculating shipping costs, applying discounts, and determining the final price. They use descriptive variable names like "shippingAmount" and "discountPercentage." Comments explain each step of the calculation. The evidence after recovery shows a clear and organized structure with well-defined functions and meaningful variable names. A reviewer might miss the boundary case where a customer qualifies for both free shipping and a discount. This scenario could lead to an incorrect final price if the code doesn't properly handle overlapping conditions.

## 2) Naming conventions

> **3.3.2 · Iris Patel · Implementation handoff**
>
> Define naming for files, modules, functions, variables, types, and tests.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define file names for every project using the format `<project_name>_<module_purpose>`. For example, a module handling sensor readings would be named `field_data_sensor`. The project name is always derived from the official project title. Module purpose should be concise and descriptive of its function.

Before naming modules, review the current project architecture document for existing modules and their purposes. If no documentation exists, create an issue in GitHub requesting one. This ensures consistency and avoids naming conflicts. Verify module names by comparing them to the architecture document. If a conflict arises, propose a solution in a new GitHub issue.

When naming functions, use verbs followed by the object acted upon. For instance, `record_measurement` or `process_data`. Adjectives should be used sparingly and only when they clearly modify the verb's meaning. Avoid abbreviations unless widely recognized within the project.

Consider this example — a function that records sensor readings when connectivity is lost. The function name could be `log_reading_offline`. This clearly describes the action (logging) and the context (offline). Verify function names by checking their usage in the codebase and ensuring they accurately reflect the performed actions. If inconsistencies exist, address them through GitHub pull requests.

Variables should be named using nouns or noun phrases that describe their content. For example, `sensor_reading`, `connection_status`. Choose descriptive names over generic ones like `x` or `data`.

Assume a field worker records a measurement when the device loses connectivity. The variable holding this measurement could be named `offline_reading`. This clearly indicates its purpose and context. Verify variable names by examining their usage in the code and ensuring they accurately reflect the stored data. If ambiguous names are found, update them through GitHub pull requests.

Types should be named using nouns or noun phrases that describe their nature. For example, `SensorReading`, `ConnectionStatus`. Adhere to established naming conventions for built-in types.

A developer implemented a function to calculate average sensor readings over time. The function was named `calculate_average` which is generally acceptable. However, during code review, it was noticed that the function also handled outlier detection and filtering. This expanded functionality made the name `calculate_average` misleading. The reviewer suggested renaming the function to `process_sensor_data` as it more accurately reflected its complete purpose.

Before the change, the evidence of the defect was the function's docstring which only described calculating averages. The code itself showed outlier detection and filtering logic, creating a discrepancy between the name and actual functionality. After the renaming, the docstring was updated to reflect the expanded role of the function. The code itself remained unchanged, but the clear and accurate name `process_sensor_data` now aligned with its true purpose.

A potential boundary case a reviewer might miss is if the function's primary goal was indeed calculating averages, but it also included outlier detection as a secondary feature. In this scenario, the reviewer might accept `calculate_average` if the outlier detection logic was minimal and commented out or disabled by default. However, this could lead to confusion in the future if the outlier detection becomes more prominent or essential to the function's overall purpose.

## 3) Error handling conventions

> **3.3.3 · Iris Patel · Implementation handoff**
>
> Define how errors are represented, logged, and surfaced to the user.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Engineers must define how errors are represented, logged, and surfaced to users. This ensures consistent handling across the codebase and aids in debugging and issue resolution. Before starting, review existing error handling practices in similar components. Analyze their strengths and weaknesses. Identify any inconsistencies or areas for improvement.

The process begins with defining a standardized error representation. Use a structured format that includes an error code, a descriptive message, and relevant context information. This allows for automated parsing and categorization of errors. For example, use a JSON object with keys like "code", "message", and "details". Ensure the error codes are unique and meaningful.

Next, establish logging conventions for errors. Log errors at an appropriate severity level based on their impact. Use a consistent format for log entries, including timestamp, component, error code, and message. Consider using a dedicated logging library to simplify this process. For example, log critical errors with a "ERROR" severity level, while less severe issues can be logged as "INFO".

Errors should be surfaced to users in a clear and concise manner. Avoid displaying technical details that are not helpful to the user. Use user-friendly language and provide guidance on how to resolve the issue. For example, if a file upload fails, display an error message like "There was an issue uploading your file. Please try again later."

A potential failure scenario involves incorrect logging of error information. This can occur due to typos in log messages or improper use of severity levels. To recover, review log entries manually and correct any inconsistencies. Implement automated checks to ensure that logs are formatted correctly and contain all required information. Use a tool like grep to search for specific error codes in log files.

Evidence of successful implementation includes consistent error representation across the codebase, well-formatted log entries with appropriate severity levels, and user-friendly error messages. Conduct regular code reviews to ensure adherence to these conventions. Utilize automated testing tools to verify that errors are handled correctly and logged as expected.

Consider a function that fetches user data from an external API. The function should return a JSON object containing the user's information if successful. If there is an error, it should return an error code along with a descriptive message. Initially, the function logs errors using a simple `print` statement, making it difficult to track and analyze errors.

The symptom observed is that errors are not consistently logged and are often difficult to find in the console output. Upon investigation, the evidence reveals inconsistent logging practices within the function. Some errors are logged with detailed information, while others only contain basic error codes. After implementing standardized logging conventions, all errors are now logged with a consistent format, including timestamp, component (API request), error code, and a descriptive message. This allows for easier analysis and debugging of issues related to API requests.

A boundary case the reviewer might miss is how the function handles network connectivity issues. If the network connection is lost during the API request, the function may not handle this gracefully. The function should log a specific error code indicating a network failure and provide a user-friendly message suggesting that the user check their internet connection. This ensures that users are informed about the issue and can take appropriate action.

## 4) Input validation conventions

> **3.3.4 · Iris Patel · Implementation handoff**
>
> Define where validation happens and how to keep it consistent.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Identify each place where a proposed value crosses a trust boundary. Start with the product rule and express it as a short contract that people can test. State the allowed data types, size limits, required fields, permitted values and relationships among fields. Decide which conversions are intentional. A blank string, a missing value and a numeric zero can have three different meanings. Preserve those distinctions until the contract explicitly equates them. Ask the product owner to settle ambiguous cases before encoding an assumption in several clients.

Use early feedback in the interface to help the person correct a mistake. Enforce the same rule in the trusted service whenever it accepts data. The browser can be stale, unavailable or replaced by another client. Use one shared validator where the runtimes permit it. Where two languages require separate implementations, maintain a table of identical input and expected result pairs and run it against both. Check the shape of an incoming request before doing expensive work. Resolve the authenticated actor and allowed scope before reading protected records or returning detailed errors about them.

Consider a shared reading list that stores a title, an optional due date and a priority. A person enters three spaces as the title and chooses the last day of February. The agreed rule trims the title and requires at least one visible character. The calendar rule accepts a real date in the chosen year. A pattern that checks the number of digits alone lets an impossible day through. Test the twenty ninth of February in a leap year and again in a neighboring year. For a date with no time of day, keep the calendar value intact through saving and display. Converting it through a different time zone can show the previous day.

Apply the rules at the last point where the service can still reject the change without a partial write. Treat record ownership, the expected prior revision and current permissions as conditions that can change during processing. After a long calculation, compare those conditions again inside the write transaction. If another member has changed the record, reject the stale write, explain how to reload the current version and preserve the user's draft where practical. Repeating the original request blindly can erase the other person's work.

Give errors a stable meaning that each client can translate into a useful correction. Point to the invalid field when doing so is safe. Avoid echoing the entire request or storing rejected values in logs. For unexpected input sizes, reject the request before allocating unbounded storage. Include a valid case just below the limit, the exact boundary and a case just above it. Verify that rejection leaves the saved state unchanged.

Attach the accepted contract, boundary fixtures, observed responses and before and after record counts to the review. Iris checks that an alternate entry point cannot bypass the rule. Nina repeats a rejection through the service with browser checks disabled in the test fixture. When an older stored record violates a new rule, define a reviewed conversion or recovery path and preserve the original until the owner confirms the result.

## 5) Logging conventions

> **3.3.5 · Iris Patel · Implementation handoff**
>
> Define structured logging fields and what must never be logged.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Always log errors that cause an application to halt or fail. Record the error type, a brief description, and any relevant context. For example, if a database query fails, log "Database Error — Query failed with code 404 - Not Found" along with the executed query and the affected table name.

Before logging, ensure you have a structured format for your logs. Each log entry must include the timestamp, log level (INFO, ERROR, WARNING, DEBUG), component making the log entry, a unique identifier for the request or transaction, and the actual message. This structure allows for easier parsing and analysis of logs.

Verify that all logging statements adhere to this format. Use automated tools like linters or static analyzers configured to check for proper logging conventions. If inconsistencies are found, correct them before submitting your code changes. A successful verification will output a clean report with no warnings or errors related to logging.

A common failure scenario is mixing different log levels inappropriately. For instance, logging an INFO message at the ERROR level can lead to excessive noise in logs and obscure actual error messages. To recover from this, review all logging statements and ensure they are categorized correctly based on their severity.

For example, consider a situation where a user attempts to access a restricted resource. Log this event as an INFO message with details like the user's ID, the attempted action, and the timestamp. However, if the system encounters a database error while processing the request, log it as an ERROR message, including the specific error code and any relevant stack trace information.

Always remember that sensitive data like API keys, passwords, or customer credit card numbers should never be logged. If you encounter a situation where logging sensitive information seems necessary, consult with Iris, the independent code reviewer, to explore alternative solutions like anonymization or encryption before proceeding.

Imagine a scenario where an e-commerce application encounters an issue while processing a user's order. The user attempts to purchase a product but receives an error message stating "An unexpected error occurred." Upon investigation, logs reveal inconsistent logging practices. Some log entries include the user ID and order details, while others lack crucial context like the specific API call that failed. This inconsistency hinders troubleshooting efforts as it becomes difficult to pinpoint the exact cause of the error.

Before recovery, the logs might contain messages like "Order processing initiated" followed by "Database Error — Unknown issue." This lacks specificity regarding which database operation failed and the affected order details. The evidence would be incomplete log entries with missing timestamps, component names, and request identifiers. After implementing structured logging conventions, the logs would clearly state "User ID — 12345 - API Call — /orders/create - Database Error — Query failed with code 500 - Internal Server Error."

A reviewer might miss a boundary case where an order is successfully processed but encounters a minor issue during shipping confirmation. In this scenario, the application might log a WARNING message instead of an ERROR, potentially leading to overlooking a potential problem. The reviewer should ensure that all relevant events, even those not causing immediate failures, are logged with appropriate severity levels and context for future analysis and debugging.

## 6) Type safety conventions

> **3.3.6 · Iris Patel · Implementation handoff**
>
> Define how types are used (TypeScript/Python typing/etc) and what “good enough” means.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define type annotations for all functions and variables in your code. Use the most specific type possible while maintaining readability. For example, use `string` instead of `object`, and `number` instead of `any`. This improves code clarity and helps catch potential type errors early on during development.

Verify type annotations by running a static type checker. Tools like TypeScript's built-in compiler or MyPy for Python can identify type inconsistencies and potential issues. If the type checker reports an error, review the code carefully to ensure that the types used are accurate and consistent with the function's purpose.

Consider a scenario where a user selects a high contrast view on a shared tablet. The application needs to update the display colors accordingly. Define a `theme` variable with a type like `enum('light', 'dark')`. Functions handling color changes should accept this `theme` as input and return adjusted color values based on the selected theme.

For instance, a function `calculateTextColor(backgroundColor — string, theme — enum('light', 'dark')) — string` could determine the appropriate text color based on the background color and the current theme. This explicit type definition ensures that only valid themes are used and helps prevent unexpected behavior.

A potential failure scenario arises if a developer mistakenly passes an invalid theme value to a function. For example, using `'custom'` instead of 'light' or 'dark'. The type checker would flag this error, preventing the application from crashing due to a type mismatch.

To recover from such a failure, correct the input value to match one of the valid enum options. Ensure that all functions expecting a theme parameter are explicitly typed with the `enum('light', 'dark')` type. Review your code for any instances where an invalid theme value might be passed and update them accordingly. The evidence for this process is found in the static type checking reports generated by tools like TypeScript's compiler or MyPy. These reports clearly indicate any type errors detected, allowing developers to pinpoint and address the issues effectively.

Imagine a function `calculateDiscount(price — number, discountPercentage — string)` responsible for applying a discount to a product's price. The function aims to calculate the discounted price based on the provided price and discount percentage as a string. However, the code lacks type safety conventions. A user inputs "15%" as the discount percentage, leading to a runtime error because the function attempts to directly subtract a string from a number.

Before recovery, the evidence would be a runtime error message indicating a type mismatch during the subtraction operation. The console logs might display something like "TypeError — Cannot subtract string from number." Examining the code reveals that `discountPercentage` is not explicitly typed as a number, allowing any input, including strings. The developer might initially assume the problem lies with the user input format and focus on validating the input string.

After implementing type safety conventions, the function signature would be modified to `calculateDiscount(price — number, discountPercentage — number)`. This enforces that the discount percentage is always a numerical value. The code now performs the calculation correctly, preventing runtime errors. A reviewer might miss the boundary case where the user inputs a non-numeric string like "fifteen percent". This requires additional input validation to ensure that even if the user enters text, it can be converted to a valid number before being used in the calculation.

## 7) Testing conventions

> **3.3.7 · Iris Patel · Implementation handoff**
>
> Define test naming, structure, fixtures, and what needs unit vs integration coverage.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write unit tests for each function in your code. These tests should verify the expected behavior of the function given specific inputs and outputs.

A test case consists of a setup phase, an execution phase, and an assertion phase. The setup phase defines any necessary data or objects required by the function. The execution phase calls the function with the defined inputs. Finally, the assertion phase verifies that the function's output matches the expected result.

Use descriptive names for your tests to clearly indicate what they are testing. For example, a test verifying that a function calculates the sum of two numbers should be named `test_calculate_sum`. Follow a consistent naming convention throughout your project.

Assume you have a function called `calculate_discount` that takes a price and a discount percentage as input and returns the discounted price. A unit test for this function might look like this — `test_calculate_discount_10percent_discount`. The expected outcome is that the function correctly calculates the discounted price when given a price of 100 and a discount percentage of 10.

If a test fails, investigate the reason for the failure. Review the test case setup, the function's implementation, and any relevant logs or error messages. If necessary, update the test case or modify the function's code to address the issue. Once the issue is resolved, rerun the test to ensure it now passes.

A colleague can review your tests by inspecting the code in a private GitHub repository. Look for test files that follow the naming convention described earlier. Each test file should contain multiple test cases covering different scenarios for the functions being tested. The expected outcomes of each test case are typically defined within the test itself, allowing for easy verification.

Consider a function `calculate_total_price` that takes a list of items, each with a price and quantity, and calculates the total price. A colleague requests a preview of your trail guide draft for this function. They notice that when testing with an empty list of items, the function returns a value other than zero. This is unexpected behavior as an empty list should result in a total price of zero.

Inspecting the code reveals that the function uses a loop to iterate through the list of items and calculates the total price by summing up the product of price and quantity for each item. However, the loop has a condition that checks if the list is empty before iterating. If the list is empty, the loop doesn't execute, but the function still returns a non-zero value due to an uninitialized variable being used in the calculation. This defect causes incorrect pricing calculations when dealing with empty shopping carts or order lists.

To fix this, you modify the code to explicitly initialize the total price variable to zero before entering the loop. You also add a unit test case specifically for an empty list of items to ensure that the function now returns zero in this scenario. The colleague can review these changes by looking at the updated code and the new test case. A boundary case the reviewer might miss is testing with a list containing only one item with a price and quantity of zero. This scenario should also return zero, highlighting the importance of thorough testing across various input combinations.

## 8) Dependency usage conventions

> **3.3.8 · Iris Patel · Implementation handoff**
>
> Define how third-party libs are introduced and how to avoid unnecessary deps.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Introduce third-party libraries into projects only after careful consideration and approval.

Before adding a dependency, research its purpose, usage patterns, licensing terms, and potential security vulnerabilities. Analyze if existing code can achieve the desired functionality without introducing an external library. If a dependency is deemed necessary, create a new GitHub issue detailing the rationale for its inclusion. This issue should include links to relevant documentation, license information, and a proposed integration plan.

The CTO will review the proposed dependency based on factors like project requirements, potential impact on code maintainability, and adherence to security best practices. Once approved, proceed with integrating the library into the project. Follow established coding conventions for including dependencies in build files and referencing them within source code. Ensure all necessary configuration changes are documented clearly.

Consider a hypothetical scenario where a research team needs to process large text datasets. They discover a third-party library specifically designed for efficient natural language processing tasks. Before integrating this library, the team creates a GitHub issue outlining its purpose, usage examples, and licensing details. The CTO reviews the issue and approves its inclusion based on the library's proven performance and compatibility with existing project infrastructure.

A potential failure could occur if a dependency introduces unexpected conflicts or bugs into the project. This might manifest as runtime errors, incorrect output, or performance degradation. To recover from such a situation, thoroughly analyze the error logs and identify the source of the issue. Review the dependency's documentation for known issues or workarounds. If the problem persists, consider reverting to a previous version of the library or exploring alternative solutions.

A colleague reviewing your work can inspect the GitHub issue detailing the dependency's rationale and integration plan. They can also examine the code changes made during the integration process, ensuring adherence to coding conventions and best practices. Furthermore, they can assess the project documentation for any updates reflecting the new dependency's usage and potential impact on existing functionality.

Imagine a project utilizes a logging library for recording application events. During development, an engineer notices that log messages are not being written to the intended file. The application functions correctly, but critical information about its operation is missing. Examining the code reveals that the engineer inadvertently used an outdated configuration setting within the logging library's initialization function. This misconfiguration directed logs to a nonexistent file path.

The engineer creates a GitHub issue detailing the observed defect symptoms — missing log messages despite successful application execution. They provide evidence of the incorrect configuration setting in their code and link to the relevant documentation outlining the correct syntax for specifying the log file path. After reviewing the issue, the CTO approves a fix that involves updating the configuration setting to the correct value. The engineer implements this change, tests it thoroughly, and submits a pull request with updated code and test cases.

A colleague reviewing this pull request might miss a boundary case — what happens if the specified log file path already exists but belongs to a different application? This could lead to unexpected data overwriting or permission issues. To address this potential concern, the reviewer should encourage the engineer to add robust error handling within the logging library's initialization function. This would ensure that the application gracefully handles scenarios where the specified log file path is invalid or already in use by another process.

## 9) API boundary conventions

> **3.3.9 · Iris Patel · Implementation handoff**
>
> Define what belongs in UI vs service layer vs data layer.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Engineers must define clear API boundaries between the UI, service, and data layers. This ensures code remains consistent and maintainable. A conference organizer wants to export a schedule accessible on mobile devices. We assume this involves displaying event times, locations, and speakers.

Before writing any code, engineers must document the API boundary for this feature in a private GitHub issue. The documentation should specify which layer handles each task — UI, service, or data. For example, fetching speaker names from a database belongs to the data layer. Constructing the mobile-friendly schedule view belongs to the UI layer.

Once the API boundaries are defined, engineers can implement the code changes. The UI layer would request the schedule data from the service layer via an API endpoint. The service layer would then retrieve the data from the data layer and format it for the UI.

Consider this example — the UI requests a list of events by date. The UI layer calls a service function like `getEventsByDate()`. This function queries the data layer's database for events matching the given date. The data layer returns a JSON response containing event details. The service layer then processes this data and sends it back to the UI layer as a structured object.

If a verification step fails, engineers must investigate the issue and correct it before proceeding. For example, if the data layer returns an empty result set when querying for events, the engineer must check the database schema and query logic. They may need to update the query or database structure to ensure accurate data retrieval.

Evidence of API boundary adherence can be found in the code itself and the private GitHub issue documentation. Colleagues reviewing the pull request can inspect the function calls between layers, ensuring they adhere to the defined boundaries. They can also review the issue documentation for clarity and completeness.

A developer implements a feature to display speaker bios on the conference website. They write a function in the service layer called `getSpeakerBio(speakerId)` that directly queries the database for the speaker's bio text. This violates API boundaries because the service layer should not directly interact with the database. Instead, it should rely on the data layer to retrieve this information.

The defect symptoms are slow performance and potential security vulnerabilities. The direct database query in the service layer bypasses any data access control mechanisms implemented by the data layer. A reviewer might miss this issue because they focus primarily on the functionality of the `getSpeakerBio()` function without scrutinizing its implementation details. They may assume that the service layer has a legitimate reason to interact with the database, especially if the bio text is relatively short and frequently accessed.

To recover from this defect, the developer refactors the `getSpeakerBio()` function to call a data layer function like `getDataLayer().fetchSpeakerBio(speakerId)`. The data layer then handles the database query securely and efficiently, returning the speaker's bio as a JSON object. The evidence before recovery is a direct SQL query within the service layer function code. After recovery, the code shows a clear call to the data layer function, demonstrating adherence to API boundaries. A reviewer should meticulously examine each function call within the service layer to ensure it leverages appropriate data layer functions instead of directly interacting with the database.

## 10) State management conventions

> **3.3.10 · Iris Patel · Implementation handoff**
>
> Define how state is stored and updated to prevent bugs.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Store state changes in dedicated functions. Each function handles one specific change to the state. This keeps changes isolated and easy to track. For example, a function `update_user_profile(new_data)` modifies the user profile data based on the provided input.

Before writing code for state management, review existing state structures. Understand how data is currently stored and accessed. Use this knowledge to design new functions that integrate seamlessly with the existing system. Document any assumptions about existing state structures in a GitHub issue linked to the pull request. If inconsistencies exist, address them before proceeding with state management changes.

When implementing a new state management function, ensure it adheres to defined naming conventions. Functions should be descriptive and clearly indicate their purpose. For instance, `increment_counter(counter_id)` accurately reflects its role in increasing a specific counter value. Follow the established coding style guide for formatting and indentation.

Consider this example — you need to update a user's email address. Create a function named `update_user_email(user_id, new_email)`. This function retrieves the user's data based on the provided ID, updates the email field with the new value, and saves the changes. Always validate input before updating state to prevent unintended consequences.

A potential failure scenario occurs when a state update function encounters an error during execution. Implement robust error handling mechanisms within the function. Log errors appropriately and consider raising exceptions to signal issues. If an error occurs, revert any partial state updates to maintain data integrity. Use debugging tools to identify the root cause of the error and fix it accordingly.

For verification, review the code for adherence to defined conventions. Check if functions are named correctly, follow established coding style, and handle errors effectively. Examine the test suite associated with the pull request to ensure comprehensive coverage of state management functions. If evidence is missing or incomplete, flag it in the GitHub issue thread and seek clarification from the developer.

Imagine a function `add_item_to_cart(user_id, item_id)` responsible for adding an item to a user's shopping cart. A user reports that after adding several items, their cart shows fewer items than expected. Investigating the issue reveals that the function incorrectly increments a global counter instead of updating the specific user's cart data. This leads to multiple users sharing the same cart count, causing inaccurate reflections of individual carts.

Before recovery, the evidence points to inconsistent cart counts across users and a lack of user-specific cart data updates. Examining the `add_item_to_cart` function reveals the global counter increment instead of updating the relevant user's cart data structure. After fixing the issue, the code now correctly updates the user's specific cart data when adding an item. User reports confirm that their carts accurately reflect the added items, and individual cart counts are consistent.

A boundary case a reviewer might miss is handling duplicate item additions. The function should prevent adding the same item multiple times to a single user's cart. Without this check, users could accidentally add the same item repeatedly, leading to inflated cart counts and potential confusion during checkout. Reviewing the code for this edge case ensures that the `add_item_to_cart` function handles duplicate additions gracefully, preventing unintended consequences.

## 11) Concurrency conventions

> **3.3.11 · Iris Patel · Implementation handoff**
>
> Define rules for async code, locks, and race condition avoidance.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Always use explicit locking mechanisms when accessing shared data. This prevents race conditions where multiple threads modify the same data simultaneously, leading to unpredictable and incorrect results. Choose appropriate lock types based on the concurrency needs. For example, mutexes are suitable for protecting critical sections of code, while semaphores can be used to control access to a limited number of resources.

Before implementing any concurrency logic, understand the shared data structures involved and identify potential points of contention. Analyze how different threads might interact with these structures and determine the necessary locking strategies. Document your decisions clearly in comments within the code. This helps other developers understand the rationale behind the chosen concurrency approach.

Implement locks strategically to minimize the scope of critical sections. Only lock the specific data that needs protection during a given operation. Avoid unnecessary locking as it can introduce performance bottlenecks. When acquiring a lock, ensure proper release after the protected section is completed. Failure to release locks can lead to deadlocks where threads are indefinitely waiting for each other to release held resources.

Consider using a hypothetical example — imagine two threads accessing and updating a shared counter variable. To prevent race conditions, both threads should acquire a mutex before reading or modifying the counter. After completing their operations, they should release the mutex. This ensures that only one thread can access and modify the counter at any given time, guaranteeing data integrity.

A potential failure scenario involves a thread acquiring a lock but failing to release it due to an exception or unexpected termination. This can lead to a deadlock where other threads waiting for the same lock are unable to proceed. Implement robust error handling mechanisms within your code to ensure that locks are always released properly, even in case of failures. Consider using finally blocks or dedicated cleanup routines to guarantee lock release.

The evidence for proper concurrency implementation can be inspected through code reviews and automated testing. Reviewers should verify the presence of appropriate locking mechanisms, correct lock acquisition and release patterns, and adherence to documented conventions. Automated tests can simulate concurrent execution scenarios to ensure that data integrity is maintained and race conditions are avoided.

Consider a scenario where two threads are responsible for updating a shared product inventory database. One thread handles incoming purchase orders, while the other manages outgoing shipments. Both threads access the same inventory records to adjust stock levels. Without proper concurrency control, this can lead to inconsistencies. For instance, if both threads simultaneously decrement the stock level of a popular item by one, the final count could be lower than expected, resulting in inaccurate inventory reports and potential fulfillment issues.

The defect symptoms would manifest as discrepancies between reported inventory levels and actual stock on hand. Inventory reports might show incorrect quantities, leading to confusion and difficulties in fulfilling orders. Before recovery, evidence might include log entries indicating simultaneous access to the same inventory records by both threads, coupled with inconsistent database values reflecting the race condition. After implementing appropriate concurrency control, such as using a mutex to protect shared inventory data, the logs would demonstrate synchronized access, ensuring that only one thread modifies the inventory at a time. Database values would consistently reflect accurate stock levels.

A boundary case a reviewer might miss involves asynchronous operations triggered by successful order processing or shipments. These asynchronous tasks could potentially access and modify the same inventory records without proper synchronization. The reviewer should scrutinize not just direct interactions between threads but also any indirect dependencies through asynchronous processes to ensure comprehensive concurrency control.

## 12) Performance conventions

> **3.3.12 · Iris Patel · Implementation handoff**
>
> Define when to optimize, what to measure, and how to avoid premature optimization.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When changing code that affects meeting scheduling across time zones, always profile the impact on performance before and after the change. This ensures you understand the baseline performance and can measure the effect of your modifications.

To profile performance, use a tool like our internal profiler to record execution times for critical functions involved in meeting time adjustments. Focus on measuring the time spent calculating new meeting times across different time zones, updating database records, and sending notifications.

Assume the event planner changes a meeting from 10:00 AM PST to 2:00 PM EST. Input this change into your code. The expected outcome is for the system to correctly calculate the new meeting time in all relevant time zones (e.g., 1:00 PM MST, 6:00 PM GMT) and update the database accordingly.

A possible failure scenario is an incorrect calculation due to a bug in the time zone conversion logic. This could result in meetings being scheduled at the wrong times, causing confusion and inconvenience. To recover from this, carefully review the code responsible for time zone calculations. Debug the issue and re-run the profiler to verify the fix.

Evidence of successful performance profiling includes the raw data collected by the profiler, along with a clear interpretation of the results. This should demonstrate that the system performs efficiently before and after the change, highlighting any significant improvements or regressions in execution times.

Remember that premature optimization is often counterproductive. Focus on identifying actual performance bottlenecks through profiling before implementing complex optimizations. Always prioritize writing clean, maintainable code first, then optimize only when necessary based on concrete performance data.

Consider a scenario where the event planner needs to send out meeting invitations. The initial implementation involves looping through all attendees and individually sending an email invitation. Profiling reveals that this process takes significantly longer than expected, especially for large events with many attendees. The profiler shows that 90% of the time is spent on sending individual emails.

Analyzing the code, we discover that each email is being sent as a separate request to the mail server. This creates unnecessary overhead and slows down the entire process. The solution involves batching multiple invitations into a single email message. After implementing this change, the profiler now shows that the time spent sending invitations is reduced by 80%. The evidence of success includes comparing the original profiler output with the updated results, demonstrating a clear improvement in execution time.

However, a reviewer might miss a boundary case where there are only a few attendees. In this scenario, batching emails could potentially increase overhead due to the additional processing required for combining messages. To address this, implement a threshold for batching based on the number of attendees. For smaller events, individual emails can be sent, while larger events benefit from batching. This ensures that the performance optimization is effective across all event sizes without introducing unnecessary complexity.

## 13) Security conventions

> **3.3.13 · Iris Patel · Implementation handoff**
>
> Define safe patterns for auth, secrets, and untrusted input.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When developing code for handling user-provided data, always assume the input is malicious. Treat it as untrusted and sanitize it before using it in any application logic. This prevents vulnerabilities like SQL injection or cross-site scripting (XSS) attacks.

Input validation should be done at multiple stages. First, ensure the input type matches the expected format. For example, if a field requires an integer, check that the input can be converted to an integer without errors. Second, validate the input range. If a field expects values between 1 and 100, reject any input outside this range. Finally, use parameterized queries or prepared statements when interacting with databases to prevent SQL injection attacks.

For authentication, use strong password policies and multi-factor authentication (MFA) whenever possible. Store passwords securely using hashing algorithms like bcrypt or Argon2. Never store passwords in plain text. Implement role-based access control (RBAC) to limit user permissions based on their roles. Regularly audit user accounts and revoke unnecessary privileges.

When handling secrets, such as API keys or database credentials, use environment variables or a dedicated secrets management system. Avoid hardcoding secrets directly into the code. Employ secure communication protocols like HTTPS for transmitting sensitive information. Rotate secrets regularly and implement access controls to restrict who can view or modify them.

Consider using a web application firewall (WAF) to filter malicious traffic and protect against common web attacks. Regularly update software libraries and dependencies to patch known vulnerabilities. Conduct penetration testing and security audits to identify weaknesses in your systems. Implement logging and monitoring to track suspicious activity and respond to incidents promptly.

Let's say a field worker uses a device to record measurements. The device might lose connectivity temporarily, causing the measurement to be stored locally before being uploaded. When connectivity is restored, the device should securely transmit the measurement data to the server. The input for this scenario would be the measurement data recorded by the field worker.

The expected outcome is the secure transmission of the measurement data to the server. This involves encrypting the data before transmission and using a secure communication protocol like HTTPS. If the transmission fails, the device should retry after a configurable delay. If multiple retries fail, it should log the error and notify the user. A colleague reviewing this code can inspect the implemented encryption algorithm, the chosen communication protocol, and the error logging mechanism to verify these claims.

Imagine a web application allowing users to create profiles. A developer implements a feature to display user-provided nicknames on their profile pages. The code snippet for this feature fails to sanitize user input, leading to an XSS vulnerability. When a malicious user enters JavaScript code into their nickname field, it gets directly displayed on their profile page and executed by other users' browsers. This can result in various attacks, such as stealing cookies, redirecting users to malicious websites, or displaying unwanted content.

Before the issue is identified, evidence might include reports from users experiencing unexpected behavior on profile pages, such as pop-up windows, altered page content, or redirects to unfamiliar sites. Browser developer console logs could show JavaScript errors or suspicious code execution. Network traffic analysis might reveal requests to malicious domains originating from user browsers. After implementing a fix, the vulnerability is eliminated, and user reports of unexpected behavior cease. Browser console logs no longer display suspicious code execution, and network traffic analysis shows no communication with malicious domains.

A reviewer might miss the boundary case where a user enters special characters that are not explicitly identified as malicious but can still cause unintended consequences. For example, entering a sequence of HTML tags like `<img src="x" onerror="alert('XSS')">` could bypass basic input sanitization checks and trigger an alert box in other users' browsers. Thoroughly testing various input combinations, including edge cases and boundary values, is crucial to identify such vulnerabilities.

## 14) Accessibility conventions (UI)

> **3.3.14 · Iris Patel · Implementation handoff**
>
> Define patterns that ensure accessible UI (labels, focus, contrast).
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Implement consistent accessibility conventions for all UI elements. This ensures users with disabilities can interact with the software effectively. Follow established patterns for labels, focus indicators, and color contrast to meet WCAG guidelines.

Before starting, review the current coding standards document and relevant sections of the WCAG 2.1 specification. Understand the specific requirements for each element type (buttons, links, forms) and how they relate to accessibility. Ensure you have access to the necessary documentation and tools for verifying code compliance.

For every new UI element or modification to an existing one, start by defining its purpose and intended user interaction. Clearly label all interactive elements with concise and descriptive text that accurately reflects their function. Use semantic HTML tags like `<button>`, `<input>`, and `<label>` to structure the code and improve screen reader compatibility.

Consider a button labeled "Submit Form". Ensure this label is visible, unambiguous, and directly associated with the form it controls. Use ARIA attributes like `aria-label` or `aria-labelledby` if necessary to provide additional context or descriptions for complex elements. For example, an icon button might use `aria-label="Save Changes"` to clarify its function.

A potential failure could occur if a UI element lacks a clear label or if the contrast between text and background colors is insufficient. Use automated accessibility testing tools like Lighthouse or Axe to identify these issues early in the development process. If a tool flags an issue, investigate the specific cause and implement the necessary corrections. For example, adjust the font size, color palette, or add alternative text descriptions to improve readability and contrast.

The evidence for successful implementation can be found in the code review comments and pull requests associated with each UI element change. These should clearly document the accessibility considerations taken, any specific WCAG guidelines addressed, and the rationale behind design choices. Automated testing reports should also be included as evidence of successful verification.

Consider a search bar implemented as an input field without any visual cues indicating its functionality. A user navigating with a screen reader would not understand that this field is meant for entering search queries. This lack of clear labeling violates WCAG guidelines and hinders accessibility. The defect symptoms include users unable to identify the search bar's purpose, leading to confusion and frustration. Evidence before recovery might show HTML code lacking a descriptive label tag for the input field. Automated testing tools would likely flag this issue as a violation of the "Labels" guideline in WCAG 2.1.

After implementing the fix, the code should include a clear label associated with the input field using the `<label>` tag. For example — `<label for="search-input">Search:</label><input type="text" id="search-input">`. This explicit labeling allows screen readers to announce "Search:" before reading the input field's content, providing users with crucial context. Automated testing tools would now report successful compliance with the "Labels" guideline.

A reviewer might miss a boundary case where the search bar functionality is triggered by pressing Enter instead of clicking a separate button. While the label issue is addressed, the lack of clear indication for this alternative interaction could still pose an accessibility challenge. A good practice would be to include additional ARIA attributes like `aria-describedby` to associate a tooltip or descriptive text with the input field, explicitly mentioning the "Enter key" functionality. This ensures users understand all possible ways to interact with the search bar, regardless of their assistive technology preferences.

## 15) Internationalization conventions

> **3.3.15 · Iris Patel · Implementation handoff**
>
> Define patterns for locale/time/currency if relevant.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When importing product data, always ensure the code handles potential duplicates correctly. This process involves identifying duplicate codes and resolving them according to predefined internationalization conventions.

Product data imports may contain lists of products with unique identifiers (product codes). These codes must adhere to specific international standards to ensure accurate representation across different regions and languages. For instance, product codes might need to accommodate varying character sets, number formats, or separators based on the target locale.

To handle potential duplicates, use a consistent algorithm for identifying and resolving them. This algorithm should consider factors like case sensitivity, whitespace trimming, and potentially transliteration if dealing with non-Latin characters. Once duplicates are identified, apply pre-defined rules for handling them. These rules might involve merging product data, flagging duplicates for manual review, or generating unique identifiers based on the original codes.

Consider a scenario where a catalog editor imports a list containing two products with the same code — "ABC123" and "abc123". Applying internationalization conventions means treating these as duplicates regardless of case differences. The algorithm should normalize both codes to lowercase ("abc123") before comparison. If the normalized codes match, the system flags them as duplicates, allowing for further action based on predefined rules.

A potential failure scenario occurs when the input data contains product codes with different formats or separators due to inconsistencies in source systems. For example, one code might use a hyphen ("product-123") while another uses an underscore ("product_123"). The algorithm should handle such variations by normalizing the codes before comparison. This normalization could involve removing non-alphanumeric characters and standardizing separators.

A colleague reviewing this process can inspect the implemented algorithm, the data transformation logic, and the handling of duplicate cases. They can also test the system with various input scenarios, including those with different formats, case variations, and potential transliteration challenges. Successful execution of these tests, combined with clear documentation of the algorithm and its rationale, provides evidence of proper internationalization implementation.

Imagine a scenario where the system processes product data from a European supplier who uses commas as decimal separators (e.g., "12,50") while another supplier from the US uses periods (e.g., "12.50"). During import, if the system doesn't account for these regional differences, it might misinterpret the numerical values, leading to incorrect calculations and potentially inaccurate product pricing or inventory management.

Symptoms of this defect would include discrepancies in displayed prices, inconsistencies in order totals, and potential errors in financial reporting. Evidence before recovery could involve logs showing incorrect decimal separators being used in calculations, database records containing inconsistent numerical values, and user reports of price discrepancies. After implementing internationalization conventions, the system should correctly normalize these values based on the locale information associated with each supplier. Logs would reflect consistent decimal separators used in calculations, database records would accurately store numerical data, and user reports of price discrepancies would be resolved.

A boundary case a reviewer might miss is handling currencies with different symbol positions. For example, some currencies like the Japanese Yen (¥) place the symbol before the numeric value, while others like the US Dollar ($) place it after. The system should account for these variations by using locale-specific formatting rules to ensure accurate currency representation and avoid confusion during financial transactions.

## 16) Documentation conventions

> **3.3.16 · Iris Patel · Implementation handoff**
>
> Define how to document code and how docs are kept in sync.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Document all code changes before committing them. This ensures clarity and traceability for yourself and other developers. Documentation should be concise, accurate, and focus on the "why" behind the change rather than just the "what."

To document a code change, create a comment within the modified file explaining the purpose of the modification. Use clear and concise language, avoiding jargon or overly technical terms. For example, if you are adding a new function to calculate the sum of two numbers, your comment might read — "Added function 'calculate_sum' to compute the sum of two input integers."

Assume the code change involves fixing a bug where the program incorrectly calculated the average of a list of numbers. The documentation should explain the nature of the bug and how the fix addresses it. For instance, "Fixed bug where average calculation was off by a factor of two due to an incorrect division operation."

If evidence is missing or incomplete, immediately raise a GitHub issue detailing the discrepancy. Include specific details about the missing information and its potential impact on code maintainability. Collaborate with other developers to gather the necessary evidence or clarify requirements.

For instance, if you encounter a code section lacking documentation about its functionality, create a GitHub issue highlighting the missing documentation and request clarification from the original author or relevant team members. This promotes transparency and ensures that all code has adequate documentation.

Failure to document code changes can lead to confusion, inconsistencies, and difficulties in understanding and maintaining the codebase. It hinders collaboration and increases the risk of introducing new bugs during future development cycles.

To verify compliance with documentation conventions, review pull requests for code changes. Ensure that each modification includes clear and concise documentation explaining its purpose and impact. This can be achieved by manually inspecting the code comments or by using automated tools to check for missing or incomplete documentation.

Consider a scenario where a developer implements a new feature to calculate discounts based on customer loyalty tiers. The code introduces a function named "calculate_discount" that takes a customer's tier as input and returns the corresponding discount percentage. Initially, the documentation for this function is minimal, simply stating its purpose — "Calculates the discount based on customer loyalty tier."

During code review, a reviewer notices the lack of detail in the documentation. They identify several potential issues — the function doesn't explicitly mention the supported tiers or their corresponding discount rates. there's no explanation of how edge cases like customers with invalid tiers are handled. and the documentation lacks examples illustrating the function's usage. The reviewer raises a GitHub issue highlighting these deficiencies and requests the developer to provide more comprehensive documentation.

After addressing the reviewer's feedback, the developer updates the "calculate_discount" function documentation. They clearly list the supported loyalty tiers (e.g., Bronze, Silver, Gold) along with their respective discount percentages. They also explain how the function handles invalid tier inputs (e.g., returning a default discount of 0%). Finally, they include illustrative examples demonstrating how to use the function with different customer tiers. For instance, the documentation might now read — "Calculates the discount based on customer loyalty tier. Supported tiers include Bronze (5%), Silver (10%), and Gold (15%). Invalid tiers result in a default discount of 0%." This enhanced documentation significantly improves code clarity and maintainability. However, a reviewer might miss the boundary case where a customer's tier is not explicitly defined but falls within a predefined range (e.g., "Platinum" for customers with high spending).

## 17) Refactoring conventions

> **3.3.17 · Iris Patel · Implementation handoff**
>
> Define safe refactor patterns and required verification steps.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When refactoring code, always start by creating a new GitHub issue to document the change. Clearly state the reason for the refactoring and the specific files that will be affected. Attach any relevant diagrams or design documents. This ensures transparency and allows for discussion before implementation.

Refactoring involves improving the internal structure of existing code without altering its external behavior. It aims to enhance readability, maintainability, and efficiency. Before starting a refactor, review the relevant code thoroughly. Understand its functionality, identify potential areas for improvement, and analyze any dependencies on other parts of the system. This understanding is crucial for making informed decisions during the refactoring process.

The chosen refactoring technique should align with the identified problem. Common techniques include extracting methods, renaming variables, introducing interfaces, and removing duplicate code. Each technique has specific implications and requires careful consideration. For example, extracting a method can improve code readability by breaking down complex logic into smaller, manageable units. However, it's essential to ensure that the extracted method doesn't introduce unnecessary complexity or dependencies.

Consider this scenario — A function in charge of rendering user interface elements for different view modes (e.g., high contrast) has become overly long and complex. The refactoring objective is to improve readability and maintainability by separating the logic for different view modes into distinct methods. The input is a single, lengthy function handling UI rendering across various modes.

The expected outcome is multiple, shorter methods, each responsible for rendering a specific view mode. This improves code organization and makes it easier to understand and modify individual view modes independently. For instance, one method could handle the "high contrast" view, another the default view, and so on. Each new method would be thoroughly tested to ensure its functionality aligns with the original behavior.

A potential failure could occur if a refactoring introduces unintended side effects or breaks existing functionality. This might happen if a variable is renamed incorrectly or a dependency is not handled properly during the refactoring process. To recover from such a failure, revert the changes and carefully analyze the source of the issue. Debugging tools can be used to pinpoint the exact location of the error and understand its impact on the system's behavior.

Evidence for successful refactoring includes

* Updated code — The modified files with the implemented refactoring changes.
* Unit tests — Test cases demonstrating that the refactored code maintains the original functionality.
* Code review comments — Feedback from colleagues reviewing the changes, confirming their correctness and adherence to coding standards.

## 18) Code review/self-review checklist

> **3.3.18 · Iris Patel · Implementation handoff**
>
> Define a checklist for reviewing diffs before marking a step done.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before marking a coding task complete, every engineer must perform a self-review and submit their changes for review by an independent reviewer. This ensures code quality and adherence to our established standards. The self-review process is guided by a checklist that covers key aspects of the code changes.

The checklist serves as a structured guide for both self-review and peer review, focusing on the technical correctness, readability, and maintainability of the code. It includes items such as verifying function logic, ensuring consistent naming conventions, checking for potential bugs or vulnerabilities, and confirming adherence to coding style guidelines.

For each item on the checklist, the reviewer must either mark it as "verified" if the requirement is met or provide a concise explanation for any discrepancies. This documentation helps identify areas needing improvement and facilitates constructive feedback during the review process.

Consider a scenario where an engineer implements a new feature to display trail guide information on a map. The self-review checklist might include items like verifying that the code correctly fetches and displays trail data, ensuring that the map updates smoothly as users zoom in or out, and checking for any potential security vulnerabilities related to user input.

If during the self-review, an engineer finds that their code does not properly handle edge cases, such as displaying incomplete trail information, they would mark the relevant checklist item as "not verified" and provide a detailed explanation of the issue. This allows them to address the problem before submitting their changes for peer review.

The independent reviewer then examines the self-review documentation, including the marked checklist items and any explanations provided. They may also directly inspect the code to verify its functionality and adherence to coding standards. If discrepancies are found, they provide feedback to the engineer, suggesting solutions or outlining areas requiring further attention. This collaborative process ensures that the final code meets our high quality standards before being merged into the main repository.

Let's say an engineer implements a feature allowing users to save their preferred trail guides as favorites. During self-review, they mark all checklist items as "verified," confident that the code functions correctly. However, during peer review, the independent reviewer discovers a defect — when a user attempts to save a trail guide as a favorite, the system duplicates the entry instead of creating a new one.

Further investigation reveals that the issue stems from an incorrect comparison within the code responsible for checking if a trail guide is already favorited. The engineer had mistakenly used "==" for equality comparison, which only checks for value equality and not object identity. This means that even if the user was attempting to save a new trail guide, the system would treat it as a duplicate based on its content rather than recognizing it as a distinct object.

The reviewer suggests changing the comparison operator to "is" or using an appropriate unique identifier for each trail guide entry. After implementing this fix, the engineer re-runs their tests and verifies that the issue is resolved. The independent reviewer then confirms the fix by testing the feature again. They also consider boundary cases like saving multiple identical trail guides in quick succession to ensure the system handles them correctly. This thorough review process helps prevent potential issues from slipping through unnoticed, ultimately leading to a more robust and reliable application.

## 19) Anti-patterns list

> **3.3.19 · Iris Patel · Implementation handoff**
>
> Define what patterns are forbidden (copy-paste sprawl, magic constants, hidden side effects).
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define forbidden coding patterns as anti-patterns in this handbook's Coding Standards & Style chapter. These patterns cause problems that make code hard to understand, change, and maintain. The goal is to prevent these patterns from appearing in our projects.

Before creating the anti-patterns list, review existing code for common issues. Identify recurring problems that violate good coding practices. Discuss these problematic patterns with your colleagues to ensure a shared understanding of their negative impacts. Document each identified pattern clearly, explaining its detrimental effects on code quality and maintainability.

For each anti-pattern, define specific rules to avoid it. For example, "Avoid copy-pasting large chunks of code." Instead, encourage the use of functions or reusable modules to promote code reusability and reduce redundancy. Provide clear examples of both acceptable and unacceptable coding practices for each anti-pattern.

Consider a hypothetical scenario — a research team archives a collection of data and later needs to restore a specific item. If they encounter code that repeatedly copies and pastes logic for retrieving different data types, it becomes difficult to update or modify the retrieval process. This "copy-paste sprawl" anti-pattern hinders maintainability and increases the risk of errors. To address this, enforce the use of functions or classes to encapsulate data retrieval logic based on type.

If evidence of a specific anti-pattern is missing during code review, investigate further. Analyze the affected code sections for potential violations. Consult with the original developer to understand their rationale behind the coding choices. If necessary, request refactoring to eliminate the problematic pattern and ensure adherence to the defined standards.

Track all anti-patterns, their definitions, and related discussions in private GitHub issues. Each issue should contain a clear description of the anti-pattern, its potential impact, and proposed solutions. This documentation serves as a valuable resource for developers and reviewers, promoting consistency and transparency in code quality management.

Consider a function calculating discounts based on purchase amounts. The code initially uses magic constants representing different discount thresholds — `100` for 5%, `500` for 10%, and so on. This "magic constant" anti-pattern makes the code difficult to understand, as the relationship between the values and their corresponding discounts is not immediately clear. A developer might later need to adjust the discount structure, requiring them to search through the entire codebase for these magic constants and modify them accordingly.

Before recovery, the function's code would look like this — `if (amount >= 100) {discount = 0.05}. else if (amount >= 500) {discount = 0.1}. ...`. The evidence of this anti-pattern is the use of arbitrary numerical values without any descriptive labels or comments explaining their meaning. This makes it hard to comprehend the logic and purpose behind the discount calculation. After recovery, the function would be refactored using named constants — `const DISCOUNT_THRESHOLD_5 = 100. const DISCOUNT_RATE_5 = 0.05. ...`. The code now reads more clearly — `if (amount >= DISCOUNT_THRESHOLD_5) {discount = DISCOUNT_RATE_5}. else if (amount >= DISCOUNT_THRESHOLD_10) {discount = DISCOUNT_RATE_10}. ...`. This improvement enhances readability and maintainability.

A reviewer might miss a boundary case where the discount calculation involves multiple thresholds and rates, leading to nested `if` statements that become complex and harder to follow. In such cases, consider using a lookup table or a more structured approach like a switch statement to handle multiple conditions efficiently and clearly.

## 20) Standards exit checklist

> **3.3.20 · Iris Patel · Implementation handoff**
>
> Define what must be true for the codebase to be considered consistent.
>
> **human review** · Read the actual source and findings from independent review.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before merging code changes into the main branch, engineers must complete a Standards Exit Checklist to ensure consistency and maintainability. This checklist verifies adherence to defined coding conventions and best practices.

The checklist serves as a gatekeeper, preventing inconsistent code from entering the main branch. It acts as a shared understanding of acceptable coding practices within the project. Each item on the checklist corresponds to a specific aspect of coding style and standards. For example, variable naming conventions, function structure, and comment placement are all evaluated.

To initiate the process, engineers create a new GitHub issue detailing the changes they intend to make. This issue serves as a central hub for discussion, review, and documentation throughout the development lifecycle. Once the code is implemented, engineers submit a pull request, attaching relevant documentation and test cases.

Consider the scenario where an engineer develops a feature to export a conference schedule in an accessible format for mobile viewing. The Standards Exit Checklist would require them to demonstrate adherence to naming conventions for variables related to time slots, attendees, and accessibility features. The code should also follow established patterns for structuring functions that handle data retrieval, formatting, and output generation.

A potential failure scenario could occur if the engineer uses inconsistent variable names or fails to implement accessibility considerations in the exported schedule. For instance, using ambiguous variable names like "data" instead of specific ones like "startTime" or "speakerName" would violate coding standards. To recover from such a failure, the engineer would need to refactor their code to adhere to established conventions and address any accessibility issues identified by the reviewer.

The evidence that a colleague can inspect includes the original GitHub issue outlining the proposed changes, the submitted pull request containing the modified code, and any accompanying documentation or test cases. By reviewing these artifacts, a colleague can verify that the engineer has successfully addressed all items on the Standards Exit Checklist, ensuring code consistency and maintainability.

Imagine an engineer implements a feature to display conference sessions on a map, using latitude and longitude coordinates. During code review, it's discovered that the engineer hasn't consistently used camelCase for variable names as dictated by the coding standards. For instance, "sessionLatitude" is correctly named, but "sessionLongitude" is written as "session_longitude". This inconsistency makes the code harder to read and understand. The reviewer points out this deviation in a comment on the pull request, highlighting the importance of adhering to camelCase for variables.

The engineer acknowledges the mistake and promptly updates all variable names to adhere to the coding standard. Before the fix, a colleague inspecting the code might struggle to quickly grasp the purpose of certain variables due to the inconsistent naming convention. After the fix, all latitude and longitude-related variables consistently use camelCase, making the code significantly more readable and maintainable. The evidence of this recovery is readily available in the revised pull request, showcasing the corrected variable names.

However, a boundary case the reviewer might miss is the use of underscores in function names. While the coding standards emphasize camelCase for variables, they are less specific about function naming conventions. The engineer could still inadvertently introduce inconsistency by using underscores in some functions like "get_session_location" while adhering to camelCase for others like "calculateSessionDistance". This subtle deviation might not be immediately apparent during a quick review, highlighting the need for thorough attention to detail and a comprehensive understanding of all coding standards.

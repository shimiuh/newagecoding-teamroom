# Phase 2.4 — API Contracts & Interfaces

Teamroom working edition · Draft for independent review

Define explicit contracts between components (API/UI/CLI) to prevent implementation drift.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Theo Park · Systems architect

## 1) Contract-first principle

> **2.4.1 · Theo Park · Architecture proposal**
>
> Define why contracts are written before code and how they reduce ambiguity and rework.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write API contracts before writing code. This "contract-first" principle ensures clarity and reduces rework later. Contracts define how components interact, acting as a shared understanding between developers.

Contracts are written in a machine-readable format like OpenAPI or Protocol Buffers. They specify data structures, request/response formats, and allowed operations. This upfront definition prevents implementation drift, where components evolve independently and become incompatible.

Before writing a contract, understand the intended functionality of your API. Identify the actors (e.g., users, other systems) and their interactions. Define the data exchanged and the expected outcomes for each interaction.

For example, imagine a trail guide application. A user wants to save a new route draft. The API contract would define the request format (including route details like name, start point, end point, and waypoints), the response format (indicating success or failure), and any error codes. This contract acts as a blueprint for both the UI saving the route and the backend processing it.

If a colleague requests a preview of the saved route before it's finalized, the API contract dictates how to retrieve this draft data. The contract specifies the required parameters (e.g., user ID, route ID) and the format of the returned data (including all route details). This ensures consistency and prevents unexpected behavior.

If the system fails to return the expected data format, it violates the contract. A colleague can inspect the API response logs and compare them with the defined contract. Discrepancies highlight potential issues, prompting further investigation and debugging.

Consider a scenario where our trail guide application allows users to share routes publicly. The API contract defines how a user can share a route, specifying required parameters like the route ID and sharing permissions (public, friends only). It also dictates the response format, indicating success with a unique share link or failure with an appropriate error code.

During development, a bug arises where the system fails to generate a unique share link for public routes. When a user attempts to share their route publicly, they receive a generic error message instead of the expected share link. This violates the contract as it doesn't provide the correct response format or information for successful sharing. A colleague inspecting the API logs would see requests for route sharing with the correct parameters but responses containing generic error messages, deviating from the defined contract.

To recover, developers need to identify and fix the code responsible for generating the share link. They should ensure it generates a unique identifier for each shared route and returns the correct response format. After fixing the bug, the colleague can verify by making another request to share a route publicly. The response should now contain a valid share link, aligning with the contract's definition. A reviewer might miss the boundary case where a user attempts to share a private route with public permissions. This scenario requires careful testing and contract validation to ensure the system handles such cases correctly without violating the defined behavior.

## 2) Interface inventory

> **2.4.2 · Theo Park · Architecture proposal**
>
> List all interfaces: UI ↔ API, API ↔ DB, service ↔ service, CLI ↔ filesystem, etc.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

List all interfaces used by software components. This inventory defines how different parts of the system communicate. It prevents misunderstandings and ensures each component behaves as expected. A clear interface inventory acts like a contract between developers.

The input is the existing codebase. Prerequisites include understanding the software's architecture and familiarity with its various components. You need to know which parts interact and how they exchange information. This might involve reviewing source code, design documents, or communication logs.

Start by identifying all UI elements that interact with the API. For each UI element, list the specific API endpoints it calls and the data it sends and receives. Next, map out the interactions between the API and other components like databases or external services. Document each API endpoint used by these components, including the request/response formats and any authentication mechanisms involved.

For example, imagine a web application that allows users to search for books. The UI might have a "Search Books" button that sends a request to the API with keywords. The API would then query the database for matching books and return a list of results to the UI. In this case, the interface inventory would document the "searchBooks" endpoint on the API, specifying the input parameters (keywords) and the output format (list of book objects).

Failure can occur if information is missing or incomplete. If you cannot find documentation for a specific interaction, investigate further by analyzing the code itself. Look for function calls, network requests, or file operations that might reveal communication patterns. If evidence remains elusive, raise an issue in the private GitHub repository to seek clarification from other developers.

Colleagues can verify your work by reviewing the documented interfaces and comparing them to the actual code implementation. They can also test the interactions by sending requests to the API endpoints and verifying the responses. This collaborative approach ensures accuracy and completeness of the interface inventory.

Consider a system where a research team archives collections of digital objects. A component called "CollectionManager" interacts with the database to store and retrieve these collections. It exposes an API endpoint named "createCollection" that accepts a collection name and a list of object IDs as input. The expected outcome is for the CollectionManager to create a new entry in the database representing the collection and associate it with the provided objects.

During testing, developers observed that calling "createCollection" sometimes resulted in an incomplete collection being stored. The database records would show a newly created collection but without all the associated object IDs. Examining the code revealed that the CollectionManager was using a loop to iterate through the list of object IDs and add them to the database. However, the loop's termination condition was flawed, causing it to process only a subset of the IDs before exiting prematurely. This defect manifested as inconsistent data storage, leading to incomplete collections in the database.

After identifying the root cause, the developer corrected the loop's termination condition to ensure all object IDs were processed and added to the database entry. This fix was documented in a pull request with code changes demonstrating the correction. A colleague reviewing the pull request verified that the "createCollection" endpoint now consistently stores all provided object IDs in the database. However, a potential boundary case the reviewer might miss is the scenario where the input list of object IDs is extremely large. The original flawed loop could have potentially timed out or encountered memory limitations even with the corrected termination condition. The reviewer should consider testing with a significantly large input list to ensure the fix handles this edge case effectively.

## 3) API style selection

> **2.4.3 · Theo Park · Architecture proposal**
>
> Choose a style (REST/GraphQL/RPC) and document constraints and rationale.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Choose an API style (REST/GraphQL/RPC) for the conference schedule export based on project needs and constraints. Document your rationale clearly in a private GitHub issue linked to this procedure. The CTO makes the final decision.

A mobile view of the conference schedule requires data about sessions, speakers, timeslots, and rooms. This data must be structured consistently and efficiently for display on a mobile device. The chosen API style should facilitate easy access to specific data points while minimizing network overhead and complexity for the mobile app.

Consider factors like required data granularity, potential future changes, and developer familiarity when making your selection. REST APIs are well-established and support resource-based interactions, suitable for retrieving complete schedules or individual sessions. GraphQL allows for highly customized queries, fetching only needed data, which can be beneficial for a mobile app prioritizing efficiency. RPC APIs offer more direct communication between components, potentially faster but requiring stricter schema adherence.

For this case, assume the mobile app needs to display full session details when a user taps on a time slot. It also requires speaker information and room locations for each session. Given these requirements, RESTful APIs seem suitable. They allow for retrieving complete sessions as resources, simplifying data representation and retrieval.

Document your rationale in the GitHub issue, stating "REST is chosen because it provides clear resource-based interactions, allowing efficient retrieval of full session details along with speaker and room information." Link relevant documentation on REST API principles and explain how this aligns with the project's needs. Submit the issue for review by the architect.

If the review reveals a compelling argument for another style, revise your proposal based on feedback. If evidence supporting an alternative style is missing, request it from colleagues or conduct research to fill the gap. A colleague reviewing your GitHub issue can verify your rationale by checking the linked documentation and assessing its relevance to the project requirements. They can also identify inconsistencies or gaps in your reasoning and suggest improvements.

Imagine the mobile app needs to display a list of sessions happening at a specific time. Initially, a GraphQL API is proposed, allowing for queries like "sessions(time — '10:00 AM')" to retrieve only relevant data. However, during development, the team discovers that retrieving speaker information for each session adds significant latency, impacting user experience. The mobile app becomes unresponsive while fetching speaker details for every session in a time slot. This indicates potential performance issues with the chosen API style.

Reviewing logs and network traffic reveals that GraphQL queries are excessively complex, pulling in unnecessary data like speaker biographies even when only session titles are needed. The evidence suggests that a RESTful API would be more efficient. Instead of fetching all session details including speakers in one go, separate endpoints could retrieve sessions by time slot and then fetch speaker information individually as needed. This decoupling allows for targeted data retrieval, reducing network overhead and improving responsiveness.

A boundary case the reviewer might miss is the need to display a list of speakers who are presenting multiple sessions at different times. While a REST API with separate endpoints for sessions and speakers seems suitable for individual session details, it might require additional logic or queries to aggregate speaker information across multiple time slots. The reviewer should consider this scenario and ensure that the chosen API style can efficiently handle such complex data relationships without compromising performance.

## 4) Endpoint/resource modeling

> **2.4.4 · Theo Park · Architecture proposal**
>
> Define resources, operations, and naming conventions.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define each API resource using nouns that clearly represent the real-world entity it models. For example, a "Book" resource represents information about a book, not "bookData" or "libraryItem". Each resource has an associated URL path, typically pluralized to denote collections (e.g., "/books"). This naming convention ensures consistency and clarity for developers interacting with the API.

Before defining resources, gather input from stakeholders involved in using the API. This includes UI developers, CLI users, and any third-party applications that will interact with the system. Understand their needs and the specific data they require to perform their tasks. Conduct workshops or interviews to capture these requirements and translate them into concrete resource definitions.

For each defined resource, list the available operations (verbs) that can be performed on it. These operations represent actions a user can take, such as "GET" to retrieve information, "POST" to create a new instance, "PUT" to update an existing one, and "DELETE" to remove it. Document each operation's purpose, expected input parameters, and the format of the returned response data.

Consider the hypothetical scenario where you are designing an API for a library management system. A resource named "books" would represent individual books in the library. Operations could include — GET /books (retrieve all books), GET /books/{id} (retrieve a specific book by its ID), POST /books (add a new book), PUT /books/{id} (update an existing book), DELETE /books/{id} (remove a book). The response format for each operation should clearly indicate the data structure and fields returned.

If evidence is missing, such as user stories or API usage examples, conduct further research to gather it. Analyze existing workflows, interview stakeholders, and explore similar APIs in other systems. Refine resource definitions and operations based on this additional information. If inconsistencies arise between different sources of input, escalate the issue to the architect for resolution.

To verify the defined resources and operations, create a set of test cases that cover various scenarios. These tests should simulate real-world API usage and validate the expected responses for each operation. Document these test cases and their expected outcomes. The evidence a colleague can inspect includes the documented resource definitions, operation descriptions, input/output formats, test cases, and any related design documents or discussions tracked in GitHub issues and pull requests.

Imagine an API for a music streaming service where users can create playlists. Initially, the resource "playlists" is defined to support operations like GET /playlists (retrieve all playlists), POST /playlists (create a new playlist), PUT /playlists/{id} (update a playlist), and DELETE /playlists/{id} (delete a playlist). However, during testing, developers discover that when updating a playlist using PUT /playlists/{id}, the operation fails to update the playlist's description.

The symptom is an incorrect response indicating success but with no changes reflected in the actual playlist data. Examination of the code reveals that the PUT request handler only updates the name and songs list, neglecting the description field. This oversight likely occurred because the initial documentation focused on core operations without explicitly listing all fields within a playlist object.

The evidence before recovery is incomplete API documentation lacking a clear definition of the "description" field as part of the playlist resource. The code also lacks logic to update the description field in the PUT handler. After recovery, the documentation is updated to include "description" as a mandatory field for playlists, and the PUT handler is modified to handle updates to this field. A boundary case a reviewer might miss is the scenario where a user tries to update a playlist with an excessively long description, potentially exceeding character limits or database constraints. This requires additional validation logic within the PUT handler to ensure data integrity.

## 5) Request/response schema

> **2.4.5 · Theo Park · Architecture proposal**
>
> Define payload shapes, types, and versioning strategy.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the payload shape, types, and versioning strategy for all API requests and responses. This ensures clear communication between components and prevents unexpected changes in data structures.

Before starting, ensure you have access to the existing API documentation and any relevant design specifications. Review the current request/response schemas to understand the existing structure and identify potential areas for improvement. The architect will provide high-level guidance on versioning strategy based on industry best practices.

First, define the data structures for each request and response. Use a schema definition language like JSON Schema or OpenAPI Specification (OAS) to clearly specify the required fields, their types, and any validation rules. For example, a request for user authentication might include fields like "username" (string), "password" (string), and "device_id" (string). The response could include fields like "access_token" (string), "user_id" (integer), and "expires_at" (timestamp).

Next, establish a versioning strategy for your API contracts. This allows you to introduce changes without breaking existing integrations. A common approach is using semantic versioning (SemVer), where major versions indicate breaking changes, minor versions introduce new features, and patch versions fix bugs. Document the versioning scheme clearly in the API documentation.

Consider a hypothetical scenario where an API needs to add a new field "payment_method" to the request schema for user registration. Using SemVer, this would be a minor version update (e.g., from 1.2.0 to 1.3.0). The new field would be optional in the request, ensuring backward compatibility with existing clients. Clients using older versions of the API would continue to function without errors.

If evidence is missing for any claim, such as a specific version number or schema definition, consult the relevant design documents and raise an issue on GitHub. This allows for collaboration and resolution within the team. The architect will review and approve all changes to the API contracts before they are implemented.

An API endpoint for retrieving user profiles was experiencing intermittent errors where certain fields were missing from the response. Developers reported that sometimes the "email" field would be absent, while other times it was the "phone_number" field. Users on older clients complained about inconsistent data display. Investigating the issue revealed a mismatch between the schema defined in the API documentation and the actual implementation. The request/response schema specified both "email" and "phone_number" as mandatory fields, but the server-side logic incorrectly omitted these fields based on user permissions.

Before recovery, the evidence showed inconsistent responses with missing fields, user complaints about data inconsistencies, and a mismatch between the documented schema and the actual implementation. The code review revealed a conditional statement within the API handler that skipped populating "email" and "phone_number" if the user lacked specific permissions. This logic was undocumented and violated the defined contract.

After recovery, the code was updated to adhere to the documented schema. The conditional statement was removed, ensuring all users received consistent responses with both "email" and "phone_number" fields, even if they lacked access to view certain values. The documentation was also updated to reflect the implemented logic. A reviewer might miss a boundary case where a user has permissions to view their own email but not others'. This could lead to inconsistent data display when viewing multiple profiles, highlighting the need for thorough testing and edge-case consideration during API contract development.

## 6) Validation and error model

> **2.4.6 · Theo Park · Architecture proposal**
>
> Define validation rules and a consistent error format.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define clear validation rules for all API inputs related to time zone changes. These rules must ensure that the provided time is valid within the target time zone and avoids conflicts with existing events.

For each API endpoint handling time zone adjustments, specify the expected data format and types. For example, a meeting time change should include fields like 'meetingId', 'newStartTime', and 'timeZone'. Define acceptable date/time formats (e.g., ISO 8601) and enforce constraints on valid time values within each time zone.

Implement consistent error responses for all validation failures. Each error response should contain a unique error code, a descriptive message explaining the issue, and relevant details about the invalid input. For instance, an error code 'INVALID_TIME' could indicate an incorrect date/time format, while 'TIME_CONFLICT' would signal a scheduling clash with another event.

Consider a scenario where an event planner tries to reschedule a meeting from New York (EST) to London (GMT). The API receives a request with 'meetingId' — 12345, 'newStartTime' — '2024-03-15T10:00:00', and 'timeZone' — 'GMT'. The validation rules would check if '2024-03-15T10:00:00' is a valid time in GMT. If so, it would also verify if this new start time avoids conflicts with existing events scheduled for that meetingId in London. A successful response would confirm the updated meeting time.

If the input 'newStartTime' was '2024-03-15T22:00:00', validation would flag an error as 22:00 is outside the typical business hours for meetings in London. The API would return an error code like 'INVALID_TIME', a message explaining that the provided time is outside acceptable business hours, and details about the invalid input.

Verify these claims by inspecting the API documentation, source code implementing validation logic, and test cases covering various input scenarios, including valid and invalid data. If evidence for any claim is missing, raise an issue in the private GitHub repository to request its creation or update.

Imagine an event planner tries to reschedule a meeting from New York (EST) to London (GMT). They input 'meetingId' — 12345, 'newStartTime' — '2024-03-15T16:00:00', and 'timeZone' — 'PST'. This is problematic because PST is behind EST. The API should reject this request as the provided time in PST would be 2024-03-15T01:00:00 in London, which is very early for a meeting.

Initially, the system accepts the request and updates the meeting time to 2024-03-15T01:00:00 GMT. The event planner receives a confirmation message, but when they check later, the meeting time has reverted back to its original EST time. This inconsistency is due to a missing validation rule for checking if the provided PST time translates to a reasonable hour in the target GMT timezone.

Before recovery, evidence would include the API logs showing the incorrect request acceptance and subsequent reversal. The database records might also show conflicting timestamps for the meeting. After fixing the validation rule, the API should now return an error code like 'INVALID_TIME' with a message explaining that the provided PST time translates to an inappropriate hour in London. A reviewer might miss the boundary case where a user inputs a valid PST time but unintentionally schedules a meeting during an unusual hour in the target timezone.

## 7) AuthN/AuthZ behavior

> **2.4.7 · Theo Park · Architecture proposal**
>
> Define how auth is handled at boundaries and how errors are returned.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a field worker records a measurement while offline, the device must handle authentication and authorization locally. This ensures data integrity even when network connectivity is unavailable.

The input to this process is sensor data collected by the field worker's device. Prerequisites include a valid user account on the device and a local database storing authorized actions for that user. The device should also have an offline mode activated, which allows data recording without network access.

First, the device verifies the user's identity using locally stored credentials. If authentication fails, the device displays an error message prompting the user to re-enter their credentials or contact support. Upon successful authentication, the device checks the user's authorization level against the local database. This determines which actions are permitted for the logged-in user.

Consider a scenario where a field worker with "Measurement Recording" permission uses the device to record soil moisture data. The device authenticates the user using their stored credentials. Next, it consults the local database and confirms that "Measurement Recording" is authorized for this user. Finally, the device records the sensor data locally, along with timestamps and user identification information.

A potential failure scenario occurs when the device fails to authenticate the user due to incorrect credentials or a corrupted database. In this case, the device displays an error message indicating authentication failure and instructs the user to try again or seek assistance. If repeated attempts fail, the device may enter a restricted mode, limiting access to critical functions until the issue is resolved.

To verify compliance with these requirements, review the device's source code for authentication and authorization logic. Inspect the local database schema for authorized actions and user permissions. Test the device by attempting authentication with valid and invalid credentials. Monitor the device's logs for error messages related to authentication or authorization failures. Analyze the recorded data for timestamps, user identification, and permission-related information.

Imagine a field worker attempts to upload recorded soil moisture data while connected to the network. Upon attempting the upload, the device displays an error message — "Insufficient Permissions — Data Upload Not Authorized." The user logs out and back in, but the error persists. Examining the device's log files reveals repeated authentication successes, indicating the user is properly logged in. However, the log also shows authorization failures with a specific code referencing "Data Upload" permission being denied.

Further investigation reveals that the local database contains an outdated record for this user. While their account is active and authenticated successfully, the database incorrectly lists their authorized actions as "Measurement Recording" only, excluding "Data Upload." This discrepancy between authentication success and authorization failure stems from a faulty data synchronization process during a recent software update.

The recovery involves updating the local database with the correct permissions for the user's account. After successful synchronization, the device allows the upload of recorded data without issue. A reviewer might miss the boundary case where a user has "Measurement Recording" permission but lacks specific access to upload data from *certain* devices or sensor types. This nuanced scenario requires careful review of authorization rules and database entries to ensure comprehensive coverage.

## 8) Pagination and filtering

> **2.4.8 · Theo Park · Architecture proposal**
>
> Define pagination, sorting, filtering patterns, and defaults.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define clear pagination and filtering patterns for all APIs. This ensures consistent user experience across different interfaces (API, UI, CLI).

Pagination helps break down large datasets into manageable chunks. Each page should contain a defined number of items, controlled by a `page` parameter. The API response must include `total_items`, `current_page`, and `pages` to indicate the total dataset size and pagination context. Filtering allows users to refine results based on specific criteria. Define filter parameters for each API endpoint, specifying data types and allowed values.

Implement sorting capabilities for all APIs. Users should be able to sort results by one or more fields using a `sort` parameter. Support ascending (`asc`) and descending (`desc`) order. Define default sorting behavior for each endpoint if no `sort` parameter is provided.

Consider the following example — an API endpoint `/users` allows retrieving user data. The `page` parameter defaults to 1, with a page size of 20. Users can filter by `name`, `email`, or `role`. Sorting can be applied by `name`, `created_at`, or `updated_at`. A request like `/users?page=3&sort=name:asc` would return the 21st to 40th users, sorted alphabetically by name.

Potential failure scenarios include invalid pagination parameters (e.g., negative page numbers), unsupported filter values, or unknown sort fields. The API should gracefully handle these cases by returning an appropriate error code and message. For instance, an invalid `page` value might return a 400 Bad Request error with a message "Invalid page number."

Verify implementation adherence to defined patterns through unit tests. These tests should cover various pagination scenarios (e.g., different page numbers, empty datasets), filter combinations, and sorting options. The test suite should also include cases for handling invalid input. Code reviews can further ensure consistency and correctness of the implementation.

Consider an API endpoint `/products` for retrieving product information. A user requests `/products?category=electronics&page=2&sort=price:desc`. The expected response should return 20 products from the "electronics" category, sorted by price in descending order, starting from the 21st product (since it's page 2). However, the actual response returns a list of all electronics products, unsorted and without pagination.

Debugging reveals that the `category` filter is being ignored due to a logic error in the filtering implementation. The sorting functionality also appears broken, as the `sort` parameter has no effect on the returned data. Examining the code, we find that the `filter` function incorrectly combines all filters into a single condition, bypassing individual checks. The `sort` function is not being called at all due to a missing call in the main API handler.

After correcting the filtering logic and integrating the sorting functionality, the request `/products?category=electronics&page=2&sort=price:desc` now returns the expected 20 products from the "electronics" category, sorted by price in descending order, starting from the 21st product. This demonstrates the importance of thorough testing and code review to catch such subtle errors. A reviewer might miss the boundary case where a user requests all products (no `page` parameter) while applying multiple filters. This scenario requires additional logic to ensure proper handling and prevent potential performance issues.

## 9) Idempotency rules

> **2.4.9 · Theo Park · Architecture proposal**
>
> Define idempotent operations and how retries are safe.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define idempotent operations within your software architecture. An operation is idempotent if executing it multiple times has the same effect as executing it once. This means repeated calls to an idempotent operation with the same input will always produce the same result, regardless of how many times they are called.

Ensure all API endpoints and CLI commands that modify data are idempotent. This helps prevent unintended side effects when dealing with retries or duplicate requests. A common example is updating a product's price. Calling the update endpoint twice with the same new price should only change it once.

Consider the scenario where a catalog editor imports a list containing a duplicate product code. The import operation should be idempotent to avoid accidentally adding the same product multiple times. If the editor submits the same list twice, the system should process it once and ignore any duplicates. This prevents data inconsistencies and maintains data integrity.

To verify idempotency, perform repeated calls to an API endpoint or CLI command with the same input. Analyze the results for each call to ensure they remain consistent. For instance, if you update a product's price three times with the same new value, verify that the product's price reflects the change only once after all three calls.

If evidence of idempotency is missing, conduct thorough testing to simulate repeated calls and analyze the outcomes. Document the test cases and results in a private GitHub issue. If discrepancies are found, investigate the root cause and implement necessary fixes to ensure idempotent behavior.

Remember that ensuring idempotency requires careful consideration during API design and implementation. By adhering to these principles, you can build robust and reliable software systems that can handle retries and duplicate requests gracefully.

Imagine an API endpoint for adding users to a mailing list. The endpoint accepts a user's email address as input and returns a success status if the user is successfully added. However, due to a coding error, this endpoint is not idempotent. If a user's email address is submitted multiple times, each call will add the user to the mailing list again, resulting in duplicate entries.

The symptoms of this defect would be an increasing number of duplicate users in the mailing list database. When reviewing logs, you might observe repeated successful API calls for the same email address within a short timeframe. Before recovery, the evidence would show multiple identical entries for the same user in the database. After implementing a fix to make the endpoint idempotent, subsequent calls with the same email address would no longer add duplicate entries. The database logs would reflect only one successful addition per unique email address.

A boundary case that a reviewer might miss is handling cases where a user's email address changes. If the system doesn't properly distinguish between different addresses associated with the same user, it could lead to unintended consequences. For example, if a user updates their email address and both old and new addresses are submitted, the system might add duplicate entries for that user. The reviewer should ensure that the idempotent operation considers the context of user identity and avoids adding duplicates based on variations in email addresses associated with the same individual.

## 10) Rate limiting and abuse protection

> **2.4.10 · Theo Park · Architecture proposal**
>
> Define rate limits, throttling behavior, and error responses.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define clear rate limits for all API endpoints. These limits specify the maximum number of requests a user or client can make within a given timeframe (e.g., per minute, per hour). The exact limit depends on factors like resource usage, expected traffic load, and the sensitivity of the data accessed. For example, a public API endpoint providing weather information might allow 100 requests per minute, while a private API endpoint handling sensitive user data could have a lower limit of 5 requests per minute.

Determine the throttling behavior when rate limits are exceeded. This involves deciding how to handle requests that exceed the defined limits. Common approaches include

* Immediate rejection — The server immediately returns an HTTP error response (e.g., 429 Too Many Requests) indicating that the request was rejected due to exceeding the rate limit.
* Delayed responses — The server temporarily delays processing the request and returns a response after a specified waiting period. This can help mitigate immediate overload but may still impact user experience.

Define clear error responses for rate limiting violations. The response should provide informative messages to clients, indicating the reason for the rejection (e.g., "Rate limit exceeded") and any suggested actions (e.g., "Retry after 60 seconds"). This helps clients understand the situation and take appropriate steps. For instance, a client exceeding the weather API's rate limit might receive a response stating — "429 Too Many Requests. Please retry in 60 seconds."

Consider implementing a system for tracking and monitoring API usage. This can involve logging requests, analyzing patterns, and identifying potential abuse. Tools like Prometheus or Grafana can be used to visualize usage metrics and set up alerts for unusual activity. This monitoring helps identify rate limiting issues early on and allows for adjustments to the defined limits as needed.

A hypothetical example — An API endpoint allowing users to fetch their profile information might have a rate limit of 10 requests per minute. If a user makes more than 10 requests within a minute, the server should respond with a 429 Too Many Requests error, indicating that they have exceeded the limit and suggesting a retry after 60 seconds.

A possible failure scenario — The rate limiting logic might malfunction, leading to excessive API calls or denial of service for legitimate users. To recover from this, implement robust logging and monitoring systems to detect anomalies in API usage. This allows for quick identification of the issue and manual intervention to adjust rate limits or temporarily disable affected endpoints until the problem is resolved.

Evidence — Review the implemented code for rate limiting logic, including the defined limits, throttling behavior, and error response messages. Examine the logs for API requests and analyze the usage patterns. Verify that the system correctly handles requests exceeding the defined limits by simulating scenarios with high request volumes.

## 11) Backward compatibility

> **2.4.11 · Theo Park · Architecture proposal**
>
> Define rules for making compatible changes and handling breaking changes.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When making changes to an API, always ensure backward compatibility. This means existing clients should continue to function correctly after the update, even if new features are introduced. A contract defines how components interact. Breaking this contract causes problems.

Before implementing any change, review the existing API documentation and code. Understand how each component relies on the current API design. Identify potential points of conflict with proposed changes. If evidence about a specific dependency is missing, raise a GitHub issue to investigate and document the findings. This ensures everyone has a clear understanding of the existing system.

To make compatible changes, follow these steps

1. Add new functionality without altering existing endpoints or data structures. 2. Introduce new parameters for optional features. 3. Document all changes thoroughly in the API documentation.

Consider a hypothetical scenario where we introduce a "high contrast view" option in our user interface. This feature should be accessible through a new parameter within an existing endpoint. The UI sends this parameter to the backend, which then processes the request based on the new setting. Existing clients that don't include the parameter will continue to function as before.

A potential failure could occur if a client mistakenly relies on a deprecated parameter or data format. This can lead to unexpected behavior and errors. To recover from such failures, implement robust error handling mechanisms. The API should return clear error messages indicating the issue and suggest possible solutions. For instance, if a client uses a deprecated parameter, the API could return an error message explaining the change and providing guidance on using the new parameter.

All changes, including documentation updates and code modifications, should be tracked in private GitHub issues and reviewed pull requests. This allows for peer review and ensures that all changes adhere to the defined backward compatibility guidelines. The CTO ultimately makes the final decision on any breaking changes. The evidence a colleague can inspect includes the updated API documentation, the relevant code changes, and the discussion history within the GitHub issue and pull request.

Consider an API endpoint that returns user profile information. Currently, it accepts a "format" parameter with possible values — "json" and "xml". A developer proposes adding support for a new "csv" format. To ensure backward compatibility, they introduce a new "format" value without altering the existing behavior for "json" and "xml" requests. The endpoint now handles three formats — "json", "xml", and "csv". Clients requesting "json" or "xml" continue to receive their data in the expected format. New clients can utilize the "csv" format for a different representation of the user profile information.

However, during testing, a defect is discovered. Some older clients relying on the "format" parameter solely for its presence (not its value) start experiencing issues. They expect an empty string if no "format" parameter is provided, indicating the default behavior. The updated endpoint now returns a "json" response by default, causing these clients to malfunction. Examining the code reveals that the default format was changed without explicitly handling the absence of the "format" parameter.

The fix involves adding a check for an empty "format" parameter and returning a specific error message indicating the requirement for specifying a valid format. This ensures backward compatibility with existing clients while introducing the new functionality. A reviewer might miss the boundary case where the client sends an unexpected value for the "format" parameter, like "text". The code should handle such cases gracefully by returning an appropriate error message instead of crashing or producing unexpected results.

## 12) Time/date semantics

> **2.4.12 · Theo Park · Architecture proposal**
>
> Define timezone handling, timestamps, and serialization.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define how software components handle time and date information to ensure consistent behavior across the system. This includes specifying the format for timestamps, the timezone used for storing and displaying dates, and the serialization format for transmitting date/time values.

Components must agree on a single timezone for all operations involving real-world time. Assume UTC (Coordinated Universal Time) as the default for all storage and internal calculations. Components interacting with users should convert UTC to their local timezone for display purposes.

Timestamps within the system will use ISO 8601 format — YYYY-MM-DDTHH:mm:ssZ. The "Z" suffix indicates UTC. This standard format ensures unambiguous representation across different systems and programming languages.

When a trail guide saves a route draft, the system should record the creation time in UTC using the defined ISO 8601 format. When a colleague requests a preview of the draft, the system should retrieve the saved creation time from storage and convert it to the user's local timezone for display.

For example, if a trail guide saves a route at 15:30 UTC on October 26th, 2023, the timestamp stored in the database would be "2023-10-26T15:30:00Z". If a colleague requesting a preview is located in Eastern Time (ET), the displayed creation time would be 10:30 AM on October 26th, 2023.

A potential failure scenario occurs if a component incorrectly handles timezone conversion during display. This could result in an inaccurate representation of the date/time to the user. To recover, implement robust unit tests that verify the accuracy of timezone conversions for various input scenarios and timezones. If a test fails, investigate the root cause and correct the faulty code.

A colleague can inspect the database record for the trail guide's draft to verify the stored timestamp in UTC format. They can also examine the source code responsible for timezone conversion and review the unit tests that validate its correctness.

Consider a scenario where a trail guide schedules a hike for October 27th at 10:00 AM in their local timezone (Pacific Standard Time - PST). They save the hike details, including the scheduled time, into the system. A colleague in Eastern Time (ET) views the hike details and sees it scheduled for 1:00 PM on October 27th. This discrepancy arises because the system fails to correctly convert the UTC timestamp stored in the database to the user's local timezone.

The symptom is a mismatch between the displayed schedule time and the actual scheduled time based on the user's location. Before recovery, examining the database record would reveal the hike's creation time as "2023-10-27T17:00:00Z" (5:00 PM UTC). The colleague's local display, however, incorrectly shows 1:00 PM on October 27th. After implementing a fix that accurately converts the UTC timestamp to PST, the displayed schedule time would correctly reflect 10:00 AM on October 27th for the trail guide and their colleagues in different timezones.

A boundary case a reviewer might miss is daylight saving time (DST) transitions. During these transitions, the local time shifts by an hour. The system should account for this shift when converting between UTC and local timezones to ensure accurate display of scheduled events. The reviewer should verify that the code handles DST transitions correctly by testing scenarios involving both pre- and post-DST changes in different timezones.

## 13) Localization semantics (if relevant)

> **2.4.13 · Theo Park · Architecture proposal**
>
> Define how locale-specific formatting is handled (or explicitly not supported).
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define how locale-specific formatting is handled (or explicitly not supported) in API contracts and interfaces. This ensures consistent behavior across different languages and regions.

API contracts define the interactions between software components. These contracts specify the data exchanged, the expected format, and the allowed operations. When APIs interact with user interfaces or command-line interfaces, they must adhere to these contracts to guarantee seamless communication.

If localization is required, clearly document the semantics within the API contract. Specify how date/time formats, currency symbols, number representations, and textual content are adapted based on the user's locale. This could involve using standardized libraries or defining custom formatting rules. If localization is not supported, explicitly state this limitation in the API documentation.

For example, an API endpoint returning a product description should specify whether it returns localized text or the default language. A contract might define that dates are returned in ISO 8601 format, while currency symbols are determined by the user's locale. If a specific locale is not supported, the API should return an error indicating this.

Assume a research team archives a collection of documents with metadata including publication dates. They later restore one document and need its original date displayed in the user's preferred locale. The API contract for retrieving document metadata must specify how to handle locale-specific date formatting. If the contract defines a standardized format, the API can use this to retrieve and display the date accordingly.

If the contract lacks localization semantics, the API should default to displaying the original date format or return an error indicating that localization is not supported. To verify compliance with the contract, inspect the API documentation for clarity on localization handling. Analyze code implementing the API endpoint to ensure it adheres to the defined semantics. If evidence of locale-specific formatting is missing, consult with the architect for guidance and potential revisions to the API contract.

Consider an API endpoint for retrieving user profiles. The contract specifies that personal information, including name and address, should be returned in the user's preferred locale. A developer implements this endpoint using a generic library for locale-based formatting. However, during testing, users report inconsistencies in how addresses are displayed. Some users see street names translated correctly, while others receive untranslated addresses or incorrect translations.

Upon investigation, it's discovered that the library used by the developer doesn't handle address formatting consistently across all locales. The evidence points to a missing translation for the "street name" field in certain languages. This defect manifests as incomplete or inaccurate address information displayed to users, potentially leading to confusion and errors.

Before recovery, the code demonstrates reliance on a generic library without explicitly validating its capabilities for address localization. The API contract lacks specific details about address formatting rules. After implementing a solution that uses a specialized library with comprehensive address translation support, the defect is resolved. The updated code includes explicit checks for supported locales and fallback mechanisms for unsupported ones. A reviewer might miss a boundary case where a user provides an address in a format not recognized by either the generic or specialized libraries. This could result in unexpected output or errors if not addressed through additional validation and handling within the API endpoint.

## 14) File upload/download semantics (if relevant)

> **2.4.14 · Theo Park · Architecture proposal**
>
> Define size limits, storage policy, and security constraints.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define clear file upload/download semantics for the conference organizer's mobile app. This ensures consistent behavior across different devices and platforms. The app should handle various file types (PDF, JPG, etc.) with defined size limits to prevent server overload.

The input is a requirement specification document outlining file type support, maximum file sizes, storage location, and security protocols. Prerequisites include a functional API endpoint for file uploads and downloads, along with access control mechanisms. The CTO must approve the final specifications before implementation.

First, determine the acceptable file types based on the app's functionality. For example, PDFs are suitable for schedules, while JPGs might be used for speaker photos. Then, set maximum file size limits considering storage capacity and performance constraints. A reasonable limit could be 10MB for individual files.

Next, define the storage policy. Files should be stored securely on a dedicated server with access controls based on user roles (e.g., organizers, speakers, attendees). Implement encryption at rest and in transit to protect sensitive data. Security protocols like HTTPS should be used for all file transfers. A specific example — A speaker uploads a 5MB JPG photo for their profile. The app validates the file type (JPG), size (within the limit), and user permissions. Upon successful upload, the server stores the encrypted file securely with appropriate metadata.

A potential failure scenario involves exceeding the file size limit. In this case, the app should display an error message to the user, clearly stating the maximum allowed size. The user can then either reduce the file size or choose a different file type. If the upload fails due to server issues, retry mechanisms with exponential backoff can be implemented.

Evidence of successful implementation includes

1. Updated requirement specification document reflecting file type support, size limits, storage policy, and security protocols.
2. Unit tests verifying file validation logic, including size checks and allowed file types.
3. Integration tests simulating file uploads and downloads, ensuring proper handling of different scenarios (successful upload, size limit exceeded, server error).

A user attempts to download the conference schedule as a PDF file. Instead of receiving the expected PDF document, they are presented with an empty page. Examining browser developer tools reveals a 404 error indicating that the server cannot locate the requested file. Checking the server logs shows multiple failed requests for the same file from different users, suggesting a widespread issue.

Further investigation reveals that the download link in the mobile app is incorrectly referencing a non-existent folder on the server. The correct folder path for storing conference documents was not properly integrated into the app's code during development. This discrepancy resulted in the 404 errors and prevented users from accessing the schedule file.

To rectify this, the developer updates the download link within the mobile app's code to point to the correct server folder containing the PDF schedule. After implementing this change and deploying a new version of the app, users are successfully able to download the conference schedule as expected. A boundary case a reviewer might miss is checking for the behavior when downloading files with special characters in their names. The file naming convention should be robust enough to handle such cases without causing errors or unexpected results.

## 15) Webhooks/events (if relevant)

> **2.4.15 · Theo Park · Architecture proposal**
>
> Define event contracts, retries, and delivery guarantees.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define clear contracts for webhooks/events used in your software system. These contracts specify the format, content, and expected behavior of events sent between components.

Before defining webhook contracts, ensure all stakeholders understand the intended use cases and data flow within the system. This includes API developers, UI designers, and any other teams interacting with event-driven functionalities. Conduct workshops or meetings to gather requirements and identify potential scenarios where webhooks are necessary.

To define a webhook contract, start by identifying the event type, its purpose, and the data it carries. Use a standardized format like JSON for event payloads to ensure readability and machine parsability. Specify the required fields, their data types, and any optional parameters. Clearly document the expected behavior of each event, including how it is triggered, where it is sent, and what actions should be taken upon receiving it.

For example, consider a scenario where an e-commerce platform sends a webhook notification to a payment gateway whenever an order is placed. The webhook contract would define the event type as "order_placed," specify required fields like order ID, customer information, and product details, and outline the expected actions by the payment gateway, such as processing the transaction and updating order status.

In case of failed webhook deliveries, implement retry mechanisms with exponential backoff to ensure reliable event propagation. Define a maximum number of retries and an appropriate waiting period between attempts. If all retries fail, log the error details and potentially notify relevant stakeholders. Consider using asynchronous message queues for event handling to decouple components and improve fault tolerance.

To verify the accuracy and completeness of webhook contracts, conduct thorough testing. Send test events from different sources and validate the received payloads against the defined contract specifications. Monitor webhook delivery logs and track any errors or failures. Review code implementations and ensure they adhere to the defined contracts. Document all test cases, expected outcomes, and actual results for future reference and auditing purposes.

Imagine a scenario where your system uses webhooks to notify users about new comments on their posts. A user named Alice posts an update, and Bob leaves a comment. The system should send a webhook notification to Alice's mobile app, informing her about the new comment. However, during testing, we observe that Alice doesn't receive the notification despite Bob leaving a comment.

Analyzing the logs reveals that the webhook request was sent successfully from the server to Alice's mobile app. The app's API endpoint received the request but did not process it correctly. Further investigation shows that the app's code was incorrectly parsing the event payload, leading to a failure in identifying the new comment data. This resulted in the notification never being displayed to Alice. The evidence before recovery includes unsuccessful user feedback, server logs showing successful webhook delivery, and the app's log files indicating a parsing error. After fixing the parsing logic in the app, Alice receives the notification promptly when Bob leaves a comment. Now, both server logs and the app logs show successful event processing, and Alice confirms receiving the notification.

A boundary case a reviewer might miss is a scenario where Alice has multiple accounts on different platforms or devices. The system should ensure that each account receives notifications only for relevant posts and comments. The reviewer needs to verify that the webhook payload includes unique identifiers for both the user and the post, allowing the app to correctly associate the notification with the correct account and content.

## 16) Client contract tests

> **2.4.16 · Theo Park · Architecture proposal**
>
> Define how contracts are tested (schema validation, golden files, contract tests).
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write client contract tests to verify API interactions meet defined expectations. These tests ensure components communicate correctly and prevent implementation drift.

Client contract tests validate the structure and content of data exchanged between clients and APIs. This involves schema validation, golden file comparisons, and dedicated contract testing frameworks. Schema validation uses predefined schemas to check if received data conforms to expected structures and types. Golden files store known good examples of API responses, which are compared against actual responses for discrepancies. Contract testing frameworks automate the process by sending requests to APIs and asserting expected responses based on defined contracts.

Before writing tests, understand the API contract document. It outlines the endpoints, request parameters, response codes, and data structures. Identify critical paths within the API and scenarios that require validation. Define clear test cases with input data, expected responses, and error handling behavior.

For each test case, generate a client request based on the defined parameters. Send the request to the target API endpoint and capture the response. Use schema validation tools or libraries to verify if the received response matches the predefined schema. Compare the actual response against a golden file for content equality. If using a contract testing framework, define assertions based on the expected response structure and values.

Consider a scenario where an API returns user data. A client contract test could send a request with a valid user ID to retrieve the user's profile. The schema validation would ensure the response contains fields like name, email, and address, adhering to their defined types. Golden file comparison would check if the content aligns with a known good example. Contract testing frameworks could assert specific values for fields like username and registration date.

If a test fails, analyze the error messages and logs. Identify the discrepancy between the expected and actual responses. Review the API contract document and code implementation to pinpoint potential issues. Update the test case or fix the underlying code based on the identified problem. Re-run the tests after making changes to ensure successful execution.

Evidence of successful client contract testing includes passing test reports, schema validation results, golden file comparisons, and contract testing framework logs. All evidence should be tracked in private GitHub issues and reviewed pull requests for transparency and collaboration.

Imagine an API endpoint for retrieving a list of products. The contract specifies that the response should include fields like 'id', 'name', 'price', and 'category'. A client contract test sends a request to this endpoint, expecting a JSON array containing product objects with these fields. However, the test fails because the response is missing the 'category' field for some products. This indicates a defect in the API implementation.

Before fixing the issue, the evidence shows failing schema validation due to the missing 'category' field in the response. The golden file comparison also reveals discrepancies as the known good example includes the 'category' field for all products. Examining the API logs might reveal an error message or warning related to data retrieval or processing. Reviewing the code implementing the endpoint could pinpoint a logic error or missing data mapping that causes the 'category' field omission.

After fixing the defect, the schema validation passes as the response now includes the 'category' field for all products. The golden file comparison confirms content equality with the known good example. API logs should show successful data retrieval and processing without any errors related to the 'category' field. A boundary case a reviewer might miss is testing with an empty product list. The contract specifies that even in this scenario, the response should be a valid JSON array, not null or an error message. The test should verify this edge case to ensure robust API behavior.

## 17) Documentation strategy

> **2.4.17 · Theo Park · Architecture proposal**
>
> Define how contracts are documented and kept in sync with implementation.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Document all API contracts using a standardized template in the private documentation repository. This template must include a clear description of each endpoint, its expected input parameters, their data types and formats, the expected output format, and any potential error codes with their meanings.

API contracts define how different software components interact. Without clear contracts, components can evolve independently, leading to unexpected behavior and integration issues. Imagine a scenario where an event planner application needs to change a meeting time across multiple time zones. If there's no explicit contract defining the expected input parameters for updating a meeting time, the UI, API, and database might interpret the time change differently, resulting in scheduling conflicts or data inconsistencies.

To ensure contracts remain accurate, all changes to the implementation must be accompanied by corresponding updates to the documentation. This requires developers to review the existing contract before making any changes and to update the documentation accordingly. For example, if a new parameter is added to an API endpoint, both the code and the documentation must reflect this change.

Consider the hypothetical case of adding a new "timezone" parameter to the meeting update API endpoint. The developer would first update the API implementation to accept this new parameter. Then, they would update the documentation template for this endpoint to include a description of the "timezone" parameter, its expected format (e.g., UTC), and how it affects the meeting time calculation.

If evidence of a documented contract is missing, the developer must first verify that the contract exists in the private repository. If it's not there, they need to create a new contract based on the existing implementation. This should involve consulting with other developers and stakeholders to ensure the contract accurately reflects the intended behavior. Once the contract is created, it needs to be reviewed and approved by the architect before any further development work can proceed.

A colleague reviewing this process can inspect the private documentation repository for the updated contract template and verify that the "timezone" parameter has been added with a clear description of its purpose and expected format. They can also review the code changes to ensure they align with the documented contract. This collaborative approach ensures that all components are aligned and that implementation drift is prevented.

A user reports that changing the meeting location through the UI doesn't update the database correctly. Investigating further reveals that while the API endpoint for updating meeting locations accepts a "location" parameter, the documentation lacks a clear specification of its expected format. The existing contract merely states "Location details," leaving room for interpretation.

Before recovery, the evidence shows inconsistent implementation across components. The UI sends a string containing the full address, while the API expects a structured JSON object with fields like "street", "city", and "country". This discrepancy leads to data corruption in the database as the API fails to parse the input correctly. The documentation repository lacks a clear definition of the expected "location" format, further compounding the issue.

After recovery, the documentation is updated to explicitly specify the required JSON structure for the "location" parameter. A new example illustrating the correct format is added, and the contract clearly states that any deviations from this structure will result in an error response. A reviewer might miss a boundary case where the user inputs only part of the address, like just the city name. The documentation should explicitly address such scenarios and outline how incomplete data is handled by the API.

## 18) Mocking strategy

> **2.4.18 · Theo Park · Architecture proposal**
>
> Define how to mock interfaces for development and tests.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Develop a mocking strategy to isolate components during development and testing. This ensures changes in one part of the system don't unintentionally break others. Mocking replaces real dependencies with controlled stand-ins. These "mocks" return pre-defined responses, allowing you to focus on the behavior of the component under test.

Assume your system has a field worker device that records measurements and uploads them to a central server when connectivity is available. When connectivity is lost, the device stores the measurements locally. The API contract between the device and the server defines how data is formatted and transmitted. To test the device's behavior when offline, we need to mock the network connection.

The mocking strategy will use a library that allows us to create mock objects for network requests. This library should provide methods to define expected requests and return predefined responses. We can configure the mock to simulate different scenarios, such as successful uploads, temporary errors, or permanent disconnections. This allows us to test how the device handles various network conditions without relying on a real server connection.

For example, when testing the data upload functionality, we can create a mock object that represents the network connection. We define an expected request with the correct data format and simulate a successful response from the server. The device should then process the response correctly and indicate successful upload. We can verify this by inspecting logs on the device or checking for specific file changes indicating successful data transfer.

If the mock fails to return the expected response, we need to investigate the cause. This could be due to incorrect configuration of the mock object or a bug in the device's code that prevents it from handling unexpected responses correctly. We can debug the issue by examining the logs and inspecting the state of the device during the test.

A colleague reviewing this work can inspect the mock object definition, the test script, and the device logs to verify the implementation. The mock object definition should clearly specify the expected requests and responses. The test script should demonstrate how the mock is used and the expected outcome for different scenarios. The device logs should show the interaction with the mock and any relevant error messages.

Let's consider a scenario where the device needs to authenticate with the server before uploading data. The authentication process involves sending a username and password to the server, which then returns an authorization token. If the authentication fails, the device should retry after a short delay. To test this functionality, we can mock the server response to simulate different authentication scenarios.

For example, if the device sends valid credentials, the mock should return a successful authorization token. However, if the credentials are incorrect, the mock should return an error response. We can also introduce a scenario where the server is temporarily unavailable by returning a timeout error. During testing, we observe that the device repeatedly attempts authentication with invalid credentials and never retries after encountering a timeout error. The logs show that the device keeps sending the same incorrect username and password indefinitely, ignoring any timeout responses from the mock.

This indicates a defect in the device's code handling authentication errors. The device is not correctly interpreting the server's response and failing to implement the retry mechanism when encountering timeouts. To recover, we need to modify the device's code to properly handle different server responses, including successful authentication, authentication failures, and temporary unavailability. A boundary case a reviewer might miss is how the device handles multiple consecutive authentication failures. The code should have a mechanism to prevent an infinite loop of failed attempts by introducing a backoff strategy or limiting the number of retries.

## 19) Interface drift prevention

> **2.4.19 · Theo Park · Architecture proposal**
>
> Define checks to prevent silent drift between client and server behavior.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Verify all API contracts before merging changes. This prevents silent drift between client and server behavior, which can cause unexpected errors and data corruption. Drift occurs when changes are made to one component without updating the corresponding contract in other components.

Define a clear interface contract for each API endpoint using a standardized format like OpenAPI or JSON Schema. These contracts specify the expected input parameters, output data structure, and HTTP methods allowed for each endpoint. They act as a blueprint that both client and server developers must adhere to.

Before implementing any changes that affect an API endpoint, generate documentation based on the interface contract. This documentation should be easily accessible to all developers working on the project. It serves as a reference point for understanding the expected behavior of the API and helps prevent misunderstandings during development.

Assume a scenario where you need to add a new field to a user object returned by a specific API endpoint. First, update the interface contract to reflect this change, ensuring it clearly defines the new field's name, data type, and description. Then, generate updated documentation based on the revised contract. Finally, implement the changes in both the server-side code and any client applications that rely on this API endpoint.

A potential failure scenario involves a developer making changes to the server-side code without updating the interface contract or documentation. This could lead to clients receiving unexpected data structures or encountering errors when interacting with the API. To recover from such a situation, identify the discrepancy between the actual implementation and the contract definition. Update the contract and documentation accordingly, then ensure all affected client applications are updated to reflect these changes.

Evidence of successful implementation includes — (1) Updated interface contracts reflecting the latest API behavior. (2) Generated documentation accurately describing the API endpoints. (3) Server-side code implementing the defined contract. (4) Client applications utilizing the updated API contract and documentation without encountering errors. This evidence can be reviewed through private GitHub issues, pull requests, and code commits.

Consider an API endpoint `/users/search` that accepts a query parameter `name` to search for users by name. The interface contract specifies that this parameter accepts strings only, and any non-string input will result in an HTTP 400 Bad Request response. During development, a developer inadvertently changes the server-side logic to accept numerical inputs for the `name` parameter as well. This introduces silent drift because clients relying on the original contract continue sending string inputs, while the server now processes both strings and numbers.

The defect symptoms manifest as unexpected search results or missing users when clients send numerical values in the `name` parameter. For example, a client searching for a user with the name "John Doe" might receive no results if they accidentally include a numerical ID like "12345" in the query string. Before recovery, evidence would show that the server-side code now handles numerical inputs differently from the contract definition, and clients might exhibit inconsistent search behavior depending on the input type. After recovery, the interface contract is updated to explicitly allow both strings and numbers for the `name` parameter, and the documentation reflects this change.

A boundary case a reviewer might miss is the handling of empty or whitespace-only input for the `name` parameter. While the contract specifies that it accepts strings, it doesn't explicitly define the behavior for empty or whitespace-only inputs. The server-side code should handle these cases consistently and transparently, either returning an appropriate error response or filtering out such inputs during the search process. The reviewer should ensure that the code addresses this boundary case to prevent unexpected behavior and maintain contract consistency.

## 20) API/contracts exit checklist

> **2.4.20 · Theo Park · Architecture proposal**
>
> Define what must be true for Stage 2 review readiness.
>
> **human review** · Review input, output, error and retry behavior at each interface.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before submitting API contract changes for Stage 2 review, ensure all defined contracts accurately reflect the intended interactions between components. This checklist outlines the necessary steps to verify each claim and address any missing evidence.

The primary input for this process is the updated set of API contracts, which define the structure and behavior of data exchanged between different software modules. These contracts can be expressed in various formats such as OpenAPI specifications, JSON Schema definitions, or formal contract languages. The prerequisite is a clear understanding of the intended functionality of each component and how they interact with each other.

The first step involves verifying that every API endpoint documented in the contract has a corresponding implementation within the codebase. This can be achieved by comparing the list of endpoints defined in the contract with the actual methods exposed by the software components. If any discrepancies exist, they need to be addressed and resolved before proceeding.

Next, ensure each data structure defined in the contract aligns with the actual data exchanged between components. This involves inspecting both the request and response payloads for consistency. For example, if a contract specifies that a product listing API should return an array of objects with specific fields like "id", "name", and "price", then the actual responses from the API must adhere to this structure.

Consider a hypothetical scenario where a catalog editor imports a list containing duplicate product codes. The API contract for handling product import operations should clearly define how duplicate entries are handled. It might specify that duplicate codes result in an error response, or it could define a mechanism for merging duplicate entries. The implementation should then reflect this behavior accurately.

A potential failure scenario occurs when the API contract lacks a clear definition for handling specific edge cases, such as invalid input formats or unexpected data structures. This can lead to unpredictable behavior and errors during runtime. To recover from such failures, the contract needs to be updated with explicit rules for handling these scenarios. The implementation should then be modified to comply with the revised contract.

The evidence supporting each claim can be found in the code repository through commit messages, pull requests, and unit tests. These artifacts provide a clear audit trail of changes made to the API contracts and their corresponding implementations. A colleague reviewing this evidence can verify that all defined contracts are accurately reflected in the codebase and that appropriate handling mechanisms exist for potential edge cases.

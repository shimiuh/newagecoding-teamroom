# Phase 2.1 — Architecture Overview

Teamroom working edition · Draft for independent review

Define the system at a blueprint level: components, responsibilities, and data/control flow.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Theo Park · Systems architect

## 1) Architecture goals

> **2.1.1 · Theo Park · Architecture proposal**
>
> State what the architecture must optimize for (simplicity, speed, offline-first, compliance, cost).
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the system's architecture goals based on the original brief. The brief states a field worker records measurements even when the device loses connectivity. This implies offline functionality is crucial.

The system must prioritize simplicity to enable easy deployment and maintenance by technicians. Speed is important for real-time measurement recording, but not mission-critical for data transmission. Compliance with industry standards for data security and privacy may be necessary. Cost optimization should consider both hardware and software expenses.

To verify these goals, review the original brief and identify explicit statements supporting each priority. For example, "The system must function offline" directly supports the offline functionality goal. If a statement is missing, raise a GitHub issue requesting clarification from the CTO. This ensures all architectural decisions are aligned with the project's core objectives.

Assume the field worker uses a mobile device equipped with sensors to measure environmental conditions. The device stores measurements locally until connectivity is restored. Data transmission occurs in batches when a network connection is available. This architecture prioritizes offline functionality and simplicity by minimizing dependencies on external networks.

An example scenario involves a field worker recording temperature readings while inspecting a remote site. The device loses connectivity during the measurement process. Upon regaining connection, the device transmits the stored data to a central server for analysis. The system successfully fulfills its goals by enabling offline recording and ensuring data transmission upon reconnection.

A potential failure occurs when the device fails to transmit data due to persistent network issues. This can lead to data loss and hinder real-time monitoring. To recover, implement a retry mechanism with exponential backoff and error logging. The system should also alert administrators about persistent connectivity problems. Verify this by testing the system's response to simulated network outages and examining log files for error messages and retry attempts.

A colleague reviewing this architecture documentation can inspect the original brief, GitHub issues, and any technical specifications related to data transmission protocols and error handling mechanisms. This evidence allows them to assess the alignment of architectural decisions with the defined goals and identify potential weaknesses or areas requiring further clarification.

Consider a scenario where the field worker needs to record data at multiple remote locations spread over a vast area with limited cellular coverage. The device struggles to transmit data due to intermittent connectivity, leading to delays in receiving real-time updates at the central server. This situation directly impacts the "speed" goal, as timely data transmission is compromised.

Before recovery, the field worker experiences lag when viewing updated readings on their device, indicating a backlog of unsent data. The central server logs display fewer data points compared to the expected frequency based on the number of active devices and measurement intervals. Additionally, administrators might receive alerts about delayed data transmissions. After implementing a prioritized data transmission queue that prioritizes time-sensitive measurements, the field worker observes faster updates on their device, reflecting the improved speed. The central server logs now accurately reflect the expected data influx, and administrator alerts related to delayed transmissions significantly decrease.

A boundary case a reviewer might miss is the impact of excessive data volume on transmission speed. If the system records an unusually high amount of data due to unforeseen environmental conditions or sensor malfunctions, it could overwhelm the available bandwidth and hinder transmission speed even with prioritized queues. This scenario highlights the need for mechanisms like adaptive sampling rates or data compression to manage large data volumes without compromising real-time performance.

## 2) Architecture constraints

> **2.1.2 · Theo Park · Architecture proposal**
>
> List constraints from the seed (platform, integrations, security, latency, team skill).
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define all constraints that impact the system architecture. These come from the initial project brief and any subsequent formal decisions made by the CTO. List each constraint clearly with its source (brief, decision) and a brief explanation of its impact on design choices.

Constraints can include platform limitations, integration requirements, security protocols, latency targets, and team skill sets. For example, if the brief mandates using a specific cloud provider due to existing infrastructure, list this as a "Platform" constraint with an impact on component deployment and data storage options. Similarly, if a third-party API has strict rate limits, document this as a "Integration" constraint impacting system throughput and potential caching strategies.

To verify each constraint claim, refer to the original project brief and any formal decisions documented in private GitHub issues. Each issue should clearly state the decision's origin (brief or CTO), the specific constraint addressed, and its rationale. If evidence for a claimed constraint is missing, raise a new GitHub issue requesting clarification from the architect or CTO.

Once all constraints are identified and verified, create a "Constraints Summary" document that lists each constraint with its source, impact, and any relevant technical details. This document serves as a reference for all team members involved in the architecture design process. It ensures everyone understands the limitations and opportunities presented by the project's context.

Assume a team needs to implement a new feature — user-generated content moderation. The brief states that the system must be "highly scalable" and "secure against malicious attacks." These are constraints impacting the chosen technologies and data handling practices. The architect might decide to use a distributed database for scalability and implement a multi-factor authentication system for security, directly addressing these constraints.

If evidence is missing for a constraint like "latency target," raise an issue requesting clarification from the CTO. The issue should specify the context (e.g., specific user action) where latency matters and propose potential acceptable ranges based on industry best practices. Once the CTO provides input, update the Constraints Summary document accordingly.

A colleague reviewing this process can inspect the private GitHub issues for constraint documentation and evidence. They can also review the "Constraints Summary" document for a consolidated list of identified constraints with their sources, impacts, and technical implications. This transparency allows for collaborative design decisions and ensures everyone is working within the same defined boundaries.

Imagine a team is designing a new feature — real-time chat functionality. The brief states that the system must be "highly responsive" to user input, implying low latency for message delivery. During initial design discussions, the team proposes using a centralized database to store chat messages. However, this approach could lead to performance bottlenecks as the number of users and messages grows, potentially violating the "high responsiveness" constraint.

A colleague reviewing the proposed design raises this concern, pointing to the potential impact on latency. They suggest exploring alternative solutions like a distributed message queue system, which can handle high message volumes more efficiently. The team investigates this suggestion and finds that a distributed queue system aligns better with the "high responsiveness" constraint while also offering scalability benefits. They update their architecture diagram to reflect this change and document the rationale for the decision in a private GitHub issue, referencing the original brief's requirement for low latency.

Before the recovery, the evidence showed a centralized database design without consideration for potential performance issues under high load. The team's initial documentation lacked any mention of the "high responsiveness" constraint or its impact on the chosen technology. After recovery, the updated architecture diagram reflects the distributed message queue system, and the GitHub issue clearly links the design change to the original brief's requirement for low latency. A boundary case a reviewer might miss is if the team only partially implements the distributed queue system, leaving some aspects reliant on the centralized database. This could result in a hybrid approach that still suffers from performance bottlenecks under heavy load.

## 3) System context diagram (C4 L1)

> **2.1.3 · Theo Park · Architecture proposal**
>
> Define external actors/systems and boundaries.
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Draw a C4 L1 diagram for the system. This shows the system as a single box with external actors connected to it by arrows. Each arrow represents an interaction between the system and its environment. The diagram should clearly define the system's boundaries.

For this example, assume our system is an online catalog editor. The system allows users to add, edit, and delete product information. We also assume there are no internal subsystems within the scope of this L1 diagram. External actors include — Catalog Editor Users who manage products, a Product Database which stores product information, and a Payment Gateway for handling financial transactions.

Define each actor with a clear name and purpose. The "Catalog Editor User" interacts with the system to add and modify product details. The "Product Database" stores all product information, including descriptions, prices, and inventory levels. The "Payment Gateway" processes payments for online purchases made through the catalog. Each interaction between the actors should be labeled with a brief description of the data or control flow.

Example — A Catalog Editor User inputs new product details into the system. This triggers an action where the system sends the product information to the Product Database for storage. The system also interacts with the Payment Gateway if the user initiates a purchase transaction.

A potential failure scenario occurs when the "Product Database" is unavailable. The system should handle this by displaying an error message to the user and preventing further interactions that rely on the database. This could involve retrying the operation after a short delay or prompting the user to try again later.

To verify each claim, inspect the C4 diagram itself. Ensure all actors are clearly defined with their purposes and interactions accurately depicted. Look for labels describing data flow between actors. If any evidence is missing, consult relevant documentation or discussions about the system's design and functionality.

Imagine a Catalog Editor User attempts to import a list of products. The list contains duplicate product codes, causing the system to malfunction. The user receives an error message stating "Duplicate Product Code Detected" but the system fails to prevent the import process from continuing. This results in multiple entries for the same product in the Product Database, leading to inconsistencies and potential data corruption.

Before recovery, the C4 diagram would incorrectly depict a continuous flow of data between the "Catalog Editor User," the "System," and the "Product Database" regardless of duplicate codes. The interaction label might simply say "Imports products" without specifying any error handling or validation steps. Evidence could include logs showing repeated product imports with identical codes and database records containing duplicates.

After recovery, the C4 diagram should be updated to reflect the implemented solution. A new interaction labeled "Validation Check - Duplicate Codes" would be added between the "Catalog Editor User" and the "System." This interaction would involve a check for duplicate codes before sending product information to the "Product Database." The evidence after recovery would include logs showing successful validation checks, error messages displayed to users with duplicate codes, and database records free of duplicates. A boundary case a reviewer might miss is the scenario where a user intentionally introduces duplicate codes for specific reasons, such as creating variations of the same product. This requires further analysis and documentation to ensure the system handles such cases appropriately.

## 4) Container diagram (C4 L2)

> **2.1.4 · Theo Park · Architecture proposal**
>
> Define top-level containers (frontend, backend, db, workers) and their communication.
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Create a container diagram (C4 L2) to define the system's top-level components and their communication. This diagram visualizes how different parts of your software interact at a high level, providing a blueprint for developers and stakeholders.

The input is the project brief outlining the system's goals and functionality. Assume the brief clearly defines the required functionalities like user authentication, data storage, and API endpoints. You also need access to any existing documentation or design specifications that provide insights into the system's intended architecture.

Start by identifying the major container types — frontend, backend, database, and workers. Each container represents a distinct logical unit responsible for specific tasks. The frontend handles user interface interactions, the backend processes requests and manages business logic, the database stores persistent data, and workers perform background tasks.

Next, define the communication channels between these containers. Use arrows to illustrate how data flows between them. For example, the frontend sends HTTP requests to the backend API, which then interacts with the database to retrieve or update information. Workers might communicate with the backend through message queues or event streams.

Consider a hypothetical scenario where users can create and manage profiles on your platform. The frontend container would handle user input for profile creation, sending this data to the backend via an API endpoint. The backend would validate the input, store the profile information in the database, and send a confirmation response back to the frontend. Workers might be responsible for sending welcome emails or performing periodic tasks like updating user profiles based on activity.

A potential failure could occur if the database becomes unavailable. This would prevent the backend from accessing user data, causing API calls to fail. The recovery process involves implementing error handling mechanisms in the backend. If a database connection error occurs, the backend could retry the operation after a brief delay or return an appropriate error message to the frontend.

To verify the accuracy of your container diagram, ensure that it aligns with the project brief and any existing design documentation. Discuss the diagram with other team members to gather feedback and identify potential inconsistencies. The final version should be documented in a private GitHub issue for review and approval by the CTO.

Let's imagine the system includes a feature where users can upload images to their profiles. The frontend sends an image file to the backend API endpoint responsible for handling uploads. This endpoint validates the image format, size, and content before saving it to a dedicated storage container. Workers then process the uploaded images, resizing them for different display purposes and generating thumbnails.

A developer notices that users are reporting issues with their profile pictures not displaying correctly. Upon investigation, they discover that the frontend is receiving an error response from the backend API endpoint whenever an image upload attempt is made. Examining the logs reveals that the backend is failing to connect to the storage container, preventing it from saving the uploaded images. This indicates a potential network connectivity issue between the backend and the storage service.

After troubleshooting, the developer identifies a misconfigured firewall rule blocking communication between the two containers. They update the rule to allow necessary traffic, ensuring proper connectivity. Subsequently, the frontend starts receiving successful responses from the backend, and users can now upload and display their profile pictures without issues. A reviewer might miss the boundary case where the storage container is overloaded or experiencing performance degradation. This could lead to slow image processing and delayed thumbnail generation, even if the connectivity between containers is established correctly.

## 5) Component responsibilities

> **2.1.5 · Theo Park · Architecture proposal**
>
> Define each component’s single responsibility and what it must not do.
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define each component’s single responsibility. This means clearly stating what a component should do and just as importantly, what it should *not* do. A component's responsibilities should be narrow and well-defined to avoid confusion and promote maintainability. If a component starts doing too many things, it becomes complex and difficult to understand.

For example, consider the "View Manager" component in our hypothetical application. Its single responsibility is to manage different view layouts based on user preferences or device characteristics. It should not handle data storage, user authentication, or business logic. The View Manager's focus remains solely on presenting information to the user in a clear and organized manner.

Verify this by examining the code within the component. Look for functions or methods that clearly align with its defined responsibility. If you find code dealing with unrelated tasks, it indicates a violation of the single responsibility principle. In such cases, refactor the code by moving the extraneous functionality to a separate component with a more specific responsibility.

Let's illustrate this with a scenario — A user selects "High Contrast" view on a shared tablet. This action triggers a request to the View Manager component. Its input is the user preference for high contrast and the device type (tablet). The View Manager then modifies the UI elements, adjusting colors and fonts to meet the high contrast requirement while considering the specific layout suitable for tablets.

A plausible failure could occur if the View Manager attempts to access a database to fetch theme-specific data. This violates its single responsibility as it should not interact with data storage directly. The recovery would involve refactoring the View Manager to receive the required theme data as input from a separate "Theme Service" component responsible for managing theme configurations and retrieving relevant information.

Evidence of this implementation can be found in the View Manager's code, where you would see functions handling UI modifications based on user preferences and device type, while avoiding any database interactions. The Theme Service component's code would demonstrate its responsibility for fetching and providing theme data to the View Manager.

Consider the "User Authentication" component responsible for verifying user credentials and granting access to protected resources. A reported symptom was users being repeatedly locked out despite entering their passwords correctly. Examining the component's code revealed a hidden function within the authentication logic that triggered an account lockout after three consecutive incorrect login attempts, regardless of whether the password was actually wrong. This violated the component's single responsibility as it encroached upon the "Account Management" domain by handling user account restrictions.

The evidence before recovery pointed to this defect — log files showed numerous instances of failed authentication attempts followed by immediate account lockouts even when correct passwords were used. The User Authentication component's code contained a hidden function that implemented the lockout mechanism, bypassing the intended flow of checking credentials and notifying the "Account Management" component for handling restrictions. After recovery, the code was refactored to remove the lockout functionality from the User Authentication component.

A new interface was introduced between the two components, allowing the User Authentication component to simply report failed login attempts to the "Account Management" component, which then handled account restrictions based on predefined policies. This separation of concerns ensured that each component adhered to its defined responsibility. A boundary case a reviewer might miss is a scenario where the user enters an incorrect password but subsequently receives a legitimate security challenge (e.g., CAPTCHA) and successfully completes it. In this situation, the User Authentication component should not trigger a lockout attempt even after multiple incorrect passwords as the user has demonstrated their legitimacy through the additional security measure.

## 6) Data flow (happy path)

> **2.1.6 · Theo Park · Architecture proposal**
>
> Describe request/command flow end-to-end for primary use cases.
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the data flow for a trail guide saving a route as a draft and a colleague requesting a preview. Assume the system stores routes in a database and allows previews via an API endpoint.

A user logged into the system can create a new route draft. This draft is stored locally on their device until they choose to save it permanently. To save the draft, the user interacts with the UI, triggering a request to the backend API. The API receives this request and validates the user's credentials and permissions.

The validated request contains information about the new trail guide route, including its name, description, waypoints, and other relevant details. This data is then sent to the database for storage. Upon successful storage, the API returns a confirmation message to the user interface, indicating that the draft has been saved.

Consider this example — A user named Alice creates a new trail guide route with the name "Mountain View Hike" and saves it as a draft. When she submits the draft via the UI, the API validates her credentials, checks for sufficient permissions, and receives data about the route. The API then stores this information in the database, returning a confirmation message to Alice's UI indicating successful storage.

A potential failure scenario occurs if the database connection fails during the storage process. In this case, the API would return an error message to the user interface, informing Alice that there was an issue saving her draft. The system logs this error for later investigation and potential resolution.

To verify this data flow, inspect the following

1. Database records — Check if "Mountain View Hike" exists in the database with the expected details.
2. API logs — Review the API logs for Alice's request and the confirmation message sent back to her UI.
3. User interface feedback — Observe the user interface response after Alice submits the draft, confirming the success or failure message displayed.

Bob wants to preview Alice's "Mountain View Hike" route before she publishes it. He navigates to the preview page for the route and enters the unique identifier provided by Alice. The API receives Bob's request, validates his credentials, and checks if Alice has shared the route with him. Upon confirmation, the API fetches the route data from the database and formats it for display in the preview interface.

The preview interface presents Bob with a visual representation of the trail guide route, including waypoints, descriptions, and any other relevant information. He can then explore the route virtually before Alice decides to make it publicly accessible. This process is successful because the API correctly validates Bob's request, retrieves the correct route data from the database, and formats it appropriately for display in the preview interface.

If the database connection fails during this process, Bob will see an error message indicating that there was a problem loading the preview. The API logs would record the failure, including details about the database connection attempt and any error messages received. After the issue is resolved (e.g., restarting the database server), the API can successfully retrieve the route data and display it in the preview interface. A boundary case the reviewer might miss is a situation where Alice has shared the route with Bob but revoked access before he attempts to preview it. The API should handle this scenario gracefully, displaying an appropriate message indicating that the user no longer has permission to view the route.

## 7) Failure modes flow

> **2.1.7 · Theo Park · Architecture proposal**
>
> Describe what happens on network failure, partial writes, retries, and timeouts.
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a network failure occurs during an archive operation, the system must handle this gracefully and ensure data integrity. The system assumes a reliable network connection for all communication between components. If a network failure happens, the system will attempt to retry the operation three times with increasing backoff periods before marking the operation as failed.

This process applies to both uploading data to the archive and retrieving data from it. For example, if a research team uploads a new dataset to the archive, the system will send multiple requests over the network to confirm successful upload. If any of these requests fail due to a network issue, the system will retry the operation with an increasing delay before marking the upload as failed.

If a partial write occurs during data storage, the system will attempt to recover the lost data by reading the last successfully written block and continuing from that point. This assumes that the file system supports atomic writes or that sufficient metadata is available to identify the last successful write position. If the system cannot determine the last successful write position, it will mark the operation as failed and require manual intervention.

Timeouts are implemented at various stages of the system to prevent indefinite waiting for responses from other components. For example, if a request to retrieve data from the archive times out, the system will retry the request after a configurable delay. If the timeout occurs repeatedly, the system will mark the operation as failed and notify the user.

Consider this scenario — A research team wants to restore a specific item from the archive. The system sends a request to the archive component to retrieve the item. If the network connection is lost during this process, the system will retry the request three times with increasing delays. If all retries fail, the operation will be marked as failed and the user will be notified.

To verify that the system handles network failures correctly, you can simulate a network outage by disconnecting the machine from the network. Then, attempt to perform an archive operation (e.g., upload or download). The system should retry the operation several times before marking it as failed. You can check the logs for evidence of these retries and the final failure message.

Imagine a research team is uploading a large dataset of text files to the archive. The upload process involves sending multiple requests over the network to transfer each file in chunks. During this process, a network failure occurs, interrupting the transmission of one of the files halfway through.

Upon recovery, the system detects the partial write and attempts to recover the lost data by reading the last successfully written chunk and continuing from that point. The logs will show evidence of the initial upload request, the subsequent network failure, the retry attempts, and finally the successful completion of the upload after recovering the lost data. This would include timestamps for each event, details about the specific file being uploaded, and messages indicating the status of each attempt.

A reviewer might miss a boundary case where the system encounters a corrupted chunk during recovery. If the last successfully written chunk is damaged or incomplete, the system may fail to recover the lost data. This could lead to an inconsistent archive state with missing data. The logs would still show evidence of the initial upload request, network failure, and retry attempts, but they might also include error messages related to corrupted data and an indication that recovery was unsuccessful.

## 8) State management strategy

> **2.1.8 · Theo Park · Architecture proposal**
>
> Define where state lives (client/server/db) and how it is synchronized.
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the state management strategy for an accessible mobile schedule view application. Assume the conference organizer provides a static JSON file containing the schedule data. The application must display this schedule in a user-friendly format on mobile devices.

The initial state of the application should be empty. On startup, the application fetches the schedule data from the provided JSON file. This data represents the current state of the application and is used to populate the user interface. The user can then interact with the application by navigating between different sections of the schedule or filtering the displayed events based on criteria such as time, speaker, or category.

To implement this strategy, store the schedule data in memory within the mobile application. This allows for quick access and updates to the schedule information. When a user interacts with the application, update the state accordingly. For example, if a user selects a specific event, highlight that event in the UI. If a user filters the schedule by time, only display events within the selected time range.

Consider this scenario — A user opens the application and views the full schedule. They then select a session titled "Introduction to Mobile App Development." The state should now reflect that the user has viewed this specific session. When they navigate back to the main schedule view, the application should display the same schedule but with the selected session highlighted.

A potential failure scenario occurs when the application fails to fetch the JSON file containing the schedule data. In this case, display an error message to the user and provide instructions on how to resolve the issue. This could involve checking their internet connection or contacting the conference organizers for assistance.

Verify each claim by inspecting the code responsible for fetching and storing the schedule data. Examine the logic that updates the state in response to user interactions. Test the application's behavior under various scenarios, including successful data retrieval and failure scenarios.

A user searches for a talk titled "Advanced JavaScript Techniques" within the mobile schedule view. The application successfully fetches the JSON data containing the schedule information. However, upon searching, the application fails to display any results matching the query. The state management strategy is not correctly updating the displayed schedule based on the search term.

Inspecting the code reveals that the search function is iterating through the schedule data but not properly filtering the events based on the user's input. The logic responsible for comparing the search term to the event titles is flawed, resulting in no matching results being returned even when they exist within the JSON data. Before recovery, the application displays an empty list of results despite the presence of relevant talks. After correcting the comparison logic, the application accurately displays all talks containing "Advanced JavaScript Techniques" within their titles.

A boundary case a reviewer might miss is handling special characters in search queries. For example, if a user searches for a talk titled "Building Web Applications with Python & SQL," the application should correctly handle the ampersand symbol (&) within the title. The search logic needs to be robust enough to account for various punctuation and symbols commonly found in talk titles to ensure accurate filtering of results.

## 9) API boundary definition

> **2.1.9 · Theo Park · Architecture proposal**
>
> Define which responsibilities are server-owned vs client-owned.
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define API boundaries for all system interactions. This means deciding which parts of the system are responsible for handling requests and providing responses. Clearly state who owns what functionality — server or client.

Before defining API boundaries, understand the system's overall architecture. Review the component diagram and functional specifications. These documents outline the system's high-level structure and intended behavior. You need this context to accurately determine which responsibilities belong on the server and which on the client.

To define API boundaries, start with a specific interaction scenario. Imagine two users trying to reserve the same study room slot. The client application handles user input and displays available slots. When a user selects a slot, the client sends a request to the server. The server checks availability, updates the database, and returns a confirmation or error message to the client.

In this example, the client owns user interface elements and interaction logic. It's responsible for displaying study room availability, handling user input, and sending requests to the server. The server owns the business logic for reserving rooms. It checks availability, updates the database, and sends confirmation messages back to the client.

A failure could occur if the server doesn't correctly update the database after a successful reservation. This might lead to two users thinking they have reserved the same slot. To recover from this, implement robust error handling and transaction management on the server side. The server should roll back any changes if an error occurs during the reservation process.

Verify API boundary definitions by reviewing code and documentation. Inspect the client application's code to confirm it only handles user interface tasks and sends requests to the server. Examine the server's code to ensure it implements the business logic for room reservations and communicates with the database. Document all API interactions, including request parameters, response codes, and expected data formats.

Consider a scenario where users can upload files to the system. The client application allows users to select files from their device and initiates an upload request to the server. The server receives the request, validates the file type and size, stores the file in the designated directory, and returns a success or error message to the client. Initially, the client application also handled file validation based on predefined rules.

However, this resulted in inconsistent validation between different client versions and potential security vulnerabilities if clients bypassed validation checks. The defect symptoms were users uploading invalid files like executables, leading to system instability and potential security breaches. Reviewing the client code revealed that it contained logic for validating file types and sizes before sending the request to the server. This violated the API boundary definition as file validation should be solely the responsibility of the server.

To recover, the client application was modified to only handle user interaction and file selection. The file upload request now included basic metadata like filename and size, leaving all validation and storage logic on the server. The evidence before recovery showed client code containing file validation logic. After recovery, the client code focused solely on user interface elements and file selection, while the server handled all validation and storage tasks. A reviewer might miss a boundary case where the client application attempts to pre-process uploaded files (e.g., resizing images) before sending them to the server. This again blurs the responsibility boundaries and requires careful consideration during review.

## 10) AuthN/AuthZ architecture (if applicable)

> **2.1.10 · Theo Park · Architecture proposal**
>
> Define how identity is established and how authorization decisions are made.
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define how user identity is established and verified within the system. This process, known as authentication (AuthN), ensures only legitimate users can access resources. Authentication relies on a combination of factors — something the user knows (password), possesses (token), or is (biometric data). The chosen method(s) depend on the system's security requirements and user expectations.

Before designing the AuthN architecture, review existing identity providers (IdPs) like OpenID Connect or SAML. Determine if integrating with a pre-existing IdP aligns with the project's goals. If not, consider building a custom authentication system. This decision impacts infrastructure needs, development effort, and long-term maintenance.

The AuthN architecture defines how user credentials are validated. A common approach involves a client (user interface) sending credentials to an authentication server. The server then verifies the credentials against a trusted database or external IdP. Upon successful verification, the server issues an access token, granting temporary access to protected resources.

Consider this example — a user attempts to log in to the system using their email address and password. The client sends these credentials to the authentication server. The server checks the database for a matching user record and verifies the password against a secure hash. Upon successful verification, the server generates an access token and returns it to the client.

Failure can occur at various stages — incorrect credentials, network issues, or server errors. Implement robust error handling mechanisms to guide users through troubleshooting steps. For instance, if a user enters an invalid password, the system should display an appropriate error message and allow multiple attempts before locking the account temporarily.

A colleague reviewing this architecture can examine the authentication flow diagram, database schema for user information, and code snippets implementing credential validation. These artifacts provide concrete evidence of how identity is established and verified within the system.

Imagine a user attempts to access a restricted resource, such as editing sensitive data. Upon submitting their request, the system checks the provided access token against a predefined authorization policy. This policy dictates which users have permission to perform specific actions on particular resources. In this case, the policy might grant "edit" permissions only to users belonging to the "Admin" role. The system then compares the user's role (retrieved from the access token) with the required role for editing. If there's a mismatch, the system denies access and displays an appropriate error message.

However, during testing, it's observed that a user with the "Viewer" role can successfully edit sensitive data. Investigating this issue reveals a defect in the authorization policy implementation. The policy incorrectly grants "edit" permissions to users belonging to both "Admin" and "Editor" roles instead of only "Admin." This oversight allows unauthorized users to bypass security restrictions and potentially cause harm.

Before recovery, evidence shows the user's role as "Viewer" in their access token, but the system logs indicate successful data modification. After fixing the policy to accurately reflect required permissions, the same user attempting to edit sensitive data now receives an appropriate "Permission Denied" message. The revised authorization policy clearly defines "Admin" as the sole role with "edit" privileges, preventing unauthorized access. A reviewer might miss the boundary case where a user's role is explicitly set to "Admin" but lacks the necessary permissions due to other factors like expired tokens or revoked access.

## 11) Storage architecture

> **2.1.11 · Theo Park · Architecture proposal**
>
> Define the persistence layer(s) and what data is stored vs derived.
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the persistence layer(s) used to store data for an event planner application that allows users to schedule meetings across time zones. Assume a relational database is chosen. Identify what data is stored persistently and what is derived at runtime.

The storage architecture defines how the system stores and retrieves information about events, attendees, and time zone settings. This includes defining tables, columns, relationships, indexes, and any other relevant database structure. The goal is to ensure data integrity, efficient retrieval, and scalability. A relational database like PostgreSQL is a suitable choice for this application due to its robust features, support for complex queries, and proven reliability.

Design the database schema with tables for events, attendees, time zones, and user accounts. Each event record should store details such as title, description, start and end times in UTC, location, and attendees. Attendees will be linked to events through a many-to-many relationship. Time zones will have an ID and name, allowing for easy lookup during meeting scheduling. User accounts will store basic information like username, email, and password.

Consider adding indexes on frequently queried columns such as event start time, attendee ID, and time zone ID to improve query performance. Ensure foreign key constraints enforce referential integrity between tables. For example, an attendee table should have a foreign key referencing the user account table to maintain consistency.

Let's consider a scenario where a user changes the meeting time for an event across time zones. The application receives a request to update the start and end times of an event in UTC. This data is then used to calculate the new start and end times for each attendee based on their respective time zones. The updated event record, including the new start and end times in UTC and adjusted times for each attendee, is then persisted to the database.

A potential failure scenario could involve a database connection error during the update process. This could be caused by network issues or temporary server downtime. In this case, the application should handle the error gracefully by logging the issue and retrying the operation after a short delay. If repeated retries fail, an appropriate error message should be displayed to the user.

To verify these claims, examine the database schema design document, code responsible for handling event updates, and log files for any connection errors or successful updates. Look for evidence of indexes on relevant columns, foreign key constraints between tables, and proper handling of time zone conversions during data persistence.

## 12) Background processing

> **2.1.12 · Theo Park · Architecture proposal**
>
> Define whether background jobs/workers exist and what tasks they handle.
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Determine if background processing is needed to handle data from field workers when connectivity is lost. This decision impacts system architecture and resource allocation. Background tasks can process data asynchronously, ensuring timely handling even during network disruptions.

A field worker might record a measurement using a mobile device. If the connection drops during transmission, the data remains stored locally on the device. This scenario assumes the device has local storage capacity and functionality to record data offline. The input for background processing is this locally stored data once connectivity is restored.

If background processing is required, define the worker process responsible for handling these offline records. This process should retrieve the stored data from the device, validate its integrity, and then transmit it to the central system for processing. The worker process should also log any errors encountered during data retrieval or transmission.

Consider a scenario where a field worker records temperature readings throughout the day. When connectivity is lost, these readings are stored locally on their device. Upon regaining connection, the background worker retrieves the stored readings and transmits them to the central system for analysis. The expected outcome is successful transmission of all recorded readings with timestamps and associated metadata.

Potential failures could include network connectivity issues hindering data transfer or errors in the worker process itself. If a failure occurs, the worker process should implement retry mechanisms with exponential backoff to ensure eventual delivery. Additionally, it should log the failure details for debugging purposes.

To verify the implementation of background processing, review the codebase for the worker process. Inspect its logic for data retrieval, validation, transmission, and error handling. Look for logs detailing successful data transfer and any encountered errors. Review pull requests related to this implementation for design discussions and code reviews.

Imagine a field worker records soil moisture readings at various locations throughout their day. When connectivity is lost, these readings are stored locally on their device. Upon regaining connection, the background worker should retrieve these readings and transmit them to the central system for analysis. However, a defect arises where the worker process fails to correctly handle timestamps associated with the readings.

The symptom of this defect manifests as inconsistent timestamps in the central system's database. Readings from the same location recorded close together might appear out of order or have timestamps significantly different from their actual recording time. Examining the logs before recovery reveals repeated entries indicating successful data retrieval but missing timestamp information for the transmitted readings. The worker process log also shows an error message related to parsing the local storage file, suggesting a potential issue with the format of the timestamp within the stored data.

After implementing a fix, the logs now show consistent timestamps associated with each transmitted reading, accurately reflecting their recording time. The central system's database reflects this improvement with readings chronologically ordered and timestamps aligned with the actual recording times. A boundary case that a reviewer might miss is how the worker handles cases where the device's internal clock is significantly out of sync with the central system's time. The fix should account for potential clock drift and implement a mechanism to adjust timestamps accordingly, ensuring accurate data representation even in such scenarios.

## 13) Caching strategy

> **2.1.13 · Theo Park · Architecture proposal**
>
> Define caches (if any), invalidation approach, and correctness implications.
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the caching strategy for system components. This includes identifying which data is cached, how caches are invalidated, and the potential impact on correctness.

A cache stores frequently accessed data in a faster memory location to reduce latency. This speeds up data retrieval compared to accessing it from slower storage like a database. The cache strategy must balance speed with accuracy. Incorrectly managed caches can lead to stale or inconsistent data, impacting system reliability.

Before defining the caching strategy, review the system's component interactions and data flow diagram. Identify components that frequently access the same data. Analyze the frequency of data changes and the impact of serving stale data on each component's functionality. This analysis informs the decision on what data to cache and how often to invalidate it.

For example, a user profile component might cache frequently accessed user attributes like name, email, and profile picture. This reduces database queries when displaying user information. However, cached user attributes should be invalidated whenever a user updates their profile. This ensures users see the latest information.

Assume a scenario where a team moves a card between queues in a project management system. Another person simultaneously edits the card's details. If the system caches the card data, there is a risk of serving stale information to both teams. To prevent this, implement an invalidation strategy that updates the cache whenever a card is modified. This could involve using a unique identifier for each card and invalidating its corresponding cache entry upon modification.

A plausible failure scenario involves a race condition where two requests attempt to update the same cached data simultaneously. One request might successfully write to the cache, while the other reads the outdated value. To recover from this, implement locking mechanisms to ensure only one process can modify the cache at a time. This could involve using mutexes or optimistic concurrency control techniques.

To verify the caching strategy's implementation, inspect the code responsible for cache management and invalidation logic. Analyze test cases that cover various scenarios, including cache hits, misses, and invalidation events. Trace data flow through the system to ensure cached data is correctly updated and served. Missing evidence could indicate gaps in testing or incomplete documentation, requiring further investigation and refinement of the strategy.

Consider a scenario where a user searches for products on an e-commerce platform. The search results page displays a list of matching products, along with their prices and descriptions. To improve performance, we cache recently searched product information. However, if a product's price is updated in the database, the cached data might display an outdated price to the user. This discrepancy between the cached data and the actual product price can lead to customer confusion and potential financial losses.

Upon investigation, you observe that users consistently report seeing incorrect prices for certain products. Reviewing the logs reveals multiple instances where a product's price was updated in the database but not reflected in the search results. Analyzing the code responsible for caching product information, you discover a missing synchronization mechanism between the database updates and the cache invalidation process. The system lacked a trigger to update the cached data whenever a product's price was modified.

After implementing a solution that synchronizes database updates with cache invalidation, the issue is resolved. Now, when a product's price is updated, the corresponding cached entry is automatically invalidated and refreshed from the database. Logs now consistently show synchronized updates between the database and the cache. A reviewer might miss the boundary case where a user searches for products using filters that combine specific attributes (e.g., color, size). In this scenario, the caching strategy should consider filtering the cached data based on these attributes to ensure relevant and accurate results are displayed.

## 14) Observability architecture

> **2.1.14 · Theo Park · Architecture proposal**
>
> Define logs/metrics/traces and how they map to components.
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define how logs, metrics, and traces map to components when a catalog editor imports a list containing a duplicate product code. Assume the system has an API for importing catalogs, a database to store products, and a service to handle product validation.

Logs capture events like API calls, database queries, and validation errors. Each log entry should include timestamps, component names, user IDs, and relevant details about the event. For example, when a catalog editor imports a list with duplicates, logs from the import API, database, and validation service should record each step.

Metrics track system performance like request latency, error rates, and resource utilization. Define metrics for key operations like importing catalogs, validating products, and handling errors. These metrics provide insights into system health and bottlenecks. For instance, a spike in product validation errors during an import could indicate a problem with the duplicate detection logic.

Traces capture the flow of requests through different components. Each trace should uniquely identify a request and show its path across services. This helps pinpoint issues like slow responses or data inconsistencies. When a catalog editor imports a list with duplicates, traces should follow the request from the API to the database and validation service, highlighting any delays or errors.

Consider the scenario where a catalog editor imports a list containing duplicate product codes. The import API receives the list, queries the database for existing products, triggers the validation service, and logs each step. Metrics track the time taken for each operation and error rates. Traces follow the request flow across components. If the validation service detects duplicates, it logs an error message with details about the conflicting products.

A potential failure scenario is a database query timeout during product lookup. This could lead to import failures and incomplete logging. Recovery involves investigating the cause of the timeout, potentially by analyzing database performance metrics and logs. If hardware limitations are identified, scaling up the database infrastructure might be necessary.

To verify these claims, inspect the system's logs for timestamps, component names, user IDs, and error messages related to the import operation. Analyze metrics dashboards for spikes in validation errors or request latency during imports. Examine traces to track the flow of requests across components and identify any delays or bottlenecks. Missing evidence suggests gaps in logging, monitoring, or tracing configurations that need to be addressed.

A catalog editor imports a list containing duplicate product codes. The import API successfully receives the list but fails to return a response within the expected timeframe. The system logs record an error message from the validation service indicating a timeout during product lookup in the database. Metrics show a significant increase in request latency for the import operation and a spike in validation errors. Traces reveal that the request is stuck at the database query stage, with no progress after reaching the product lookup function.

Analyzing the database logs reveals that the product lookup queries are taking an unusually long time due to a high volume of concurrent requests. This suggests that the database server is overloaded and unable to handle the workload efficiently. After scaling up the database infrastructure by adding more servers and optimizing query performance, the system recovers. The request latency returns to normal levels, validation errors decrease, and traces show successful completion of product lookups within expected timeframes.

A reviewer might miss a boundary case where a single duplicate product code triggers an excessive number of recursive calls within the validation service due to a flawed logic. This can lead to a denial-of-service condition, consuming significant system resources and impacting other operations. To address this, ensure that the validation service has appropriate safeguards against infinite recursion and implement robust error handling mechanisms.

## 15) Security posture

> **2.1.15 · Theo Park · Architecture proposal**
>
> Define baseline protections (secrets, transport security, input validation).
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the baseline security posture for each system component. This includes protecting secrets, ensuring transport security, and implementing robust input validation. The goal is to prevent unauthorized access, data breaches, and malicious code execution.

A secure system architecture starts with identifying sensitive information. This can include API keys, database credentials, user passwords, and any other data that requires protection. Secrets management tools should be used to securely store and manage these credentials. Input validation is crucial to prevent malicious input from compromising the system. All user inputs should be sanitized and validated against predefined rules before being processed.

For transport security, implement HTTPS for all communication between components and with external systems. This encrypts data in transit and protects against eavesdropping and man-in-the-middle attacks. Use industry-standard protocols like TLS 1.3 and ensure the use of strong cipher suites.

Consider a hypothetical scenario where a user input field accepts email addresses. A malicious actor could submit an input containing JavaScript code disguised as a valid email address. This code could execute on the server, potentially compromising sensitive data or taking control of the system. To prevent this, implement strict input validation rules that disallow any special characters or executable code within the email address field.

If evidence is missing for any of these security measures, investigate the cause immediately. Review relevant documentation, conduct interviews with developers, and analyze logs for suspicious activity. If vulnerabilities are identified, prioritize remediation efforts and ensure that all components meet the defined baseline security posture.

Document all decisions regarding the security posture in private GitHub issues. This includes the rationale behind chosen security measures, any risks identified and mitigated, and evidence of implementation. All pull requests related to security changes should be reviewed by at least one other team member with security expertise before merging.

Imagine a component responsible for processing user registration requests. This component receives user data like name, email address, and password. During development, a developer inadvertently neglected to sanitize the 'name' field. This oversight allowed an attacker to submit a malicious input containing HTML code disguised as a username. When processed by the system, this code was rendered in the user interface, potentially allowing the attacker to inject JavaScript code or steal user cookies.

Symptoms of this defect would include unexpected behavior on the registration page, such as the display of strange characters or formatting, and possibly even the execution of unintended JavaScript code. Evidence before recovery might include logs showing unusual requests with malformed usernames, browser developer console errors related to script injection, and potentially reports from users experiencing strange behavior on the registration page. After recovery, logs would show sanitized user inputs, the injected code would be removed from the rendered HTML, and user-facing issues would be resolved.

A reviewer might miss a boundary case where an attacker submits a seemingly harmless name containing special characters like quotation marks or ampersands. While these characters are not inherently malicious, they can still be used to manipulate the output of certain functions or escape intended sanitization rules. Thorough testing with various input types, including those that appear benign but could potentially cause issues, is crucial for identifying such subtle vulnerabilities.

## 16) Performance budget allocation

> **2.1.16 · Theo Park · Architecture proposal**
>
> Define budgets per layer (client rendering, network calls, db queries).
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define performance budgets per layer for each feature. A budget is a target for how long a specific operation should take. This helps ensure the system remains responsive and efficient. Budgets are expressed in milliseconds (ms) and apply to — client rendering, network calls, and database queries.

Before setting budgets, gather information about user expectations and system constraints. Research industry benchmarks for similar applications and consider hardware limitations. Analyze existing code to identify performance bottlenecks and potential areas for optimization. Discuss these findings with the CTO to establish realistic and measurable targets.

To allocate budgets, start with a high-level analysis of the feature's functionality. Break down each operation into its constituent parts. For example, consider a user selecting a high contrast view on a shared tablet. This involves client rendering of updated elements, network calls for any theme configuration data, and potentially a database query to update user preferences.

Estimate the time required for each operation based on factors like data size, complexity of calculations, and network latency. Assume a typical tablet with average internet speed. If a high contrast view requires updating 50 UI elements and fetching 1 KB of theme data, estimate rendering time at 20 ms, network call at 30 ms, and database update at 10 ms.

A budget allocation for this feature could be — client rendering (20 ms), network calls (30 ms), and database queries (10 ms). This example demonstrates how to allocate budgets based on specific operations within a feature. Remember to track these budgets in the private GitHub issues.

If evidence is missing for an operation, conduct further analysis or testing. For instance, if the estimated rendering time seems inaccurate, profile the client-side code to identify performance bottlenecks. If network latency varies significantly, monitor real-world data transfer speeds. Document any findings and adjust the budget accordingly.

A plausible failure scenario involves unexpected database contention leading to longer query times. This could exceed the allocated 10 ms budget. To recover, implement strategies like caching frequently accessed data or optimizing database queries. Monitor performance metrics closely and adjust budgets as needed.

Colleagues can inspect the private GitHub issues for documented budgets, evidence supporting those allocations, and any adjustments made due to performance analysis or testing results. This transparency ensures accountability and facilitates collaborative decision-making regarding system performance.

Consider a feature allowing users to upload profile pictures. The initial performance budget allocation was — client rendering (20 ms), network calls (50 ms), and database queries (10 ms). However, user reports indicated slow picture uploads, particularly on slower internet connections. Investigating this issue revealed that the network call budget of 50 ms was insufficient for users experiencing high latency.

Analyzing network traffic logs before recovery showed frequent timeouts and retransmissions due to packet loss, significantly exceeding the allocated 50 ms budget. The database query performance remained within the allocated 10 ms, indicating that the bottleneck lay in the network communication. The solution involved adjusting the network call budget to 80 ms, accommodating potential latency variations. After implementing this change, network logs showed reduced timeouts and improved data transfer speeds, aligning with the updated budget.

A reviewer might miss a boundary case where multiple users attempt uploads simultaneously. This could lead to increased database contention, potentially exceeding the allocated 10 ms for database queries. To address this, implement rate limiting or queueing mechanisms to manage concurrent requests and ensure consistent performance even under heavy load. Monitor database query times closely and adjust budgets accordingly if necessary.

## 17) Deployment shape

> **2.1.17 · Theo Park · Architecture proposal**
>
> Define environments (dev/staging/prod), and how configs differ.
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the deployment shape for your software system. This means specifying how your application will be deployed across different environments — development, staging, and production. Each environment has a unique purpose and configuration, requiring tailored settings to support its specific function.

Before defining the deployment shape, ensure you have a clear understanding of the system's architecture overview. This includes identifying the key components, their responsibilities, and the data/control flow between them. The architecture overview provides the foundation for determining the necessary configurations for each environment.

To define the deployment shape, start by listing the environments — development, staging, and production. For each environment, specify the hardware platform, operating system, database type, and any other relevant technical details. Document how these configurations differ between environments. For example, the development environment might use a local database for faster iteration, while the production environment uses a cloud-based database for scalability and reliability.

Consider a scenario where a trail guide creates a draft route and a colleague requests a preview. The deployment shape defines how this preview is made available. The draft route is initially deployed to a staging environment, which mirrors the production setup but allows for testing and feedback before going live. The colleague can then access the preview through a dedicated URL pointing to the staging environment.

A potential failure could occur if the staging environment configuration doesn't accurately reflect the production setup. This might lead to discrepancies in how the route is displayed or functions, causing confusion for the colleague. To recover from this, compare the staging and production configurations, identifying any mismatches. Update the staging environment accordingly to ensure it aligns with the production setup.

Evidence of the defined deployment shape can be found in a private GitHub issue dedicated to this topic. The issue should contain a detailed description of each environment, its configuration, and how they differ from one another. This documentation serves as a reference for developers and stakeholders involved in the project, ensuring everyone understands the deployment process and its implications.

Consider a scenario where the trail guide application uses a separate database for storing user reviews. During development, this database is hosted locally on each developer's machine. However, in staging and production, the database is migrated to a cloud-based service for scalability and reliability. A developer notices that when they submit a review in the development environment, it appears instantly on their screen. But, in the staging environment, there's a noticeable delay before the review shows up.

Upon investigating further, the developer discovers that the database connection string used in the staging environment is configured to connect to the local machine instead of the cloud-based service. This discrepancy causes the review data to be stored locally in staging, leading to the observed delay. To recover from this defect, the developer updates the database connection string in the staging environment configuration file to point to the correct cloud-based service. After making this change and restarting the application, the review appears promptly in the staging environment, mirroring the behavior in the development environment.

The evidence of this issue can be found in two places — the staging environment's configuration file before and after the fix. Before the recovery, the file would contain an incorrect database connection string pointing to a local machine. After the fix, the file would reflect the updated connection string, accurately specifying the cloud-based service. A reviewer might miss the boundary case where the developer accidentally pushes their development environment's configuration file to staging, inadvertently introducing this issue again. This highlights the importance of thorough code reviews and version control practices to prevent such regressions.

## 18) Scalability assumptions

> **2.1.18 · Theo Park · Architecture proposal**
>
> State expected scale now vs later and what design choices defer scaling complexity.
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the expected scale of your system both now and in the future. This includes factors like user base size, data volume, and transaction rate. Document these assumptions clearly, distinguishing between current needs and anticipated growth.

Consider how design choices today might impact scalability later. For instance, choosing a database that scales horizontally might be more beneficial than one that relies solely on vertical scaling if you anticipate significant future growth in data volume.

Translate your scalability assumptions into concrete requirements for each component. If you expect millions of users accessing the system concurrently, your architecture must handle this load. Define metrics like response time, throughput, and resource utilization that reflect these requirements.

For example, imagine a research team archiving a collection of digital artifacts. They might initially have a small dataset, but anticipate significant growth as they acquire more materials over time. The system should be designed to accommodate this expansion without performance degradation.

To verify your scalability assumptions, conduct load testing. Simulate user traffic and data volume at various levels, measuring key metrics like response time and resource utilization. Analyze the results to identify bottlenecks and areas for improvement. If evidence is missing, consider running simulations or using industry benchmarks to estimate potential scalability issues.

If a component fails under load, implement appropriate recovery mechanisms. This could include scaling up resources, distributing the workload across multiple instances, or implementing caching strategies. Monitor system performance closely during these scenarios to ensure stability and identify any recurring problems. Document all tests, results, and recovery procedures in private GitHub issues for future reference and review.

Consider a research team archiving digital artifacts. Initially, they have a modest collection of documents and images. The system handles their requests efficiently. However, as they acquire more materials – think millions of historical photographs, audio recordings, and video files – performance degrades significantly. Users experience slow loading times, search queries take minutes to complete, and the system becomes unresponsive during peak hours.

Analyzing logs reveals that the database is overwhelmed by the sheer volume of data. Queries are taking an excessive amount of time to execute, leading to a bottleneck in the entire system. The evidence points to insufficient indexing on critical fields used for searching and retrieving artifacts. Before recovery, the system's performance metrics – response times, query completion rates, and resource utilization – were consistently outside acceptable limits.

After implementing optimized indexing strategies, the system demonstrates a marked improvement. Response times are reduced significantly, search queries complete within seconds, and the system handles peak loads with ease. The evidence of recovery is reflected in the improved performance metrics — response times drop to within acceptable ranges, query completion rates increase, and resource utilization remains within healthy limits. A reviewer might miss the boundary case where a user searches for a very specific artifact using multiple complex criteria. This scenario could still stress the system, even with optimized indexing, highlighting the need for continuous monitoring and refinement of scalability strategies.

## 19) Architectural decision record (ADR) rules

> **2.1.19 · Theo Park · Architecture proposal**
>
> Define how decisions are captured, revisited, and linked to requirements.
>
> **human review** · Trace a user action, component boundaries and a failure through the proposed architecture.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When designing new system features, create an Architectural Decision Record (ADR) for each significant decision. An ADR documents the problem, proposed solution, rationale, and alternatives considered. This ensures transparency and traceability throughout the development process.

Before drafting an ADR, review the relevant requirements and existing architectural documentation. Understand the scope of the feature and how it interacts with other system components. Consult with stakeholders to gather input and ensure alignment with business goals. For example, if a new mobile view for conference schedules is being developed, understand user needs, technical constraints, and data dependencies.

To create an ADR, use a consistent template that captures essential information. Clearly define the problem statement, outlining the specific challenge the decision addresses. Describe the proposed solution in detail, including its technical implementation and any relevant design choices. Explain the rationale behind the chosen solution, highlighting its advantages over alternatives considered. Document all explored alternatives, explaining why they were rejected.

Let's consider our conference schedule example — an ADR might describe the problem as "providing an accessible mobile view of the conference schedule." The proposed solution could be a responsive web design that adapts to different screen sizes and uses semantic HTML for accessibility. The rationale would explain how this approach meets user needs, technical constraints, and data access requirements. Alternatives like a dedicated mobile app or a PDF export might be documented with reasons for their rejection.

If evidence is missing for any claim in an ADR, investigate further and gather the necessary information. For example, if the rationale for choosing a specific technology lacks supporting data, conduct benchmark tests or consult with experts to provide concrete evidence. If alternative solutions were not thoroughly evaluated, revisit those options and document the reasons for their dismissal.

Once an ADR is created, it should be reviewed by relevant stakeholders, including developers, designers, and product managers. Their feedback can help refine the decision and ensure buy-in from all parties involved. After review and approval, the ADR becomes part of the official system documentation and serves as a reference point throughout the development lifecycle.

Consider a scenario where developers encounter an issue — the new mobile view displays conference sessions in chronological order, but users expect them grouped by day. Symptoms include user confusion, negative feedback, and difficulty navigating the schedule. Investigating further reveals that the ADR for the mobile view lacks a clear statement about session ordering, leading to conflicting interpretations among developers. The initial implementation prioritized chronological display based on event start times, neglecting the user-centric grouping by day.

Before recovery, the evidence points to a lack of clarity in the ADR. It mentions the need for an accessible schedule but fails to explicitly define the desired session ordering. Code reviews might reveal inconsistencies between the mobile view's logic and user expectations. User testing would likely expose the confusion caused by the chronological display. The developer responsible for implementing the mobile view could have misinterpreted the ADR, assuming chronological order was the most logical approach.

To recover, the team revises the ADR to explicitly state that sessions should be grouped by day. This clarifies the requirement and guides future development efforts. The code is then updated to reflect this change, ensuring the mobile view displays sessions correctly. A reviewer might miss a boundary case — how to handle overlapping sessions across multiple days. The revised ADR should address this scenario, outlining the chosen approach for handling such cases.

## 20) Architecture exit checklist

> **2.1.20 · Theo Park · Architecture proposal**
>
> Define what must be true for Stage 2 review readiness.
>
> **automatic** · Require approval bound to this design revision before coding.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

When the Architecture phase is complete, Theo initiates a formal review request via a GitHub issue. This triggers Stage 2, where the CTO formally assesses the proposed system architecture. To ensure readiness for this review, a comprehensive checklist must be satisfied.

The checklist aims to verify that the defined system blueprint accurately reflects the project requirements and adheres to established design principles. It covers key aspects such as component identification, responsibility allocation, data flow patterns, and control mechanisms. Each item on the checklist requires clear evidence to demonstrate compliance.

Before initiating the review process, Theo must ensure all components are clearly defined with specific roles and responsibilities. This involves documenting each component's purpose, functionality, interactions with other components, and relevant interfaces. Data flow diagrams should illustrate how information is exchanged between components, highlighting data sources, transformations, and destinations.

Control flow diagrams depict the sequence of operations within and between components, outlining decision points, conditional logic, and error handling mechanisms. To verify these claims, Theo provides links to relevant documentation, design files, and code snippets illustrating each component's implementation. For example, a diagram depicting data flow between a user interface component and a database component should be accompanied by code demonstrating the interaction between these two entities.

If evidence for any checklist item is missing, Theo must conduct further analysis and gather the necessary information. This could involve revisiting design specifications, conducting additional research, or prototyping specific functionalities to demonstrate compliance. For instance, if data flow diagrams lack clarity regarding error handling procedures, Theo needs to define and document these procedures within the system architecture.

A potential failure scenario occurs when a component's responsibilities are poorly defined, leading to ambiguity in its interactions with other components. This can result in conflicting functionalities or unexpected behavior during implementation. To recover from such a situation, Theo must re-evaluate the component's role and redefine its responsibilities in collaboration with the development team. This revised definition should be clearly documented and reflected in all relevant design artifacts.

A colleague reviewing the GitHub issue can inspect the provided evidence to assess the completeness and accuracy of the architecture documentation. They can verify the existence of data flow diagrams, control flow diagrams, component specifications, and any supporting code snippets. By examining these artifacts, they can determine whether the proposed system architecture meets the defined requirements and adheres to established design principles.

Consider a component named "Booking Engine" responsible for managing study room reservations. The initial architecture defined it as handling all aspects of booking, from user input to database updates. However, during review, the CTO noticed inconsistencies in the responsibility allocation. The Booking Engine's data flow diagram showed it directly interacting with a payment gateway component, raising concerns about potential security vulnerabilities and violation of separation of concerns.

Before recovery, the evidence revealed that the Booking Engine was responsible for processing user payments, handling sensitive financial information, and communicating with the payment gateway. This design flaw exposed the system to risks like data breaches and compromised user accounts. The CTO highlighted this defect in a GitHub comment, requesting Theo to redefine the Booking Engine's responsibilities and implement appropriate security measures.

Following the feedback, Theo revised the architecture documentation to clearly delineate the Booking Engine's role as solely managing room reservations and interactions with the reservation database. A dedicated "Payment Processor" component was introduced to handle all payment-related functionalities, ensuring secure data handling and adhering to best practices for financial transactions. The updated data flow diagram now reflects this separation, showcasing a clear interface between the Booking Engine and the Payment Processor for secure data exchange. A reviewer might miss the boundary case where a user cancels a booking after initiating a payment. This scenario requires coordination between the Booking Engine and the Payment Processor to ensure proper refund processing, which needs explicit documentation in the revised architecture.

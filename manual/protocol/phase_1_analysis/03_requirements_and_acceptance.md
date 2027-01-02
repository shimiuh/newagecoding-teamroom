# Phase 1.3 — Requirements & Acceptance

Teamroom working edition · Draft for independent review

Convert the seed into testable requirements and acceptance criteria without drifting into architecture.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Maya Chen · Product manager

## 1) Requirements taxonomy

> **1.3.1 · Maya Chen · Product brief**
>
> Define categories: functional requirements, non-functional requirements, constraints, non-goals, and backlog.
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Step 1 — Define the Requirements Taxonomy. Your first task is to clearly define the categories used for requirements. These include functional requirements, non-functional requirements, constraints, non-goals, and backlog items. Functional requirements describe what the software *does*. Non-functional requirements specify how the software *behaves*, such as performance, security, or usability. Constraints are limitations on the development process, like budget or technology restrictions. Non-goals explicitly state what the software will *not* do. The backlog is a prioritized list of features and improvements to be considered for future development.

Step 2 — Analyze the User Story. Assume a user wants to use a high contrast view on a shared tablet. This is your starting point, the "seed" you'll convert into testable requirements and acceptance criteria. Break down this user story into smaller, more manageable pieces. Ask yourself — What specific actions will the user take? What are their goals? What are the expected outcomes?

Step 3 — Categorize the Requirements. Apply the taxonomy defined in Step 1 to each piece of the user story. For example, a functional requirement might be "The user can toggle between standard and high contrast view modes." A non-functional requirement could be "The high contrast view should be easily accessible and intuitive to use." A constraint might be "The high contrast view must be compatible with all supported tablet operating systems."

Step 4 — Develop Acceptance Criteria. For each functional requirement, write clear and concise acceptance criteria that define how the requirement will be verified. For instance, for the requirement "The user can toggle between standard and high contrast view modes," an acceptance criterion might be "The user can select a 'High Contrast' option from the display settings menu." This criterion is testable — you can observe whether the option exists and if it changes the display accordingly.

Step 5 — Address Missing Evidence. If evidence for a requirement or acceptance criterion is missing, gather it through further analysis, user interviews, or prototyping. For example, if the user story doesn't specify how the high contrast view should be visually implemented, conduct user research to understand their preferences and expectations. Document any assumptions made and clearly state areas requiring further clarification.

Step 6 — Document and Review. Record all requirements, acceptance criteria, constraints, non-goals, and backlog items in a private GitHub issue. This ensures traceability and allows for collaborative review by the product manager (Maya) and CTO. The CTO will make formal decisions regarding the scope and feasibility of the requirements based on the documented evidence.

## 2) MVP feature list (canonical)

> **1.3.2 · Maya Chen · Product brief**
>
> Produce the definitive MVP feature list, each with a single-sentence “must do” statement.
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Maya, the product manager, must create a definitive MVP feature list for the trail guide application. Each feature needs a single-sentence "must do" statement that clearly defines its core functionality. This list serves as the foundation for development and ensures everyone understands the project's scope.

The input for this task is the original brief describing the trail guide application. This document outlines the overall purpose and goals of the software. Maya must carefully analyze the brief to identify the essential features required for a minimal viable product (MVP). The prerequisites include a clear understanding of the target audience, their needs, and the core value proposition of the application.

Maya's first action is to brainstorm potential features based on the original brief. She should consider functionalities that directly address user pain points and contribute to the application's primary goal. Next, she refines this list by prioritizing features based on their impact and feasibility within the MVP timeframe. Each prioritized feature then receives a concise "must do" statement that encapsulates its essential functionality.

For example, one potential feature could be "Users can save a trail route as a draft." The corresponding "must do" statement would be — "A user must be able to create and store a partially completed trail route for later editing or sharing." This statement clearly defines the feature's purpose and expected behavior. Maya repeats this process for each identified MVP feature.

A potential failure scenario arises when Maya struggles to define a clear "must do" statement for a particular feature. In such cases, she should consult with the CTO for clarification and guidance. They can collaboratively refine the feature description until a concise and unambiguous statement is achieved. This ensures that all features are well-defined and testable.

The evidence of Maya's work is stored in private GitHub issues dedicated to each MVP feature. Each issue contains the proposed "must do" statement, supporting rationale, and any relevant discussions or decisions made during the refinement process. A colleague reviewing these issues can directly inspect the documented features and their corresponding statements to understand the scope and objectives of the MVP.

Consider the feature "Users can request a preview of a saved trail route." The initial "must do" statement reads — "A user must be able to send a request for a colleague to view their partially completed trail route." This statement is vague about how the preview is delivered and who receives it. A colleague reviewing this might miss that it doesn't specify if the preview is sent via email, an in-app notification, or another method. The reviewer might also overlook that the "must do" doesn't explicitly state who the recipient of the preview request should be – a specific colleague, anyone with access to the route, or a predefined group. These omissions could lead to confusion and misaligned expectations during development.

If Maya were to implement this feature based on the initial statement, it might result in unexpected behavior. For instance, the application might send an email notification to every user about each new draft, regardless of their relationship to the creator. This would be a defect symptom — unintended notifications sent to all users. The evidence before recovery would be user complaints about receiving irrelevant emails and log entries showing notifications being sent to all users. After Maya revises the "must do" statement to clearly specify the recipient (e.g., "A user must be able to send a request for a specific colleague to view their partially completed trail route via an in-app notification"), the defect symptoms would disappear, and log entries would reflect targeted notifications only sent to the requested colleague.

To ensure clarity, Maya should revise the statement to explicitly define both the delivery method (e.g., "in-app notification") and the recipient (e.g., "a specific colleague"). This revised statement would read — "A user must be able to send a request for a specific colleague to view their partially completed trail route via an in-app notification." This revision eliminates ambiguity and sets clear expectations for development, preventing potential defects and misinterpretations.

## 3) Feature decomposition

> **1.3.3 · Maya Chen · Product brief**
>
> Decompose each feature into sub-requirements (inputs, outputs, rules, error states).
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Decompose each feature into sub-requirements using inputs, outputs, rules, and error states. This creates testable components.

A feature may be "Restore a specific research item from the archive." Before decomposition, this is too broad. Inputs could include identifiers like a unique ID or title. Outputs are the restored item itself, potentially in a downloadable format. Rules define how the restoration works — matching IDs, handling missing items, etc. Error states need clear definitions — item not found, invalid ID format, permissions issues.

Start by listing all possible inputs for the feature. These could be numerical identifiers, textual descriptions, or combinations. Next, list all potential outputs. This might include a downloadable file, a displayed webpage with item details, or even an error message indicating failure. Define the rules governing how the system processes these inputs to produce the desired outputs. For example, if restoring by ID, the system must precisely match the input ID to the archived record.

Consider the "Restore a specific research item" feature. An input could be a unique ID for the item. The output is the restored item as a downloadable PDF file. A rule might state that the system should check the database for an item matching the provided ID. If found, it downloads and returns the associated PDF file. Error states include "Item not found," "Invalid ID format," or "Permission denied."

A failure scenario could be an invalid ID format. The system should return an error message stating "Invalid ID format. Please use a valid numerical identifier." This allows the user to correct their input. If the system consistently fails to identify a valid ID, review the database schema and search logic for potential issues.

Evidence of successful decomposition includes clear documentation outlining inputs, outputs, rules, and error states for each sub-requirement. GitHub issue discussions can track these definitions, allowing for peer review and feedback. Code changes should implement these defined sub-requirements, with unit tests verifying their functionality against the specified inputs and outputs.

Consider the "Search for research items" feature. A user inputs keywords into a search bar. The system returns a list of matching items from the archive. Decomposition reveals several sub-requirements

The input is a string of keywords entered by the user. The output is a list of research items, each with relevant metadata (title, author, date). Rules dictate how the system processes the keywords – potentially using stemming, fuzzy matching, or Boolean operators for complex searches. Error states include "No matching items found," "Invalid search query format," or "System error."

A defect symptom is the system returning irrelevant results for a specific keyword search. Evidence before recovery might be user reports and logs showing incorrect matches. After recovery, updated logs demonstrate accurate results based on refined search logic and potentially a broader index of searchable metadata fields. A boundary case a reviewer might miss is searching for items with uncommon or specialized terminology. Ensure the system handles these cases gracefully, perhaps by suggesting related terms or offering advanced search options to refine the query.

## 4) Acceptance criteria style guide

> **1.3.4 · Maya Chen · Product brief**
>
> Define a consistent acceptance criteria format (Given/When/Then or bullet rules) to reduce ambiguity.
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write clear acceptance criteria in the format "Given [context], When [action], Then [outcome]" to avoid ambiguity. This guide helps ensure everyone understands what a successful implementation looks like.

The Product Manager (PM) is responsible for defining initial requirements and translating them into testable acceptance criteria. The CTO has final approval on all technical decisions. All work, including documentation, code reviews, tests, and evidence, is tracked in private GitHub issues and pull requests.

Let's say a conference organizer wants to export a schedule for an accessible mobile view. This means the exported schedule should be readable and usable on smartphones with screen readers. Assume the system already has functionality to generate schedules. The PM needs to define acceptance criteria that specify how this new feature should work.

Given a conference schedule, When the user exports it as a mobile-friendly format, Then the exported file should meet accessibility standards (WCAG 2.1 AA). This includes using clear headings, descriptive alt text for images, and semantic HTML structure. Each point in the "Then" statement needs to be verifiable. For example, "using clear headings" can be checked by inspecting the HTML code for proper heading tags (H1, H2, etc.) and ensuring they are used logically.

If a developer finds that the exported file doesn't meet accessibility standards after implementing the feature, they should stop work and raise an issue in GitHub. The PM will then investigate the issue and provide guidance to the developer on how to fix it. They might need to consult with accessibility experts or review updated WCAG guidelines.

A colleague reviewing the pull request can inspect the exported file using a screen reader and verify that all elements are announced clearly and correctly. They can also examine the HTML code for adherence to accessibility standards. The GitHub issue will contain a detailed description of the problem, proposed solution, and evidence supporting the fix.

Consider this scenario — A user wants to search for events by keyword. The PM defines acceptance criteria as follows — "Given a conference schedule, When a user enters a search term in the search bar, Then the system displays all events containing that term in the title or description." The developer implements this feature and raises a pull request.

A reviewer examines the code and tests it by searching for different keywords. They find that the system correctly displays events matching the entered terms in both titles and descriptions. However, they notice a defect — when a user searches for a term appearing only within an event's description, the system doesn't display the event.

The reviewer digs deeper and discovers that the search function only checks event titles. The developer has inadvertently missed implementing the "description" part of the acceptance criteria. To fix this, they need to modify the code to include a search within event descriptions. After the fix, the reviewer re-tests and confirms that events with matching terms in their descriptions are now displayed correctly. A boundary case the reviewer might miss is searching for a very common word like "conference" or "event." The system should still accurately filter results even for these broad terms.

## 5) Positive-path acceptance criteria

> **1.3.5 · Maya Chen · Product brief**
>
> Write acceptance criteria for happy paths for every MVP feature.
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write positive-path acceptance criteria for every MVP feature. These describe what the system *should* do when everything works as expected. Focus on user actions and the resulting system outputs. Avoid technical details about how the system achieves this.

For example, consider an MVP feature where library staff can reserve study rooms. A positive-path acceptance criterion for this could be — "When a librarian inputs valid room number and date/time range, the system displays a confirmation message indicating successful reservation." This describes the user action (inputting data) and the expected outcome (a confirmation message).

To write effective criteria, you need clear input and prerequisites. In our study room example, inputs include the room number and desired date/time range. Prerequisites might be that the librarian is logged in and has permission to reserve rooms. Define these explicitly to avoid ambiguity.

Once you have inputs and prerequisites, describe the steps a user takes to achieve the desired outcome. For instance — "The librarian selects 'Reserve Study Room' from the main menu." Then, "They enter the room number and desired date/time range into the provided fields." Finally, "They click the 'Submit' button."

Let's illustrate with specific input and expected outcome. Assume the user inputs "Room 201" for the study room and "Friday, 2pm-4pm" for the date/time range. The system should display a message confirming — "Study Room 201 successfully reserved for Friday, 2pm-4pm." This shows a direct link between the input data and the system's response.

What if something goes wrong? A plausible failure could be the user entering an invalid room number. In this case, the system should display an error message stating "Invalid room number. Please try again." The recovery step would be for the librarian to correct the input and resubmit the reservation request.

To verify these criteria, colleagues can inspect GitHub issues and pull requests. Each issue should detail the feature being implemented, including its positive-path acceptance criteria. Pull requests should include code changes along with unit tests that demonstrate the system's behavior meets the defined criteria.

Consider another MVP feature — allowing two users to simultaneously choose different study rooms for the same last slot. A positive-path acceptance criterion could be — "When two users attempt to reserve different study rooms for the same last available slot, both reservations are successfully processed, and each user receives a confirmation message indicating the room they reserved."

Let's say User A reserves Room 102 for Friday at 4pm-6pm. Shortly after, User B attempts to reserve Room 203 for the same time slot. If the system functions correctly, both users should receive confirmation messages — "Study Room 102 successfully reserved for Friday, 4pm-6pm" for User A and "Study Room 203 successfully reserved for Friday, 4pm-6pm" for User B.

A reviewer might miss a boundary case where the last available slot is already partially booked by another user. For instance, if Room 102 is booked from 4pm to 5pm and User A reserves it for 4pm-6pm, while User B tries to reserve Room 203 for 5pm-6pm, both reservations should be processed successfully. The system should handle overlapping bookings gracefully, ensuring that each user receives a confirmation message for their respective reserved time slot. Evidence of successful handling would include the confirmation messages received by both users and the updated booking records reflecting the partial overlap.

## 6) Negative-path acceptance criteria

> **1.3.6 · Maya Chen · Product brief**
>
> Write acceptance criteria for error states and invalid inputs.
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write clear negative-path acceptance criteria for your software features. These define how the system should behave when given invalid inputs or encountering errors.

Negative paths are often overlooked during development. Focusing solely on positive flows can lead to unexpected behavior and vulnerabilities when users interact with the system in unintended ways. Robust negative-path testing ensures your software handles these scenarios gracefully, providing informative error messages and preventing crashes or data corruption.

Before writing criteria, understand the potential errors and invalid inputs for each feature. Consult with developers and testers to identify common pitfalls and edge cases. Review existing documentation, user stories, and design specifications for clues about potential negative paths. This collaborative effort helps ensure comprehensive coverage of possible error scenarios.

For each identified negative path, formulate clear acceptance criteria that specify the expected system behavior. Use concise language and focus on observable outcomes. For instance, if a feature allows users to input their age, a negative-path criterion might state — "When a user enters a value less than zero for their age, the system displays an error message stating 'Age cannot be negative.'"

Consider the specific input "abc" into a function expecting an integer. A valid acceptance criterion is — "If the input is 'abc', the function returns an error message stating 'Invalid input — Expected an integer.'" This clearly defines the expected outcome for invalid data.

A potential failure scenario could be the system crashing when encountering an unexpected input type, like a file instead of an integer. Recovery involves implementing robust input validation to detect and handle such scenarios gracefully. The system should display an appropriate error message explaining the issue and guiding the user towards providing valid input. Evidence for this can be found in unit tests that specifically test the function with various inputs, including invalid ones.

Imagine a feature that allows users to upload images for their profile. A negative-path acceptance criterion should address scenarios where users attempt to upload invalid file types. For instance, if a user tries to upload a text document (.txt) instead of an image, the system should display an error message informing them that only image files are allowed. The message could say something like "Please select an image file (e.g., .jpg, .png).".

Before implementing this criterion, the symptom might be the system silently failing to process the upload, leaving the user confused and unable to complete their profile. Evidence of this failure would include log entries indicating a failed upload attempt without any specific error message. Additionally, there might be no visual indication to the user that something went wrong. After implementing the negative-path acceptance criterion, the evidence changes. Log entries now clearly state "Invalid file type — .txt" and the user interface displays the informative error message mentioned earlier. This provides a clear understanding of the issue and guides the user towards correcting it.

A boundary case a reviewer might miss is the upload of a corrupted image file. While the system should ideally handle this scenario gracefully, it's easy to overlook in initial testing. A robust negative-path acceptance criterion would explicitly address this by stating that the system should display an error message if the uploaded file is corrupt or incomplete. This could be phrased as "If the uploaded file is corrupted or invalid, the system displays an error message indicating 'File upload failed — Invalid image data.'" This ensures that even unexpected scenarios are covered and the user experience remains smooth.

## 7) Edge case inventory

> **1.3.7 · Maya Chen · Product brief**
>
> Collect edge cases by category (data, time, permissions, concurrency, network).
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Collect edge cases by category (data, time, permissions, concurrency, network) for each requirement and acceptance criterion. This helps identify potential issues early in the development process.

Assume a small event planner changes a meeting time across time zones. The system must handle this accurately without data loss or unexpected behavior.

Start by listing all requirements and acceptance criteria related to time zone management. For example, "The system should correctly adjust meeting times based on user-specified time zones." Then, brainstorm edge cases within each category for this requirement. Data — What if a user enters an invalid time format? Time — What if the system encounters a daylight saving time transition? Permissions — Can users change meeting times outside their assigned roles? Concurrency — What if two users try to modify the same meeting time simultaneously? Network — What if the network connection is unstable during the time zone adjustment process?

Consider this example — "A user in London schedules a meeting for 2 PM GMT. A user in New York, viewing the meeting details, sees it as 9 AM EST." Verify this by manually testing the system with different time zones and meeting times. Input the London meeting time (2 PM GMT) and confirm that the displayed time for the New York user is 9 AM EST. Repeat this process with various combinations of time zones and meeting times to ensure accuracy.

A potential failure could be the system displaying incorrect times due to a bug in the time zone conversion algorithm. If this occurs, review the code responsible for time zone calculations and identify the source of the error. Fix the bug and retest the system thoroughly.

Document all edge cases, test scenarios, expected outcomes, and any failures encountered. This information should be tracked in private GitHub issues and reviewed pull requests. A colleague reviewing your work can inspect these issues to understand the identified edge cases, their verification process, and any resulting fixes.

Consider this edge case — what happens when a user attempts to schedule a meeting for a time in the past? A user in Tokyo inputs a meeting time of 1 PM today, but accidentally sets the date to yesterday. The system displays an error message stating "Meeting time cannot be in the past." This is expected behavior as scheduling meetings in the past is illogical. However, if the system allows this action, it could lead to data inconsistencies and confusion for users.

Evidence before recovery would include screenshots of the user interface displaying the incorrect meeting time and the subsequent error message. The user's input logs might show the date and time set incorrectly. After fixing the bug, the system should consistently reject any attempts to schedule meetings in the past, accompanied by a clear error message. The updated code logic should prevent the system from accepting invalid dates and times.

A boundary case a reviewer might miss is what happens when a user tries to schedule a meeting for the very next second. While this seems unlikely, it could potentially cause issues if the system does not handle time granularity properly. A thorough review should consider edge cases like these to ensure the system functions correctly across all possible input values.

## 8) Data requirements extraction

> **1.3.8 · Maya Chen · Product brief**
>
> For each feature, identify what data must be stored, derived, or displayed.
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Identify the data needed to support each feature in your project. This involves understanding what information must be stored, calculated, or presented for the feature to function correctly. For example, if a feature allows users to track their expenses, you'll need to determine what data points are required, such as date, category, amount, and payment method.

Before starting this process, ensure you have a clear understanding of the project's objectives and user stories. Review existing documentation, conduct user interviews, or participate in brainstorming sessions to gather insights into the desired functionality. Once you have a solid grasp of the feature requirements, you can begin identifying the corresponding data needs.

Start by listing each feature individually. Then, for each feature, brainstorm all the data points that are essential for its implementation and operation. Consider what information users need to input, view, or modify. Think about any calculations or transformations that need to be performed on the data. For instance, if a feature involves calculating total expenses, you'll need to store individual expense amounts and then perform a summation operation.

Let's illustrate this with a hypothetical example — "A field worker records a measurement when the device loses connectivity." The data requirements for this feature would include — timestamp of the measurement, type of measurement (e.g., temperature, pressure), measured value, location coordinates, device ID, and a flag indicating that the measurement was recorded offline.

If evidence is missing during this process, conduct further research or gather additional input from stakeholders. For example, if you're unsure about the specific types of measurements required, consult with domain experts or users who will be interacting with the feature. It's crucial to ensure that all data requirements are clearly defined and documented before proceeding to the next stage of development.

Verify each data requirement by checking its relevance to the feature's functionality and ensuring it aligns with user needs. Review the identified data points against the original project brief and user stories to confirm their necessity. If a data point seems redundant or unnecessary, consider removing it to avoid complexity and potential data management issues. Document your findings in a clear and concise manner, outlining each data requirement, its purpose, and any supporting rationale.

Let's consider another example — "Users can create custom dashboards with multiple widgets displaying different data visualizations." Data requirements extraction for this feature would involve identifying what data points are needed to populate each widget type. For instance, a line chart widget might require time-series data for plotting trends, while a bar chart widget could display categorical data comparisons. A table widget might need structured data with columns and rows for presenting detailed information.

Imagine a developer implements this feature without thoroughly analyzing data requirements. During testing, users discover that the line chart widget displays inaccurate trends due to missing data points from certain time intervals. The evidence before recovery shows incomplete datasets in the database corresponding to the specific time periods where the trend discrepancies occur. After addressing the issue, developers identify that the data ingestion process was not consistently capturing all timestamps for every recorded event. They update the process to ensure complete data capture, resulting in accurate trends displayed on the line chart widget. The updated database now reflects complete datasets with timestamps for all events.

A boundary case a reviewer might miss is the handling of missing or null values within the data. The implemented solution should clearly define how missing data points are handled for each widget type. For example, a bar chart widget might display a placeholder value or zero for missing data, while a line chart might use interpolation techniques to estimate missing values. Failing to address this boundary case could lead to misleading visualizations and inaccurate insights for users.

## 9) Permissions & security requirements

> **1.3.9 · Maya Chen · Product brief**
>
> For each feature, specify who can do what and what must be prevented.
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before creating any feature, list all actions users can take and identify potential risks. This includes actions within the system (e.g., viewing data, modifying settings) and interactions with external systems (e.g., API calls, file uploads). For each action, determine who is authorized to perform it and under what conditions.

To define permissions accurately, consider user roles and their associated responsibilities. For example, a "customer" role might allow browsing products but not modifying orders, while an "admin" role could have full access. Clearly document these roles and their corresponding permissions in the issue tracker for each feature.

Once you've defined actions and roles, specify what must be prevented. This involves identifying potential vulnerabilities and outlining safeguards. For instance, prevent unauthorized users from accessing sensitive data by implementing encryption, access controls, and secure authentication mechanisms. Document these security measures within the issue tracker alongside the permissions.

Let's illustrate this with a hypothetical feature — "Users can manage their account information." A user should be able to view, edit, and delete their profile details. However, they shouldn't be able to access or modify other users' accounts. This translates to the following permissions — a "user" role can view, edit, and delete their own profile data, but cannot access or modify any other user's information.

A failure could occur if a developer implements incorrect permissions, allowing unauthorized access to sensitive data. To recover from this, immediately halt development and conduct a thorough security audit. Identify the flaw, fix it, and retest the feature rigorously. Ensure all changes are documented in the issue tracker and reviewed by another team member before merging.

A colleague can verify these claims by reviewing the GitHub issue for the "Manage Account Information" feature. They should find clear documentation of user roles, permissions granted to each role, and specific security measures implemented to prevent unauthorized access. This evidence ensures transparency and accountability throughout the development process.

Consider a feature allowing users to upload files for collaboration. A developer implements this without properly restricting file types, leading to a vulnerability where malicious users can upload executable files disguised as harmless documents. This could result in system compromise, data breaches, and potential malware infections on other users' machines.

Before the recovery, evidence would reveal an insufficient "allowed file types" list within the codebase. The developer might have overlooked common security best practices, such as whitelisting specific extensions or utilizing a dedicated library for secure file type validation. The issue tracker wouldn't contain sufficient detail regarding potential risks and mitigation strategies related to file uploads. A colleague reviewing this could miss the boundary case of users attempting to upload files with unusual or non-standard extensions.

After the recovery, the codebase would now include a comprehensive list of allowed file types based on industry standards and best practices. The developer would have implemented robust validation logic, potentially leveraging external libraries for enhanced security. The issue tracker would clearly document the potential risks associated with file uploads, the chosen mitigation strategies, and any specific considerations regarding boundary cases. The code review process would now include a dedicated focus on validating file type restrictions and ensuring adherence to established security guidelines.

## 10) Performance requirements

> **1.3.10 · Maya Chen · Product brief**
>
> Define latency/throughput/bundle-size/perceived-performance expectations if relevant.
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define performance expectations for the catalog editor importing product codes. This includes latency, throughput, bundle size and perceived performance. For example, a user should see the import progress update every second while importing a list of 100 products. The maximum time to import this list should be 5 seconds.

Before defining performance requirements, ensure you understand the system's inputs and prerequisites. The catalog editor imports product codes from a CSV file. Each line in the file represents a single product with a unique code. The system assumes the CSV file is well-formatted and adheres to the defined schema. The performance requirements should be specific, measurable, achievable, relevant, and time-bound (SMART).

To translate these expectations into testable requirements and acceptance criteria, follow this process

1. Identify Key Performance Indicators (KPIs) — Determine the metrics that directly reflect the user's experience. In this case, KPIs include import latency (time from initiating import to completion) and throughput (number of products imported per second).
2. Set Target Values — Establish realistic and measurable targets for each KPI based on user expectations and system capabilities. For example, a target latency of 5 seconds for importing 100 products and a throughput of at least 20 products per second.
3. Define Acceptance Criteria — Write clear and concise statements that define when the system meets the performance requirements. For instance, "The system shall import a list of 100 products with a maximum latency of 5 seconds."

Consider this example — A catalog editor imports a CSV file containing 100 product codes. The expected outcome is for the import process to complete within 5 seconds, with progress updates visible every second. To verify this, you can use a stopwatch to measure the import time and observe the progress updates. If the import takes longer than 5 seconds or progress updates are infrequent, further investigation is needed.

A possible failure scenario is that the system encounters an error while processing the CSV file, leading to a stalled import process. Recovery involves identifying the error source (e.g., invalid data format, duplicate product codes), correcting the issue, and restarting the import. The evidence for this would be log entries indicating the error type and timestamp.

A colleague reviewing your work can inspect the defined KPIs, target values, acceptance criteria, test plan, and log files to assess the performance requirements and their verification. They can also run the import process themselves and observe the system's behavior.

A user imports a CSV file containing 10,000 product codes. The expected outcome is for the import process to complete within 30 seconds, with progress updates visible every second. However, the import takes over two minutes, and progress updates are infrequent, occurring only every few tens of seconds. The user reports sluggish performance and a feeling that the system is unresponsive.

Reviewing the log files reveals repeated errors related to database connection timeouts. This indicates a bottleneck in the communication between the catalog editor and the product database. Before recovery, the log entries show frequent "Connection timed out" messages interspersed with delayed progress updates. After implementing a solution to optimize database connections, such as using connection pooling or asynchronous processing, the log files now show consistent connection success rates and timely progress updates. The import process completes within 30 seconds, meeting the performance expectation.

A reviewer might miss the boundary case where a large CSV file containing millions of product codes is imported. While the system successfully handles 10,000 records within the expected time frame, it's crucial to test its performance with significantly larger datasets to ensure scalability. The performance requirements should be revisited and potentially adjusted based on the results of these boundary case tests.

## 11) Reliability requirements

> **1.3.11 · Maya Chen · Product brief**
>
> Define durability, retry semantics, and what happens during partial failure.
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define reliability requirements for your software component as durability, retry semantics, and behavior during partial failure. Durability means the system can withstand failures and recover data. Retry semantics define how often and under what conditions the system retries failed operations. Partial failure handling describes how the system functions when some parts fail.

Before writing requirements, understand the operational context. What happens if a database connection drops? How long can the system tolerate a network outage? Consider the impact of failures on users and other systems. For example, a banking app needs high durability to ensure transaction integrity. A social media platform might tolerate brief outages better than a real-time chat application.

Start by writing clear, measurable requirements for each aspect of reliability. Use "shall" statements to define mandatory behaviors. Example — "The system shall maintain data consistency even after a database server restart." Specify retry mechanisms with details like maximum attempts, backoff intervals, and failure conditions. Example — "Upon receiving a network timeout error, the system shall retry the operation up to three times with increasing backoff intervals."

Define how the system handles partial failures. Does it continue operating with degraded functionality? Does it alert administrators? For example, if a payment gateway fails, the system might allow users to proceed without completing the purchase and notify administrators of the issue. Each requirement should be testable.

Let's consider a hypothetical scenario — a baker scales a recipe for a large event. They need fractional quantities of ingredients to survive a reload. The baker needs a reliable system to track ingredient usage, manage inventory, and generate orders. A requirement could be — "The system shall maintain accurate ingredient counts even after a power outage." Verification involves simulating a power outage and checking if the system recovers ingredient counts correctly.

A plausible failure scenario is a network outage preventing the baker from accessing their supplier's database for ingredient prices. The system should retry fetching prices periodically and display an alert to the baker indicating the issue. Upon recovery, it should automatically update prices. Evidence includes logs showing retries, alerts sent to the baker, and price updates after network restoration.

Imagine a scenario where our baker's system is designed to automatically reorder ingredients when stock falls below a certain threshold. A requirement states — "The system shall automatically reorder ingredients when inventory drops below 50% of the minimum required amount." A defect arises where, after a database outage, the system fails to update ingredient counts correctly upon recovery. This leads to an incorrect perception of inventory levels. The system triggers unnecessary reorders for ingredients that are actually in stock, causing a waste of resources and potentially leading to overstocking.

Before the recovery, evidence would show numerous failed database queries related to ingredient counts and logs indicating attempts to reorder ingredients despite sufficient stock. After recovery, the logs would reflect successful database updates but with incorrect inventory values. The system's behavior would demonstrate continued reordering for ingredients above the 50% threshold, highlighting the persistence of the issue.

A boundary case a reviewer might miss is the scenario where the system experiences a network outage just as it initiates an order. This could lead to a partial failure – the order request is sent but not confirmed by the supplier. Without proper retry mechanisms and error handling, the system might incorrectly assume the order failed and attempt reordering, leading to duplicate orders. The evidence would show multiple identical order requests within a short timeframe, indicating the need for robust retry logic with appropriate backoff intervals and failure thresholds.

## 12) Observability requirements

> **1.3.12 · Maya Chen · Product brief**
>
> Define what must be logged/metrics emitted and what must never be logged (secrets/PII).
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When designing software, you must define what data to collect and how to measure its performance. This process is called establishing observability requirements. It ensures your application can be monitored effectively and provides insights into its behavior.

Product managers like Maya are responsible for defining these requirements in collaboration with developers and stakeholders. The goal is to create clear, testable statements about what data should be logged or emitted as metrics, along with specific criteria for acceptable performance. These requirements must align with the overall project goals and user needs.

The first step involves identifying key events and functionalities within your application. For example, consider a scenario where a user selects a high-contrast view on a shared tablet. This action triggers several potential events — the UI theme changes, specific accessibility settings are applied, and performance metrics related to rendering time might be affected.

Based on these events, you can define observability requirements. For instance, "When a user selects high contrast mode, the application must log the selected theme (high contrast) and emit a metric for page rendering time." This requirement specifies the data to be logged (theme selection) and the metric to be tracked (rendering time).

To verify this requirement, you would need to observe the application's logs after a user selects high contrast mode. The log entry should clearly indicate "high contrast" as the selected theme. Additionally, you would need to monitor the page rendering time metric. If these pieces of evidence are missing or inaccurate, further investigation is required to identify the root cause and adjust the requirement accordingly.

Remember that observability requirements should also address what data should *not* be logged or exposed. Sensitive information like user passwords, personal identifiers (PII), and financial details must never be included in logs or metrics. This protects user privacy and complies with relevant regulations.

Imagine a scenario where your application tracks user session duration. A developer reports that users are experiencing abnormally short sessions, even though they seem to be actively using the platform. After investigating, you discover that the session duration metric is being reset prematurely whenever a user navigates to a specific page within the application.

Before fixing this issue, the logs would show a sudden drop in the session duration metric every time a user visited the problematic page. The evidence might also include incomplete user activity records, as if sessions were abruptly terminated. However, after implementing the fix, the logs should consistently reflect the actual session duration, with no sudden drops when users access the target page. User activity records would be complete and accurately reflect their interactions.

A boundary case a reviewer might miss is the impact of network latency on session duration measurement. If there's a significant delay between user actions and server responses, it could falsely trigger premature session resets. To address this, you should include requirements for handling network latency and ensure that the session duration metric accurately reflects user activity even in scenarios with intermittent connectivity issues. This might involve implementing mechanisms to buffer user interactions and track them across potential network disruptions.

## 13) Compliance/privacy requirements

> **1.3.13 · Maya Chen · Product brief**
>
> State any legal/compliance constraints and how they affect data handling.
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When handling user data, always identify legal and compliance constraints that affect your application. Begin by researching relevant laws and regulations like GDPR, CCPA, HIPAA, or industry-specific standards. Document these constraints clearly in a private GitHub issue.

Next, determine how these constraints impact your application's data handling practices. For example, if you are processing personal data under GDPR, you must ensure compliance with principles like lawfulness, fairness, transparency, purpose limitation, data minimization, accuracy, storage limitation, integrity and confidentiality, and accountability. Document these specific requirements in the issue.

For each requirement, define clear acceptance criteria that can be tested. For instance, if a requirement states "User data should be anonymized when possible," an acceptance criterion could be "The application must remove all personally identifiable information from user logs except for anonymized identifiers." These criteria should be specific, measurable, achievable, relevant, and time-bound (SMART).

Consider the case of a trail guide saving a route as a draft. A colleague requests a preview. The compliance requirement might be "User data should only be accessible to authorized users." An acceptance criterion could be "The application must prevent unauthorized users from viewing draft routes." To verify this, test the application by allowing an unauthorized user to access a draft route. If they are successfully blocked, the criterion is met.

If evidence is missing during verification, immediately raise a private GitHub issue highlighting the gap. Consult with the CTO and Maya for guidance on obtaining the necessary evidence or revising the requirements. Remember, never expose credentials or private conversations in public forums.

All plans, documentation, code reviews, tests, and evidence related to compliance/privacy requirements should be tracked in private GitHub issues and reviewed pull requests. This ensures transparency and accountability throughout the development process.

Imagine the trail guide application allows users to share their routes publicly. A user reports that their draft route, intended for private sharing only, was accidentally visible to everyone. Investigating this issue reveals a defect in the code handling route visibility settings. The application failed to properly distinguish between "public" and "private" routes during data retrieval.

Before recovery, evidence pointed to a misconfigured database query that inadvertently returned all routes, regardless of their visibility setting. Examining logs showed multiple instances of unauthorized access attempts for private routes. Reviewing the source code confirmed the incorrect logic in the route retrieval function. This defect allowed anyone to view any route, violating the "User data should only be accessible to authorized users" requirement.

After fixing the code and updating the database query, tests confirmed that private routes were now correctly hidden from unauthorized users. Logs showed a significant reduction in unauthorized access attempts for private routes. The updated source code implemented proper authorization checks before retrieving route information, ensuring compliance with the established requirement. However, a boundary case the reviewer might miss is the scenario where a user shares their private route with a specific group of friends. The application should enforce granular permission controls even within private sharing, preventing unauthorized access from outside that designated group.

## 14) UX requirements

> **1.3.14 · Maya Chen · Product brief**
>
> Define UI-level expectations: clarity, discoverability, keyboard navigation, and error messaging tone.
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define clear UI-level expectations for the restored item view. This includes clarity of information presented, ease of finding specific details, usability with a keyboard, and appropriate tone for error messages. These expectations should guide the design and development process to ensure a user-friendly experience.

The input for this step is the original research team's brief describing the restored item and its intended use. This brief provides context about the information being presented and the target audience. The prerequisite is a basic understanding of the system architecture and how the restored item will be integrated into the existing user interface.

First, analyze the brief to identify key information points that need to be displayed. Then, map these points to specific UI elements like text boxes, dropdown menus, or interactive charts. Ensure the placement and organization of these elements are intuitive and logical for the user. For example, if the brief mentions the item's date of creation, this should be prominently displayed near other relevant metadata.

Consider a scenario where the restored item includes a complex dataset. The UX requirements might specify that users can filter and sort this data, visualize it through interactive charts, and download it in various formats. This would require designing clear filtering options, intuitive chart controls, and downloadable file formats suitable for analysis.

A potential failure could occur if the UI design does not adequately address user needs identified in the brief. For example, if the brief mentions a need to compare restored items side-by-side, but the UI lacks a feature for this comparison, users might struggle to analyze the data effectively. To recover from this, revisit the brief and identify any missed requirements.

Refine the UI design accordingly, adding necessary features or modifying existing ones to meet user expectations. Document these changes in the private GitHub issue dedicated to this UX requirement. A colleague reviewing the issue can inspect the updated UI mockups and design specifications alongside the original brief to assess the alignment between user needs and the implemented solution.

Consider a restored item containing a list of associated files. The brief states that users should be able to easily download these files individually or as a compressed archive. However, upon testing, users discover that clicking on individual file names does not initiate a download. Instead, they are presented with a generic error message stating "File access failed." This discrepancy between user expectation and system behavior constitutes a UX defect.

Before recovery, the evidence would include screenshots of the UI displaying the list of files, the error message upon clicking a file name, and logs indicating that no download request is being processed. The brief clearly states the expected functionality of individual file downloads, highlighting the misalignment between user needs and system behavior. To recover from this defect, developers would need to implement the missing download functionality for each file in the list.

This involves updating code to handle click events on file names, initiate appropriate download requests based on file type, and provide clear visual feedback to users during the download process. Post-recovery evidence would include screenshots demonstrating successful individual file downloads, updated logs reflecting download requests being processed, and user testing confirming the intended functionality. A boundary case a reviewer might miss is the handling of very large files. The system should gracefully handle these cases, potentially offering options like resuming interrupted downloads or providing progress indicators to avoid user frustration.

## 15) API contract requirements (if applicable)

> **1.3.15 · Maya Chen · Product brief**
>
> Define API behavior requirements without choosing exact endpoints yet (what must be possible).
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the required behavior of your API for exporting conference schedules in an accessible mobile view format. This means outlining what data must be available and how it should be structured without specifying the exact endpoints or implementation details. Remember, this stage focuses solely on "what" the API must do, not "how" it will achieve it.

As a starting point, assume the conference organizer needs to export a schedule containing events, speakers, locations, and times. The exported data should be formatted in a way that is easily consumed by mobile applications. For instance, consider using JSON or XML as potential output formats. This stage does not dictate specific file names or URL structures for the API endpoints.

To translate these high-level requirements into testable criteria, break down the expected functionality into smaller, manageable units. Each unit should clearly define a specific action the API must perform and its corresponding input and output. For example, one unit could be "Retrieve event details by ID," specifying that the API should accept an event ID as input and return a JSON object containing all relevant event information, including title, speaker names, location, and start/end times.

Let's illustrate this with a concrete example. Suppose the API needs to retrieve event details for an event with the ID "123". The input would be a simple GET request to the appropriate endpoint (which we haven't defined yet) with the parameter "event_id=123". The expected output would be a JSON object containing information like — {"title" — "Keynote Address", "speaker" — ["John Doe"], "location" — "Main Hall", "start_time" — "9:00 AM", "end_time" — "10:00 AM"}.

A potential failure scenario could arise if the API returns an error response when retrieving event details for a non-existent ID. In this case, the API should return a clear error message indicating that the requested event was not found. This response should include an appropriate HTTP status code (e.g., 404 Not Found) to signal the failure. The recovery mechanism would involve validating the input and returning the appropriate error message.

To verify these requirements, you can use automated testing tools to send requests to the API and validate the responses against the defined criteria. For example, a test script could simulate sending a GET request with "event_id=123" and assert that the response contains the expected JSON object with the correct event details. If the response does not match the expected format or content, the test will fail, indicating a discrepancy between the actual API behavior and the defined requirements.

## 16) Test case mapping

> **1.3.16 · Maya Chen · Product brief**
>
> Map acceptance criteria to test cases and intended test levels (unit/integration/e2e).
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When mapping acceptance criteria to test cases, start by clearly identifying each criterion within the user story. Assume these criteria are already defined and agreed upon by the product manager and development team. Each criterion should be a concise statement describing a specific expected behavior of the system. For example, "A user can reserve a study room for up to two hours."

Next, determine the appropriate test level for each criterion. Unit tests focus on individual components or functions, integration tests verify interactions between different modules, and end-to-end (E2E) tests simulate the complete user flow. Map each criterion to the most suitable test level based on its scope and complexity. For instance, "A user can reserve a study room for up to two hours" might be tested with unit tests for individual reservation functions, integration tests for interactions between the reservation system and database, and E2E tests for the complete booking process from start to finish.

Once you've assigned test levels, write specific test cases that directly address each acceptance criterion. Each test case should include a clear description of the scenario, preconditions, steps to execute, expected results, and any relevant data or inputs. For example, a test case for "A user can reserve a study room for up to two hours" might involve a user selecting a study room, entering their reservation details (including start and end time), submitting the request, and receiving a confirmation message within the specified time limit.

Consider this scenario — Two users attempt to book the last available study room slot simultaneously. A test case could verify that the system correctly handles this conflict by either prioritizing one user's request based on predefined rules or displaying an error message indicating that the slot is already booked. The expected outcome would depend on the system's defined behavior. If priority is given to the first user, the second user should receive an error message.

If a test case fails unexpectedly, investigate the root cause by examining logs, debugging code, and reviewing the test steps. Verify that the preconditions are met, the steps are executed correctly, and the expected results align with the system's behavior. If the issue persists, consult with other team members or escalate it to the CTO for further guidance.

Evidence of this process can be found in the private GitHub issues and pull requests. Each issue should clearly define the acceptance criteria being addressed, the test cases developed, and the expected outcomes. Pull requests containing code changes related to these tests should include detailed commit messages explaining the modifications made and their impact on the system's behavior. These records provide a transparent audit trail for reviewing the mapping process and ensuring that all criteria are adequately covered by comprehensive testing.

## 17) Traceability matrix (draft)

> **1.3.17 · Maya Chen · Product brief**
>
> Create a mapping from feature → acceptance criteria → plan steps → tests.
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Create a traceability matrix draft to map features, acceptance criteria, plan steps and tests. This helps ensure every aspect of the product is clearly defined and testable. The matrix should be a living document that evolves as the project progresses.

The input for this process is the original feature brief provided by the Product Manager. This brief outlines the desired functionality in broad terms. Prerequisites include understanding the basics of software engineering, familiarity with Agile methodologies, and access to the private GitHub repository. The CTO makes formal decisions on architectural aspects. All documentation, including the traceability matrix, resides within the repository.

Start by listing each feature from the original brief in a column labeled "Feature." Next, create a column for "Acceptance Criteria." For each feature, write specific, measurable, achievable, relevant, and time-bound (SMART) criteria that define its successful implementation. These criteria should be testable. A third failed verification on a step stops work for a human decision.

Continue by adding columns for "Plan Steps" and "Tests." In the "Plan Steps" column, break down each feature into smaller, manageable tasks that can be completed iteratively. Each plan step should contribute to fulfilling the acceptance criteria. The "Tests" column should list specific tests designed to verify that each plan step meets the defined acceptance criteria.

Let's consider a hypothetical example — "As a user, I want to be able to log in to the system." The corresponding acceptance criteria could be — "A valid username and password combination successfully logs the user into the system." Plan steps might include "Implement user authentication logic," "Create a login form," and "Test the login functionality." Tests could involve verifying successful logins with valid credentials, handling invalid credentials, and testing for error messages.

If evidence is missing for any of these elements, it's crucial to address the gap promptly. For example, if there are no defined tests for a particular plan step, work should halt until appropriate tests are created. This ensures that all aspects of the feature are thoroughly covered and testable. The absence of evidence can be flagged in the relevant GitHub issue, prompting discussion and resolution among team members.

A colleague reviewing your work can examine the traceability matrix draft within the private GitHub repository. They can verify each claim by inspecting the corresponding plan steps, tests, and acceptance criteria. The matrix should clearly demonstrate the link between features, their desired outcomes, and the concrete actions taken to achieve them.

## 18) Definition of DONE (feature-level)

> **1.3.18 · Maya Chen · Product brief**
>
> Define what “done” means for a feature (spec updated, code verified, tests added, docs updated).
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When starting work on a new feature, the first step is to ensure that “Definition of Done” (DoD) is clearly established. This means outlining exactly what needs to be accomplished before a feature can be considered complete and ready for deployment. The DoD acts as a shared understanding between developers, product managers, and stakeholders, preventing ambiguity and ensuring everyone is on the same page.

The initial input for defining DoD comes from the product manager's brief describing the desired functionality. This brief should be clear, concise, and focused on the user's perspective. It outlines the problem the feature solves, its intended benefits, and the core functionalities it should deliver. For instance, if a small event planner needs to change meeting times across time zones, the product manager’s brief might state — "Users need to easily reschedule meetings, taking into account different time zones."

Based on this brief, the development team collaborates with the product manager to convert it into testable requirements and acceptance criteria. Each requirement should be specific, measurable, achievable, relevant, and time-bound (SMART). Acceptance criteria define how a feature's success will be measured and validated through testing. For example, a requirement could be "Users can change meeting times for events scheduled in different time zones," with an acceptance criterion being "The system accurately adjusts the meeting time based on the selected time zone."

Once requirements and acceptance criteria are defined, they need to be documented in a clear and concise manner. This documentation serves as a reference point for developers throughout the development process. It also ensures that everyone involved understands the expectations for the feature. The documentation should include detailed descriptions of each requirement, its associated acceptance criteria, and any relevant use cases or scenarios.

Let's consider our event planner example. A requirement could be — "Users can change a meeting time from 10:00 AM PST to 5:00 PM EST." This requirement needs specific acceptance criteria to be testable — "The system displays the changed meeting time as 5:00 PM EST for users in the Eastern Time Zone," and "The system sends notifications to attendees reflecting the updated time in their respective time zones."

If a verification step fails, it's crucial to identify the root cause and take corrective action. For instance, if a test case fails because the system doesn't accurately adjust meeting times across different time zones, developers need to investigate the code responsible for this functionality and fix any bugs. This might involve reviewing the time zone conversion logic, ensuring proper data handling, or addressing potential edge cases.

Ultimately, the evidence of "done" is a combination of factors — updated documentation reflecting the finalized requirements and acceptance criteria, passing test cases that verify each requirement against its defined acceptance criteria, and code changes that implement the necessary functionality. A colleague reviewing these artifacts can assess the completeness and correctness of the implemented feature.

## 19) Stage 2 review package

> **1.3.19 · Maya Chen · Product brief**
>
> Define what artifacts the user must review for Stage 2 approval (specs, flows, major decisions).
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before proceeding to Stage 2 review, ensure all necessary artifacts are assembled for evaluation. This package should include user stories, use case diagrams, and detailed specifications outlining the desired functionality. Flowcharts depicting data interactions and major decision points within the system are also crucial components.

The purpose of this Stage 2 review is to validate that the proposed solution adequately addresses the initial requirements outlined in the original brief. Maya, the product manager, will lead this review process, scrutinizing each artifact for clarity, completeness, and alignment with user needs. The CTO holds the final authority for approving Stage 2, ensuring the technical feasibility and strategic alignment of the proposed design.

For instance, consider a scenario where a field worker needs to record a measurement even when their device loses connectivity. A user story might read — "As a field worker, I want to be able to record measurements offline so that I can capture data even when internet access is unavailable." This story should be accompanied by a use case diagram illustrating the interaction between the field worker, the device, and the database.

The detailed specification for this feature would outline the precise steps involved in recording an offline measurement, including data storage mechanisms and synchronization procedures upon re-establishing connectivity. A flowchart depicting the data flow during both online and offline scenarios would further clarify the system's behavior.

If evidence is missing or incomplete, Maya must request clarification from the development team. For example, if a use case diagram lacks detail regarding data transfer protocols during offline recording, Maya should ask for an explanation of how this data will be handled. Failure to provide sufficient evidence may result in delaying Stage 2 approval until the gaps are addressed.

A colleague reviewing the Stage 2 package can inspect these artifacts within private GitHub issues and pull requests. Each issue should clearly document the proposed feature, its rationale, and any supporting documentation. Pull requests containing code changes related to this feature must be accompanied by thorough test cases and evidence of successful verification. This transparent process ensures that all stakeholders have access to the necessary information for informed decision-making.

Consider a scenario where the field worker's device needs to display an alert if the recorded measurement exceeds a predefined threshold. A user story might state — "As a field worker, I want to receive an audible and visual alert when a recorded measurement surpasses the safety limit so that I can take immediate action." The Stage 2 package should include a detailed specification outlining the alert mechanism, including the type of audio cue, the visual indicator, and the threshold value. A flowchart depicting the data flow from measurement input to alert generation would further clarify this process.

Suppose during review, a colleague notices that the specifications lack details about handling cases where the device loses connectivity *after* recording a potentially dangerous measurement. The evidence before recovery might only show an alert triggered when the measurement is taken while online. The colleague could raise a concern in a GitHub issue, requesting clarification on how the system manages alerts in offline scenarios. After addressing this gap, the development team might add a specification stating that the device will store the potentially dangerous measurement locally and trigger the alert upon re-establishing connectivity.

A boundary case the reviewer might miss is what happens if the field worker attempts to record a measurement *before* the device has fully initialized. The Stage 2 package should include specifications addressing this scenario, outlining how the system handles invalid input during initialization and whether any error messages are displayed to the user. This level of detail ensures that the system can gracefully handle unexpected situations and prevent potential data corruption or malfunction.

## 20) Requirements completeness checklist

> **1.3.20 · Maya Chen · Product brief**
>
> Define the minimum completeness for requirements to be architecture-ready.
>
> **human review** · Compare a worked example and its failure case against the numbered requirements.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before moving a card between queues, ensure the requirements are complete enough to be architecture-ready. This means they must clearly define user needs and expected outcomes without specifying how those outcomes will be achieved. The focus is on "what" not "how."

Requirements should be expressed as concise statements that are unambiguous and testable. Each requirement should have a corresponding acceptance criterion, which defines the specific conditions that must be met for the requirement to be considered fulfilled. Acceptance criteria should be measurable and verifiable.

To verify completeness, use the following checklist

1. User Needs — Does each requirement clearly articulate a user need or problem?
2. Testable Statements — Can each requirement be expressed as a testable statement?
3. Specific Outcomes — Do requirements define specific, measurable outcomes rather than vague goals?
4. Acceptance Criteria — For each requirement, are there clear and verifiable acceptance criteria?

If any of these conditions are not met, the requirements need further refinement before proceeding to the next stage. For example, a requirement like "The system should be fast" is too vague. A testable requirement would be "Users can complete a search query within 2 seconds."

Consider this hypothetical scenario — A team moves a card from "Requirements Gathering" to "Architecture Review." The card contains the following requirement — "Users can log in to the system." This requirement lacks specificity and testability. To address this, Maya, the product manager, would add acceptance criteria like — "A user enters their username and password correctly," "The system validates the credentials against a database," and "Upon successful authentication, the user is redirected to their dashboard."

If a requirement fails verification, stop work on that card immediately. This allows for focused discussion and resolution. In our example, Maya might discuss with the team what constitutes "successful authentication" and how it can be measured. This collaborative approach ensures that requirements are clear, concise, and ready for architectural review.

Evidence of this process is tracked in private GitHub issues and reviewed pull requests. A colleague can inspect these records to see the original requirement, the added acceptance criteria, and any discussions or revisions made during the verification process.

Consider a requirement stating "The system should allow users to upload files." This appears complete at first glance but lacks specific details about file types, size limits, and the intended use of uploaded files. A user attempting to upload a 5GB video might encounter an error message due to an unstated file size limit. Another user trying to upload a .exe file could face unexpected behavior if the system doesn't anticipate executable uploads. These defects stem from missing acceptance criteria that define what constitutes "allow" in this context.

To rectify this, Maya would add specific acceptance criteria — "Users can upload files with sizes up to 100MB," "Supported file types include .jpg, .png, .docx, and .pdf," and "Uploaded files are stored securely in a designated folder for user access." These criteria now clearly define the boundaries of acceptable uploads, preventing confusion and potential errors.

A reviewer might miss the boundary case where users attempt to upload multiple files simultaneously. While the requirement mentions "allow users to upload files," it doesn't specify whether the system handles batch uploads. A clear acceptance criterion like "The system accepts a maximum of 5 files per upload request" would address this potential oversight, ensuring a smoother user experience.

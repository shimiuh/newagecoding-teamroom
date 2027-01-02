# Phase 5.3 — Handoff & Documentation

Teamroom working edition · Draft for independent review

Ensure a different human or agent can pick up the repo and continue safely with minimal context.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Leo Fischer · Release manager

## 1) Handoff philosophy

> **5.3.1 · Leo Fischer · Release plan**
>
> Define what a “good handoff” looks like and why it prevents rework.
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When you need to hand off work on a project to another person or team, ensure your documentation and code clearly explain the task's purpose, implementation details, and potential issues. This prevents rework and confusion later. A good handoff is like a well-marked trail — it guides others through your thought process and decisions, making it easy to understand your work and continue development smoothly.

Before handing off any project component, you must have a clear understanding of the original brief and its requirements. This sets the foundation for all subsequent work. Review the original brief carefully, noting any specific goals, constraints, or assumptions. Ensure you have addressed all points raised in the brief and documented your decisions clearly.

Next, document each step of your implementation process in detail. Explain your reasoning behind each design choice and how it contributes to the overall project goals. Use clear and concise language, avoiding technical jargon where possible. Include any relevant code snippets, diagrams, or test cases to illustrate your points. Remember, the goal is to make your work understandable to someone who has not been directly involved in its development.

Imagine a trail guide saving a route as a draft and a colleague requests a preview. The guide should provide a clear description of the trail's starting point, key landmarks, potential hazards, and estimated time to complete. They might also include a map or diagram for visual reference. This detailed information allows the colleague to understand the route and assess its suitability before embarking on it.

A potential failure occurs when the handoff documentation is incomplete or unclear. If a colleague cannot understand your work due to insufficient information, they may make incorrect assumptions or spend time trying to decipher your intentions. To recover from this situation, immediately clarify any ambiguities in your documentation. Provide additional context, examples, or explanations as needed. Encourage open communication and feedback from the receiving party to ensure a shared understanding of the project.

The evidence you can provide for a successful handoff includes — a complete record of all design decisions, implementation details, and test results documented in private GitHub issues and pull requests. These records serve as a verifiable trail of your work, allowing others to trace your thought process and understand the rationale behind each step. If any evidence is missing, it indicates a potential gap in your documentation and requires immediate attention to ensure a smooth handover.

Consider a scenario where a developer implements a new feature to display user profiles on a website. They create detailed documentation outlining the purpose of the feature, its functionality, and any assumptions made during development. However, they fail to document how the feature interacts with existing code components, such as the authentication system or database queries.

During the handoff process, another developer attempts to integrate this new feature into the website's main application. They encounter unexpected errors when trying to display user profiles, leading to blank pages or incorrect data being displayed. Investigating further, they discover that the new feature is attempting to access user data without proper authorization checks, resulting in security vulnerabilities and data breaches.

The evidence before recovery reveals incomplete documentation regarding the interaction between the new feature and existing systems. After addressing this issue, the developer updates their documentation to clearly explain how the feature integrates with authentication and database components, including specific code references and potential security considerations. This revised documentation allows other developers to understand the feature's dependencies and implement it safely. A boundary case a reviewer might miss is the scenario where user data is displayed publicly instead of being restricted to authorized users.

## 2) Canonical docs list

> **5.3.2 · Leo Fischer · Release plan**
>
> Define which docs must exist for a complete handoff (spec, design, run/verify, known issues).
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When handing off software development work to another engineer or team, ensure all necessary documentation exists to allow them to continue safely and effectively. This requires a clear understanding of the "canonical docs list," which defines the essential documents needed for a complete handoff.

The canonical docs list is defined by the release manager (Leo) in consultation with the CTO. It outlines the specific documents required for each stage of the development lifecycle, from initial specification to final verification and deployment. This list serves as a checklist to ensure all critical information is captured and readily accessible to anyone picking up the project.

To create a new entry in the canonical docs list, Leo proposes a document type and its purpose. The CTO reviews and approves the proposal based on established best practices and project needs. Once approved, the document type becomes part of the official list, ensuring consistency across all projects. Each proposed document type is reviewed against existing documentation standards and guidelines to ensure clarity, completeness, and accuracy.

Consider a scenario where a research team archives a collection of data and later needs to restore a specific item. The team relies on clear documentation outlining the restoration process. This includes a specification document detailing the data format, a design document describing the retrieval algorithm, and a run/verify document outlining the steps involved in restoring the item.

If evidence is missing for any required document type, Leo initiates a GitHub issue to track the gap. The issue describes the missing document, its purpose, and the potential impact on project continuity. This allows for open discussion and collaboration among team members to determine the best course of action. If a critical document is missing, work on the project may be paused until the necessary information is gathered or created.

To verify each claim in the canonical docs list, inspect the associated GitHub issues and pull requests. Each issue should contain detailed descriptions, discussions, and evidence supporting the proposed document type and its purpose. Pull requests demonstrate the implementation and review process for creating and updating documentation. This project record, accessible only to authorized members, provides transparency and allows for independent verification of the claims made in the canonical docs list.

Imagine a scenario where a team develops a feature that modifies user authentication logic. The initial symptom is users reporting inconsistent login behavior – sometimes they are successfully authenticated, while other times they receive generic "authentication failed" messages. Investigating further reveals that certain user roles are experiencing intermittent issues, particularly when attempting to access specific resources. The logs show conflicting timestamps and authorization decisions, suggesting a flaw in the authentication flow.

Before recovery, the documentation for this feature is incomplete. There's no clear specification outlining the intended behavior of the modified authentication logic, nor is there a design document detailing the changes made to the existing system. The run/verify document only covers basic login functionality and lacks specific tests for different user roles and resource access scenarios. This absence of comprehensive documentation hinders the investigation process, making it difficult to pinpoint the root cause of the issue.

After recovery, the team diligently addresses the documentation gaps. A detailed specification is created, clearly outlining the expected behavior for each user role and resource access scenario. A design document meticulously describes the modifications made to the authentication flow, including any dependencies on external systems or libraries. A comprehensive run/verify document is added, incorporating specific tests for various user roles and resource access combinations. This improved documentation not only resolves the immediate issue but also establishes a clear baseline for future development and maintenance, preventing similar problems from recurring. A reviewer might miss the boundary case where users with expired sessions attempt to access sensitive resources – this scenario requires explicit testing and documentation to ensure proper authorization checks are in place even under such conditions.

## 3) Setup instructions

> **5.3.3 · Leo Fischer · Release plan**
>
> Define setup steps required to run the project locally.
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

To ensure smooth project continuation, all repositories must include clear setup instructions. These instructions detail the steps required to run the project locally, enabling any team member or external contributor to pick up the work seamlessly. This minimizes context dependency and promotes efficient collaboration.

The input for this process is a software project repository containing code, dependencies, and relevant configuration files. Prerequisites include a basic understanding of software development concepts and familiarity with the chosen programming language and tools. The instructions should be tailored to the specific project's requirements, considering its complexity and target environment.

The first action involves identifying all necessary system dependencies. This includes libraries, frameworks, and runtime environments required for the project's execution. List each dependency clearly, specifying its version and any relevant installation instructions. Next, document the steps to configure the development environment. This may include setting up a specific IDE, configuring build tools, or establishing connections to databases or APIs.

For instance, consider a conference organizer exporting a schedule for an accessible mobile view. The setup instructions might specify installing Node.js version 16 or higher, downloading the project repository using Git, and running `npm install` to install required dependencies like React Native and Expo CLI. Verify these claims by checking the package.json file for listed dependencies and their versions. If a dependency is missing, consult the project's documentation or reach out to the original developer for clarification.

A potential failure scenario occurs when a dependent library relies on an outdated system component. This could lead to installation errors or runtime failures. To recover, update the system component to the latest compatible version. Consult the library's documentation for specific requirements and compatibility information. If updates are unavailable, consider seeking alternative libraries that meet the project's needs.

The evidence a colleague can inspect includes the setup instructions document itself, package.json file, and any relevant configuration files. These documents provide a clear record of the dependencies required, installation steps, and environment configurations. By reviewing these artifacts, a colleague can understand the necessary setup process and ensure successful project execution.

Consider a project building a web application for tracking personal finances. The setup instructions state — "Install Python 3.9 or higher, then clone the repository and run `pip install -r requirements.txt` to install dependencies." A colleague attempting to set up the project encounters an error message — "ModuleNotFoundError — No module named 'pandas'." This indicates that the pandas library, crucial for data analysis within the application, is missing. Examining the `requirements.txt` file reveals that pandas version 1.4.2 is listed.

The colleague then checks their Python environment and discovers they have Python 3.8 installed instead of 3.9 or higher. This discrepancy explains the error as pandas 1.4.2 requires Python 3.9 or higher for compatibility. To recover, the colleague upgrades Python to version 3.9 using the appropriate installation method for their operating system. After upgrading, they rerun `pip install -r requirements.txt`, successfully installing pandas and resolving the issue. The updated `requirements.txt` file can now be verified against the installed libraries using `pip list`.

A boundary case a reviewer might miss is the potential for different operating systems requiring specific installation steps for Python or dependencies. While the instructions mention Python version, they lack OS-specific details. A reviewer should ensure the instructions address these nuances to prevent setup failures on diverse environments.

## 4) Verification instructions

> **5.3.4 · Leo Fischer · Release plan**
>
> Define how to run the canonical verification command and interpret results.
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

To verify the correctness of implemented features, run the `verify` command within the project repository. This command orchestrates a series of automated tests and checks against defined specifications. The output provides a clear pass/fail status along with detailed logs indicating any discrepancies encountered.

The `verify` command requires access to the project's source code and any external dependencies specified in the project's configuration files. Ensure you have successfully cloned the repository and installed all required dependencies before executing the command. These prerequisites are outlined in the "Setup" section of the project documentation, accessible through the private GitHub repository.

First, navigate to the root directory of the project using your terminal or command prompt. Then, execute the `verify` command followed by any optional flags specific to the verification type you wish to perform. For instance, `verify --unit` runs only unit tests, while `verify --integration` focuses on integration tests. Refer to the "Verification Options" section of the documentation for a comprehensive list of available flags and their functionalities.

Consider a scenario where you want to verify the functionality of a new API endpoint added to the project. Execute the command `verify --api-endpoint <endpoint_name>`. The expected outcome is a "PASS" status indicating that all tests related to the specified API endpoint executed successfully without any errors or failures. The logs will detail each test case, its result, and any relevant messages.

If the verification fails, carefully examine the provided error messages and logs. They often pinpoint the specific issue encountered during the testing process. For instance, a "Test failed — Expected response code 200, received 404" message indicates that an API request returned an unexpected status code. Analyze the test case definition and the actual API response to identify the root cause of the discrepancy.

Once you've identified the issue, address it by modifying the relevant code or configuration files. Rerun the `verify` command to check if the problem has been resolved. If the issue persists, consult with other team members or seek guidance from the project documentation or internal communication channels. The evidence for this verification process is stored in the private GitHub repository within dedicated issue threads and pull requests. Each step includes detailed logs, test results, and any relevant code changes.

Imagine a new feature was implemented that allows users to upload files to a designated storage area. During verification, the `verify --file-upload` command revealed an unexpected behavior — while smaller files uploaded successfully, larger files (exceeding 10MB) resulted in a "File upload failed" message with no further details. Examining the logs showed a consistent pattern — a successful connection to the storage server followed by a silent timeout before any file transfer could commence.

Analyzing the code revealed that the file upload logic used a single, fixed-size buffer for receiving data from the client. This buffer size was insufficient to handle larger files, leading to the observed timeout. The fix involved increasing the buffer size dynamically based on the uploaded file's size. After implementing this change and rerunning the `verify --file-upload` command, all file uploads, regardless of size, completed successfully. The logs now reflected a smooth data transfer process with no timeouts reported.

A reviewer might overlook the boundary case where the file size is exactly equal to the original buffer size. While this scenario wouldn't cause an immediate failure, it could lead to incomplete file uploads or corrupted data if the system doesn't handle edge cases appropriately. This highlights the importance of thorough testing with various input sizes, including those that fall at the boundaries of defined limits.

## 5) Release notes and changelog

> **5.3.5 · Leo Fischer · Release plan**
>
> Define how changes are communicated and where the changelog lives.
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write clear release notes summarizing the changes in each software update. These notes should be concise and understandable to users who may not have technical expertise.

Release notes are crucial for communicating the value of each update to users and stakeholders. They provide a record of what has changed, why those changes were made, and how they might affect users. Users can consult release notes to understand new features, bug fixes, or any potential impacts on their workflow.

Before writing release notes, you need access to the changelog. The changelog is a detailed log of all changes made to the software codebase. It typically includes information about the date of the change, the author, a brief description of the change, and any relevant issue numbers. The changelog should be maintained in a centralized location, such as a dedicated file within the software repository or a separate documentation platform.

To create release notes, review the latest entries in the changelog. Identify significant changes that will impact users. Summarize these changes in clear, concise language. Use headings and bullet points to organize information and improve readability. For example, if a new feature was added, describe its functionality and benefits for users. If a bug was fixed, state the issue it addressed and how it was resolved.

Consider this hypothetical scenario — A developer implemented a new search function in the software. The changelog entry might read — "Implemented new search functionality allowing users to filter results by date range." The corresponding release note could be — "A new search feature has been added! You can now refine your search results by specifying a date range."

If the changelog is missing information or entries are incomplete, contact the developer responsible for making those changes. They should be able to provide the necessary details. If communication with the developer is unsuccessful, escalate the issue to the release manager. They can investigate further and ensure that the changelog is accurate and complete.

Any colleague working on this project can verify these claims by inspecting the changelog and release notes directly. The changelog will contain detailed records of all code changes, while the release notes provide a user-friendly summary of those changes. This allows for transparency and accountability in the software development process.

A user reported that their software was displaying incorrect data when filtering by date range. The issue tracker logged this as "Filter by Date Range Returning Incorrect Results." The changelog entry for the same period read — "Implemented new search functionality allowing users to filter results by date range." This suggested a possible connection between the new feature and the user's reported problem.

Reviewing the release notes, we found a statement about the new search feature — "A new search feature has been added! You can now refine your search results by specifying a date range." This note lacked specific details about how the date range filtering worked. This vagueness could contribute to user confusion and potential issues like the one reported. The release notes should have explicitly mentioned the format for entering date ranges, any supported date formats, or potential limitations.

After further investigation, it was discovered that the new search functionality relied on a specific date format not clearly communicated in the release notes. The developer corrected this by adding a clear statement to the release notes explaining the expected date format for filtering. The changelog entry was updated to reflect the fix and include details about the specific date format used. This change ensured that users understood how to correctly input date ranges, preventing future occurrences of the reported issue. However, a reviewer might miss the boundary case where users enter dates in different formats or use ambiguous language like "last week" instead of specific dates.

## 6) Known issues list

> **5.3.6 · Leo Fischer · Release plan**
>
> Define how known issues are tracked and prioritized.
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When changing a meeting time across time zones, create a new GitHub issue titled "Known Issue — Meeting Time Change." This issue serves as the central repository for tracking and prioritizing known issues related to this specific change.

The input for this process is a clear description of the meeting time change, including the old and new times in all relevant time zones. This description should also specify the reason for the change. Prerequisites include access to the private GitHub repository and the authority to create new issues.

First, assign the issue to the release manager (Leo). Next, provide a concise summary of the meeting time change in the issue title. In the issue body, detail the old and new times for each relevant time zone. Explain the reason behind the change clearly. Include any potential impacts on stakeholders or processes. Finally, prioritize the issue based on its severity using the established priority system (e.g., high, medium, low).

For example, if a meeting scheduled for 10:00 AM PST needs to be moved to 11:00 AM PST due to a scheduling conflict, create an issue titled "Known Issue — Meeting Time Change." The body should state — "The meeting originally scheduled for 10:00 AM PST on [date] has been changed to 11:00 AM PST due to a scheduling conflict. This impacts participants in [list time zones]. Priority — Medium."

A plausible failure scenario is the missing information about the reason for the change or the impact on stakeholders. If this occurs, contact the person who initiated the change and request the missing details. Update the issue accordingly. Verify the accuracy of the provided information by cross-referencing it with relevant meeting schedules and stakeholder communications.

Evidence that a colleague can inspect includes the GitHub issue itself, containing the title, description, assigned personnel, priority level, and any comments or updates. This provides a transparent record of the known issue, its context, and the actions taken to address it.

Consider a scenario where users report difficulty accessing a feature due to an intermittent error message appearing on their screens. The error message states, "Feature unavailable. Please try again later." This issue is logged as a new GitHub issue titled "Known Issue — Intermittent Feature Access Error." The description details the observed symptoms — users encounter the error message while attempting to access the specific feature, and the error appears inconsistently, making it difficult to reproduce reliably.

Before recovery, evidence might include user-submitted screenshots of the error message, timestamps indicating when the error occurred, and reports from different users experiencing the issue across various devices and operating systems. A potential boundary case a reviewer might miss is the absence of clear correlation between specific user actions and the occurrence of the error. This could lead to overlooking a possible trigger for the issue, such as a particular sequence of actions or a specific browser setting.

After recovery, evidence would demonstrate a resolution to the issue. This could involve updated logs indicating successful feature access, user confirmations that the error is no longer appearing, and potentially code changes addressing the underlying cause of the intermittent error. The GitHub issue should be closed with a clear explanation of the resolution implemented and any remaining open questions or areas for further investigation.

## 7) Decision log (ADR)

> **5.3.7 · Leo Fischer · Release plan**
>
> Define how decisions are recorded and where to find rationale.
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Record all decisions made during the development process in private GitHub issues. This ensures transparency and allows anyone to understand the rationale behind design choices. Each issue should clearly state the decision, its context, potential alternatives considered, and the chosen solution along with supporting evidence.

Before recording a decision, gather all relevant information. This includes the original problem statement, proposed solutions, technical feasibility assessments, stakeholder feedback, and any relevant code or documentation. If you lack sufficient information to make a well-informed decision, consult with the CTO, release manager, or other relevant stakeholders.

To record a decision, create a new private GitHub issue. Start by summarizing the context of the decision, clearly stating the problem that needs to be addressed. Then, outline the proposed solutions and discuss their respective advantages and disadvantages. Include any technical analysis, feasibility studies, or stakeholder feedback gathered during the process. Finally, state the chosen solution and provide a concise justification for the decision.

Consider a scenario where a field worker's device records a measurement when connectivity is lost. This issue could be raised in a GitHub issue titled "Offline Data Recording." The context would describe the need to ensure data integrity even when connectivity is unavailable. Proposed solutions might include local storage, timestamping, and transmission upon reconnection. The chosen solution, along with its rationale, should be clearly documented, including any relevant code changes or configuration updates.

If evidence supporting a decision is missing, immediately escalate the issue to the release manager. They will guide you in obtaining the necessary information and ensure that all decisions are adequately documented. Missing evidence can lead to confusion, inconsistencies, and potential errors during development and maintenance.

A colleague reviewing the "Offline Data Recording" issue should be able to verify the decision by examining the proposed solutions, their analyses, stakeholder feedback, and the chosen solution's rationale. They can also inspect any related code changes or documentation referenced in the issue. This transparency ensures that everyone involved understands the decision-making process and can confidently contribute to the project.

A field worker reports that their device sometimes fails to send collected data when connectivity is restored. This issue manifests as missing data entries in the central database for specific time periods. Initially, the team suspects a bug in the data transmission logic. Examining the code reveals no obvious errors in the function responsible for sending data upon reconnection. However, reviewing the "Offline Data Recording" decision log reveals that a decision was made to prioritize local storage over immediate transmission due to concerns about battery life. The rationale cited was that infrequent connectivity is expected and delaying transmission would minimize power consumption.

Further investigation into the device's logs confirms that while data is indeed stored locally, it is not automatically transmitted when connectivity is restored unless the user manually initiates a send command. This discrepancy between the documented decision and the observed behavior highlights a potential oversight in implementation. The "Offline Data Recording" issue should have explicitly addressed this aspect, outlining the user interface interaction required for automatic transmission upon reconnection.

A reviewer might miss the boundary case where connectivity is restored intermittently, leading to a series of partial data transmissions. The device may successfully send some stored data but fail to transmit others due to brief connection drops before it can complete the entire transfer. This scenario underscores the importance of considering edge cases and potential cascading effects when documenting decisions. The "Offline Data Recording" log should have addressed this possibility and outlined a strategy for handling incomplete transmissions, such as implementing retry mechanisms or utilizing message queues for reliable data delivery.

## 8) Environment and config docs

> **5.3.8 · Leo Fischer · Release plan**
>
> Define how env vars/config is documented and how secrets are handled.
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before making any changes to environment variables or configuration files, review the existing documentation. This ensures you understand the current setup and potential impact of your modifications. The documentation should clearly define each variable's purpose, expected value range, and dependencies on other configurations.

Environment and configuration documentation is stored within a dedicated repository alongside the project codebase. Each file describes a specific environment or configuration setting. For example, "dev_environment.md" might detail variables for the development environment, while "database_config.md" outlines database connection parameters. These files should be written in plain text and use a consistent format.

To add new environment variables or configurations, create a new file within the documentation repository following the established naming conventions. Clearly describe the variable's purpose, expected value, data type, and any dependencies on other settings. For example — "API_KEY" - This variable stores the API key for interacting with an external service. Expected Value — A string containing a valid API key. Data Type — String. Dependencies — None.

Consider this scenario — The development team needs to adjust the database connection string for testing purposes. They would locate the "database_config.md" file, update the relevant variable value, and add a comment explaining the change. This ensures transparency and allows other developers to understand the context of the modification.

If evidence is missing, such as an updated configuration file or a clear description of a variable's purpose, raise a GitHub issue requesting clarification from the responsible team member. Ensure your issue clearly states the missing information and its impact on understanding the environment setup. This promotes collaboration and ensures all documentation is comprehensive and up-to-date.

Secrets management is crucial for protecting sensitive information like API keys, database credentials, and encryption keys. These secrets should never be hardcoded directly into configuration files or source code. Instead, utilize a dedicated secrets management system that securely stores and retrieves these values. The chosen system should enforce access controls and audit logs to track any modifications made to secrets.

A developer reports that their application is unable to connect to the database during testing. Logs indicate an incorrect connection string is being used. Upon reviewing the "database_config.md" file, it's discovered that the variable "DB_HOST" is set to "localhost", while the actual database server hostname is "db-server1". This discrepancy suggests a misconfiguration in the environment setup documentation.

The developer raises a GitHub issue detailing the symptoms and providing relevant log excerpts as evidence. They also attach a screenshot of the incorrect "DB_HOST" value in the "database_config.md" file. The release manager, responsible for reviewing and addressing such issues, verifies the discrepancy by comparing the documented "DB_HOST" value with the actual database server hostname. After confirming the issue, they update the "database_config.md" file to reflect the correct hostname "db-server1". They also add a comment explaining the change and its rationale.

A reviewer might miss a boundary case where multiple environments (e.g., development, staging, production) require different database configurations. While the "database_config.md" file correctly lists the "DB_HOST" for each environment, it's crucial to ensure that all relevant files are updated consistently. A missing update in one environment could lead to similar connection issues as observed in this example. Therefore, reviewers should carefully examine documentation for consistency across different environments and verify that all configurations are accurately reflected.

## 9) Security notes

> **5.3.9 · Leo Fischer · Release plan**
>
> Define what security assumptions exist and what must be protected.
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When handling sensitive data, always assume it is confidential and must be protected from unauthorized access, use, disclosure, modification, or destruction. This applies to all stages of the software development lifecycle, including design, implementation, testing, deployment, and maintenance.

Before making any changes to a repository related to security, you must consult the original brief and relevant private GitHub issues. These documents outline the security assumptions made during the initial project planning phase and specify what data needs protection. Verify that these assumptions are still valid and align with current best practices. If inconsistencies or gaps exist, raise a new issue for discussion and resolution before proceeding.

When documenting security notes for a specific task, clearly define the scope of work and identify any sensitive data involved. For example, if a catalog editor imports a list containing product codes, state that these codes are assumed to be confidential business information and must not be exposed outside the system. Explain how this sensitivity is handled during the import process, such as using secure protocols and encryption.

Assume the input list might contain duplicate product codes. The security note should specify the action taken when a duplicate is detected. This could involve flagging it for manual review, rejecting the import entirely, or merging duplicates based on predefined rules. Document these procedures clearly to ensure consistency and prevent accidental data loss or exposure.

Let's consider a scenario where the catalog editor imports a list containing two entries with the same product code — "ABC123". The security note should state that duplicate codes are flagged for manual review by a designated team member. This ensures that potential issues, such as incorrect data entry or unintended merging, are identified and addressed promptly.

If evidence of these procedures is missing during a code review, raise a new issue requesting clarification from the original developer. They should provide documentation outlining how sensitive data is handled in their code and any relevant test cases demonstrating its secure implementation. If the information remains unavailable, escalate the issue to the release manager for further investigation and resolution.

A developer implements a feature allowing users to update their profile information. During testing, it's discovered that sensitive data like email addresses are inadvertently displayed in plain text within the user interface when viewing other users' profiles. This violates the security assumption that personal information should be protected and only accessible to authorized individuals. Examining the code reveals a missing parameter sanitization step in the function responsible for displaying user profile details.

Before recovery, the evidence shows the presence of unencrypted email addresses directly within HTML source code viewable by any logged-in user. This violates the security assumption that personal information should be protected and only accessible to authorized individuals. After implementing the fix, which involves adding a sanitization function to remove sensitive characters from displayed data, the code review now includes unit tests verifying the correct handling of email addresses and preventing their display in plain text. The updated HTML source code no longer contains unencrypted email addresses, ensuring compliance with the security policy.

A reviewer might miss the boundary case where a user's profile picture URL is stored as part of the profile data. While not directly sensitive like an email address, it could potentially lead to unauthorized access to personal images if not properly sanitized. The security note should explicitly mention handling all profile data fields, including URLs, with appropriate sanitization techniques to prevent potential vulnerabilities.

## 10) Data model docs

> **5.3.10 · Leo Fischer · Release plan**
>
> Define where data model truth lives and how schema is evolved.
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When starting work on a new feature that touches the data model, locate the "Data Model Definition" document in the project's private GitHub repository. This document serves as the single source of truth for the current schema and its evolution history. It will outline each data structure, its fields, data types, and any constraints or relationships between them.

Before making any changes to the data model, review the "Data Model Evolution" section within the "Data Model Definition" document. This section outlines the established process for proposing, reviewing, and implementing schema changes. All proposed changes must be documented as GitHub issues with clear explanations of the rationale, impact analysis, and proposed modifications to the schema.

To propose a change, create a new issue in the private repository. Clearly describe the desired modification to the data model, including the specific fields, types, or relationships that need to be altered. Provide a detailed justification for the change, outlining the problem it addresses and the benefits it brings. Attach any relevant diagrams or mockups to illustrate the proposed changes.

Consider this hypothetical scenario — A feature requires storing customer dietary preferences as part of their profile. To propose this change, create a GitHub issue titled "Add Dietary Preferences Field to Customer Profile." Describe the new field (e.g., "dietary_preferences" of type "string"), explain its purpose, and outline how it will be used within the application. Include an updated schema diagram showing the added field within the "Customer Profile" structure.

If you encounter a missing data model definition for a specific entity or relationship, raise a new issue requesting clarification from the relevant team members. Clearly state the entity or relationship in question and explain why its definition is needed for your task. The issue should also include any existing documentation or code snippets that provide context.

Once the proposed change has been reviewed and approved by the CTO, create a pull request on GitHub to implement the modification. Ensure your changes adhere to the established coding conventions and are accompanied by thorough unit tests to validate their functionality. All pull requests must be reviewed by at least one other team member before being merged into the main branch.

A developer notices that product orders are being incorrectly categorized as "shipped" even though they haven't left the warehouse. Investigating further, they discover that the "order_status" field in the "Order" data model is being updated prematurely during order processing. Examining the "Data Model Definition" document reveals that the "order_status" field should only be set to "shipped" after a successful shipment confirmation from the logistics provider.

The developer identifies a missing step in the order processing workflow that triggers the premature status update. They create a GitHub issue titled "Premature Order Status Update" and propose a fix to the workflow logic, ensuring that the "order_status" field is only updated upon receipt of the shipment confirmation. The proposed change includes an updated schema diagram reflecting the corrected workflow and a unit test demonstrating the fix's functionality.

A reviewer might miss a boundary case where a shipment is confirmed but subsequently canceled. To address this, the developer clarifies in the issue description that the logic should handle both successful and canceled shipments correctly, ensuring that the "order_status" field accurately reflects the current state of the order regardless of its final outcome. The updated schema diagram now includes a separate "shipment_status" field to track the status of individual shipments, allowing for more granular control over the "order_status" update.

## 11) API contract docs

> **5.3.11 · Leo Fischer · Release plan**
>
> Define where API contracts live and how clients use them.
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When adding new API functionality, create clear documentation outlining the contract. This includes input parameters, expected data types, return values, and potential error codes. Store these API contract documents in a dedicated section of our shared repository. The location should be clearly defined and easily accessible to all developers working on the project.

Before writing any code, review the existing API contract documentation for consistency and completeness. Ensure that new functionality aligns with established conventions and naming schemes. If inconsistencies or gaps are found, raise a GitHub issue to initiate discussion and resolution before proceeding with implementation. This collaborative approach ensures a unified and well-documented API surface.

To document a new API endpoint, create a new file within the designated API contract section of our repository. Use a consistent format for all documentation entries, such as Markdown or reStructuredText. Clearly label each endpoint with a unique identifier and provide a concise description of its purpose. Define input parameters, specifying their names, data types, required/optional status, and acceptable values.

For example, consider adding an API endpoint to retrieve user profiles based on a given ID. The documentation file would include a section titled "Get User Profile" with a description like "Retrieves detailed information about a specific user." Input parameters would be defined as "user_id" (integer, required) and "include_details" (boolean, optional). Return values would describe the expected structure of the user profile data, including fields like name, email, and bio.

If evidence of API contract documentation is missing for an existing endpoint, raise a GitHub issue to flag the gap. This allows other developers or the release manager to provide the necessary documentation or clarify its location. Without clear documentation, new developers risk implementing incompatible functionality or encountering unexpected errors when interacting with existing APIs.

A potential failure scenario involves inconsistent documentation across different API contract files. For example, one file might use "user_id" as a parameter name while another uses "userId." This inconsistency can lead to confusion and errors during development. To recover from such a situation, initiate a discussion on GitHub to standardize naming conventions and update all relevant documentation accordingly. Ensure that any changes are reviewed and approved by the release manager before merging them into the main repository.

Consider an API endpoint for retrieving a list of products, identified by "product_id". The initial documentation specifies that the endpoint accepts a query parameter "category" (string) to filter products by category. However, during development, a new feature is added allowing users to specify multiple categories using comma-separated values within the "category" parameter. This change isn't reflected in the API contract documentation.

A developer attempting to use the endpoint with multiple categories might encounter unexpected results or errors due to the missing documentation. They would need to deduce the new behavior through trial and error, potentially leading to wasted time and confusion. Reviewing the code implementing this feature reveals the undocumented functionality, but it lacks clear explanation in the API contract documentation.

Before recovery, the "category" parameter description in the API contract document only mentions a single category string as input. After addressing the issue, the documentation is updated to reflect the new behavior — "category (string, comma-separated list of categories)". This change ensures clarity and prevents future developers from encountering similar issues. A reviewer might miss a boundary case where an empty string is passed as the "category" parameter. The documentation should explicitly address this scenario, outlining whether it results in an empty product list or triggers a specific error response.

## 12) Operational playbooks

> **5.3.12 · Leo Fischer · Release plan**
>
> Define runbooks for common operational tasks (restart, migrate, backfill).
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

To restart the web server after an update, follow these steps outlined in the Operational playbook. First, locate the system configuration file, usually named 'server_config.json'. This file contains details about the server instance and its dependencies. Next, identify the command to restart the web server, typically found in the 'startup' section of the configuration file.

This instruction assumes the operational playbook is already established for your project. Prerequisites include a functioning version control system with access to the repository containing the Operational playbooks, as well as necessary permissions to modify and execute files within the server environment. These prerequisites ensure that all team members can access and update the Operational playbooks, and have the authority to perform the required actions on the server.

Execute the identified command using a terminal emulator or command-line interface. Verify successful restart by checking the web server's status logs and ensuring the website is accessible. If the website remains inaccessible after restarting the server, inspect the server error logs for any specific messages indicating the cause of the issue.

For instance, if you need to restart the web server on a Linux system, the 'server_config.json' file might contain a line like — "restart_command — sudo systemctl restart nginx". Executing this command in a terminal would initiate the restart process for the Nginx web server. After successful execution, the website should become accessible again.

A potential failure scenario could occur if the identified command is incorrect or outdated. This might lead to an unsuccessful restart attempt or unexpected behavior. To recover from this situation, review the 'startup' section of the configuration file and ensure the command accurately reflects the current server setup. Consult with experienced team members or refer to relevant documentation for guidance on identifying the correct restart command.

Evidence of successful execution can be found in the server logs, which record timestamps, commands executed, and any errors encountered during the restart process. Additionally, a colleague can verify the website's accessibility by attempting to browse it. If the website is functioning correctly after restarting the server, this indicates successful completion of the operational task.

Imagine the web server starts intermittently returning a "500 Internal Server Error" to users accessing specific product pages. A team member checks the server logs and finds repeated entries indicating a database connection timeout during page rendering for those products. This suggests an issue with the database interaction, not the web server itself.

The Operational playbook for database maintenance outlines a procedure for verifying and resolving connection timeouts. It instructs the team member to first check the database server's status logs for any errors or performance bottlenecks. In this case, the database logs reveal unusually high query execution times for specific product data retrieval queries. This points to a potential indexing problem within the database schema. The playbook then guides the team member through steps to analyze the affected queries and identify inefficient indexes, followed by instructions on creating or modifying indexes to optimize performance.

After implementing these changes, the server logs no longer show connection timeouts, and users can access product pages without encountering errors. The evidence of recovery includes a noticeable decrease in database query execution times and the absence of "500 Internal Server Error" messages in the web server logs. A reviewer might miss the boundary case where the indexing problem stems from a corrupted database table rather than inefficient indexes. In such a scenario, simply optimizing existing indexes wouldn't resolve the issue, requiring more complex data recovery procedures outlined in a separate Operational playbook for database recovery.

## 13) Log retention and archiving

> **5.3.13 · Leo Fischer · Release plan**
>
> Define log truncation strategy and what gets archived vs kept active.
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Log truncation strategy dictates how long logs are kept active and what gets archived. This ensures manageable storage size while retaining critical information for debugging and analysis. The release manager defines the strategy in consultation with the CTO, considering project needs and resource constraints.

Before defining a strategy, gather input from relevant teams like development, operations, and security. Understand their log requirements for troubleshooting, performance monitoring, and compliance. Analyze historical log data to identify patterns and determine retention periods for different log types (e.g., application logs, system logs, database logs).

The defined strategy should outline the duration logs are kept active and the criteria for archiving. For example, consider keeping active logs for 30 days for troubleshooting purposes and archiving them into a separate storage system after that period. Logs related to security incidents or critical events might require longer retention periods based on legal or regulatory requirements.

Assume a research team needs to analyze past data from their project. They archive logs daily and define a retention policy of keeping active logs for 30 days and archiving them for six months. After two months, they need to restore a specific log file from the previous week. They can locate the desired log in the archive based on its date and retrieve it for analysis.

A potential failure scenario involves missing or corrupted archived logs due to storage issues or system failures. To recover, verify the integrity of the archiving process by checking logs and configuration files related to the archiving system. If corruption is detected, contact the storage administrator to investigate and potentially restore data from backups.

Evidence of the log retention and archiving strategy can be found in private GitHub issues dedicated to this topic. These issues should contain — the defined log truncation strategy document, discussion threads with input from various teams, and any decisions made by the CTO regarding log retention periods. Each issue should also have a pull request containing the implementation details for the chosen strategy.

A developer reports that their application is intermittently failing to connect to a database. They suspect an issue with the database configuration but cannot find any relevant error messages in the active logs. Reviewing the log retention strategy document reveals that active logs are kept for 7 days, and older logs are archived monthly. The developer requests access to the archived logs from the previous month.

After accessing the archived logs, the developer identifies a series of errors indicating a database connection timeout occurring consistently at specific times during the day. This confirms their suspicion about the database configuration issue. They use this information to pinpoint the faulty configuration setting and implement a fix. The application now functions correctly without any further connection failures.

A reviewer checking this example might miss the boundary case where the developer needs logs from multiple archived months due to the intermittent nature of the issue. To ensure comprehensive analysis, the log retention strategy should specify procedures for accessing logs spanning multiple archive periods when dealing with infrequent or recurring defects. This could involve a specific request process or automated tools for searching across multiple archives.

## 14) Tech debt register

> **5.3.14 · Leo Fischer · Release plan**
>
> Define how tech debt is captured and prioritized.
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

A software engineer must create a tech debt register entry when encountering code that needs fixing but is not immediately critical. This register helps prioritize work and ensure all technical issues are addressed eventually.

To create a tech debt register entry, gather information about the issue. Describe the problem clearly and concisely. Explain its impact on the software's functionality or maintainability. Estimate the effort required to fix it. Then, assign a priority level based on urgency and potential risk.

For example, imagine a conference organizer needs an accessible mobile view of their schedule. A developer finds that the current code uses outdated accessibility practices. This creates a tech debt entry describing the issue — "Outdated accessibility practices in mobile view cause difficulty for users with visual impairments." The impact is described as "reduced user experience and potential legal issues." Effort estimate — 2 days. Priority — High, due to potential legal risk and negative user experience.

Once you have this information, create a new GitHub issue. Clearly label it as a "Tech Debt" issue. Provide a concise summary of the problem and its impact. Link relevant code snippets or documentation. Add the estimated effort and priority level. Finally, assign the issue to yourself or another engineer who can address it.

If you encounter missing evidence during tech debt register entry creation, seek clarification from colleagues who worked on the affected code. Review commit history and comments for insights. If necessary, raise a new issue requesting additional information. Ensure all claims are verifiable through accessible documentation and code reviews.

A plausible failure scenario involves an incomplete tech debt register entry due to rushed work or lack of communication. This can lead to overlooked issues and technical debt accumulating over time. To recover, revisit the affected entries, gather missing information, and update the priority levels accordingly. Ensure all entries are complete and verifiable before closing them.

Consider a scenario where a developer implements a new feature for user profile management. During testing, they notice that updating a user's email address doesn't always trigger a confirmation email. Investigating further, they find that the code responsible for sending these emails relies on an outdated library with known issues handling asynchronous operations. This inconsistency in email delivery can lead to frustrated users and potential security vulnerabilities if sensitive information isn't properly confirmed.

The developer creates a tech debt register entry titled "Email Confirmation Inconsistency" with a clear description of the issue — "Updating user email addresses may not always trigger confirmation emails due to an outdated library used for asynchronous operations." They link relevant code snippets demonstrating the problematic library usage and its potential impact on email delivery. The estimated effort for fixing this is 3 days, categorized as High priority due to potential user frustration and security risks.

Upon review, a colleague notices the issue description lacks specific details about the affected user workflows and potential error messages encountered. They request additional information regarding the exact steps leading to the confirmation failure and any relevant error logs or stack traces. The developer responds with detailed descriptions of the user journey and provides links to log files showcasing instances where the email confirmation fails. This enriched entry allows for a more comprehensive understanding of the issue's severity and facilitates prioritization for remediation. A reviewer might miss the boundary case where a user updates their email address while offline, leading to delayed confirmation upon reconnection.

## 15) Roadmap/backlog

> **5.3.15 · Leo Fischer · Release plan**
>
> Define how future work is listed and how priorities are set.
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

A software engineer must create a new feature request in the private GitHub repository for each piece of work planned. The request should clearly state the desired outcome and any relevant technical details. This ensures that all future work is captured and tracked within the established system.

Before creating a feature request, an engineer needs to understand the current project scope defined in the original brief. This document outlines the overall goals and boundaries of the project, preventing scope creep and ensuring alignment with business objectives. If the desired outcome falls outside these boundaries, the engineer must consult with the CTO for approval before proceeding.

Each feature request undergoes a review process involving multiple stakeholders. The release manager plays a crucial role in assessing the technical feasibility and prioritizing requests based on their impact and dependencies. The CTO makes the final decision on which features are included in the upcoming releases. This collaborative approach ensures that the roadmap reflects both business needs and technical constraints.

Once approved, feature requests are transformed into tasks with specific deliverables. For example, a request to "Implement user authentication" might be broken down into smaller tasks like "Design authentication flow," "Develop login functionality," and "Test security measures." Each task should have a clear owner and estimated completion time. This level of granularity allows for efficient progress tracking and resource allocation.

Consider a scenario where the project aims to enhance the website's search functionality. A feature request titled "Improve Search Relevance" might be submitted, outlining the desired outcome of providing more accurate and relevant search results. After review and approval, this request could be broken down into tasks such as "Analyze existing search algorithm," "Implement new ranking factors," and "Conduct user testing." Each task would then be assigned to a specific engineer and given an estimated completion time.

If evidence of a completed task is missing, the responsible engineer must provide documentation or code demonstrating their work. This could include commit messages explaining changes made, test results verifying functionality, or design documents outlining the implemented solution. If the engineer is unable to provide sufficient evidence, the release manager should escalate the issue to the CTO for further investigation and resolution.

Imagine a feature request titled "Enable multi-factor authentication" gets submitted and approved. This request is then broken down into tasks like "Implement two-factor authentication using Google Authenticator," "Design user interface for MFA settings," and "Conduct security audit of implemented solution." However, during the review process, it's discovered that a crucial task, "Integrate MFA with existing user database," is missing. This omission could lead to a significant defect where users can successfully complete login but their accounts remain vulnerable due to lacking multi-factor protection.

Before recovery, the backlog would lack this essential task, leaving a gap in the implementation plan. The evidence of this missing task would be the absence of a corresponding GitHub issue and pull request dedicated to integrating MFA with the user database. Reviewers might focus solely on the visible tasks like implementing Google Authenticator or designing the UI, overlooking the crucial backend integration step.

After recovery, a new task titled "Integrate MFA with existing user database" is created and assigned to a developer. This issue would include detailed specifications for connecting the MFA system with the existing database schema, ensuring secure storage and retrieval of authentication tokens. The pull request demonstrating this integration would be reviewed and merged into the main branch, effectively closing the gap and preventing the potential security vulnerability.

## 16) “Done” declaration

> **5.3.16 · Leo Fischer · Release plan**
>
> Define what must be true to declare the project done and stop automation.
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When you finish work on a project feature, declare it “Done” by creating a GitHub issue comment stating "Feature [feature name] is Done". This signals to the release manager that the work is complete and ready for review.

Before making this declaration, ensure all required documentation is updated and linked within the corresponding GitHub issue. This includes user stories, technical specifications, design documents, test cases, and any relevant code comments. Each document should clearly explain its purpose and provide sufficient context for another engineer to understand the implemented functionality.

Next, verify that all automated tests associated with the feature pass successfully. These tests should cover various aspects of the implemented functionality, including boundary conditions, edge cases, and common use scenarios. If any tests fail, identify the root cause and address it before declaring the feature "Done".

For example, imagine a feature called "User Profile Editing". After implementing the changes, you would create a comment stating "Feature User Profile Editing is Done" in the corresponding GitHub issue. Ensure that updated user stories, technical specifications, design documents, test cases, and code comments are linked within the issue. Verify that all automated tests related to user profile editing pass successfully.

A potential failure scenario could occur if automated tests fail unexpectedly. In this case, investigate the cause of the failures thoroughly. It might involve reviewing the test code, identifying potential bugs in the implemented feature, or even addressing issues with the testing framework itself. Once the root cause is identified and resolved, rerun the tests to ensure they pass successfully before declaring the feature "Done".

To demonstrate that a feature is truly “Done”, any colleague can inspect the relevant GitHub issue. They should find the "Done" declaration comment, all required documentation clearly linked and updated, evidence of successful automated test runs, and any communication regarding potential failures and their resolution. This comprehensive record provides transparency and allows for seamless handover of project responsibility.

Consider a feature called "Product Search Filtering". During development, a bug was introduced that caused the search results to display products from incorrect categories when using specific filters. Users reported seeing unrelated items in their search results, leading to frustration and confusion. This issue manifested as unexpected product listings appearing in search results when applying certain filter combinations.

Before fixing the bug, the automated tests related to "Product Search Filtering" would fail consistently for specific filter combinations. The test logs clearly indicated which filters triggered the incorrect product display and provided detailed error messages describing the discrepancy between expected and actual search results. However, there was no evidence of a boundary case where a user might select an unusual combination of filters that led to unexpected behavior.

After resolving the bug, the automated tests for "Product Search Filtering" passed successfully for all filter combinations. The test logs now accurately reflected the correct product listings displayed based on applied filters. To ensure completeness, the developer added a new boundary case test specifically targeting unusual filter combinations, which also passed successfully after the fix. This additional test served as evidence that the bug was fully resolved and prevented similar issues from arising in the future.

## 17) Automation stop rule

> **5.3.17 · Leo Fischer · Release plan**
>
> Define how automation is stopped and how it can be restarted safely later.
>
> **automatic** · Stop after handoff and leave deployment disabled.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

When automation halts unexpectedly, the release manager must identify and address the cause before restarting it. This ensures a safe and controlled resumption of operations.

The input is the automation system's error message or log indicating the halt. Prerequisites include access to the automation system logs and the ability to review recent code changes. The release manager should first analyze the error message for clues about the cause of the halt. If the error refers to a specific file or line of code, the release manager should examine those lines for potential issues.

Next, the release manager should review the recent code changes related to the automation process. This can help identify any unintended modifications that may have caused the halt. The release manager should also check the system logs for any relevant events or warnings preceding the halt. If the cause is unclear, the release manager should escalate the issue to the CTO for further investigation and guidance.

Consider a scenario where an event planner's tool automates meeting time changes across different time zones. The automation stops due to an unexpected timezone conversion error in the code. The error message indicates a problem with a specific function handling the conversion. Reviewing the code reveals a logic error in the function, causing incorrect time adjustments.

A plausible failure scenario involves a database connection issue preventing the automation from accessing necessary meeting data. This could be caused by a network outage or a misconfigured database connection string. To recover, the release manager would need to verify the network connectivity and ensure the database credentials are correct. They might also need to restart the database service if it's unresponsive.

To verify the actions taken, colleagues can inspect the automation system logs for evidence of the error, the code changes made, and any communication with the CTO or database administrator. They can also review the recent pull requests related to the automation process, confirming the implemented changes and their intended purpose. This transparency ensures accountability and allows for effective troubleshooting in case of future incidents.

Imagine the automation responsible for sending meeting invitations encounters an unexpected error — emails are sent but contain incorrect time zones. Investigating reveals that the culprit is a script updating event times based on a specific timezone database file. This file, however, was accidentally overwritten with an older version during a recent system update. The error message in the automation logs points to this file and its outdated contents.

Before recovery, colleagues can observe emails sent with incorrect meeting times, confirmed by recipients reporting time discrepancies. Reviewing the automation's execution log reveals repeated failures within the script responsible for updating event times, each referencing the problematic timezone database file. Examining the file's content confirms it's indeed an older version with outdated timezone information.

After recovery, the correct timezone database file is restored, and the automation successfully sends emails with accurate meeting times. The execution log now shows successful completion of the script responsible for updating event times, and recipients confirm receiving emails with the correct time zone information. A boundary case a reviewer might miss is if the outdated timezone database file was only partially overwritten, leading to inconsistent behavior where some events are correctly timed while others remain incorrect. This subtle issue could be missed without careful examination of each individual event's processing log within the automation system.

## 18) Minimal reproducible examples

> **5.3.18 · Leo Fischer · Release plan**
>
> Define when to include repro scripts/examples for tricky behavior.
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When documenting code changes that involve complex behavior, always include a minimal reproducible example (MRE). An MRE is the smallest possible set of inputs and code needed to reproduce the issue or functionality being documented. This ensures that anyone reviewing your work can quickly understand the context and verify its correctness.

An MRE should include all necessary dependencies, configuration files, and scripts required to run the code. It should clearly define the input data used to trigger the behavior you're documenting. The output of the MRE should be explicitly stated, including any error messages or unexpected results.

Before creating an MRE, ensure you have a clear understanding of the specific behavior you want to document. Identify the inputs that trigger this behavior and the expected outputs. If possible, isolate the code responsible for this behavior into a separate function or module. This will make it easier to create a concise and focused MRE.

Suppose a field worker records a measurement when the device loses connectivity. The goal is to document how the code handles this scenario. An MRE could include a simulated network loss event, the relevant code snippet responsible for handling the lost connection, and the expected output – a log message indicating the measurement was recorded despite the connectivity issue.

If the MRE fails to reproduce the expected behavior, investigate the discrepancy. Double-check the inputs used in the MRE against the actual scenario. Verify that all dependencies are correctly installed and configured. If necessary, consult with colleagues who have expertise in the relevant code or system. Once the issue is identified, update the MRE accordingly.

The evidence for this documentation can be found in a dedicated GitHub issue. The issue should contain — the original request to document the behavior. the MRE itself, including all necessary files and instructions. the expected output based on the documented behavior. any test results verifying the correctness of the MRE and the documented behavior. and a clear description of any discrepancies encountered during testing and their resolution.

Consider a scenario where the device uploads data only when it has a strong network connection. A field worker reports that sometimes data is not uploaded even though the connection seems stable. The defect symptoms include inconsistent data uploads despite seemingly good network conditions, leading to potential data loss. Initial investigation reveals no clear error messages in the logs. Examining the code responsible for data upload, there's a function that checks the signal strength before initiating the upload.

To create an MRE, we simulate a scenario where the signal strength fluctuates within acceptable limits but occasionally dips below a certain threshold. The MRE includes — a script to simulate network fluctuations with specific parameters. the code snippet responsible for checking the signal strength and triggering data uploads. and a log file that captures the upload attempts and their outcomes. Running this MRE consistently reproduces the intermittent data upload failure, confirming the suspicion that the signal strength check is too sensitive.

After identifying the issue, we adjust the threshold in the signal strength check function. The updated MRE now shows successful data uploads even when the simulated network fluctuations dip below the previous threshold. A reviewer might miss a boundary case where the device experiences a very brief but severe drop in signal strength. To address this, we add an additional test to the MRE that simulates a short, intense signal loss event. This ensures that the revised code handles even extreme network conditions correctly.

## 19) Ownership boundaries

> **5.3.19 · Leo Fischer · Release plan**
>
> Define what the agent owns vs what the user owns after handoff.
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When moving a task between queues, clearly define what changes are the responsibility of each team member. The "moving" team owns updating the queue label and any related metadata within the issue tracker. The "editing" team solely focuses on modifying the content of the task description or attached files. This separation ensures accountability and prevents confusion about who is responsible for what aspect of the task.

Before initiating a handoff, ensure all necessary information is documented within the private GitHub issue. This includes a clear description of the task, desired outcomes, any relevant technical specifications, and links to existing documentation or code repositories. The "moving" team should confirm that the "editing" team has access to these resources and understands their responsibilities.

To initiate the handoff, the "moving" team updates the queue label in the issue tracker and assigns the task to the appropriate individual or team. They should also add a comment to the issue thread, notifying the "editing" team of the transfer and providing any relevant context. The "editing" team acknowledges receipt of the task and confirms their understanding of the requirements.

Suppose a task titled "Implement User Authentication" is moved from the "Design" queue to the "Development" queue. The "moving" team updates the issue label, assigns it to a developer on the "Development" team, and adds a comment stating — "Handing over 'Implement User Authentication' for development. Please refer to the attached design document and existing codebase."

A potential failure scenario occurs when the "editing" team lacks access to necessary resources or fails to understand the task requirements. This can result in delays, rework, and confusion. To recover from this situation, the "moving" team should clarify any ambiguities, provide additional context, and ensure that the "editing" team has the required permissions and access.

To verify compliance with these procedures, a colleague can inspect the private GitHub issue tracker for evidence of queue label updates, assigned individuals, comments indicating handoffs, and task descriptions outlining responsibilities. Missing information or inconsistencies in documentation should be flagged and addressed promptly to maintain clear ownership boundaries and facilitate smooth workflow transitions.

A developer assigned to implement a new API endpoint notices that the existing documentation lacks details on expected input parameters and response formats. They attempt to clarify these details with the original designer but receive no response. The developer proceeds to make assumptions about the required specifications and implements the endpoint accordingly. However, when testing reveals inconsistencies between their implementation and the intended functionality, they realize the issue stems from a lack of clear documentation and communication regarding ownership boundaries.

Before recovery, the GitHub issue for this task only contained a brief description outlining the need for a new API endpoint. There was no mention of specific input parameters or expected response formats, nor were there any references to existing documentation or design specifications. The developer's code changes directly modified the relevant files without consulting the original designer or updating the issue with their assumptions and proposed implementation details. This lack of clarity regarding ownership boundaries led to a significant deviation from the intended functionality.

After recovery, the "moving" team clarifies that the "editing" team is solely responsible for documenting API specifications within a dedicated document repository. They also stress that developers should not make assumptions about design details and must seek clarification from the original designer before implementing any changes. The issue tracker is updated to reflect these responsibilities, and a new task is created for the "editing" team to provide detailed documentation on the expected input parameters and response formats for the newly implemented API endpoint. A reviewer might miss the boundary case where the "moving" team assigns a task without ensuring that all necessary documentation exists or is accessible to the "editing" team. This can lead to similar issues of unclear ownership boundaries and potential implementation errors.

## 20) Handoff exit checklist

> **5.3.20 · Leo Fischer · Release plan**
>
> Define a checklist for declaring the repo handoff complete.
>
> **human review** · Rehearse setup, verification and rollback with only the handoff materials.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a software engineering task is complete, the release manager must formally declare it ready for handover to another team member or agent. This ensures smooth workflow and minimal context switching. The handoff exit checklist outlines the required steps and evidence to verify completion.

The checklist applies to all tasks, regardless of complexity. It assumes that all project details, including the original brief, are documented in private GitHub issues and reviewed pull requests. These repositories serve as the central source of truth for all project information. The release manager must ensure that all relevant documentation, code, reviews, tests, and evidence are readily accessible before declaring a handoff complete.

The first step is to verify that all required documentation is present and up-to-date. This includes the original brief, design documents, user stories, test plans, and any other relevant materials. The release manager should review these documents to ensure they accurately reflect the completed task and are clear and concise. If any documentation is missing or incomplete, it must be addressed before proceeding.

Next, the release manager must verify that all code changes have been reviewed and approved by peers. This ensures that the code adheres to coding standards and best practices. The release manager should review the pull requests associated with the task and confirm that they have received sufficient feedback and approvals. If any code changes lack proper reviews or approvals, they must be addressed before proceeding.

Consider a scenario where a catalog editor imports a list containing duplicate product codes. The developer responsible for this task would need to implement logic to identify and handle these duplicates. Before declaring the handoff complete, the release manager would verify that all relevant documentation is present, including the original brief outlining the requirement, design documents detailing the solution, user stories describing the expected behavior, and test plans covering various scenarios, including duplicate handling.

A potential failure scenario could arise if a developer forgets to update the documentation after implementing the duplicate handling logic. In this case, the release manager would identify the missing documentation during the handoff process. The release manager would then communicate with the developer, requesting them to update the documentation promptly. Once the documentation is complete and accurate, the handoff can proceed.

The evidence a colleague can inspect includes the private GitHub issues and reviewed pull requests associated with the task. These repositories contain all project details, including documentation, code changes, reviews, tests, and communication logs. By examining these records, a colleague can independently verify the completion of the task and the quality of the work performed.

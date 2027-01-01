# Phase 1.4 — Risks, Questions, Assumptions

Teamroom working edition · Draft for independent review

Prevent guessing by making unknowns explicit, prioritized, and answerable.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Maya Chen · Product manager

## 1) Risk taxonomy

> **1.4.1 · Maya Chen · Product brief**
>
> Define risk categories: product risk, technical risk, security risk, schedule risk, dependency risk.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before starting any work, clearly define the risks associated with your task. This helps prevent surprises and allows for proactive mitigation. Risks can be categorized into five main types — product risk, technical risk, security risk, schedule risk, and dependency risk.

Product risk relates to potential issues with the final product, such as not meeting user needs or having poor market fit. Technical risk involves challenges in designing, developing, or implementing the software. Security risk encompasses vulnerabilities that could be exploited by malicious actors. Schedule risk refers to the possibility of delays in completing the project on time. Dependency risk arises from reliance on external factors, like third-party libraries or APIs.

To effectively manage risks, prioritize them based on their potential impact and likelihood of occurrence. Use a risk matrix or similar tool to visually represent this prioritization. For each identified risk, formulate specific questions that need answering. This helps clarify uncertainties and identify areas requiring further investigation.

Consider the following hypothetical scenario — A catalog editor imports a list containing duplicate product codes. This situation presents several potential risks. Product risk arises from the possibility of incorrect product information being displayed to users. Technical risk stems from the challenge of identifying and resolving the duplicate entries within the system. Security risk could occur if the duplicated data exposes sensitive information. Schedule risk exists due to the time required to investigate and rectify the issue. Dependency risk might be present if the catalog relies on an external database for product information.

To address these risks, conduct a thorough analysis of the imported list, identifying duplicate product codes. Verify the accuracy of the product information associated with each code. Develop a plan for resolving the duplicates, considering potential impacts on existing data and workflows. Implement appropriate security measures to protect sensitive information during the process. Communicate any delays or changes in schedule to relevant stakeholders.

A plausible failure scenario involves overlooking a subtle duplicate entry that leads to inconsistent product information displayed to users. To recover from this, immediately halt further imports and implement a manual review process for all product data. Conduct thorough testing to ensure the accuracy of the corrected information. Document the issue, its cause, and the implemented solution. Review internal processes to prevent similar occurrences in the future.

Evidence supporting these actions can be found in private GitHub issues documenting the risk assessment, plan development, implementation details, and any identified failures or resolutions. Pull requests containing code changes related to the risk mitigation efforts also serve as evidence.

## 2) Risk scoring model

> **1.4.2 · Maya Chen · Product brief**
>
> Define how to score likelihood × impact and what qualifies as a “stop-the-line” risk.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When starting a new software development task, identify all potential risks. These can be technical challenges, dependencies on external factors, or even miscommunication within the team.

To assess each risk, use a scoring model based on two factors — likelihood and impact. Likelihood represents how probable it is that the risk will occur, rated on a scale of 1 to 5 (1 being very unlikely, 5 being very likely). Impact reflects the severity of consequences if the risk materializes, also rated from 1 to 5 (1 being minor inconvenience, 5 being catastrophic failure).

Multiply the likelihood score by the impact score to obtain a risk score. A higher risk score indicates a more serious concern that requires immediate attention. For example, a risk with a likelihood of 4 and an impact of 3 would have a score of 12. This signifies a significant potential problem that needs to be mitigated proactively.

Define a threshold for "stop-the-line" risks – those with scores exceeding a predetermined value (e.g., 18). If a risk reaches this level, development must halt until the issue is resolved or adequately addressed. Imagine a scenario where a new feature relies heavily on an unproven third-party API. The likelihood of encountering compatibility issues could be rated as 3, and the impact of such issues could be rated as 5 (imagine the entire feature failing). This results in a risk score of 15, requiring careful consideration and mitigation strategies before proceeding.

If evidence is missing for any risk assessment factor, assume the worst-case scenario for that factor until sufficient information is gathered. For instance, if there's no data on the reliability of an external service, assume a likelihood of 4 (highly probable) until concrete evidence suggests otherwise. This precautionary approach helps avoid overlooking potential problems.

A colleague can verify your risk assessment by reviewing the documented risks, their scores, and the rationale behind each score. They can also examine any mitigation plans developed to address high-priority risks. This transparency ensures accountability and allows for constructive feedback from other team members.

Consider a scenario where the software is designed to process orders for a bakery. A developer notices that occasionally, when scaling up a recipe, the system rounds ingredient quantities down instead of up, leading to undersized batches. This defect causes inconsistencies in product size and potentially affects customer satisfaction. The likelihood of this error occurring is rated as 3 (moderate) since it's not a constant issue but appears sporadically during specific scaling operations.

The impact of this defect is rated as 4 (significant) because it directly affects the quality of the final product, leading to potential customer complaints and reputational damage. Multiplying these scores gives us a risk score of 12. This indicates a notable concern that requires investigation and resolution. To verify the issue, the developer can analyze logs from instances where the rounding error occurred. These logs should show the input quantity before scaling, the calculated output quantity after rounding, and any relevant system parameters. After applying a fix to ensure proper rounding up, subsequent log analysis should demonstrate consistent output quantities matching the scaled input values.

A reviewer might miss a boundary case where the scaling factor is extremely large (e.g., multiplying the recipe by 100). In such cases, the system's internal representation of ingredient quantities might overflow, leading to unexpected rounding behavior. This scenario highlights the importance of testing for edge cases and ensuring that the software handles extreme values gracefully.

## 3) P0/P1/P2 question rules

> **1.4.3 · Maya Chen · Product brief**
>
> Define what makes a question blocking (P0) vs non-blocking (P1/P2) and how assumptions are recorded.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before starting any work on a new feature, you must identify all questions that need answers to proceed. These questions are categorized as P0, P1, or P2 based on their impact on the project's success.

P0 questions are blocking. Answering them is absolutely essential before any development can begin. If a P0 question remains unanswered, work on the feature must stop until it is resolved. Examples of P0 questions include — "Does our system support high contrast view mode?" or "What happens if two users access the shared tablet simultaneously?".

P1 questions are important but not blocking. Answering them helps with development but does not prevent it from proceeding. Examples include — "How many users will typically share a tablet?" or "What is the expected refresh rate for the high contrast view?". P2 questions are informational and helpful to have answered, but their absence does not halt progress. Examples include — "What color scheme should be used for the high contrast view?" or "What font size is most readable in high contrast mode?".

All assumptions made during development must be explicitly recorded in a private GitHub issue associated with the feature. This ensures transparency and allows for discussion and validation of assumptions. For example, if the team assumes that users will primarily share tablets for collaborative tasks, this assumption should be clearly stated in the relevant GitHub issue.

Let's consider our hypothetical case — a user chooses a high contrast view and returns on a shared tablet. A P0 question would be "Does our system support switching between different display modes?". If evidence shows that the system does not currently support this, development must halt until a solution is implemented. A P1 question could be "How should we handle concurrent access to the high contrast view settings?". This question is important but doesn't prevent development from continuing.

If evidence for an assumption is missing, it needs to be addressed immediately. For example, if the team assumes that users will primarily share tablets for collaborative tasks but lacks data to support this claim, further research or user testing should be conducted to gather evidence. A colleague can inspect the relevant GitHub issue to see all identified questions, their categorization (P0/P1/P2), and any recorded assumptions along with supporting evidence.

A user reports that after selecting high contrast view mode on a shared tablet, other users cannot access the interface. Investigating further reveals that the application crashes when multiple users attempt to interact simultaneously with the tablet. The symptom is clear — concurrent user interaction is disrupted after enabling high contrast mode. Examining the codebase reveals no explicit handling of concurrent access within the display mode switching logic. This suggests a P0 question — "Does our system support concurrent user interactions while changing display modes?" Evidence supporting this question is lacking, as the existing code does not demonstrate any mechanisms for managing simultaneous user actions during display mode transitions.

To recover from this defect, a new feature branch is created to address the concurrency issue. A P1 question arises — "What mechanism should be used to handle concurrent access requests while changing display modes?". Possible solutions include implementing a locking mechanism or utilizing a queue to process requests sequentially. After researching and evaluating these options, a solution involving a mutex lock is chosen for its simplicity and effectiveness. The updated code includes explicit locking around the display mode switching logic, ensuring that only one user can modify the display mode at any given time. Evidence of this recovery includes updated code with implemented mutex locks, unit tests demonstrating successful handling of concurrent access requests, and documentation outlining the new concurrency management strategy.

A boundary case a reviewer might miss is the scenario where multiple users attempt to switch back to the default display mode simultaneously after using high contrast view. The reviewer should ensure that the locking mechanism handles this situation gracefully, preventing potential deadlocks or race conditions. This requires verifying that the mutex lock is released promptly after each successful display mode transition and that the code correctly manages concurrent requests for reverting to the default mode.

## 4) Question writing style

> **1.4.4 · Maya Chen · Product brief**
>
> Questions must be specific, answerable, and tied to an artifact/feature (avoid “what do you want?”).
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When drafting a question about a feature, clearly link it to the specific artifact or code it concerns. Instead of asking "What do you want?", frame your question as "How should the 'Save Trail' button handle user input when a draft trail is saved?" This specificity ensures everyone understands the context and avoids ambiguity.

Before writing a question, review the existing documentation, including the original brief, design specifications, and any relevant code. Identify potential gaps in understanding or areas where assumptions need clarification. For example, if drafting a question about the user interface for saving a trail draft, ensure you understand the current UI guidelines and any specific requirements for this feature.

Once you have a clear understanding of the context, formulate your question using precise language. Avoid vague terms like "improve" or "optimize." Instead, use concrete verbs and nouns to describe the desired outcome. For example, instead of asking "How can we make the trail saving process more efficient?", ask "What steps are required to display a success message after a trail draft is saved?".

Let's consider a hypothetical scenario — A trail guide saves a route as a draft, and a colleague requests a preview. The question could be — "Does the 'Preview Draft Trail' button currently display the correct map data for a saved draft?" This question is specific to the feature (previewing drafts), ties directly to an artifact (the 'Preview Draft Trail' button), and can be answered with a simple yes or no.

If evidence is missing, clearly state this in your question. For example — "The current documentation does not specify the format for storing trail data. What is the preferred format for saving trail drafts?" This prompts further investigation and ensures all stakeholders are aware of the knowledge gap.

A colleague reviewing a question can verify its quality by checking if it meets the criteria outlined above — specificity, answerability, and artifact linkage. They can also assess whether the evidence provided adequately supports the question and, if not, suggest appropriate actions to gather the missing information. In our example scenario, they could check the code related to the 'Preview Draft Trail' button and the documentation on trail data storage formats.

A user reports that the 'Share Trail' button doesn't function correctly when sharing a draft trail. They receive an error message stating "Trail not saved." Before investigation, the evidence is limited to the user report and the error message itself. The question should be specific to this issue and avoid general inquiries about sharing functionality. A well-written question could be — "Does the 'Share Trail' button currently attempt to share a trail draft even if it hasn't been officially saved? If so, what is the intended behavior in this scenario?"

After reviewing the code related to the 'Share Trail' button and the trail saving process, it becomes clear that the button attempts to share the draft without checking its status. The evidence now reveals a defect — the code lacks a check for whether the trail has been saved before attempting to share it. This explains the error message as the system tries to share an unsaved resource. A revised question reflecting this finding could be — "What is the logic behind the 'Share Trail' button's behavior when sharing a draft trail? Does it currently verify if the trail has been saved before initiating the sharing process?"

A reviewer might miss the boundary case where a user edits a shared trail and then attempts to share again. A well-written question addressing this scenario could be — "Does the 'Share Trail' button differentiate between sharing an initial draft and sharing an edited version of a previously shared trail? If so, how does it handle the sharing process in each case?" This ensures that the investigation covers all possible use cases and identifies potential issues beyond the initial defect.

## 5) Assumptions format

> **1.4.5 · Maya Chen · Product brief**
>
> Define an assumptions format with: assumption, why, risk if wrong, how to validate, expiry/when to revisit.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define an assumptions format for each project phase. Each entry needs — assumption statement, reason for the assumption, risk if wrong, how to validate, and expiry/revisit date. This forces us to be explicit about unknowns and prevents guessing.

The format helps answer "Why did we do that?" and "What happens if it's wrong?". A clear rationale makes decisions more transparent and accountable. Knowing potential risks allows for proactive mitigation strategies. Validation methods should be concrete and achievable, not vague. Expiry dates ensure assumptions are reviewed regularly as the project evolves.

For example, assume a research team archives a collection of digital artifacts and later needs to restore a specific item. A relevant assumption could be — "The archive software preserves file metadata accurately." The reason is that accurate metadata is crucial for locating the desired item. If this assumption is wrong, restoring the correct item becomes difficult or impossible, potentially leading to data loss. To validate it, review a sample of archived files and compare their metadata with originals. Set an expiry date for this validation after six months or when significant changes are made to the archive system.

If the validation reveals inconsistencies in metadata, immediately investigate the root cause. This could involve contacting the software vendor, reviewing archive logs, or testing different restoration methods. If the issue cannot be resolved, consider alternative data sources or accept potential limitations in restoring the specific item.

Document all assumptions using the defined format and link them to relevant GitHub issues. This ensures traceability and allows for collaborative review and discussion. Colleagues can inspect these documents to understand the project's underlying rationale and potential risks. This transparency fosters better decision-making and reduces the likelihood of surprises during development.

Remember, this format is a tool for clarity and communication. It encourages us to be explicit about our knowledge gaps and develop strategies to address them proactively. By making assumptions visible and actionable, we create a more robust and reliable development process.

Let's say our research team encounters an issue while restoring a digital artifact from the archive — the restored file appears corrupted, displaying gibberish instead of its original content. The team suspects the archiving software might have failed to properly handle certain character encodings during the initial save process. A relevant assumption in this scenario would be — "The archive software correctly handles all supported character encodings."

To validate this assumption, they could test the software by archiving files containing a variety of characters from different encoding schemes (e.g., UTF-8, ASCII, Latin-1). After restoring these files, they'd compare the restored content with the originals to ensure accurate representation. If inconsistencies are found, it suggests the archive software might not handle all encodings correctly, risking data corruption during restoration.

A boundary case a reviewer might miss is testing for edge cases like extremely long filenames or unusual character combinations. The assumption validation should encompass these scenarios to ensure robust handling of diverse file types and potential encoding complexities. The evidence before recovery would be the corrupted file content and logs from the restoration process, potentially showing errors related to character decoding. After recovery, they'd compare the restored file with a known good copy, verifying that all characters are displayed correctly. This comparison provides concrete evidence of whether the assumption was valid or not.

## 6) Ambiguity inventory

> **1.4.6 · Maya Chen · Product brief**
>
> Systematically scan the seed/spec for ambiguous terms (“fast”, “secure”, “simple”) and ask clarifying questions.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Maya, the product manager, starts by reviewing the conference organizer's brief — "Export a schedule for an accessible mobile view." This seemingly straightforward request hides potential ambiguities that could lead to misunderstandings and costly rework later in the development process. Maya needs to conduct an ambiguity inventory to identify these unknowns.

The input for this process is the original project brief, which outlines the high-level requirements. The prerequisite is a shared understanding of basic software engineering terminology and principles. Maya begins by systematically scanning the brief for potentially ambiguous terms like "accessible," "mobile view," and "export." These terms are open to interpretation and require further clarification.

For each ambiguous term, Maya formulates a specific question that seeks to define its meaning in the context of this project. For example, regarding "accessible," she might ask — "What accessibility standards should the schedule adhere to?" or "Are there any specific requirements for users with visual or auditory impairments?" These questions are then documented as GitHub issues, tagged appropriately, and assigned to the relevant stakeholders for review and resolution.

Let's consider the term "mobile view." Maya asks — "What screen sizes and orientations should the schedule be optimized for?" The CTO, after reviewing the question and considering factors like target audience demographics and industry best practices, might respond with specific screen size ranges and orientation preferences. This response, documented as a comment on the GitHub issue, provides clarity and eliminates ambiguity.

A plausible failure scenario arises when Maya's initial questions fail to elicit satisfactory answers. For instance, if the CTO remains vague about accessibility standards, Maya needs to escalate the issue by seeking input from UX designers or accessibility experts. She might propose a list of potential standards for review and discussion, ensuring that all stakeholders contribute to defining clear expectations.

A colleague reviewing Maya's work can inspect the documented GitHub issues and their associated comments. This provides a transparent record of the ambiguity inventory process, including the identified ambiguities, formulated questions, stakeholder responses, and any subsequent discussions or decisions made to resolve uncertainties. This meticulous documentation ensures that all unknowns are explicitly addressed, prioritized, and answerable, paving the way for a successful project outcome.

Consider the term "export." Maya's initial question is — "What format(s) should the schedule be exported in?" The CTO responds with "PDF" but doesn't specify any additional formats. During development, the engineer discovers that users also require a CSV export for data analysis. This discrepancy between expectations and implementation leads to a defect — the software lacks the functionality to export the schedule in CSV format.

The evidence before recovery is a user complaint about the missing CSV export option, documented as a GitHub issue. The code review reveals no provision for CSV generation. After recovery, Maya revisits the ambiguity inventory, raising a new question — "Are there any other required export formats besides PDF?" The CTO clarifies that CSV is indeed necessary. This updated information is reflected in the project documentation and guides the engineer to implement the missing functionality.

A boundary case a reviewer might miss is the potential need for exporting the schedule in different languages. While the initial brief doesn't explicitly mention language support, the conference organizers later request this feature. This highlights the importance of anticipating potential future needs during the ambiguity inventory process and ensuring that questions address not just current requirements but also plausible future expansions or modifications to the project scope.

## 7) External dependency discovery

> **1.4.7 · Maya Chen · Product brief**
>
> Identify external APIs/services/tools and whether access/keys are required.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Identify all external APIs, services, or tools your project uses. List each one clearly with its purpose in the project. This includes anything from a database to a third-party library to an online analytics platform.

Assume you are building a website that displays weather forecasts. You might need an API to fetch weather data, a service for image hosting, and a tool for sending email notifications. List each of these with their purpose — "WeatherAPI - fetches current weather conditions", "ImageStorageService - hosts images of weather icons", "EmailNotifier - sends alerts about severe weather warnings".

For each identified dependency, determine if it requires access keys or authentication tokens. This information is often found in the dependency's documentation or on its website. If access is required, note the type of key (API key, OAuth token, etc.) and where to obtain it.

Let's continue with our weather website example. The WeatherAPI likely requires an API key for authentication. You'll need to register for a developer account on their platform and obtain a unique API key. Note this information clearly — "WeatherAPI - requires API key obtained from [website]".

Document your findings in a dedicated GitHub issue. This issue should be titled "External Dependency Discovery" and include all the listed dependencies with their purposes and authentication requirements. This makes it easy for others to understand what your project relies on and how to set it up correctly.

If you cannot find information about access requirements, contact the dependency's support team or search their online community forums. If the information is still unavailable after reasonable effort, raise a new GitHub issue detailing the missing information and its potential impact on development.

Imagine your project uses a third-party library called "DataProcessor" to analyze user input. During testing, you notice that the library is consistently returning incorrect results. Users report seeing nonsensical data summaries, leading to confusion and frustration.

Upon investigation, you discover that the "DataProcessor" documentation mentions an optional configuration setting for specifying the input data format. However, this setting was not documented in your project's internal documentation or code comments. You realize that the library defaults to a format incompatible with your project's data structure, causing the analysis errors.

You update the project's GitHub issue describing "DataProcessor" to include the missing configuration setting and its impact on data analysis. You also add a note about the discrepancy between the library documentation and your internal documentation, highlighting the need for improved communication and knowledge sharing. The updated issue now clearly states — "DataProcessor - requires configuration setting 'inputFormat' to be set to [correct format] for accurate analysis". This change ensures that future developers are aware of this crucial detail and can avoid similar issues. A reviewer might miss the boundary case where a future update to "DataProcessor" changes its default format, rendering your current solution obsolete.

## 8) Data risk

> **1.4.8 · Maya Chen · Product brief**
>
> Identify data correctness and integrity risks (loss, duplication, corruption) and mitigation approaches.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Identify all data your software system uses. List each data element by name and describe its purpose. This includes input from users, data read from external sources, and any data the system generates or stores.

For every data element, assess the risk of loss, duplication, or corruption. Consider factors like data sensitivity, frequency of use, impact of loss, and potential vulnerabilities in storage, transmission, or processing. Use a simple rating system (Low, Medium, High) for each risk category. Document your assessment alongside each data element.

If a risk is rated as Medium or High, develop a mitigation strategy. This could involve using secure storage mechanisms, implementing data backups and recovery procedures, enforcing access controls, or employing data validation techniques during input and processing. Document the chosen mitigation strategy for each high-risk data element.

Assume your software needs to store user names and email addresses. A user name is considered Low risk for loss as it can be recreated, but High risk for duplication due to potential conflicts. Email addresses are Medium risk for loss and corruption because they are crucial for communication and verification.

For the user name risk, implement a unique identifier system and enforce uniqueness checks during registration. For email addresses, use secure storage mechanisms like encryption and implement data validation rules to ensure correct format. Document these strategies alongside the respective data elements.

If a database backup fails, verify the failure by checking logs and reviewing backup status reports. If evidence of failure is missing, contact the system administrator for further investigation. Recover the lost data by restoring from the last successful backup. Verify the restored data's integrity by comparing it against known good copies or running data validation checks. Document the recovery process and any discrepancies found.

Imagine your software processes financial transactions involving user account balances. During testing, you notice that some users report incorrect balance amounts displayed on their accounts. After investigating further, you discover that certain transactions are not being properly recorded in the database. Examining the transaction log reveals duplicate entries for some transactions, while others are missing entirely. This indicates a data corruption issue within the system's core processing logic.

Before recovery, the evidence points to a bug in the code responsible for updating account balances. The transaction log shows inconsistencies and discrepancies in recorded amounts. Furthermore, user accounts display incorrect balances, confirming the impact of the data corruption. Once the faulty code is identified and corrected, you re-run the affected transactions. After recovery, the transaction log now reflects accurate and complete records. User accounts display the correct balance amounts, validating the successful resolution of the issue.

A potential boundary case a reviewer might miss involves transactions with very large or very small values. The system's data handling logic might not be robust enough to correctly process these extreme values, leading to unexpected errors or corruption. Therefore, it is crucial to test the system's behavior with both edge cases and realistic transaction amounts to ensure comprehensive data integrity.

## 9) Privacy risk

> **1.4.9 · Maya Chen · Product brief**
>
> Identify what data is sensitive and how to avoid accidental exposure.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before making any change to the software, identify all data that could be considered sensitive. This includes personal information like names, email addresses, phone numbers, and meeting details. Treat this information as confidential and consider its potential impact if exposed accidentally.

To understand the scope of potential privacy risks, review the event planner’s functionality. Assume the system stores user profiles with contact information and schedules events with attendee lists. Analyze how these features interact and identify any points where sensitive data might be inadvertently revealed. For example, a simple change to display meeting times across different time zones could expose attendees' locations if not handled carefully.

When modifying code related to sensitive data, always follow the principle of least privilege. Only grant access to the minimum amount of information required for each task. Review existing code and ensure that data handling practices adhere to privacy regulations like GDPR or CCPA. If unsure about a specific implementation, consult with the CTO for guidance.

Consider the hypothetical scenario where an event planner needs to display meeting times in different time zones. The input is a meeting time in UTC and a list of attendees' locations. The expected outcome is a display showing the meeting time in each attendee's local timezone without revealing their location information if they haven't explicitly shared it.

A potential failure could occur if the system inadvertently reveals an attendee's location based on their timezone. For example, displaying "Meeting at 10:00 AM EST for attendees in New York" might reveal that a user is located in New York. To recover from this, ensure that time zones are handled independently of location information. Display only the meeting time in each attendee’s local timezone without referencing their location.

A colleague can verify these claims by inspecting the code related to time zone handling and location display. Look for instances where location data is used to calculate or display time zones. Ensure that sensitive information is masked or anonymized before being displayed, and that access to user location data is restricted to necessary functions. If evidence of potential privacy risks is missing, raise a GitHub issue with the CTO for further investigation and resolution.

Imagine a feature allowing users to invite others to events via email. The system automatically populates the invitation with the event details and attendee names from the organizer's contact list. However, during testing, it's discovered that the system also includes the email addresses of all attendees in the "To" field, even if they haven't explicitly consented to sharing their information. This violates privacy as it exposes sensitive data without user permission.

Before recovery, evidence reveals that the code responsible for generating invitations directly accesses the contact list and appends all attendee email addresses to the "To" field. There is no mechanism for users to opt-out of having their email address included in invitations or for organizers to specify which attendees' information should be shared. This creates a vulnerability where personal data can be inadvertently disclosed.

After addressing the issue, the code now prompts users for consent before including attendee email addresses in invitations. The "To" field only includes the organizer's email and those who have explicitly consented to sharing their address. The evidence now shows clear user controls and a mechanism for opting out of data sharing. A reviewer might miss the boundary case where an organizer tries to invite someone outside their existing contact list. Ensure that even in this scenario, consent is obtained before including the external email address in the invitation.

## 10) Security risk

> **1.4.10 · Maya Chen · Product brief**
>
> Identify likely attack surfaces and what must be protected from day one.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

A field worker records a measurement when the device loses connectivity. This action could expose sensitive data if the device is vulnerable to attack while offline. Maya must identify likely attack surfaces and what must be protected from day one.

The input is a description of the device's functionality, including how it handles data transmission and storage. Prerequisites include a clear understanding of potential threats, such as unauthorized access to stored data or manipulation of transmitted measurements. Maya should consult with security experts to identify relevant attack vectors and vulnerabilities specific to the device's hardware and software architecture.

First, Maya must define the scope of the security risk assessment. This includes identifying all potential attack surfaces, such as network interfaces, storage devices, and user interfaces. Next, she needs to determine what data is sensitive and requires protection. This could include measurement values, user credentials, or device configuration settings.

For example, consider a scenario where the field worker's device stores measurements locally before transmitting them when connectivity is restored. Maya would need to assess the risk of an attacker gaining access to these stored measurements while the device is offline. She might identify vulnerabilities in the local storage mechanism or potential for unauthorized code execution on the device.

A plausible failure could occur if the device lacks adequate security measures to prevent unauthorized access to stored data. An attacker could exploit a known vulnerability to gain access to sensitive information, potentially compromising measurement integrity or revealing confidential user data.

To recover from this failure, Maya would need to implement appropriate security controls, such as encryption of stored data, secure boot procedures, and intrusion detection systems. She would also need to patch any identified vulnerabilities and conduct regular security audits to ensure the effectiveness of implemented measures. Evidence can be tracked in private GitHub issues and reviewed pull requests, documenting the identified risks, proposed mitigation strategies, and implemented security controls.

Consider a scenario where the field worker's device transmits measurement data over a cellular network. An attacker could potentially intercept this data while it is in transit. Maya would need to assess the risk of eavesdropping on the communication channel and identify appropriate security measures to protect sensitive information during transmission.

For example, if the device transmits measurement data in plain text, an attacker could easily intercept and read the information. This could lead to compromised measurement integrity or unauthorized access to confidential user data. Evidence before recovery might include network traffic analysis showing unencrypted data being transmitted. After implementing Transport Layer Security (TLS) for secure communication, the evidence would show encrypted data packets being exchanged between the device and the server.

A boundary case a reviewer might miss is the potential for insecure configuration of TLS on the device. While TLS encryption protects the data in transit, if the device uses weak cipher suites or outdated security protocols, an attacker could still potentially exploit vulnerabilities to decrypt the communication. The reviewer should verify that the device utilizes strong cryptographic algorithms and up-to-date security protocols to ensure robust protection against a wide range of potential threats. Evidence of this would be found in the device's configuration files and logs, demonstrating the use of approved cipher suites and protocol versions.

## 11) Performance risk

> **1.4.11 · Maya Chen · Product brief**
>
> Identify performance hotspots implied by the spec (large datasets, heavy queries, client rendering).
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Identify performance hotspots implied by the product specification. This means finding parts of the system that will likely be slow if not carefully designed and implemented. The product manager is responsible for this task.

The input to this process is the product specification document. It should outline what the software does, how it works, and any specific requirements related to performance. Prerequisites include a clear understanding of the target user base and their expected usage patterns. For example, if the system handles large datasets or complex queries, these areas will need special attention.

Start by reviewing the product specification for mentions of "large datasets," "real-time updates," "complex calculations," or similar phrases. These indicate potential performance hotspots. Next, analyze user stories and use cases to understand how users interact with the system. Identify actions that involve significant data processing or computations. For instance, a user story describing searching through a vast library database highlights a potential performance bottleneck.

Consider this example — A product specification mentions "searching millions of product records" as a core feature. This implies a potential performance hotspot related to database queries. The expected outcome is a list of identified performance hotspots with brief descriptions and justifications based on the product specification.

A plausible failure scenario occurs when the product manager overlooks a critical performance bottleneck due to incomplete information in the specification or insufficient analysis of user stories. To recover, the product manager should clarify any ambiguities with stakeholders and conduct further research into potential performance issues. They might consult with developers or subject matter experts for insights.

Evidence that a colleague can inspect includes the updated product specification document highlighting identified performance hotspots, notes from stakeholder discussions, and any relevant research findings documented in a private GitHub issue. This ensures transparency and allows for review and feedback from other team members.

Consider this scenario — The product specification calls for displaying a list of user profiles on a webpage. This seemingly simple task could introduce performance risks if not handled carefully. During development, the team implements a feature that fetches all user profile data from the database when the "View Profiles" button is clicked. Initially, the system appears to function correctly, displaying the profiles without noticeable delays for small datasets (less than 100 users). However, as the number of registered users grows beyond 500, the page load time increases significantly, resulting in a frustrating user experience.

The defect symptoms are slow page loading times when viewing user profiles, particularly with larger user databases. Evidence before recovery might include performance monitoring logs showing increased database query times and resource consumption during profile retrieval. User feedback reports could mention noticeable delays in displaying the profile list. After implementing the fix, the logs would demonstrate reduced database query times and improved system responsiveness. User feedback should reflect a faster and more responsive experience when viewing profiles.

A reviewer might miss a boundary case where the user profile page displays a large number of images or media files associated with each user. This could lead to additional performance bottlenecks due to image loading and processing, even after optimizing database queries. The reviewer should consider potential secondary effects like media rendering and ensure that the solution addresses these edge cases as well.

## 12) Operational risk

> **1.4.12 · Maya Chen · Product brief**
>
> Identify what can go wrong in production (downtime, misconfig, backfills) and what to log/monitor.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Log all product imports to track changes. Monitor the import process for errors and duplicates. If a duplicate code is detected during import, log it with details like timestamp, imported file name, and duplicate product codes involved. The catalog editor should be notified about the duplicate entry.

The input for this process is a list of products containing potentially duplicate codes. Prerequisites include a working import system, a logging mechanism to record import events, and a notification system for the catalog editor. These components are assumed to be functional based on prior testing and deployment procedures. The CTO has approved the architecture for the import system and its integration with the existing database.

When a duplicate product code is detected during import, the system should log the event with relevant details. This includes the timestamp of the detection, the name of the imported file, and both the original and duplicate product codes. After logging the event, the system should notify the catalog editor via their preferred communication channel (e.g., email, in-app notification).

Consider a scenario where the import list contains two entries for a product with code "ABC123". During processing, the system detects this duplication and logs an event with details like "Import file — products_update.csv, Timestamp — 2023-10-26 14:35:12, Duplicate codes found — ABC123". The catalog editor receives a notification informing them about the duplicate entry in the "products_update.csv" file.

A potential failure scenario involves the system failing to log the duplicate product code event. This could occur due to a software bug or a database connectivity issue. In such a case, the system should attempt to retry logging the event multiple times. If retries fail, an alert should be sent to the designated technical support team for investigation and resolution.

A colleague reviewing this process can inspect the logs to verify the successful recording of duplicate product code events during imports. They can search for specific timestamps or file names to identify relevant entries. The presence of detailed information about the detected duplicates confirms the system's ability to log these events effectively.

Imagine the import system misconfigures a field mapping during a product import. This leads to incorrect pricing data being stored for a subset of products. Customers attempting to purchase these affected items encounter inaccurate prices displayed on the website. The catalog editor receives numerous customer complaints about inconsistent pricing information. Logs reveal that during the import process, a specific field labeled "Price" was incorrectly mapped to a field named "Discount," resulting in discounts being applied as prices.

Before recovery, the logs would show multiple entries indicating successful product imports but also contain records of price discrepancies between the imported data and the displayed prices on the website. The database schema could be inspected to confirm that the "Price" and "Discount" fields were indeed mismapped during the import process. Additionally, customer support tickets and online forum discussions could provide evidence of customers experiencing inaccurate pricing information. After recovery, the logs would reflect successful re-mapping of the "Price" and "Discount" fields, ensuring accurate price data is reflected in the database and displayed on the website. The database schema should now correctly reflect the association between the "Price" field and product pricing.

A boundary case a reviewer might miss involves situations where the imported data itself contains inconsistencies or errors. For example, the imported list could have duplicate product codes with different prices, leading to ambiguity during the mapping process. This scenario requires additional checks within the import system to identify and handle such inconsistencies before updating the database. The logs should record any detected discrepancies in the imported data, allowing for manual intervention or further investigation as needed.

## 13) UX risk

> **1.4.13 · Maya Chen · Product brief**
>
> Identify confusing flows and potential user errors that would cause abandonment or support load.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Maya, the product manager, must identify confusing user flows and potential errors that could cause users to abandon the application or require support. This process helps prevent costly issues after launch by proactively addressing usability problems.

To start, Maya needs a clear understanding of the application's core functionalities and user journeys. She should review existing wireframes, user stories, and any previous usability testing reports. This provides context for identifying potential pain points.

Maya should then walk through each user flow, mentally simulating the experience from a user's perspective. For example, she might consider the process of creating an account, completing a purchase, or navigating to specific content. During this walkthrough, Maya should note any steps that seem unclear, complex, or prone to error.

Let's say Maya identifies a potential issue during the checkout flow. A user needs to select shipping options before proceeding to payment. However, the wording "Shipping Options" might be confusing if users expect a clear distinction between shipping and payment details. Maya should document this as a UX risk — unclear labeling could lead to user confusion and abandonment of the checkout process.

To verify this risk, Maya can conduct user testing with a small group of participants. She would present them with the checkout flow and observe their behavior, asking questions about their understanding of each step. If users consistently express confusion about "Shipping Options," it validates the identified risk. If evidence is missing, Maya should plan further user research to gather data.

The CTO ultimately decides on mitigation strategies for identified risks. Based on user testing results, Maya could recommend revising the label to "Select Shipping Method" or adding a brief explanation of shipping options before the selection step. These changes aim to improve clarity and reduce the likelihood of user errors during checkout. All plans, documentation, code reviews, and evidence are tracked in private GitHub issues and reviewed pull requests.

Consider a feature where users can upload images to accompany their posts. During user testing, Maya observes that some participants struggle to understand the image size limitations. They upload large files, only to receive an error message later in the process. Upon further investigation, Maya discovers that the initial file upload interface lacks clear visual cues or textual information about the maximum allowed file size.

The defect symptoms are users uploading images exceeding the limit, encountering errors during processing, and potentially becoming frustrated with the system. Before recovery, evidence might include user feedback reports mentioning confusion about image size restrictions, error logs showing failed uploads due to file size violations, and analytics data indicating a high rate of abandoned posts after image upload attempts. After implementing a solution, Maya could add a prominent visual indicator (e.g., a progress bar) that displays the uploaded file's size in relation to the limit, along with clear textual instructions about acceptable file sizes.

Evidence after recovery would show a decrease in error logs related to file size violations, fewer user complaints about image size limitations, and improved analytics data reflecting a lower abandonment rate for posts involving image uploads. A reviewer might miss the boundary case where users attempt to upload multiple images simultaneously. While the system handles individual image sizes correctly, it might fail to enforce overall upload limits when dealing with batches of files. This scenario highlights the need for comprehensive testing that considers various user interactions and potential edge cases beyond single-file uploads.

## 14) Compatibility risk

> **1.4.14 · Maya Chen · Product brief**
>
> Identify constraints from browsers/OS/devices and how to test them.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Operational Instruction — Before writing any code, identify potential compatibility risks for your feature.

Compatibility risk means your software might not work as expected on all target browsers, operating systems, and devices. This can lead to user frustration and a negative reputation. It's crucial to understand these limitations early in the development process to avoid costly rework later.

Your first step is to define the scope of your feature. What specific functionality are you adding? Which browsers, operating systems, and devices will users access it on? Make a list of all potential constraints based on this information. For example, if your feature involves complex animations, older browsers might not support them correctly. If your feature relies on geolocation data, some devices might have restricted access to this information.

Next, research each constraint thoroughly. Consult browser documentation, operating system specifications, and device limitations. Look for known issues or compatibility warnings related to your feature's functionality. This research phase helps you understand the potential impact of each constraint and prioritize them based on their severity.

Consider a hypothetical scenario — a user chooses a high contrast view on a shared tablet and returns to your application. The application might need to adjust its color scheme, font sizes, or layout to ensure readability in this mode. This requires testing on devices with high contrast settings enabled.

If evidence is missing for a particular constraint, treat it as a potential risk. Document the uncertainty and outline steps to gather more information. For example, if you're unsure about the compatibility of your feature with a specific operating system version, reach out to developers who have experience with that platform or explore online forums for user reports.

To verify each claim, create test cases that specifically target identified constraints. For our high contrast example, write a test case that simulates a user switching to high contrast mode on a tablet and verifies that the application's UI adapts accordingly. The test should clearly define expected outcomes for different elements like text color, background color, and button styles.

A plausible failure could be that the application fails to adjust its layout correctly when switching to high contrast mode, leading to overlapping elements or truncated text. To recover from this, review the code responsible for handling high contrast settings and identify any logic errors or missing adjustments. Retest the application after fixing the issue and ensure it functions as expected in both standard and high contrast modes.

All test cases, evidence gathered, and documentation of failures and recoveries should be tracked in dedicated GitHub issues and pull requests. This allows for transparency, collaboration, and traceability throughout the development process.

## 15) Delivery risk

> **1.4.15 · Maya Chen · Product brief**
>
> Identify pipeline/release risks (missing CI, complex deploy) and mitigation.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Identify all potential risks to the delivery of new features and updates to production. This includes any issues with your continuous integration (CI) pipeline, complex deployment procedures, or dependencies on external systems. Document each risk in a separate GitHub issue, clearly stating its potential impact and likelihood of occurrence.

For each identified risk, propose at least two mitigation strategies. These could involve simplifying the deployment process, improving CI/CD automation, or addressing any known vulnerabilities in your infrastructure. Discuss these strategies with the development team and prioritize them based on their effectiveness and feasibility. Ensure that all proposed mitigations are documented in the corresponding GitHub issue.

Once you have identified and prioritized risks, create a plan to implement the chosen mitigation strategies. This plan should outline the specific steps required, the responsible parties, and the expected timeline for completion. Regularly update this plan as needed, reflecting any changes in scope or priority. All plans are tracked in private GitHub issues.

Consider this example — A trail guide wants to publish a new route draft. The product manager identifies a risk — the complex deployment process might cause delays. Two mitigation strategies are proposed — simplifying the deployment script and implementing automated testing for the new route. The team prioritizes simplifying the script due to its higher impact and lower complexity. This is documented in a GitHub issue titled "Delivery Risk — Complex Route Deployment".

If evidence suggests that a mitigation strategy is ineffective, immediately escalate the issue to the CTO. This could involve providing detailed logs, test results, or other relevant data to support your claim. The CTO will then make a decision on how to proceed, which may include revising the mitigation strategy, allocating additional resources, or adjusting the project timeline.

A colleague reviewing this GitHub issue can inspect the documented risk, proposed mitigations, chosen strategy, and its implementation plan. They can also examine any relevant logs, test results, or other evidence provided to support the claims made in the issue. This transparency allows for collaborative problem-solving and ensures that all stakeholders are informed about potential delivery risks and their mitigation efforts.

Imagine a scenario where a new feature is deployed, but users report that certain search queries are returning irrelevant results. Further investigation reveals that the deployment process inadvertently overwrote a critical configuration file responsible for indexing specific document types. This resulted in a subset of documents being excluded from search results, leading to the observed defect.

Before recovery, the evidence points to a corrupted configuration file with incorrect settings. Log files show an error message indicating a failed attempt to update the file during deployment. The automated testing suite also failed to detect this issue, highlighting a gap in test coverage for critical configuration files. After resolving the issue by restoring the correct configuration file and verifying its functionality through manual testing, the search queries returned accurate results, confirming successful recovery.

A reviewer might miss the boundary case where a similar configuration file is updated correctly but contains unintended changes due to human error. This could lead to subtle performance degradation or unexpected behavior that may not be immediately apparent. Therefore, it's crucial to review all relevant logs and configurations before and after deployment, paying close attention to any discrepancies or anomalies that might indicate hidden issues.

## 16) Recovery strategies

> **1.4.16 · Maya Chen · Product brief**
>
> Define what “recovery” means: retries, rollbacks, backups, migrations, feature flags.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define "recovery" in your project context. Does it mean retrying failed operations? Rolling back to a previous state? Restoring data from backups? Migrating to a different system? Clearly list all possible recovery actions and their intended effects.

For each action, identify the triggers that initiate it. Is it a specific error code? A manual command? A scheduled event? Define the conditions under which each trigger is activated. Document these triggers in your private GitHub issue dedicated to this topic.

Next, outline the steps required for each recovery action. Be precise about the sequence of operations and any dependencies between them. For example, a rollback might involve stopping services, reverting database changes, and restarting services in a specific order. Detail each step clearly and concisely.

Consider this hypothetical case — A research team archives a collection of digital artifacts. Later, they need to restore a single item from the archive. Assume that the archival process involves creating backups at regular intervals and storing them securely offsite. The restoration process might involve retrieving the relevant backup, verifying its integrity, and then extracting the specific item from the backup file.

In this scenario, the recovery action would be "restore a digital artifact." The trigger could be a manual request from the research team. The steps involved might include — identifying the required backup, downloading it, verifying its checksum, extracting the desired artifact, and validating its integrity. Document each step in your private GitHub issue.

A possible failure scenario is that the required backup file is corrupted or missing. In this case, the recovery strategy would involve contacting the team responsible for managing the backups to investigate the issue and potentially recover the lost data from a previous backup. This highlights the importance of having robust backup procedures and communication channels.

Each step in your recovery plan should be verifiable. For instance, you could verify that a database rollback was successful by comparing the state of the database before and after the rollback. If evidence is missing, investigate the cause and document the findings. You can track all this information in your private GitHub issue dedicated to this topic.

Consider this scenario — A user reports that they are unable to create new accounts on your platform. The error message states "Database connection error." Examining the logs reveals repeated failures connecting to the database, indicating a potential connectivity issue. The team responsible for managing the database confirms there was a brief outage due to a power surge. This outage likely resulted in data corruption or inconsistencies, preventing successful account creation.

To recover from this situation, the team would initiate a rollback to the last known good state of the database. This involves restoring a backup taken before the outage occurred and then applying any necessary updates made after the backup. Before the rollback, the logs would show continuous connection errors and failed account creation attempts. After successfully rolling back the database, the logs should reflect successful connections and resumed account creation functionality. You can verify this by manually attempting to create new accounts and checking for successful confirmation emails.

A boundary case that a reviewer might miss is the impact of the outage on existing user data. While the rollback restores the database to a known good state, it doesn't necessarily guarantee that all user-generated content created during the outage period was properly saved or synchronized. This could result in lost data for some users, requiring further investigation and potentially manual restoration efforts. Reviewers should ensure that the recovery strategy addresses not only the immediate issue of connectivity but also potential downstream effects on user data integrity.

## 17) Risk-to-plan linkage

> **1.4.17 · Maya Chen · Product brief**
>
> Every high risk must map to a mitigation step in the plan and/or a spec requirement.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Every high-risk item identified in the risk assessment must have a direct link to a mitigation step within the project plan or a specific requirement documented in the software specification. This linkage ensures that potential problems are not just acknowledged but actively addressed throughout the development process.

The inputs for this process include the completed risk assessment document, which lists identified risks with their associated likelihood and impact scores, and the current project plan. The prerequisite is a clear understanding of the project scope and objectives as defined in the original brief. This ensures that mitigation strategies are aligned with the overall goals of the project.

To establish the risk-to-plan linkage, review each high-risk item identified in the risk assessment. For each risk, determine the most appropriate mitigation strategy. This could involve implementing specific coding practices, conducting thorough testing procedures, or incorporating additional design considerations. Once a suitable mitigation strategy is identified, document it as a concrete step within the project plan.

Consider a hypothetical case — A conference organizer wants to develop a mobile-friendly schedule export feature for their website. The risk assessment identifies "inaccurate data display on smaller screens" as a high-risk item due to its potential impact on user experience and event organization. The mitigation strategy could be to include responsive design principles in the development plan, ensuring that the schedule displays correctly across various screen sizes. This would be documented as a specific requirement within the software specification and reflected as a task in the project plan.

A plausible failure scenario could occur if the developer fails to implement the responsive design principles during coding. This could result in an inaccurate data display on smaller screens, jeopardizing user experience. To recover from this, the product manager should initiate a code review process to identify the issue and guide the developer in implementing the necessary corrections.

The evidence that a colleague can inspect includes the risk assessment document with its high-risk items and their corresponding mitigation strategies, the updated project plan reflecting the incorporated mitigation steps, and the software specification outlining the specific requirements for responsive design implementation. This transparent documentation trail allows for clear accountability and facilitates effective collaboration throughout the development process.

Consider another scenario — a mobile app designed for conference attendees. The risk assessment highlights "inconsistent data synchronization between the app and the server" as a high-risk item due to its potential impact on user trust and event information accuracy. The mitigation strategy involves implementing robust error handling mechanisms and regular synchronization checks within the codebase. This is documented in the software specification as a requirement for API calls and reflected as a task in the development plan, assigning it to developer A.

During testing, users report that their conference schedules are occasionally out of sync with the server data, displaying outdated information or missing events. The app logs indicate intermittent connection errors during synchronization attempts. Developer A investigates and discovers a bug where specific edge cases involving network interruptions were not handled correctly, leading to incomplete data updates. They implement a fix that includes more robust error handling for these boundary conditions, ensuring that even in case of partial network failures, the app attempts to synchronize as much data as possible and notifies the user about any inconsistencies.

After implementing the fix, subsequent testing reveals that synchronization errors are significantly reduced, with users consistently experiencing accurate and up-to-date conference schedules. The app logs now clearly indicate successful synchronization attempts even in cases of temporary network disruptions. A reviewer might miss the boundary case scenario involving specific types of network interruptions, as these are less common occurrences. They should focus on reviewing the code for comprehensive error handling across various network conditions to ensure robustness and user satisfaction.

## 18) “Stop conditions” design

> **1.4.18 · Maya Chen · Product brief**
>
> Define when the agent must stop and ask for help instead of guessing or thrashing.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When developing software, you must define clear stop conditions to prevent endless guessing and wasted effort. These conditions signal when the agent (developer) should halt work and seek guidance from a more experienced individual (e.g., senior developer or CTO). This ensures progress is guided and avoids potential pitfalls due to assumptions or incomplete information.

Before defining stop conditions, understand the project's context. You need access to the original brief outlining the project goals and scope. This document remains immutable throughout development, serving as a constant reference point. Additionally, familiarize yourself with the established workflow documented in the handbook. This includes understanding how tasks are initiated, reviewed, and approved within the private GitHub repository.

To define stop conditions for a specific task, start by identifying potential knowledge gaps or uncertainties. For example, consider a scenario where you need to integrate a third-party library into your project. A potential uncertainty could be the library's compatibility with your existing codebase. Define a clear stop condition based on this uncertainty, such as "If after two hours of testing, the integration fails due to compatibility issues, halt work and raise a GitHub issue for further guidance."

Let's illustrate this with a concrete example. Imagine you are tasked with implementing a feature that allows users to book study rooms in a library. Two developers might choose the same last available slot. This scenario presents a potential conflict. Define a stop condition like "If two or more developers attempt to reserve the same study room slot, halt work and raise a GitHub issue for resolution by the product manager."

Potential failures can arise when stop conditions are not clearly defined or adhered to. For instance, if a developer encounters an unexpected error during code implementation but continues working without raising a GitHub issue, they might end up spending significant time on a misguided path. To recover from such a situation, encourage developers to always err on the side of caution and raise a GitHub issue whenever they encounter roadblocks or uncertainties.

A colleague reviewing your work can inspect the GitHub issues raised by you during development. These issues should clearly articulate the encountered problem, the defined stop condition that triggered the halt, and the proposed solution or guidance sought from others. This provides a transparent record of decision-making and helps maintain project clarity.

Consider a scenario where you are tasked with implementing a feature that allows users to search for books within a library catalog. During development, you encounter an issue where certain search queries return unexpected results, displaying books that do not match the user's input. This discrepancy suggests a potential defect in the search algorithm or data indexing process. Define a stop condition like "If after two hours of debugging and testing, the search functionality consistently returns inaccurate results for a predefined set of test queries, halt work and raise a GitHub issue for review by the CTO."

Before raising the issue, document the specific search queries that produce incorrect results along with the expected and actual outputs. Include screenshots or logs capturing the defect symptoms. Additionally, outline the debugging steps taken to identify the potential source of the issue, including any relevant code snippets or configuration files examined. This evidence helps provide context for the CTO's review and facilitates a quicker resolution. Upon receiving guidance from the CTO, implement the suggested solution and retest the search functionality. Document the changes made and include screenshots or logs demonstrating the corrected behavior.

A boundary case that a reviewer might miss is the scenario where the search function handles special characters or accented letters incorrectly. Ensure your testing includes queries containing these characters to verify comprehensive functionality. Additionally, consider testing edge cases like extremely long queries or queries with unusual syntax to ensure robustness against unexpected inputs. This meticulous approach helps prevent overlooking potential issues and ensures a more reliable search experience for users.

## 19) Stage 2 gate readiness criteria (risk perspective)

> **1.4.19 · Maya Chen · Product brief**
>
> Define what risk questions must be answered before the user can approve and unlock implementation.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before starting Stage 2 implementation, Maya must gather and document answers to key risk questions. These questions focus on potential issues that could hinder the project's success. The goal is to make unknowns explicit, prioritized, and answerable before proceeding to development. This ensures a shared understanding of risks and mitigations among stakeholders.

Inputs for this process include the original project brief, existing documentation, and any preliminary research or analysis conducted by the team. Prerequisites include a clear understanding of the project scope, objectives, and constraints. Maya should also be familiar with common software engineering risks and best practices for risk management.

The first action is to identify potential risks based on the project's specific context. This can involve brainstorming sessions with the development team, reviewing similar projects, or conducting a risk assessment workshop. Next, prioritize these risks based on their likelihood of occurrence and potential impact. High-priority risks should be addressed first.

For each high-priority risk, Maya must formulate clear and answerable questions that seek to understand its nature, potential causes, and possible consequences. For example, if a risk is identified as "dependency conflicts," the question could be — "What are the specific dependencies required for this project, and how can we mitigate the risk of version conflicts?"

Consider a hypothetical case where the risk is "performance bottlenecks." Maya might ask — "What are the critical performance requirements for the system? How will we measure and monitor performance during development? What strategies can we implement to optimize performance and prevent bottlenecks?" The answers to these questions should be documented in a clear and concise manner, outlining potential mitigation strategies and responsible parties.

If evidence is missing for a particular risk, Maya must escalate the issue to the CTO for further investigation and decision-making. This could involve requesting additional information from stakeholders, conducting further research, or postponing Stage 2 implementation until the uncertainty is resolved.

A plausible failure scenario would be an incomplete risk assessment due to time constraints or insufficient stakeholder input. This could lead to unforeseen issues during development, requiring costly rework or delays. To recover from this, Maya should immediately communicate the situation to the CTO and propose a revised timeline that includes additional time for risk analysis and mitigation planning.

Colleagues can inspect the documented risk questions, answers, and mitigation strategies in the relevant GitHub issue. This provides transparency and allows for peer review and feedback on the identified risks and proposed solutions.

Let's say the Stage 2 implementation involves integrating a third-party API for user authentication. A potential risk is "API downtime impacting login functionality." Maya would ask — "What is the API's uptime SLA? What are our fallback mechanisms if the API becomes unavailable? How will we monitor API status and notify users of potential disruptions?" The answers should detail the API provider's guaranteed uptime, contingency plans like using a local database for temporary authentication, monitoring tools, and communication protocols.

If evidence suggests the API provider has a history of downtime exceeding their SLA or lacks robust fallback mechanisms, Maya would flag this as a high-priority risk requiring further investigation. She might request additional information from the API provider, explore alternative authentication solutions, or propose a phased rollout to minimize disruption if the API becomes unavailable. The CTO could then decide whether to proceed with Stage 2 implementation based on the assessed risk and proposed mitigation strategies.

A boundary case a reviewer might miss is the impact of API rate limits. While the API might have high uptime, exceeding its request limits could lead to authentication failures during peak usage periods. Maya should inquire about the API's rate limits, our expected usage patterns, and any strategies for handling rate limiting scenarios, such as caching user data or implementing a backoff mechanism. This ensures that the risk of API performance degradation is also considered during Stage 2 gate readiness assessment.

## 20) Risk register exit checklist

> **1.4.20 · Maya Chen · Product brief**
>
> Define minimum risk register completeness for proceeding to architecture.
>
> **human review** · Resolve blockers and assign an owner to each remaining assumption or risk.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before starting architecture work, the risk register must be complete and ready for review. This ensures all potential problems are identified and addressed early in the development process.

The input for this checklist is the current version of the risk register. Prerequisites include a clear understanding of the project scope and objectives defined in the original brief. The product manager (Maya) is responsible for ensuring the risk register meets the checklist criteria before proceeding to architecture.

The first step is to verify that all potential risks have been identified. This involves reviewing each item in the risk register and confirming it addresses a real possibility that could impact the project. For example, if the project involves international collaboration, a risk related to time zone differences should be listed. A second failure mode is not identifying a risk at all. The CTO can review the original brief and identify any missing risks based on their expertise.

Next, each identified risk must have a clear description of its potential impact on the project. This includes specifying the severity of the impact (e.g., minor, moderate, major) and the likelihood of the risk occurring. Consider the hypothetical case of a small event planner changing a meeting time across time zones. A risk could be "Meeting schedule conflicts due to time zone differences." The impact could be described as "Moderate" because it might cause confusion and scheduling issues but is unlikely to derail the entire project. The likelihood could be assessed as "Low" because the event planner is likely to communicate changes effectively.

Each risk should also have a proposed mitigation strategy. This outlines the steps that will be taken to prevent or minimize the impact of the risk if it occurs. For example, the time zone difference risk could be mitigated by using a scheduling tool that automatically accounts for different time zones and by holding meetings at times convenient for all participants.

If evidence is missing for any of these points, Maya must gather the necessary information. This might involve consulting with stakeholders, conducting further research, or revisiting the original brief. Once the risk register is complete and meets the checklist criteria, Maya can request a formal review from the CTO.

Consider a risk identified as "Insufficient user testing leading to usability issues." The description states that inadequate user feedback during development could result in a product that is difficult to use, potentially leading to negative customer reviews and decreased adoption. The impact is assessed as "Major" because usability issues can significantly affect the success of the product. The likelihood is rated as "Medium" as thorough testing is planned but unforeseen circumstances could arise. The mitigation strategy outlines multiple rounds of user testing throughout development, incorporating feedback from diverse user groups to ensure a user-friendly experience.

However, during the review, the CTO notices that the risk register lacks specific details about the user testing plan. For instance, it doesn't mention the number of participants, the types of tests to be conducted (e.g., usability studies, A/B testing), or the criteria for evaluating test results. This missing information makes it difficult to assess the effectiveness of the proposed mitigation strategy. The CTO can request Maya to provide a more detailed plan outlining these aspects before proceeding.

A boundary case the reviewer might miss is the assumption that user feedback will always be readily available and actionable. The risk register should address potential challenges in obtaining timely and constructive feedback from users, such as scheduling conflicts or difficulty engaging with certain demographic groups. The CTO could ask Maya to elaborate on how these challenges will be overcome to ensure the success of the user testing plan.

# Phase 1.2 — Personas & Roles

Teamroom working edition · Draft for independent review

Define who uses the product, what they can do, and what “success” and “failure” looks like per role.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Maya Chen · Product manager

## 1) Primary persona definition

> **1.2.1 · Maya Chen · Product brief**
>
> Define a specific primary persona (not “user”) including job/function, environment, and decision-making authority.
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define a primary persona for your product. This persona is not just a “user.” It's a specific individual with a defined job, environment, and decision-making authority. Think of them as the embodiment of your target customer within your project context.

To define this persona, you need information about their role, responsibilities, typical workflow, goals, frustrations, and technical skills. Consider where they work, what tools they use, and how they interact with your product. For example, imagine a research team using a software application to archive and retrieve digital documents. A primary persona for this project could be "Dr. Emily Carter," a senior researcher responsible for managing the team's archives.

Emily works in a university library environment, utilizes specialized archiving software, and collaborates with other researchers within her team. Her primary goal is to ensure the secure and efficient storage of research data, while also enabling easy retrieval of specific documents when needed. Her frustrations stem from outdated archival systems, complex search functions, and limited collaboration tools. Understanding these details allows you to tailor your product development decisions to Emily's needs and expectations.

To verify these claims about your persona, gather evidence through user interviews, surveys, and observational studies. Analyze existing documentation, such as customer support tickets or forum discussions, for insights into user behavior and pain points. If evidence is missing for a particular aspect of the persona, conduct further research to fill in the gaps.

For example, if you lack information about Emily's technical skills, observe her interactions with other software tools or conduct an interview to understand her level of comfort with different technologies. This ensures your persona is grounded in real-world data and accurately reflects the needs of your target audience.

Remember that a well-defined primary persona serves as a valuable guide throughout the product development lifecycle. It helps you make informed decisions about features, design, and user experience by providing a clear understanding of the intended user's goals, motivations, and challenges.

By consistently referring to your primary persona, you can ensure that your product development efforts are aligned with the needs of your target audience and ultimately lead to greater user satisfaction.

Let's say our product is an online learning platform designed for K-12 educators. A primary persona could be "Ms. Sarah Lee," a 5th-grade English teacher using the platform to create interactive lesson plans and engage her students. Ms. Lee works in a public school with limited technology resources, primarily uses a laptop for teaching, and values user-friendly interfaces and collaborative features. Her goal is to enhance student learning through engaging digital activities and streamline lesson planning.

However, during a review of the persona definition, we discover a defect — it lacks specific details about Ms. Lee's decision-making authority regarding technology adoption in her classroom. The evidence before recovery only mentions she "values user-friendly interfaces," but doesn't clarify if she has the power to choose or implement new learning platforms. This gap could lead to misaligned development efforts, as the team might prioritize features appealing to teachers without considering Ms. Lee's actual influence on technology choices within her school.

After recovery, we conduct an interview with Ms. Lee to understand her decision-making process for adopting new educational tools. The evidence after recovery reveals that while she prefers user-friendly platforms, her principal ultimately approves all technology purchases. This finding necessitates adjusting the persona definition to reflect Ms. Lee's limited decision-making authority regarding platform selection. The boundary case a reviewer might miss is assuming Ms. Lee's preference for user-friendliness directly translates to her school adopting the platform. The revised persona now acknowledges this limitation, guiding developers to prioritize features that appeal to both teachers and administrators.

## 2) Persona goals hierarchy

> **1.2.2 · Maya Chen · Product brief**
>
> Separate persona goals into: primary outcome, supporting outcomes, and “nice-to-have” outcomes.
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define clear goals for each persona using a hierarchy of primary, supporting, and "nice-to-have" outcomes. This helps prioritize features and ensure everyone understands the impact of their work. A product manager leads this process.

Start by identifying the key user roles interacting with your product. For example, in our hypothetical case of a conference organizer exporting schedules for mobile viewing, we have roles like "Conference Organizer," "Attendee," and potentially "Speaker." Each role has unique needs and motivations.

Next, determine each persona's primary outcome – their most important goal when using the product. For the "Conference Organizer" persona, the primary outcome might be "Easily export a schedule suitable for mobile viewing." This is what drives their engagement with your product. Supporting outcomes are secondary goals that contribute to achieving the primary outcome. For example, the "Conference Organizer" might also want "To customize the exported schedule's appearance" or "To share the schedule easily via social media."

"Nice-to-have" outcomes are less critical but still desirable features. They could be things like "To integrate with other scheduling tools" or "To offer different mobile layout options." Remember, these should always be clearly defined and ranked in order of importance.

Let's illustrate this with our conference organizer example. The primary outcome for the "Conference Organizer" persona is "Easily export a schedule suitable for mobile viewing." Supporting outcomes could include "Customize the exported schedule's appearance" and "Share the schedule easily via social media." A "nice-to-have" outcome might be "Integrate with other scheduling tools."

If evidence is missing for any of these claims, conduct user interviews, surveys, or A/B testing to gather data. Analyze existing usage patterns and feedback to understand user needs and priorities. This ensures your persona goals are grounded in real user behavior and expectations.

A possible failure scenario occurs when a developer implements a feature based solely on their interpretation of a persona's needs without clear goal definition. For example, they might add complex customization options without considering the "Conference Organizer" persona's primary need for easy schedule exporting. To recover from this, hold a retrospective meeting with the development team and product manager to clarify persona goals and ensure alignment between features and user needs.

Peer review of the documented persona goals and their hierarchy within GitHub issues is crucial. This allows colleagues to verify the accuracy and completeness of the defined goals based on user research and product requirements. Reviewers should focus on ensuring each goal is clearly stated, prioritized appropriately, and supported by evidence.

## 3) Persona pain points (current state)

> **1.2.3 · Maya Chen · Product brief**
>
> List concrete pains the product alleviates; avoid vague claims (“it’s slow”) without examples.
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Identify the pain points of each persona in your product's current state. A pain point is a specific problem a user faces when trying to accomplish a task without your product. It should be concrete and actionable, not vague like “it’s slow.”

For example, imagine a library system where users can reserve study rooms. A persona might be a student who needs a quiet place to work. A pain point for this persona could be — "When two students choose the same last available study room slot, there is no clear way to resolve the conflict." This statement clearly defines the problem and its context.

To verify this pain point, you can conduct user interviews or surveys with potential users. Ask them about their experiences reserving study rooms in existing systems. If evidence is missing, try observing how people currently handle similar situations in real-world settings.

Document each identified pain point clearly, including the affected persona, the specific problem they face, and any relevant context. This documentation will be used to guide the design and development of your product.

For example, another pain point might be — "Finding a study room with the required equipment (e.g., projector, whiteboard) is difficult due to an unclear search filter system." This pain point focuses on a specific functionality within the existing system.

To verify this, you could analyze user logs or conduct usability testing where participants try to find a study room with specific equipment using the current system. If evidence is lacking, consider reviewing existing documentation and user feedback related to the search filter system.

The CTO makes formal decisions about product development based on your findings. All plans, documentation, code, reviews, tests, and evidence are tracked in private GitHub issues and reviewed pull requests.

Consider a persona — a librarian who needs to quickly update book availability information. A pain point they experience is — "Updating multiple copies of the same book's availability status across different locations is tedious and error-prone due to a lack of centralized management." This means librarians have to manually check and change each location's record individually, increasing the risk of inconsistencies and mistakes.

To verify this, observe librarians performing their tasks in real life. You might see them manually updating multiple records, struggling to keep track of changes, or expressing frustration with the process. Evidence could include screenshots of the current system interface, notes from user interviews highlighting this pain point, or even error logs indicating inconsistencies in book availability data across different locations. After implementing a centralized management system, observe librarians again. You should see them updating information efficiently and accurately through a single interface. Evidence after recovery would be time-saving metrics, fewer errors reported, and positive feedback from librarians about the new system's usability.

A boundary case a reviewer might miss is how the system handles books with multiple editions. The centralized management system needs to allow librarians to update availability for each edition separately while ensuring that changes are reflected accurately across all locations. The reviewer should ensure the system can handle this complexity and doesn't inadvertently merge updates between different editions, leading to confusion and errors.

## 4) Persona constraints

> **1.2.4 · Maya Chen · Product brief**
>
> Document hard constraints (time, device limits, compliance requirements, connectivity, permissions).
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When defining personas, identify any hard constraints that directly impact their actions and goals. These constraints are external factors beyond the user's control and can significantly shape their experience with the product.

To document persona constraints, start by reviewing existing project documentation, such as technical specifications, legal agreements, and compliance requirements. Consult with stakeholders like developers, designers, and subject matter experts to gather insights on potential limitations. For example, if your product involves offline functionality, a constraint could be limited storage capacity on the user's device.

Next, categorize these constraints based on their nature — time, device, connectivity, permissions, and legal/regulatory. Clearly define each constraint, its impact on the persona, and any relevant metrics or thresholds. For instance, if users have a limited time window to complete a task, specify the duration and potential consequences of exceeding it.

Consider a persona named "Researcher" who uses your product to access academic articles offline. A hard constraint could be the device's storage capacity, limiting the number of articles they can download simultaneously. This constraint directly impacts their ability to work efficiently, as they might need to selectively download articles based on priority. Document this constraint by stating — "Researcher has a maximum storage capacity of 10GB on their mobile device, restricting the number of downloadable articles."

If evidence for a specific constraint is missing, conduct further research or gather input from relevant stakeholders. For example, if you lack information about legal limitations, consult with your legal team to clarify any restrictions on data usage or privacy. Documenting assumptions clearly helps maintain transparency and accountability throughout the process.

To verify the accuracy of documented constraints, compare them against existing project documentation, technical specifications, and legal agreements. Conduct user interviews or surveys to gather feedback on their perceived limitations and ensure that documented constraints accurately reflect their experiences. Regularly review and update these constraints as the project evolves and new information becomes available.

Consider a persona named "Field Technician" who uses your product to diagnose equipment issues remotely. A hard constraint is their limited connectivity, often experiencing intermittent network drops in remote locations. This constraint directly impacts their ability to access real-time data and guidance from the system. If the technician attempts to perform a complex diagnostic procedure requiring continuous internet connection, they might encounter frequent interruptions, leading to incomplete diagnoses or incorrect troubleshooting steps.

Symptoms of this constraint manifest as delayed data retrieval, error messages indicating network issues, and the inability to execute certain functions that rely on live connectivity. Evidence before recovery could include log files showing repeated network connection failures, user feedback reporting intermittent service disruptions, and system performance metrics reflecting slow data transfer speeds during periods of weak connectivity. After implementing a solution like offline caching for frequently accessed diagnostic information, evidence would show reduced error messages related to network issues, improved user satisfaction reports citing faster response times, and increased successful completion rates for complex diagnostics.

A boundary case the reviewer might miss is the impact of limited bandwidth on large data transfers required for certain diagnostic procedures. While a solution addressing intermittent connectivity might be sufficient for smaller data sets, it could become inadequate when dealing with substantial files. The reviewer should ensure that the implemented solution also considers bandwidth limitations and incorporates strategies like data compression or segmented file transfer to mitigate potential delays caused by slow upload/download speeds.

## 5) Secondary personas

> **1.2.5 · Maya Chen · Product brief**
>
> Define secondary roles that interact with or depend on the primary persona’s work (manager, auditor, collaborator).
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define secondary personas for your primary persona. These are individuals who interact with the product or depend on the primary persona's work. For instance, if your primary persona is an event planner using a scheduling tool, secondary personas might include managers approving meeting times and collaborators receiving meeting invites.

To define secondary personas, start by listing all individuals who could be indirectly affected by the primary persona's actions within the product. Consider their roles, responsibilities, and how they utilize the product or its outputs. For example, if your primary persona is an event planner using a scheduling tool, managers might review and approve meeting times proposed by the planner. Collaborators would receive meeting invites generated by the tool based on the planner's input.

Next, create detailed profiles for each secondary persona, outlining their goals, motivations, pain points, and interactions with the product. Include information about their technical skills, preferred communication channels, and decision-making processes. For instance, a manager might prioritize efficiency in approving meeting times, while a collaborator might focus on receiving clear and concise meeting details.

Once you have defined your secondary personas, use them to guide your design and development decisions. Consider how each persona interacts with the product and ensure that their needs are met. For example, you could design a user interface that allows managers to quickly approve or reject meeting times, while providing collaborators with clear information about the meeting's location, time zone, and attendees.

Imagine a scenario where an event planner uses your scheduling tool to change a meeting time across multiple time zones. The manager responsible for approving the meeting needs to see the updated schedule in their preferred format (e.g., calendar view). The collaborator receiving the invite should receive a notification with the new meeting time adjusted for their local timezone.

If evidence is missing, such as user feedback on how managers review meeting times or collaborators' preferences for receiving notifications, conduct user interviews or surveys to gather this information. Analyze existing data logs and system usage patterns to identify potential pain points or areas where secondary personas might be facing challenges.

Consider this scenario — an event planner uses your scheduling tool to change a meeting time across multiple time zones. The manager responsible for approving the meeting needs to see the updated schedule in their preferred format (e.g., calendar view). However, the system only displays the updated time in the original time zone, making it difficult for the manager to assess the meeting's impact on different attendees.

The defect symptoms are a manager unable to effectively review and approve meeting times due to the lack of timezone-aware scheduling information. Evidence before recovery would include user complaints about the system's inability to display meetings in their local time zone, support tickets detailing this issue, and logs showing managers repeatedly requesting calendar view updates that fail to reflect accurate time zones. After recovery, evidence would include updated system logs reflecting successful timezone conversions for meeting schedules, positive user feedback regarding the improved clarity of meeting times, and a reduction in support tickets related to timezone discrepancies.

A boundary case a reviewer might miss is a scenario where a manager has multiple calendars with different time zone settings. The system should be able to dynamically adjust the displayed meeting schedule based on the selected calendar, ensuring accurate representation regardless of the manager's preferred view. This requires additional testing and verification to ensure the system handles multiple time zones effectively across various user configurations.

## 6) Admin vs operator vs viewer

> **1.2.6 · Maya Chen · Product brief**
>
> Define standard role archetypes and which persona maps to which archetype.
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Admin users can create new operator accounts and assign them permissions. This ensures only authorized personnel can access and modify system settings. Before creating a new account, the admin must confirm the operator's identity and role within the organization. Verification methods might include reviewing employee records or conducting a security clearance check. The admin then assigns specific permissions to the operator account based on their defined responsibilities.

Operators manage the day-to-day operations of the system. They can monitor device performance, troubleshoot issues, and configure settings within their assigned scope. An example scenario is an operator receiving an alert about a field worker's device experiencing connectivity problems. The operator would then investigate the issue, potentially restarting the device or contacting the field worker for further information. If the problem persists, they might escalate it to the admin user for assistance.

Viewer users have limited access to system data and reports. They can view operational metrics, device logs, and pre-defined reports but cannot modify any settings or configurations. A viewer might be a manager who needs to track field worker performance or an analyst reviewing system usage patterns. They rely on operators and admins to provide them with the necessary information and insights.

To define these roles effectively, start by identifying the core functions of your system. What tasks need to be performed? Who are the stakeholders involved? Once you understand the operational needs, you can map specific responsibilities to each role archetype. For example, if your system involves collecting data from field devices, an operator would likely be responsible for monitoring device performance and troubleshooting connectivity issues.

Consider using personas to further flesh out each role. A persona is a fictional representation of a typical user, including their demographics, motivations, goals, and pain points. This can help you understand the needs and perspectives of each user group, leading to more targeted and effective role definitions. Remember that roles are not static. they may evolve as your system grows and requirements change.

Regularly review and update your role definitions to ensure they accurately reflect current operational needs. Conduct interviews with users in each role to gather feedback and identify any areas for improvement. This iterative process will help you maintain a clear and effective framework for managing user access and responsibilities within your system. Document all decisions regarding roles, permissions, and responsibilities in a centralized location, such as a private GitHub repository.

A field worker reports that their device is unable to send data despite having a strong signal. The operator logs into the system's monitoring dashboard and sees an error message indicating communication failure for the specific device. They check the device logs, which show repeated attempts to connect but no successful transmissions. The operator then contacts the field worker to gather more information about their environment and troubleshooting steps they have already taken. Based on the gathered information, the operator decides to restart the device remotely through the system interface.

After restarting the device, the operator monitors the logs again and sees successful data transmission within a few minutes. The error message in the monitoring dashboard also disappears. The operator updates the field worker about the resolution and confirms that data is now being sent correctly. They also document the incident in the system's issue tracker, including details about the symptoms, troubleshooting steps taken, and the final resolution.

A viewer user reviewing the issue tracker might see the updated status as "resolved" and assume everything is fine without digging deeper into the logs or communication history. This could lead to a missed opportunity to identify recurring issues or potential vulnerabilities in the system's design. The reviewer should always verify the evidence provided, including log entries and communication records, to ensure a complete understanding of the situation. They should also look for patterns in reported incidents to identify potential systemic problems that require further investigation.

## 7) Role permissions matrix (draft)

> **1.2.7 · Maya Chen · Product brief**
>
> Draft a permissions matrix: role × capability, including “can view”, “can edit”, “can delete”, “can approve”.
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Draft a permissions matrix for your software project. This matrix defines what actions each role can take within the system. List each role and capability as rows and columns, respectively. For each cell, specify whether the role "can view," "can edit," "can delete," or "can approve" that capability.

The inputs for this task are your defined roles and capabilities. You'll need a clear understanding of what actions users can perform within the project. For example, roles might include "Developer," "Product Manager," "Tester," and "Customer Support." Capabilities could be "View code," "Edit documentation," "Create user accounts," or "Approve bug fixes."

Start by listing all your defined roles in the first column of the matrix. Then, list all capabilities as rows. For each cell, determine which actions each role has permission for. For instance, a "Developer" might be able to "View code," "Edit code," and "Create pull requests," but not "Approve bug fixes."

Consider this example — two teams are working on separate tasks within the project management system. One team moves a card between queues while another team simultaneously edits the card's details. The permissions matrix should clearly define who has permission to move cards and who can edit their information. This prevents conflicts and ensures that only authorized individuals can modify critical data.

A potential failure scenario is a missing or incomplete permissions matrix. If this happens, it can lead to confusion about roles and responsibilities, resulting in unauthorized access or changes. To recover from this, hold a meeting with all stakeholders to define roles, capabilities, and corresponding permissions. Document these decisions clearly and update the matrix accordingly.

A colleague reviewing your work can inspect the completed permissions matrix for accuracy and completeness. They should verify that each role has clearly defined permissions for all relevant capabilities. They can also cross-reference the matrix with project documentation and workflows to ensure consistency and alignment.

Imagine a scenario where a developer accidentally pushes code changes to the main branch without proper review. This could lead to bugs, security vulnerabilities, or conflicts with ongoing development efforts. Upon investigation, it's discovered that the developer was mistakenly granted "can push" permissions for the main branch, despite not having the necessary approval from their team lead.

Before recovery, the evidence would reveal a lack of clear role-based permissions in the matrix. The "Developer" role might have been incorrectly assigned "can push" access to the main branch, while "Team Lead" and "CTO" roles lacked sufficient oversight capabilities like reviewing or approving changes before deployment. GitHub commit logs would show unauthorized pushes from the developer account to the main branch.

After implementing a revised permissions matrix, the "Developer" role is restricted from pushing directly to the main branch. They can only create pull requests for review and approval by designated roles like "Team Lead" and "CTO." The updated matrix clearly defines these responsibilities, ensuring that all code changes undergo proper scrutiny before integration into the main branch. A reviewer might miss a boundary case where a developer with "can edit documentation" permission accidentally modifies critical configuration files within the same directory structure as the documentation. This highlights the need for granular permissions and careful consideration of potential unintended consequences during matrix design.

## 8) Identity assumptions

> **1.2.8 · Maya Chen · Product brief**
>
> Decide whether identity/auth exists in MVP; if unclear, generate a P0 question.
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Determine if user identity is needed for the MVP. This means deciding if users need to log in and be individually recognized. If this is unclear, create a P0 question for discussion and decision by the CTO.

Inputs are the product requirements document and any existing user stories. Prerequisites include a clear understanding of the MVP scope and functionality. Actions — Analyze the product requirements to identify features that require user identification. For example, if users need to save their shopping cart or purchase items, identity management is likely needed. If not, proceed with an anonymous user experience for the MVP.

Consider a hypothetical scenario where users can create wishlists. If a user needs to access and modify their specific wishlist, then identity authentication is required. The P0 question could be — "Does the MVP require user logins for wishlist management?" This question prompts discussion about the necessity of individual user accounts for wishlist functionality.

A failure occurs when the decision on identity assumptions remains unclear after analysis and discussion. Recovery involves escalating the issue to the CTO for a formal decision. Document the rationale behind both sides of the argument, including potential impacts on development and user experience.

Evidence that can be inspected includes the product requirements document, user stories, and any P0 questions raised regarding identity assumptions. These artifacts provide context and transparency into the decision-making process.

The technical reasoning behind this step is rooted in security and user experience. Implementing identity management adds a layer of security, allowing for personalized features and data protection. However, it also introduces complexity in development and potential friction for users who only need basic functionality. Carefully considering identity assumptions ensures that the MVP aligns with its goals while minimizing unnecessary complexities.

Let's say a catalog editor imports a list containing duplicate product codes. Initially, the system allows this import without flagging the duplicates. The symptom is that the database now contains redundant product entries, leading to confusion during inventory management and potential issues when displaying products to users.

Before recovery, evidence includes the imported product list with duplicates, the database schema showing duplicated entries, and logs indicating successful import despite the duplicates. The editor might argue they didn't notice the duplicates because the system didn't alert them. After implementing identity assumptions, a user account for each catalog editor is created. Each editor can only access and modify their assigned product list. This prevents accidental or malicious duplication of products by enforcing individual responsibility and accountability.

A reviewer might miss the boundary case where an editor accidentally deletes a product from the wrong list. To address this, implement a confirmation prompt before deleting any product entry, ensuring the editor explicitly verifies the target list. Additionally, introduce audit logs that track all product modifications, including deletions, with timestamps and user identifiers. This provides a clear record of actions taken and helps identify potential errors or unauthorized changes.

## 9) Account lifecycle

> **1.2.9 · Maya Chen · Product brief**
>
> Define how accounts/identities are created, recovered, disabled, and removed (even if “not supported”).
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Follow one person through the full life of an account before approving the role description. Maya starts with the people who may invite that person, the evidence that lets the person accept, the first screen they should see and the actions they can take on that screen. Give the product owner a concrete choice whenever two people could legitimately claim the same position. Record the result in the product brief. An account identifies a person. Membership connects that person to a specific project. A role describes one responsibility within that project. These three relationships can change at different times.

List the entry conditions for each role. A new operator might need an invitation from the lead and an authenticated session. A returning operator might already have an account and need only the invitation. State when the invitation expires, what happens on its second use and how the sender can withdraw it. Include the outcome when the invitation has expired while the registration form was open. The server must check again at the moment of acceptance. The recipient should get a useful recovery instruction without learning whether another person's address has an account.

Consider two librarians who share a work computer. The first manages room reservations at the east branch. The second manages equipment at the west branch. An invitation allows the first librarian to review one reservation project. On acceptance the first sees the reservation records and the review assigned to that account. The second sees the equipment project after signing in separately. Opening a saved reservation link in the second session should reveal no reservation title, staff notes or membership list. Ask the owner to confirm that outcome for search, export, history and notifications as well as the main page.

Write down the recovery path for a lost device, forgotten passphrase and unavailable identity provider. Identify who verifies the claimant and which factors can be used. If recovery is outside the first release, explain that limitation before someone stores essential work. Specify what happens to current sessions and delegated access after a reset. A person with access to an old email address must never acquire an existing identity through a simple address match.

Reason through removal during active work. The east branch librarian leaves while a document awaits approval. The lead revokes membership and chooses a replacement. Check that old tabs lose access on their next request, queued operations lose their authority and affected decisions require a new review. Keep an accurate record of earlier actions under the original actor. Distinguish removing one membership from disabling an entire account and from purging personal data. Specify a retention owner and any conditions that delay removal of the last responsible lead.

Keep a table of the allowed transitions, authorized initiator, required evidence, expected result and recovery action. Attach synthetic examples for an accepted invitation, an expired invitation, an attempted second use and a revoked session. Have Nina reproduce the examples with two independent sessions and record the observed access decisions. Keep real invitations, recovery factors and personal addresses out of those examples. A missing owner or an unexplained privilege transition remains an open product question.

## 10) Onboarding flow expectations

> **1.2.10 · Maya Chen · Product brief**
>
> Describe the first-run experience and what minimal setup is required before value is delivered.
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Instruction — Define the onboarding flow expectations for new users of our software product.

Onboarding is crucial to ensure users can quickly understand and utilize the product's core features. A smooth onboarding experience leads to user satisfaction and increased product adoption. We need to clearly define the steps involved in a new user's first interaction with the software, outlining the minimal setup required before they can begin experiencing value.

The input for this process is the persona of our target user. We assume users are familiar with basic computer operations but may not be familiar with our specific product. Prerequisites include identifying key features that deliver immediate value to users and understanding their initial goals. We need to map these features to a clear, intuitive onboarding flow.

The actions involved in defining the onboarding flow begin with identifying the core user persona(s). Next, we list the key features that provide immediate value to each persona. Then, we design a step-by-step guide outlining how users can access and utilize these features during their first interaction. This guide should be concise, easy to follow, and visually appealing.

For example, consider a user who chooses a high contrast view on a shared tablet. The onboarding flow could guide them through selecting this preference, then demonstrate how to navigate basic functions like searching for content or creating a new document. Upon completion of these steps, the user should be able to independently perform core tasks within the product.

A potential failure scenario involves a user encountering an error during setup or while accessing key features. In such cases, the onboarding flow should include clear error messages and troubleshooting steps. If the issue persists, users should have access to support channels for further assistance. This could involve providing links to FAQs, online tutorials, or contact information for customer support.

Evidence of a successful onboarding flow can be gathered through user testing and feedback. We can track metrics like time spent on each step, completion rates, and user satisfaction surveys. If evidence is missing, we can conduct A/B testing with different onboarding flows to identify the most effective approach. This data will inform future iterations and improvements to the onboarding process.

Consider a user attempting to create a new document for the first time. The onboarding flow should guide them through selecting a template, inputting relevant information, and saving their document. However, if the "Save" button is unresponsive or displays an error message, the user's experience will be negatively impacted.

Symptoms of this defect include the "Save" button remaining inactive despite clicking it multiple times, or displaying an error message that does not provide helpful information. Evidence before recovery could include screenshots of the unresponsive button and the error message, along with a description of the steps taken by the user leading up to the issue. After successful recovery, evidence would show the "Save" button functioning correctly, allowing the user to save their document without encountering errors.

A boundary case the reviewer might miss is the scenario where the user attempts to save a document with an invalid filename. The onboarding flow should provide clear guidance on acceptable filename characters and lengths, and display an informative error message if the user enters an invalid filename. The reviewer should ensure that this edge case is handled gracefully, providing helpful feedback to the user and guiding them towards a valid filename.

## 11) Success path narrative

> **1.2.11 · Maya Chen · Product brief**
>
> Write a narrative of a successful session for the primary persona (from start to achieved outcome).
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write a success path narrative for the primary persona when they achieve their desired outcome using your product.

A success path narrative describes how a user accomplishes a key goal within your product. It's written from the user's perspective, detailing each step they take and the resulting outcomes. This helps ensure everyone involved understands the intended user experience and can identify potential pain points.

The primary persona for this example is a trail guide who wants to share a new hiking route with their colleagues. The narrative should focus on how they create a draft route, invite a colleague for a preview, and receive feedback. Assume the product provides tools for creating, editing, and sharing hiking routes, including features for adding waypoints, descriptions, and photos.

The success path narrative begins with the trail guide logging into the platform and navigating to the "Create New Route" page. They input basic information about the route, such as its name, location, and difficulty level. Next, they use the mapping tool to plot the trail's path, adding waypoints for key landmarks and points of interest.

Once the route is drafted, the guide selects the "Share with Colleagues" option and enters their colleague's username. A preview link is automatically generated and sent to the colleague via email. The colleague clicks the link and views the draft route on a separate page. They can zoom in on specific sections, read the trail description, and examine the photos added by the guide.

After reviewing the route, the colleague leaves feedback through an integrated commenting system. They might suggest adding more waypoints, highlight potential hazards, or offer suggestions for improving the overall experience. The trail guide receives a notification about the feedback and can respond directly within the platform.

If the colleague encounters technical difficulties while viewing the preview, they can report the issue through a dedicated support channel. This could involve problems with loading the map, displaying images, or accessing the commenting system. The product team will investigate the reported issue and work to resolve it promptly.

The success path narrative can be verified by reviewing user activity logs, feedback submissions, and technical support tickets. If evidence is missing, further investigation may be required through user interviews or surveys.

The trail guide creates a new route called "Sunset Ridge Trail" and adds several waypoints marking scenic overlooks and challenging sections. They also upload photos showcasing the breathtaking views from the summit. When they attempt to share the draft with a colleague, an error message appears stating "Sharing failed — Insufficient permissions." The trail guide checks their account settings but doesn't find any restrictions on sharing routes.

Reviewing the user activity logs reveals that the trail guide successfully created and edited the route, but the sharing action triggered an access control error. Examining the relevant code snippet shows a logic flaw where users with "Trail Guide" roles are granted full editing permissions but only limited sharing capabilities. This discrepancy likely stems from an oversight during the initial development phase.

To recover, the product team needs to modify the access control rules to grant "Trail Guide" users sufficient sharing permissions. After implementing the fix and deploying a new version of the platform, the trail guide can successfully share the "Sunset Ridge Trail" draft with their colleague. The colleague receives a preview link via email and can view the route details, photos, and waypoints as intended. This illustrates how analyzing user behavior logs and code can pinpoint technical defects and guide effective solutions. A reviewer might miss the boundary case where a trail guide accidentally shares a private draft with the public instead of a colleague, highlighting the need for robust access control mechanisms and clear user guidance on sharing options.

## 12) Failure path narrative

> **1.2.12 · Maya Chen · Product brief**
>
> Write a narrative of a failed/blocked session and what the product must do to recover gracefully.
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write a failure path narrative for the research team user role when restoring an item from their archived collection.

This narrative describes how a user interacts with your product and what happens if things go wrong. It helps us identify potential issues early on and ensure a smooth user experience even in unexpected situations. A well-written failure path narrative should clearly outline — the initial user action, expected system behavior, possible failure points, and how the system recovers gracefully from each failure.

To write an effective failure path narrative, you need to understand your users' tasks and potential pain points. For example, what are the different ways a research team might try to restore an item? What could go wrong at each step? How would a user expect the system to respond if something fails? Consider factors like network connectivity issues, database errors, or permissions problems.

Let's take the case of a research team restoring a specific document from their archived collection. The user selects the document, initiates the restore process, and expects the system to download the file to their local machine. A potential failure could occur if the database connection is lost during the retrieval process.

In this scenario, the system should display an informative error message explaining that there was a temporary issue retrieving the document. It should also provide helpful suggestions, such as retrying the operation or checking their internet connection. If the user retries and the issue persists, the system could offer to notify them via email once the problem is resolved.

To verify this failure path narrative, you can simulate the scenario by intentionally introducing a database error during the restoration process. Observe how the system responds and whether it provides clear error messages and recovery options. If the system fails to handle the error gracefully, identify the specific issue and propose solutions for improvement.

The evidence your colleague can inspect includes

* The error message displayed to the user.
* System logs that record the database connection attempt and any errors encountered.
* Screenshots of the user interface during the restoration process.

By documenting these details, you create a clear record of the failure scenario and the system's response, which can be valuable for debugging, troubleshooting, and improving the overall user experience.

Imagine a research team tries to restore an image from their archive. They select the image, initiate the download, and are met with a blank page instead of the expected image file. The user refreshes the page, but the issue persists. The system logs indicate a "404 Not Found" error for the requested image file path. This suggests that the image is missing from its designated storage location.

Before recovery, the user sees an empty download area and a generic "File not found" message. The system log shows a specific error code indicating the missing image file. After successful recovery, the user downloads the image successfully. The system log now reflects a successful retrieval with the correct file path and size information.

A reviewer might miss the boundary case where the archive contains multiple versions of the same image. If the user selects an older version by mistake, the system should clearly indicate that they are downloading a previous iteration and provide options to revert to the latest version or confirm the selection. This additional layer of clarity prevents confusion and ensures users are working with the intended data.

## 13) Trust & safety expectations

> **1.2.13 · Maya Chen · Product brief**
>
> Define what the persona expects regarding privacy, data retention, and visibility of actions.
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When designing features, always consider the trust and safety expectations of your personas. These expectations relate to privacy, data retention, and visibility of actions within the product. Clearly define what each persona expects regarding these aspects before starting development.

For instance, a conference organizer using our platform might expect their exported schedule to be accessible only to registered attendees and that no personal data beyond names is shared publicly. They also might expect clear visibility into who accessed their schedule and when. This information should be documented in the persona's profile within the product handbook.

Before implementing any feature, review the relevant persona profiles and identify their trust and safety expectations. This step ensures you are building a product that meets users' needs and builds trust. If a specific expectation is unclear or missing, consult with your stakeholders, like the Product Manager, to gather more information.

Consider the scenario of a conference organizer exporting a schedule for an accessible mobile view. The organizer expects their exported schedule to be accessible only to registered attendees. They also expect no personal data beyond names to be shared publicly. This expectation needs to be reflected in the implementation. For example, access control mechanisms should ensure that only registered attendees can view the exported schedule.

If evidence is missing regarding a persona's trust and safety expectations, stop development and gather more information. This could involve interviewing users, conducting surveys, or reviewing existing documentation. Failure to address these expectations could lead to user distrust and negative consequences for your product.

All decisions regarding trust and safety are documented in private GitHub issues and reviewed pull requests. This ensures transparency and accountability within the development process. The CTO makes final decisions on all matters related to trust and safety. For example, if a debate arises about data retention policies, the CTO's decision would be documented in a GitHub issue and reflected in the codebase.

Let's say our conference organizer persona discovers that their exported schedule includes attendee email addresses, which they did not intend to share publicly. This violates their expectation of privacy and could lead to user distrust and potential legal issues. The defect symptoms would be attendees reporting the presence of personal data in the exported schedule and confusion among organizers who expected only names to be included.

Before recovery, evidence might include screenshots of the exported schedule displaying email addresses, user complaints logged in our support system, and potentially forum discussions raising concerns about data privacy. After addressing the issue, the code responsible for generating the exported schedule would be reviewed and corrected to exclude email addresses. Evidence of recovery would involve updated code commits, unit tests verifying the exclusion of email addresses from the exported data, and confirmation from users that their data is no longer being exposed inappropriately.

A boundary case a reviewer might miss is the scenario where an attendee chooses to publicly share their schedule on social media platforms. While our system correctly excludes email addresses from the exported file, the attendee's actions could still potentially expose personal information if they choose to include it in their social media posts. This highlights the need for continuous monitoring and user education regarding data privacy best practices.

## 14) Collaboration assumptions

> **1.2.14 · Maya Chen · Product brief**
>
> Define whether work is single-user or multi-user, and what collaboration means (sharing, comments, approvals).
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When defining collaboration assumptions for your software project, start by clearly stating whether the product is designed for single-user or multi-user interaction. For example, if you are building a personal finance app, it would be single-user. If you are developing a collaborative document editor, it would be multi-user.

Next, define what collaboration entails within your project's context. Does it involve real-time co-editing? Shared access to read-only documents? Commenting and feedback mechanisms? Or perhaps a combination of these features? For instance, in a multi-user project like a code repository, collaboration might involve simultaneous editing, version control, pull requests for code reviews, and discussion threads for resolving issues.

Clearly articulate the level of access different user roles have within your system. Will all users have equal permissions, or will there be distinct roles with varying levels of access? Consider roles like administrators, editors, reviewers, and viewers. Define what actions each role can perform, such as creating content, modifying existing data, approving changes, or simply viewing information.

For instance, in a library management system, you might have roles for librarians who can manage book catalogs, borrowers who can search for books and reserve study rooms, and administrators who oversee user accounts and system settings. Each role would have specific permissions aligned with their responsibilities.

Document any assumptions about how users will interact with each other within your system. Will they communicate through built-in messaging features? Will external communication tools be used? How will conflicts be resolved if multiple users attempt to modify the same data simultaneously? For example, in a collaborative writing platform, you might assume that users will primarily communicate through in-app chat and utilize version control to manage conflicting edits.

To verify your collaboration assumptions, conduct user research or prototyping exercises. Gather feedback from potential users on their expectations for collaboration and identify any gaps between their needs and your design.

If evidence is missing, consider conducting surveys, interviews, or focus groups to gather user insights. Analyze existing data from similar systems or platforms to understand common collaboration patterns and best practices.

Remember that collaboration assumptions are not set in stone. Be prepared to iterate and refine them based on feedback and real-world usage patterns.

Imagine our library management system has a feature where users can reserve study rooms. Two people independently choose the last available slot for a study room. Both submit their requests simultaneously, leading to a conflict. The system should ideally prevent both reservations from being successful, displaying an error message indicating that the time slot is already booked. Instead, both users receive confirmation emails, and the system records both reservations in its database.

This defect manifests as duplicate bookings for the same study room at the same time. Users might arrive at the library expecting to use the reserved room only to find another person already occupying it. Evidence before recovery includes user-submitted reservation requests, confirmation emails sent by the system, and conflicting entries in the database. After recovery, the system should correctly prevent duplicate bookings, display an appropriate error message to users, and log the conflict resolution attempt in the system logs.

A reviewer might miss a boundary case where one user cancels their reservation shortly before the scheduled time slot. The system should still prevent the second user from booking that same slot, even if it appears vacant due to the cancellation. This requires robust logic to track real-time availability and consider pending cancellations when processing new reservations.

## 15) Notifications & messaging

> **1.2.15 · Maya Chen · Product brief**
>
> Define when the persona expects notifications, how urgent they are, and where they appear.
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define when each persona expects notifications about changes to their saved reading list titles. Consider urgency based on the type of change and potential impact on the user's workflow. For example, a notification about someone else editing a title they frequently use should be more urgent than a notification about an unrelated title being renamed.

Determine where these notifications appear. Options include in-app banners, email alerts, or desktop notifications. Each channel has different strengths and weaknesses. In-app banners are immediate but can be easily missed. Email alerts provide more context but may be delayed. Desktop notifications offer a balance between immediacy and context.

For each notification type, create a clear message template that explains the change concisely. Include relevant information such as the user who made the change, the title affected, and the nature of the change. This helps users quickly understand the notification's significance and take appropriate action.

Assume a user has saved several titles in their reading list. Another user edits the title "Understanding Agile Development" to "Agile Principles for Project Success." The first user should receive a high-priority notification via an in-app banner, stating — "Title Updated — 'Understanding Agile Development' has been changed to 'Agile Principles for Project Success' by User2."

If a notification fails to reach the intended recipient due to technical issues, implement a retry mechanism. After a predetermined number of failed attempts, log the failure and notify the relevant team for investigation. This ensures that critical notifications are not lost and users remain informed about important changes.

Verify each notification type's functionality through automated testing. Simulate various scenarios, such as title edits, deletions, and user interactions. Inspect logs and test reports to ensure notifications are delivered correctly, with accurate content and appropriate urgency levels.

A user reports that they are not receiving notifications when another user edits a title in their shared reading list. They have confirmed their notification settings are enabled for all types of changes. Investigating further, we discover that the notification is being sent correctly but is not appearing in the user's inbox. Examining the server logs reveals an error message indicating that the email queue is experiencing high volume and some messages are being dropped.

Before recovery, the user's reading list history shows no record of any notifications for recent title edits. The email logs demonstrate a backlog of unprocessed messages with timestamps corresponding to the period when notifications were missing. Reviewing the notification service code, we identify a bottleneck in the message queue processing logic that contributes to the issue.

To resolve this, we implement a strategy to prioritize critical notifications like those related to shared lists and increase the capacity of the email queue. After recovery, the user receives all pending notifications for edited titles. The email logs now show successful delivery for these messages. A reviewer might miss the boundary case where a user has opted out of receiving email notifications but still expects in-app alerts for shared list changes. This scenario requires additional checks to ensure that alternative notification channels are functioning correctly for users who have disabled email notifications.

## 16) Accessibility & usability needs

> **1.2.16 · Maya Chen · Product brief**
>
> Document any requirements for accessibility and usability (keyboard use, screen readers, clarity).
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before designing any interface element, document all accessibility and usability requirements for each persona role. This ensures the product meets diverse user needs and complies with relevant standards.

Inputs include defined personas, their roles, tasks, and potential limitations. Prerequisites are clear understanding of target users and accessibility guidelines like WCAG (Web Content Accessibility Guidelines). Refer to these guidelines for specific criteria related to keyboard navigation, screen reader compatibility, color contrast, and text readability.

To document requirements, create a table listing each persona role, their primary tasks, and specific usability needs. For example, a "Meeting Planner" persona might require features like adjustable font sizes, keyboard-accessible menus, and clear audio descriptions for video content. Use the format — [Persona Role] - [Task] - [Usability Requirement].

Consider a hypothetical scenario — a small event planner using the product to reschedule a meeting across time zones. The "Meeting Planner" persona might need features like — adjustable font sizes for better readability, keyboard-accessible date and time selectors for efficient scheduling, and clear audio descriptions for any video conferencing instructions. Document these specific requirements in your table.

If evidence for a requirement is missing, conduct user research to gather insights. This could involve usability testing with users representing the target persona or surveying potential customers about their needs and preferences. Analyze the collected data to identify gaps and refine the documented requirements accordingly.

A plausible failure would be neglecting to consider screen reader compatibility during design. This could result in inaccessible menus, buttons, or content for visually impaired users. Recovery involves revising the interface to ensure all elements are properly labeled and navigable using a screen reader. Verify this by testing the product with a screen reader and ensuring all information is conveyed clearly and accurately. The colleague can inspect the updated code and test results to confirm the fix.

Consider a scenario where the product displays a confirmation dialog for deleting an event. The initial design uses a modal window with "Delete" and "Cancel" buttons. However, during testing with a screen reader, users reported difficulty navigating to and interacting with these buttons due to their close proximity and lack of clear semantic labels. This resulted in a usability issue where visually impaired users could not easily confirm or cancel the deletion action.

Before recovery, the evidence showed that the "Delete" and "Cancel" buttons lacked descriptive ARIA attributes (e.g., aria-label). The modal window itself also lacked a clear heading indicating its purpose. A colleague reviewing the code might miss the boundary case where a user navigates to the dialog using only keyboard input. They could assume that screen reader users would rely on visual cues, overlooking the potential for navigation issues.

After recovery, the "Delete" and "Cancel" buttons were given descriptive ARIA labels (e.g., aria-label="Delete Event" and aria-label="Cancel Deletion"). The modal window also received a clear heading using the `<h1>` tag, indicating its purpose as "Confirm Event Deletion". This change ensured that screen readers could accurately convey the button functions and dialog context to visually impaired users. To verify this fix, conduct further testing with a screen reader, ensuring that all elements are properly labeled and navigable.

## 17) Internationalization/localization

> **1.2.17 · Maya Chen · Product brief**
>
> State whether multiple locales/timezones/currencies/languages must be supported.
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When building software, ensure it works correctly in different languages, time zones, and currencies. This means internationalization (i18n) and localization (l10n).

Product Manager Maya defines the required locales based on user demographics and business needs. For example, if users are spread across Europe and Asia, support for both English and local languages like French, German, Japanese, and Korean may be needed.

Before coding, review the requirements with CTO approval. This includes a list of supported locales, time zones, currencies, date/time formats, and number representations. Document these decisions in a private GitHub issue.

For example, if a field worker records a measurement when the device loses connectivity, the system should display an error message in the user's preferred language. The message should also account for the local time zone and currency format. A successful outcome would be a clear, localized error message displayed correctly based on the user's settings.

A potential failure could occur if the system incorrectly displays the date or number format for a specific locale. To recover, compare the generated output with known correct values for each locale. This can be done using automated tests that simulate different user scenarios and locales.

Verify each claim by examining the code, test cases, and documentation in the private GitHub repository. For example, check if the code uses appropriate libraries for i18n and l10n, if test cases cover various locales and scenarios, and if the documentation accurately reflects the supported locales and formats. If evidence is missing or incomplete, raise a new issue to address the gap.

Consider a feature where users can set reminders for tasks. The system should display these reminders in the user's preferred language and time zone. A user reports that their reminder, set for 10:00 AM local time, appears as 7:00 PM on their device. Examining the code reveals that the system was incorrectly converting timestamps to local time using a hardcoded offset instead of relying on the user's configured timezone information.

Before recovery, the system logs showed incorrect timestamps being displayed for reminders across multiple users in different time zones. The database records also contained the original server time, which did not match the displayed reminder time. After fixing the issue by incorporating the user's timezone setting into the timestamp conversion logic, the system logs now accurately reflect the local time of each reminder. The database records remained unchanged as they stored the original timestamp, but the displayed value for users now correctly reflects their local time.

A boundary case a reviewer might miss is how the system handles daylight saving time (DST) transitions. If the system does not account for DST changes, reminders set close to the transition time could be displayed incorrectly. A thorough review should include testing scenarios that simulate both standard and DST periods to ensure accurate reminder display across different seasons.

## 18) Persona-driven non-functional requirements

> **1.2.18 · Maya Chen · Product brief**
>
> Translate persona needs into measurable NFRs (latency expectations, offline mode, reliability).
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When defining non-functional requirements (NFRs) for your software product, always ground them in the needs of your user personas. Personas are fictional representations of your ideal users, complete with details about their goals, motivations, and technical capabilities.

To translate persona needs into measurable NFRs, start by identifying key actions each persona performs within your product. For example, a "Power User" persona might need to perform complex data analysis quickly, while a "Casual User" persona might prioritize ease of use and intuitive navigation. Next, consider the context in which these actions take place. What are their latency expectations? Do they require offline functionality? How critical is system reliability for each persona?

Once you have a clear understanding of persona needs, translate them into specific, measurable NFRs. For instance, if your "Power User" needs to perform complex data analysis quickly, an NFR could be — "Data analysis queries should return results within 5 seconds 95% of the time." Similarly, for your "Casual User," an NFR might be — "The application should load within 3 seconds on a standard mobile device."

Let's consider a hypothetical example. Your product is a mobile app that allows users to track their fitness progress. You have identified two personas — "Active Athlete" and "Occasional Exerciser." The "Active Athlete" persona requires real-time data updates during workouts, while the "Occasional Exerciser" prioritizes simplicity and ease of use.

Based on these needs, you might define the following NFRs — "Real-time workout data updates should be delivered within 1 second 99% of the time" for the "Active Athlete" persona, and "The app should load within 2 seconds on a standard smartphone" for the "Occasional Exerciser."

If evidence is missing to support an NFR, conduct user research or A/B testing to gather data. For example, if you lack data on latency expectations for your "Active Athlete" persona, conduct a survey asking users how quickly they need real-time workout updates. Analyze the results and adjust your NFR accordingly.

Remember, clearly defined persona-driven NFRs provide a solid foundation for designing and developing a product that meets user needs and achieves business goals.

Consider a scenario where your product is an online learning platform catering to both "Dedicated Learners" and "Casual Browsers." The "Dedicated Learners" persona requires high system reliability for uninterrupted learning, while the "Casual Browsers" prioritize fast page load times. An NFR for "Dedicated Learners" could be — "The learning platform should have a 99.9% uptime guarantee." To verify this, monitor system uptime using tools like Datadog or New Relic and track any downtime incidents.

Now imagine a scenario where the platform experiences an outage affecting only certain modules used by "Dedicated Learners." Users report difficulty accessing specific course materials and quizzes, while "Casual Browsers" unaffected by the issue continue to browse the platform normally. Examining server logs before the recovery reveals spikes in error rates specifically for those affected modules during the outage period. After implementing a fix, the error logs normalize, and uptime monitoring tools reflect the restored 99.9% guarantee.

A boundary case a reviewer might miss is the impact of localized outages on specific user segments. While overall platform uptime might remain within the NFR, localized issues affecting only a subset of users based on their location or chosen modules could negatively impact "Dedicated Learners" relying on those specific resources. To address this, implement monitoring tools that track performance metrics at a granular level, allowing for identification and resolution of such localized issues before they significantly impact user experience.

## 19) Persona-driven edge cases

> **1.2.19 · Maya Chen · Product brief**
>
> List edge cases that come from real-world persona constraints (shared devices, intermittent connectivity, limited permissions).
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When defining edge cases for your software, consider the constraints of real-world personas. These limitations can create unique scenarios that impact user experience and system functionality.

Identify your key personas and understand their typical usage patterns, access levels, and device capabilities. For example, a catalog editor might work on a shared device with limited permissions or have intermittent internet connectivity. Analyze how these constraints could lead to unexpected situations during common tasks.

A persona-driven edge case arises when a user's specific limitations cause an issue that wouldn't occur for users with more typical access or conditions. This requires empathy and understanding of your target audience. For instance, imagine a catalog editor importing a list containing duplicate product codes. Due to limited permissions, the editor might not be able to directly delete duplicates, leading to data inconsistencies.

To address this edge case, you need to define clear actions for handling duplicate entries within the system. This could involve implementing a feature that flags potential duplicates and provides options for merging or resolving them. Alternatively, you could design an import process that automatically detects and handles duplicates before adding new entries to the catalog.

Consider the technical implementation of your solution. If the editor needs to manually resolve duplicates, provide clear instructions and visual cues within the user interface. Ensure the system offers sufficient context about the duplicate entries, allowing the editor to make informed decisions. If automation is implemented, thoroughly test its accuracy and robustness to avoid introducing new issues.

To verify the effectiveness of your solution, conduct user testing with personas representing different access levels and device capabilities. Observe how they interact with the system in scenarios involving potential edge cases. Analyze their feedback and identify any remaining areas for improvement. Document all findings and incorporate them into future iterations.

A mobile app user, identified as "Field Technician" persona, attempts to upload photos of completed work orders while experiencing intermittent connectivity. The app displays a progress bar indicating upload initiation but fails to complete the process due to network disruptions. Upon regaining connection, the user refreshes the app, expecting uploaded images to appear in their respective work order records. However, the images remain missing, and the upload status remains incomplete. Examining the device logs reveals repeated "Network unavailable" messages coinciding with the attempted uploads.

Further investigation shows that while the app correctly detects network interruptions and pauses the upload process, it fails to resume automatically upon reconnection. The Field Technician persona might repeatedly attempt uploading photos during intermittent connectivity, leading to frustration and potential data loss. To recover from this defect, a developer could implement a retry mechanism within the upload function. This mechanism would automatically attempt resending the image files when a stable connection is restored.

A reviewer might miss the boundary case where the app experiences several consecutive network interruptions before reconnection. In such scenarios, the current implementation might exhaust available retries or trigger a timeout, preventing successful uploads even after regaining connectivity. The reviewer should ensure the retry mechanism handles prolonged disconnections gracefully by implementing exponential backoff strategies and incorporating a maximum retry limit to prevent infinite loops.

## 20) Persona sign-off checklist

> **1.2.20 · Maya Chen · Product brief**
>
> Define what must be true to consider personas “complete enough” to proceed to architecture (clear roles, permissions, and journeys).
>
> **human review** · Name the affected roles, their rights and the result each should see.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before starting architecture work, product managers must ensure personas are complete. This means clearly defining who uses the product, their actions (permissions), and what success and failure look like for each role. The CTO makes final decisions on persona sign-off.

Personas are based on user research, market analysis, and feedback from stakeholders. Each persona should have a name, a brief description of their background and goals, their typical tasks within the product, and specific examples of successful and unsuccessful interactions with the system. For example, a persona for a "Customer Service Agent" might describe someone who uses the product to resolve customer inquiries, access order history, and escalate complex issues.

To verify a persona is complete, use the following checklist — 1) Does the persona have a unique name? 2) Is there a brief description of their background and motivations? 3) Are their typical tasks within the product clearly defined? 4) Are there examples of successful and unsuccessful interactions with the system from their perspective? If any of these elements are missing, gather additional information through user interviews, surveys, or existing data.

Assume a persona named "Sarah" is a "Marketing Manager." Her description mentions she uses the product to create campaigns, track performance, and analyze customer data. However, there are no examples of successful or unsuccessful interactions. To address this, conduct a user interview with a marketing manager to gather specific scenarios where Sarah might succeed or fail using the product. For example, a successful interaction could be Sarah creating a campaign that achieves its target reach, while a failure could be her struggling to analyze complex data reports.

A potential failure occurs when a persona lacks clear permissions and journeys. This can lead to confusion during architecture design as developers won't know what features each role needs access to or how they will interact with the system. To recover from this, review existing user stories and workflows to define specific permissions required for each task. Additionally, map out typical user journeys for each persona, outlining their interactions with the product at different stages.

The evidence a colleague can inspect includes the complete persona document, user research notes, interview transcripts, and any relevant data sources used to inform the persona creation process. All this information should be tracked in private GitHub issues and reviewed pull requests, ensuring transparency and accountability throughout the development lifecycle. Remember, well-defined personas are crucial for successful product development as they provide a clear understanding of user needs and expectations.

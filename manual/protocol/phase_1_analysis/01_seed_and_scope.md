# Phase 1.1 — Seed & Scope

Teamroom working edition · Draft for independent review

Convert the raw seed into a scoped, testable problem statement and MVP boundary.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Maya Chen · Product manager

## 1) Seed ingestion rules (read-only)

> **1.1.1 · Maya Chen · Product brief**
>
> Read `protocol/ORIGINAL_DESCRIPTION.md` as immutable truth. Do not rewrite it; only derive structured artifacts and questions.
>
> **automatic** · Preserve the original idea during corrections.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

Begin with the exact words the project owner supplied. In a local intake the source is the original request field. In an approved import it is the selected revision of the source record. For work that starts on GitHub, use the issue title, body, repository identifier and issue identifier as they appeared at intake. A later edit is a new input that deserves review. Keep the initial record intact so another person can tell what changed. Maya may write a summary, a requirement or a question in a separate field. She cannot quietly revise the user's words to make a proposal easier to implement.

Suppose the request says, “Library staff need a way to reserve a study room. Two people sometimes choose the last slot.” Record those sentences as given. Extract the user, the intended action and the reported collision. Leave the policy for collisions open. The words do not establish who wins, whether a reservation expires, how many rooms exist or whether visitors can book for themselves. Even a plausible answer to one of these questions would change the product. Keep it in the question list until the assigned human has answered.

Before drafting, compare the captured text with the source. Preserve numbers, negative requirements, quoted examples and meaningful line breaks. Check the source revision and the scope of permitted sharing. If the source contains a password, a customer's personal details or unrelated commercial terms, stop before creating a shared record. Ask the authorized owner to supply a version suitable for that audience. Keep the restricted source in its approved location and record the relationship to the shareable version. A private repository still has readers, so its existence alone cannot establish permission to share a sensitive brief.

Write a short question that exposes the observable difference between the plausible outcomes. For the library, ask what each staff member should see when they confirm the same room at the same time. Offer alternatives only if they help the owner decide. Describe the consequences of an immediate rejection and a waiting list. Avoid promising either path. When the operator answers, save the chosen result, rationale and affected requirement alongside the seed. Keep the rest of the conversation in Decision chat.

Test the record by asking a colleague to reconstruct the request. They should be able to identify which sentences came from the owner, which constraints were added during clarification and which choices are still open. If a proposed requirement cannot be traced to a source or decision, remove it from the accepted scope or request clarification. A request with incomplete prerequisites remains in intake. No branch, code change or outbound work item should follow from reading a seed alone.

After the lead enables work, link the reviewed brief to the permitted source reference and record its revision. A later request to change the collision policy reopens the affected specification. Preserve the old decision and test evidence as history. Repeat the relevant review before a worker implements the revised behavior.

## 2) Seed sufficiency check (pre-automation)

> **1.1.2 · Maya Chen · Product brief**
>
> Determine if the seed is sufficient to start automation without guessing core behavior; if insufficient, ask targeted questions and stop.
>
> **automatic** · Require complete inputs, a grant and explicit activation.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

Maya, the product manager, must decide if a project seed is ready for automation. A seed is a high-level description of what the software should do. It might come from user stories, market research, or even just a rough sketch on a whiteboard. Automation in this context means using tools to generate code, tests, and documentation based on the seed. This step happens before any actual coding begins.

Before Maya can start automating, she needs to make sure the seed is detailed enough. It must clearly define the core functionality of the software without relying on assumptions about how things will work. If the seed is vague or incomplete, Maya needs to ask targeted questions to clarify it. This could involve talking to stakeholders, researching similar projects, or even creating mockups of the user interface.

Maya's role is to gather enough information to create a scoped problem statement and define the Minimum Viable Product (MVP) boundary. The problem statement should clearly articulate the specific problem the software aims to solve. The MVP boundary defines the smallest set of features that need to be implemented for the software to be considered functional.

For example, let's say the seed is — "Build a website for selling books online." This seed is too broad. Maya needs to ask questions like — What types of books will be sold? Will there be physical or digital copies? How will users pay for their purchases? What features are essential for the initial launch?

Once Maya has enough information, she can create a scoped problem statement and define the MVP boundary. The problem statement might read — "Develop an e-commerce platform that allows users to buy and sell both physical and digital books." The MVP boundary could include features like user accounts, product listings, a shopping cart, and a secure payment gateway.

If Maya encounters missing information during this process, she needs to stop and seek clarification from the CTO. This ensures that the automation process starts with a solid foundation. For instance, if the seed doesn't specify how users will be authenticated, Maya would need to consult with the CTO to determine the appropriate authentication method.

Maya documents her findings in a private GitHub issue, including the original seed, the clarified problem statement, and the defined MVP boundary. This allows other team members to review her work and provide feedback. The CTO then formally approves the plan before any automation can begin.

Let's say the seed is — "Create a mobile app that lets users track their daily water intake." This seems straightforward enough, but Maya needs to dig deeper. She asks questions like — What kind of data will the app collect? Will it just record the amount of water consumed or also track other beverages? How will users input their data? Manually entering each glass or using a sensor? What are the target platforms (iOS, Android)?

During this process, Maya discovers that the seed lacks information about how the app will handle user authentication. The original seed doesn't mention if users need to create accounts, log in with existing social media profiles, or remain anonymous. This omission could lead to significant complications during automation. Without knowing the authentication requirements, the tools might generate code for unnecessary features or miss essential security measures.

To recover from this defect, Maya raises a GitHub issue highlighting the missing information and its potential impact on automation. She requests clarification from the CTO about the desired user authentication method. Once the CTO provides guidance, Maya updates the problem statement and MVP boundary accordingly. The evidence before recovery is the incomplete seed and potential for code generation errors. After recovery, the updated problem statement and MVP boundary clearly define the required authentication features, allowing for accurate automation. A reviewer might miss a boundary case where user data privacy needs are not explicitly addressed in the seed. This could lead to the omission of crucial security measures during automation, exposing sensitive user information.

## 3) Canonical “one-liner”

> **1.1.3 · Maya Chen · Product brief**
>
> Extract a single sentence describing what the product is and what outcome it produces for the target user.
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Write a "one-liner" describing the product and its outcome for the target user. This sentence must be concise, unambiguous, and capture the essence of what the product does and how it benefits users.

The "one-liner" serves as a foundational document, guiding development efforts and ensuring everyone involved understands the core purpose of the project. It acts as a reference point throughout the development lifecycle, helping to keep the team focused on delivering value to the target user. A well-crafted "one-liner" can also be invaluable for communicating the product's purpose to stakeholders, investors, and potential users.

Before crafting the "one-liner," gather all relevant information about the product's intended functionality and user needs. Understand the problem the product aims to solve and the desired outcome for the target user. Consider factors like time zones, scheduling complexities, and user preferences when defining the scope of the product. The input for this step is a thorough understanding of the event planner's requirements and the target user's pain points.

The "one-liner" should be written from the perspective of the target user, clearly stating what the product does and how it benefits them. For example, in the case of an event planner that allows users to change meeting times across time zones, a suitable "one-liner" could be — "Easily reschedule meetings with colleagues across different time zones, ensuring everyone's availability."

To verify the accuracy of the "one-liner," ensure it accurately reflects the product's functionality and user benefits. Review the document with stakeholders and subject matter experts to gather feedback and refine the wording as needed. If evidence is missing or unclear, conduct further research or interviews to gather the necessary information.

A potential failure scenario could involve a poorly worded "one-liner" that fails to accurately capture the product's essence or user benefits. This could lead to miscommunication, confusion, and ultimately, a product that does not meet user expectations. To recover from this, revise the "one-liner" based on feedback and ensure it clearly and concisely conveys the product's value proposition.

A colleague can inspect the original brief for the project, which should include the approved "one-liner." The evidence is readily available in the private GitHub repository, specifically within the issue dedicated to defining the product scope.

Consider a scenario where the "one-liner" for an event planning tool reads — "Effortlessly manage your events by creating invitations and sending reminders." While seemingly clear, this statement lacks specificity about time zone handling. During testing, users in different time zones reported receiving reminder emails at incorrect times, leading to confusion and frustration.

The initial evidence pointed towards a faulty time zone conversion algorithm within the system. The logs showed that the application was using the user's local time instead of considering their specified time zone for sending reminders. This discrepancy between the intended and actual behavior highlighted a critical gap in the "one-liner," which failed to explicitly mention time zone management as a core feature.

After identifying this defect, the team revised the "one-liner" to — "Effortlessly manage events across different time zones by creating invitations and sending reminders at the correct time for each attendee." This updated statement clearly communicates the product's ability to handle time zone variations, ensuring better alignment between user expectations and actual functionality. A reviewer might miss a boundary case where users manually override the system-suggested time for an event, potentially leading to inaccurate reminders if not explicitly addressed in the "one-liner" or documented elsewhere.

## 4) Target user & context

> **1.1.4 · Maya Chen · Product brief**
>
> Identify the primary persona, their environment, and what “normal day” constraints apply (devices, connectivity, workflows).
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Instruction — Define the target user and their context for the "field worker records a measurement when the device loses connectivity" seed.

The first step in converting a raw idea into a testable problem statement is understanding who will use the solution and where they operate. This defines the constraints and expectations that shape the design. For our example, the target user is a field worker using a mobile device to record measurements in remote locations. Their environment often involves limited or intermittent connectivity due to factors like distance from cell towers or dense foliage.

To accurately capture their context, consider their typical workday. What tasks do they perform? How frequently do they need to record measurements? What other tools or systems do they use? Are there specific workflows or regulations that influence their actions? For instance, a field worker might need to record temperature readings every hour throughout the day, and these readings must be synced with a central database upon regaining connectivity.

Action — Identify three key constraints imposed by the target user's environment and workflow. Verify each constraint with direct observation or user feedback. If evidence is missing, conduct interviews or surveys to gather insights.

One potential constraint is the device's battery life. Field workers often operate in areas without access to readily available charging points, so the device needs to be energy-efficient. Another constraint could be the size and weight of the device, as field workers need to carry it comfortably during their work activities. Finally, the user interface should be intuitive and easy to use, even under potentially stressful conditions or with limited visibility due to environmental factors.

Example — Assume a field worker uses a ruggedized tablet with GPS capabilities for recording soil moisture levels. The device's battery life lasts for eight hours on a single charge, and the user interface must be simple enough to operate with gloved hands. The target user operates in diverse environments, ranging from dense forests to open fields, requiring the device to withstand dust, rain, and temperature fluctuations.

Failure — A colleague claims the field worker's primary concern is data accuracy, not battery life. The evidence suggests otherwise, as user feedback highlights the importance of prolonged operation time.

Recovery — Review the original seed and user feedback documentation. Conduct a follow-up interview with the field worker to clarify their priorities and concerns. Analyze the technical specifications of existing devices used in similar environments to understand the trade-offs between battery life and performance.

 Evidence — A colleague can inspect the recorded interviews, user feedback forms, and device specifications document for this information. This evidence supports the identified constraints and helps ensure that the solution addresses the real needs of the target user.

## 5) Problem statement

> **1.1.5 · Maya Chen · Product brief**
>
> Rewrite the problem in a measurable, falsifiable form (“today vs desired future”).
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Maya, the product manager, starts by clearly defining the problem from the initial seed. This means translating vague ideas into a concrete statement that outlines the current situation ("today") and the desired future state. The goal is to capture the essence of what needs to be improved or changed.

The problem statement should be measurable, meaning it can be quantified or assessed using specific metrics. It also needs to be falsifiable, implying that there are ways to prove it wrong through testing and observation. For example, instead of saying "Users find the website slow," a measurable and falsifiable problem statement would be "The average page load time exceeds 3 seconds for 80% of users."

Once Maya has drafted a problem statement, she submits it as a new GitHub issue, clearly labeling it with relevant keywords. The CTO reviews the proposed problem statement, ensuring it aligns with the overall product vision and strategic goals. If approved, the CTO assigns the issue to the development team.

Let's consider an example — Imagine the seed is "Users struggle to find information on our website." Maya refines this into a measurable, falsifiable problem statement — "The average time users spend searching for specific product information exceeds 2 minutes, leading to a 10% cart abandonment rate." This statement quantifies the issue and connects it to a tangible outcome (cart abandonment).

If evidence is missing to support the claims in the problem statement, Maya needs to gather it. She might conduct user surveys, analyze website traffic data, or review customer support tickets. If the evidence contradicts the initial problem statement, Maya must revise it accordingly. This iterative process ensures that the problem statement accurately reflects the user's experience and guides development efforts effectively.

A colleague reviewing the GitHub issue can inspect the problem statement itself, any supporting evidence uploaded by Maya (e.g., survey results, website analytics), and the CTO's approval comment. They can assess the clarity, measurability, and falsifiable nature of the statement, ensuring it sets a clear foundation for the development process.

Consider a seed — "Our checkout process is confusing." Maya translates this into — "More than 15% of users abandon their carts during the checkout process due to difficulty understanding the payment options." This statement is measurable (abandonment rate) and falsifiable (we can track cart abandonment and user feedback on payment options). She adds evidence from a recent A/B test showing a 17% abandonment rate for the current checkout flow compared to a control group with a 10% rate. The CTO approves the problem statement, assigning it to the development team.

Now imagine the defect symptoms are "Users report getting stuck on selecting shipping options" and "The error message when entering an invalid address is unclear." Evidence before recovery might include user support tickets complaining about these issues, heatmaps showing users spending excessive time on the shipping selection page, and session recordings capturing users struggling with the address validation process. After recovery, evidence could show a decrease in support tickets related to checkout, improved heatmap data indicating smoother navigation through the shipping options, and session recordings demonstrating users easily completing the address entry without errors.

A reviewer might miss the boundary case where a user has a valid address but enters it incorrectly due to typos. This scenario can lead to an unclear error message, causing frustration and potentially abandonment. To address this, Maya should include specific examples of potential input errors and how the system handles them in the problem statement or supporting documentation. The evidence could then demonstrate that the system now provides clear and helpful error messages for various input scenarios, ensuring a smooth checkout experience even for users making minor mistakes.

## 6) Success criteria (“done means…”)

> **1.1.6 · Maya Chen · Product brief**
>
> Define observable success for the MVP (what the user sees/does, and what “works” means).
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Operational Instruction — Define the success criteria for an MVP that allows a catalog editor to import a list containing duplicate product codes.

The original brief states the problem — A catalog editor imports a list containing duplicate product codes and there's no way to handle them. This creates confusion and potential errors in the catalog. The seed assumes the user will be importing a CSV file with product codes. It also assumes the system needs to identify duplicates, flag them, and provide options for the editor to resolve them.

Prerequisites — Before starting this process, ensure you have access to the relevant documentation, including the original brief and any existing design specifications. Familiarize yourself with the current import process and how product codes are handled within the system.

Action Steps — 1) Define what constitutes a "duplicate" product code for the MVP. 2) Determine the user interface elements required for displaying duplicates to the editor. 3) Specify how the system will flag duplicate entries in the imported list. 4) Outline the options available to the editor for resolving duplicates (e.g., merging, skipping, manually selecting). 5) Define the expected behavior of the system after a duplicate is resolved.

Worked Example — Input — A CSV file with product codes "ABC123", "DEF456", "ABC123", and "GHI789". Expected Outcome — The system displays "ABC123" as a duplicate. It offers options to merge, skip, or manually select the duplicate entry. After selecting "merge," the final list contains only "ABC123", "DEF456", and "GHI789."

Plausible Failure — The system fails to identify duplicates correctly due to inconsistencies in product code formatting within the imported file. Recovery — Implement a data cleaning step before duplicate detection that standardizes product code formatting. This could involve removing spaces, converting to uppercase, or applying other consistent transformations.

Evidence — The success criteria for this MVP are documented as GitHub issue #123 with specific details on how duplicates are defined, flagged, and resolved. The issue includes wireframes of the user interface elements, a detailed description of the system's behavior after resolving duplicates, and test cases to verify each aspect of the functionality.

The editor imports a CSV file containing "ABC123", "DEF456", "ABC123", and "GHI789". The system displays "ABC123" as a duplicate, offering options to merge, skip, or manually select the entry. When the editor chooses "merge," the final list displayed shows only "ABC123", "DEF456", and "GHI789". However, upon clicking "Save", an error message appears stating "Duplicate product codes detected." The system logs this error and reverts to the original imported list without any changes.

Inspecting the GitHub issue #123 reveals that the success criteria for resolving duplicates includes a requirement for the system to update the catalog database after successful merging. The evidence suggests that the database update step is failing, leading to the error message and rollback. This could be due to an issue with the database connection, a faulty SQL query, or a permission problem.

A boundary case the reviewer might miss is what happens when the editor chooses "skip" for a duplicate entry. The success criteria should explicitly state that skipping a duplicate should not affect any other product codes in the list and that the system should continue processing the remaining entries. The reviewer needs to verify this behavior through testing, ensuring that skipping a duplicate doesn't cause unintended consequences or errors downstream.

## 7) MUST_HAVE_MVP expansion

> **1.1.7 · Maya Chen · Product brief**
>
> Turn each MVP bullet into a short requirement sentence that can later become acceptance criteria.
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Maya, the product manager, must convert the raw seed into a scoped, testable problem statement and Minimum Viable Product (MVP) boundary. This involves identifying the core functionality needed to validate the initial concept and gather user feedback. The MVP should be clearly defined with specific features and boundaries to guide development and testing.

The input for this process is the original brief outlining the high-level idea or need. It might describe a problem, an opportunity, or a desired outcome. Prerequisites include a shared understanding of the target audience, their needs, and the overall business goals. Maya should also have access to relevant market research, competitive analysis, and any existing technical documentation.

The first action is to decompose the seed into smaller, manageable components. Each component represents a potential feature or functionality that could be part of the MVP. Maya should prioritize these components based on their impact on user value and feasibility of implementation. The next step is to formulate a problem statement that clearly defines the specific issue the MVP aims to address. This statement should be concise, actionable, and focused on the user's perspective.

For example, if the seed was "Create an app for ordering groceries online," Maya might decompose it into components like "Search for products," "Add items to cart," "Select delivery time slot," and "Checkout process." The problem statement could then be — "Users struggle to efficiently order groceries due to limited options, inconvenient store visits, and lack of real-time availability information."

Once the problem statement is defined, Maya needs to turn each MVP bullet point into a short requirement sentence. This will serve as acceptance criteria for later development and testing. Each requirement should be specific, measurable, achievable, relevant, and time-bound (SMART). For instance, "Search for products" could become — "Users can search for products by name, category, or brand with accurate results displayed within 2 seconds."

A plausible failure scenario is that a requirement lacks clarity or is too broad. This can lead to misinterpretations during development and testing, resulting in features that don't meet user needs. To recover from this, Maya should collaborate with developers to refine the requirement, ensuring it is specific enough to be testable and unambiguous for implementation.

Evidence of successful completion of this step includes a documented problem statement and a set of well-defined requirement sentences for each MVP feature. These documents can be reviewed by other stakeholders to ensure alignment and clarity. A colleague can inspect these documents in the private GitHub issue dedicated to this stage.

## 8) NICE_TO_HAVE triage

> **1.1.8 · Maya Chen · Product brief**
>
> Classify nice-to-haves into backlog categories (later release, stretch goal, out-of-scope).
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Maya, the product manager, must triage "nice-to-have" features for a software project. These are enhancements beyond the core functionality defined in the initial seed document. The goal is to categorize these features into three backlog categories — later release, stretch goal, or out-of-scope. This categorization helps prioritize development efforts and manage expectations.

The input for Maya's triage process is a list of "nice-to-have" features gathered from various sources like user feedback, market research, and internal brainstorming sessions. These features are typically described in natural language, outlining the desired functionality or improvement. Prerequisites for effective triage include a clear understanding of the project's scope, existing functionalities, and development constraints.

Maya begins by reviewing each "nice-to-have" feature individually. She analyzes its potential impact on user experience, alignment with the project's overall goals, and feasibility within the given time and resource constraints. For instance, if a feature involves complex integrations or requires significant architectural changes, it might be classified as a stretch goal or out-of-scope.

Consider the "nice-to-have" feature — "Allow users to switch to high contrast view on shared tablets." Maya assesses its impact – improving accessibility for visually impaired users. Alignment – it supports the project's goal of inclusivity. Feasibility – implementing this feature might require adjusting UI elements and potentially modifying existing rendering logic, but it seems achievable within the current development cycle. Therefore, Maya classifies this feature as a "later release" priority.

A potential failure scenario arises when insufficient evidence exists to confidently categorize a "nice-to-have" feature. For example, if user feedback is ambiguous or technical feasibility remains unclear, Maya would raise a GitHub issue highlighting the uncertainty. This allows for further discussion and investigation within the development team. The CTO, ultimately responsible for making formal decisions, can then review the evidence and provide guidance on the appropriate backlog category.

The evidence supporting Maya's triage decisions is documented in private GitHub issues linked to each "nice-to-have" feature. These issues contain detailed descriptions of the feature, its potential impact, alignment with project goals, feasibility assessment, and the chosen backlog category. This transparent documentation allows for review and scrutiny by other team members, ensuring consistency and accountability throughout the process.

Consider the "nice-to-have" feature – "Enable users to share project progress reports via email." Initial user feedback suggests this would be helpful for team collaboration and client communication. However, upon further investigation, Maya discovers that the existing reporting system lacks an email integration API. This means developing a new module specifically for email functionality, which could significantly impact development time and resources.

Maya also analyzes the potential user adoption rate. While sharing reports via email seems convenient, it might not be the primary communication channel for most users. Existing collaboration tools within the platform already facilitate effective information sharing. Based on this evidence, Maya categorizes "Enable users to share project progress reports via email" as a "stretch goal." This acknowledges its potential value while recognizing the development constraints and prioritizes other features with higher immediate impact.

A boundary case reviewer might miss is the scenario where users primarily rely on external communication tools for sharing project updates. If the primary use case involves sharing reports outside the platform's ecosystem, the email integration becomes more crucial. The initial evidence focused on internal collaboration, but missing this external perspective could lead to an inaccurate backlog categorization. To avoid such oversights, Maya ensures thorough user research encompassing diverse communication patterns and workflows.

## 9) Constraints & non-goals

> **1.1.9 · Maya Chen · Product brief**
>
> Translate constraints into explicit rules that will affect architecture and scope (e.g., “no accounts”, “offline-first”).
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the project constraints and non-goals based on the original brief. This step ensures everyone understands what the project can and cannot do. List each constraint as a clear rule that will impact architecture and scope. For example, "no accounts" means no user authentication or profile management.

The input for this step is the original project brief provided by the product manager. The prerequisite is a basic understanding of software development principles and constraints. A well-defined constraint should be specific, measurable, achievable, relevant, and time-bound (SMART). For instance, "Offline-first functionality" means the application must function without an internet connection for core features.

Start by listing all explicit limitations mentioned in the original brief. Then, identify potential implicit constraints based on the project's goals. Discuss these with the product manager to ensure clarity and alignment. For example, if a trail guide app prioritizes simplicity, a constraint might be "no complex map editing tools."

Consider a hypothetical case — a trail guide saves a route as a draft, and a colleague requests a preview. A constraint could be "previews only show saved routes, no real-time tracking." This rule directly impacts the scope by limiting the functionality of the preview feature.

If evidence is missing for a claimed constraint, investigate further. Review meeting notes, emails, or any relevant documentation to clarify the intention. If ambiguity persists, schedule a discussion with the product manager to resolve the issue. Remember, a clear understanding of constraints is crucial for successful project execution.

A potential failure scenario occurs when a team member misinterprets a constraint, leading to unintended consequences during development. For example, assuming "offline-first" means no data synchronization at all, instead of limited synchronization capabilities. To recover from this, immediately halt development and convene a meeting with the product manager to clarify the intended meaning of the constraint. Revise the project plan and documentation accordingly.

Consider this scenario — The trail guide app aims to provide offline route navigation but allows users to share their current location with contacts during a hike. A developer implements real-time location sharing, assuming it's a valuable feature despite the "offline-first" constraint. This leads to unexpected behavior when users attempt to navigate without internet access – the app attempts to constantly send and receive location updates, draining battery life and causing performance issues.

The defect symptoms include excessive battery drain, slow response times, and potential crashes during offline navigation. The evidence before recovery might be user complaints about rapid battery depletion and bug reports detailing erratic app behavior when offline. Post-recovery, the "offline-first" constraint is clearly documented in the code comments and project documentation, emphasizing that location sharing functionality is disabled while offline. This ensures developers understand the limitation and avoid similar errors.

A reviewer might miss a boundary case where users access the shared location feature briefly online, then switch to offline mode mid-hike. The app should gracefully disable real-time updates in this scenario, but the developer's initial implementation might lead to continued attempts at sending location data, even with no internet connection. This highlights the need for thorough testing across various usage scenarios to ensure constraints are consistently enforced.

## 10) Examples → requirements

> **1.1.10 · Maya Chen · Product brief**
>
> Convert the seed’s examples into concrete input → behavior → output expectations.
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Convert each example provided in the seed into a concrete requirement. A requirement must clearly define the input, the expected behavior of the system, and the resulting output. This transformation ensures that vague examples are translated into testable assertions.

Assume the research team has archived a collection of digital artifacts. A user needs to restore a specific item from this archive. The seed might include examples like "User searches for 'document X' and retrieves it" or "User selects a date range and gets all items from that period." These are starting points, not yet requirements.

First, identify the inputs for each example. In the first example, the input is "search term 'document X'." For the second, it's "date range." Next, define the expected behavior. The system should "locate and return the document matching 'document X'" in the first case, and "retrieve all items archived within the specified date range" in the second. Finally, specify the output — "the retrieved document" for the first example and "a list of archived items" for the second.

Let's formalize this with a concrete requirement based on one example — Input — User enters search term "report Y". Behavior — System locates and retrieves the report matching "report Y". Output — The system displays the retrieved report to the user. Verification — Automated testing can simulate a user inputting "report Y" and then verify that the correct report is displayed. If the test fails, investigate why the system isn't retrieving the expected report.

A potential failure scenario is a mismatched search term. For example, if the user types "reporr Y" instead of "report Y," the system might not find the desired document. The recovery process involves refining the input validation logic to handle minor typos or variations in capitalization. This can be achieved through regular expressions or fuzzy matching algorithms.

To track this requirement and its verification, create a GitHub issue with a clear title like "Requirement — Search for Report by Name." Document the input, behavior, output, and verification method within the issue. Attach any relevant test code as a pull request for review and approval. This ensures transparency and traceability throughout the development process.

Consider an example from the seed — "User browses archived items by category." This needs to be converted into a requirement. The input is "user selection of a category from a list." The expected behavior is "the system displays all items belonging to that selected category." The output is "a filtered list of archived items matching the chosen category." Verification involves presenting various categories to the user and confirming that the displayed items accurately reflect those belonging to each category.

However, a defect might arise where the system fails to display items from certain categories. A user selects "scientific papers" but only receives a handful of irrelevant results. Examining the logs before recovery reveals no errors during category selection or data retrieval. The database schema is checked and confirmed to contain all necessary categories and their associated items.

After investigation, it's discovered that the system was incorrectly filtering based on a deprecated field in the database. This field had been replaced with a new one for category assignments, but the old filter logic remained active. Updating the code to use the correct field resolves the issue. The reviewer might miss the boundary case where a user selects a very specific sub-category within "scientific papers," such as "quantum physics." Ensuring that the system handles nested categories correctly requires additional testing beyond simply verifying major category functionality.

## 11) Key nouns → candidate entities

> **1.1.11 · Maya Chen · Product brief**
>
> List the main nouns and decide which are true domain entities vs incidental terms.
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Identify all nouns in the original brief — “A conference organizer exports a schedule for an accessible mobile view.”

Next, separate these nouns into two categories — domain entities and incidental terms. Domain entities are core concepts within your system. Incidental terms describe external contexts or actions not directly part of the system's functionality. For example, "conference organizer" is likely a domain entity representing the user interacting with your system. Conversely, "exports" is an action verb describing how data is transferred, making it an incidental term.

Create a table listing each noun and classifying it as either a domain entity or an incidental term. Justify your classification based on its relevance to the core functionality of your system. For example, "schedule," "accessible," and "mobile view" are likely domain entities as they directly relate to the data being managed and presented.

Assume the conference organizer is a person using a web application. This assumption allows us to treat "conference organizer" as a user entity within our system. We can also assume that the schedule contains information about events, speakers, and timeslots. These are likely domain entities representing core components of the system's data model.

Consider the following example — “A conference organizer wants to see the schedule for tomorrow’s talks on their phone.”

Using your table from step 2, identify which nouns represent potential domain entities relevant to this statement. In this case, "conference organizer," "schedule," "talks," and "phone" could be considered domain entities.

If evidence is missing for a particular noun classification, consult the original brief or gather additional information from stakeholders. For instance, if the brief doesn't explicitly mention specific types of talks, you might need to clarify with the product manager whether the system should handle different talk categories (e.g., keynote, panel discussion).

In this example, the "schedule" is a domain entity representing a structured collection of events. The "talks" are likely sub-entities within the schedule, each containing details about the event's title, speaker, and time slot. The "phone" might represent a specific device type or platform that the user interacts with.

A colleague reviewing your work can inspect the table you created in step 2, which lists all nouns from the brief and their classifications. They can also examine any additional notes or clarifications made during the process. This evidence demonstrates your understanding of the key concepts within the problem statement and helps ensure a shared definition of the domain entities involved.

Imagine the brief states — "A user can view their saved articles on any device." The initial noun list includes "user," "articles," "device." "User" is likely a domain entity representing an individual interacting with the system. "Articles" are probably domain entities, as they're core data managed by the system. However, "device" might be incidental, describing how users access the system rather than a core concept within it.

A user reports that saved articles don't appear on their tablet, despite appearing correctly on their phone. The evidence before recovery is — the user logs in on both devices, confirms they have saved articles, but only sees them on their phone. The device settings are consistent across both. The code review might reveal a hardcoded platform check within the article retrieval logic, favoring mobile over tablet. This suggests "device" was incorrectly treated as a domain entity, leading to the defect.

After recovery, the code now retrieves articles based on user ID and not specific device type. Evidence after recovery is — the user can now view saved articles on both devices. The reviewer might miss a boundary case where users save articles offline on one device and expect them to sync across all devices upon reconnecting. This highlights the need for further analysis of "device" interactions beyond simple access points, potentially requiring additional domain entities like "offline state" or "sync status."

## 12) Key verbs → candidate actions

> **1.1.12 · Maya Chen · Product brief**
>
> List the main verbs and decide which are core user actions vs background system actions.
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Operational Instruction — Convert the seed "Library staff reserve study rooms" into a scoped, testable problem statement and MVP boundary.

The seed provides a high-level concept but lacks specifics. To define a testable problem, we need to identify key verbs and their associated actions. This involves understanding how users interact with the system and what they aim to achieve.

Inputs & Prerequisites — The original seed statement "Library staff reserve study rooms" is the sole input. Assumptions include — existing library infrastructure, staff needing to reserve rooms for various purposes (study sessions, meetings), and a desire to streamline this process. Maya, as product manager, will gather further context from stakeholders if needed.

Actions — 1) Identify Key Verbs — Extract verbs from the seed like "reserve," "choose," "access," "confirm." 2) Define Candidate Actions — For each verb, list possible actions — "reserve a room for a specific date/time," "select a room based on capacity/features," "view available rooms," "confirm reservation details." 3) Categorize Actions — Separate user actions (e.g., choosing a room) from system actions (e.g., updating availability). 4) Scope the MVP — Focus on core user actions for the initial version, e.g., reserving a room and confirming details.

Worked Example — Seed — "Library staff reserve study rooms." Key verbs — reserve, choose. Candidate actions — reserve a room for a specific date/time, select a room based on capacity/features. MVP scope — Allow staff to reserve a study room with a chosen date/time and view available rooms based on capacity.

Plausible Failure & Recovery — If the system cannot accurately display available rooms, investigate database connectivity issues or incorrect data formatting. Verify database connections and query syntax. If the issue persists, escalate to the CTO for further troubleshooting.

Evidence — The product manager documents identified key verbs, candidate actions, categorized actions, and the MVP scope in a private GitHub issue. This issue serves as evidence of the problem statement and its refinement into a testable scope.

Consider the verb "choose." A user wants to select a study room based on capacity. Candidate actions could include — selecting a room from a list displayed by capacity, filtering rooms by capacity using search criteria, or interactively visualizing available rooms on a map with capacity indicators. The MVP should prioritize a clear and intuitive way for users to choose rooms based on capacity.

A defect might manifest as the system displaying all rooms regardless of capacity, rendering the selection process ineffective. A user attempting to select a room for 5 people might see a list of rooms ranging from 1 to 20 capacities, overwhelming them and hindering their choice. Evidence before recovery could include screenshots of the interface displaying an unfiltered room list, user feedback reporting confusion and difficulty selecting appropriate rooms, and log files showing no capacity-based filtering being applied.

After implementing a fix, the system should now display only rooms with sufficient capacity when a user selects a specific number of attendees. Evidence after recovery would include updated screenshots demonstrating filtered room lists based on chosen capacity, positive user feedback confirming ease of selection, and log files reflecting successful application of capacity-based filtering. A boundary case a reviewer might miss is the handling of mixed-capacity rooms. Does the system allow users to choose rooms with multiple capacities (e.g., 5-10 people) or does it require selecting a single capacity?

## 13) MVP boundary (“what we will NOT build”)

> **1.1.13 · Maya Chen · Product brief**
>
> Write explicit exclusions to prevent scope creep and to keep automation deterministic.
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the MVP boundary ("what we will NOT build") as a list of explicit exclusions to prevent scope creep and keep automation deterministic. This prevents features from being added without proper review and planning. The CTO makes formal decisions on all boundary changes, ensuring alignment with product vision.

The input for this procedure is a raw seed, which outlines the initial concept or problem statement. Prerequisites include a shared understanding of the product goals and target audience. Maya, the product manager, is responsible for defining the MVP boundary based on user needs and technical feasibility. The CTO has final approval authority on all boundary decisions.

First, identify core functionalities that directly address the user need defined in the seed. These will form the foundation of the MVP. Next, list features that are desirable but not essential for achieving the core value proposition. These should be clearly marked as "out of scope" for the initial release. Document each exclusion with a brief justification, explaining why it is deferred and its potential impact on future development.

For example, if the seed proposes an online learning platform, the MVP boundary might exclude features like gamification elements, personalized learning paths, and offline access. These features could be added later based on user feedback and market demand.

A possible failure scenario occurs when new feature requests emerge during development. A colleague might propose adding a "social sharing" feature to the learning platform, arguing that it would enhance user engagement. To recover from this, Maya needs to reiterate the defined MVP boundary and explain the rationale behind excluding social sharing. She should emphasize the importance of staying focused on core functionalities for the initial release.

Evidence of this process is documented in a private GitHub issue dedicated to the MVP boundary. This issue contains the initial seed, the finalized list of exclusions with justifications, and any discussions or decisions regarding boundary changes. A colleague can review this issue to understand the rationale behind the defined scope and track any modifications made over time.

Consider a seed for a mobile app that allows users to track their daily water intake. The initial concept focuses on logging water consumption and visualizing progress over time. During development, a developer suggests adding a feature to automatically detect water consumption based on phone usage patterns. This could involve analyzing accelerometer data or GPS location to infer when the user is likely drinking water. However, this functionality falls outside the defined MVP boundary because it relies on complex sensor data processing and might introduce privacy concerns.

The defect symptoms would manifest as code implementing the automatic detection feature without proper review or approval. Evidence before recovery might include a new branch in the repository with modified code files related to sensor integration and data analysis. After recovery, this branch would be deleted, and the developer would be guided to focus on core functionalities like logging water intake manually. The issue would be documented in the private GitHub issue dedicated to the MVP boundary, clearly stating the rationale for excluding automatic detection and emphasizing the importance of adhering to the defined scope.

A reviewer might miss a boundary case where the developer proposes integrating with a third-party API that provides weather data related to hydration recommendations. While seemingly unrelated to core functionalities, this integration could subtly expand the app's scope beyond its initial purpose. The reviewer should scrutinize any proposed integrations and assess their potential impact on the defined MVP boundary, ensuring they remain aligned with the core value proposition of tracking water intake.

## 14) Assumptions (temporary, explicit)

> **1.1.14 · Maya Chen · Product brief**
>
> If you must proceed without information, record assumptions as temporary and generate questions to confirm.
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Start by reviewing the original brief from Maya, the product manager. This document outlines the high-level goal of the project — a small event planner application needs to allow users to change meeting times across different time zones. The brief may not yet include all necessary details, so you need to identify what information is missing and how to obtain it.

Document any temporary assumptions you make based on the available information. For example, you might assume that the application will primarily support meetings in major cities with standard time zones. Clearly state these assumptions as "temporary" and record questions to confirm them with Maya. This could include — "What are the specific time zones supported by the application?" or "Are there any special considerations for handling daylight saving time?".

Next, define the problem statement within a clearly scoped boundary. This should be a concise description of the specific functionality you're addressing. For instance, the problem statement might be — "Develop a feature allowing users to change meeting times in the event planner application while accurately accounting for different time zones." This statement focuses on a single aspect of the larger project and avoids unnecessary complexity.

Based on this scoped problem statement, define the Minimum Viable Product (MVP) boundary. The MVP should include only the essential features required to demonstrate the core functionality. In this case, the MVP might involve — allowing users to select a meeting time in their local timezone and automatically displaying the corresponding times in other relevant time zones.

Consider the following example scenario — A user schedules a meeting for 10:00 AM PST (Pacific Standard Time). The application should then display the equivalent meeting time in EST (Eastern Standard Time), which is 1:00 PM EST. This demonstrates the core functionality of converting times across different time zones.

A potential failure could occur if the application incorrectly calculates the time difference due to a bug in the time zone conversion logic. To recover from this, implement robust error handling and logging mechanisms. If an incorrect time is displayed, the system should log the error and provide a clear message to the user, suggesting they double-check the meeting time or contact support.

A colleague reviewing your work can inspect the documented assumptions, problem statement, MVP boundary, code implementation, and test cases to verify the accuracy and completeness of your approach. This ensures transparency and allows for collaborative feedback throughout the development process.

Let's say your initial assumption is that the application will primarily support meetings in major cities with standard time zones. During testing, you encounter an issue where a user attempts to schedule a meeting in Tokyo, Japan (JST), which observes daylight saving time differently from most other regions. The application incorrectly calculates the meeting time in PST, resulting in a discrepancy of several hours. This symptom indicates that the assumption about standard time zones might be too narrow and needs further clarification.

Before recovery, the evidence suggests a potential defect in the time zone conversion logic. The application logs indicate an incorrect calculation for the JST to PST conversion, highlighting a mismatch between expected and actual meeting times. Additionally, user feedback confirms that the displayed meeting time is significantly different from their intended schedule. This discrepancy points towards a limitation in handling time zones with unique daylight saving practices.

After implementing a fix that accounts for various daylight saving time conventions, the application accurately converts JST to PST, ensuring the displayed meeting times align with user expectations. The log entries now reflect the correct conversion, and user feedback confirms the resolution of the issue. However, a reviewer might miss a boundary case where a user schedules a meeting in a region that does not observe daylight saving time at all. This scenario requires further testing to ensure the application handles such cases correctly and avoids any unintended time discrepancies.

## 15) Open questions generation

> **1.1.15 · Maya Chen · Product brief**
>
> For every ambiguous entity/action, generate a specific question whose answer changes behavior or architecture.
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When an ambiguous entity or action appears in the problem statement, generate a specific question whose answer changes the software's behavior or architecture. This process ensures that all potential aspects of the design are considered and documented.

The input to this procedure is the raw seed document outlining the initial problem and desired outcome. The prerequisite is a working understanding of the project goals as defined in the original brief. The CTO ultimately makes decisions on architecture, but Maya, the product manager, drives this question generation process.

First, identify all entities and actions within the problem statement that lack clear definition or purpose. For example, if the seed document states "the system should notify users when data is lost," the entity "data" and the action "notify" require further clarification. Generate a specific question for each ambiguous element. Questions should be framed to elicit answers that directly impact how the software functions or its underlying structure.

Consider the example of a field worker recording measurements when their device loses connectivity. A potential open question could be — "What constitutes 'data loss' in this scenario?" The answer to this question influences whether the system tracks specific data points, monitors overall connection status, or implements a different mechanism for handling disconnections.

If evidence is missing for an open question, document the gap and its potential impact on the software design. This allows for informed discussion with stakeholders and facilitates a more comprehensive understanding of the problem space. For instance, if the answer to "What constitutes 'data loss'?" remains unclear, document this uncertainty and explore potential scenarios based on assumptions about data types and user expectations.

A plausible failure in this process occurs when questions are too broad or fail to elicit actionable information. For example, asking "How should the system handle connectivity issues?" is too general. Recover by refining the question to focus on specific aspects, such as — "What happens to recorded measurements if the device loses connection mid-recording?" This targeted approach ensures that the generated questions drive meaningful architectural decisions.

A colleague reviewing this work can inspect the open questions generated for each ambiguous entity or action within the problem statement. They can assess the specificity and clarity of the questions, evaluate their potential impact on software behavior, and identify any gaps in evidence requiring further investigation.

Consider the scenario where the seed document mentions "the system should allow users to share data securely." The open question generation process reveals several ambiguities. For instance, what constitutes "secure sharing"? Does it involve encryption, access controls, or both? How is user consent handled for data sharing? What happens if a user attempts to share sensitive information beyond the defined limits?

To address these ambiguities, specific questions are generated — "What encryption algorithms will be used for secure data transmission?" "How will user permissions and access levels be implemented to control data sharing?" "What mechanisms will be in place to prevent users from sharing unauthorized or sensitive information?" Answering these questions clarifies the technical implementation details and defines the boundaries of acceptable data sharing within the system.

Before recovery, the evidence might only state that "secure sharing" is a requirement without specifying how it's achieved. After applying this process, the evidence includes detailed answers to the open questions, outlining the chosen encryption methods, access control mechanisms, and safeguards against unauthorized sharing. A reviewer might miss the boundary case of users attempting to share data through unintended channels, such as external APIs or file uploads. This highlights the importance of considering all potential user actions and designing robust security measures accordingly.

## 16) Risk register (seed-level)

> **1.1.16 · Maya Chen · Product brief**
>
> Identify high-risk unknowns (legal/security/data correctness/complexity) and note mitigation paths.
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Create a risk register in a new private GitHub issue as soon as you receive the project seed. This register details potential issues that could impact your software development and outlines strategies to mitigate them. The goal is to identify high-risk unknowns early on, before they become major roadblocks during development.

The input for this process is the raw project seed provided by stakeholders. This seed defines the initial concept or problem the software aims to solve. You will need access to any relevant documentation, legal agreements, security policies, and data privacy regulations that could influence your development process. Assume all information is accurate unless proven otherwise.

Begin by brainstorming potential risks related to legality, security, data correctness, and complexity. For each risk identified, describe the potential impact on the project if it occurs. Then, propose at least two mitigation strategies for each risk. These strategies should be specific and actionable steps that can be taken to minimize the likelihood or impact of the risk.

For example, consider a seed proposing a mobile app that stores user financial data. A legal risk could be non-compliance with data privacy regulations like GDPR. Mitigation strategies might include hiring a legal expert to review the app's design and code, implementing robust data encryption and access controls, and obtaining explicit user consent for data collection and usage.

If evidence is missing for any claim in the risk register, immediately flag it as "Needs Verification." This signals that further investigation is required before proceeding. Contact relevant stakeholders or experts to gather the necessary information. If verification proves impossible, document the limitations and potential implications for the project.

A colleague reviewing your work can verify each claim by checking the GitHub issue for — (1) a clear description of each identified risk, (2) its potential impact on the project, (3) proposed mitigation strategies, and (4) any flagged "Needs Verification" items with supporting documentation. This ensures transparency and allows for collaborative risk management throughout the development process.

Let's say the seed proposes a web application that allows users to share recipes. A potential risk could be data security vulnerabilities, leading to unauthorized access to user-submitted recipes or even personal information. The impact of such a vulnerability could range from reputational damage to legal repercussions and financial losses. Mitigation strategies might include implementing secure authentication protocols like OAuth 2.0, encrypting sensitive data both in transit (using HTTPS) and at rest (database encryption), and conducting regular security audits and penetration testing.

Imagine a scenario where the initial risk register doesn't explicitly mention the potential for SQL injection attacks, a common vulnerability that allows attackers to manipulate database queries and potentially steal or modify data. During code review, a colleague discovers that the application lacks proper input validation for user-submitted recipe details, leaving it vulnerable to such attacks. This defect symptom is a lack of parameterized queries in the database interaction code. Before recovery, the evidence would be the raw SQL statements directly incorporating user inputs without sanitization. After implementing parameterized queries, the evidence shifts to clearly separated user data and SQL commands, preventing malicious code injection.

A boundary case a reviewer might miss is the potential for cross-site scripting (XSS) attacks. While the focus on SQL injection is valid, XSS vulnerabilities arise when malicious scripts are injected into web pages viewed by other users. This could lead to stealing user cookies, redirecting them to malicious sites, or displaying harmful content. The evidence of an XSS vulnerability might be subtle – a failed test case where a deliberately crafted input results in unexpected script execution on the webpage.

## 17) Acceptance criteria seed set

> **1.1.17 · Maya Chen · Product brief**
>
> Draft 3–10 initial acceptance criteria statements covering the MVP end-to-end.
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Maya, the product manager, starts by converting the raw seed into a scoped, testable problem statement and MVP boundary. The original brief states — "A catalog editor imports a list containing duplicate product codes." This is our starting point. We assume the catalog editor uses a standard file format for importing products and that duplicates are defined by identical product codes.

Next, Maya needs to draft 3–10 initial acceptance criteria statements covering the MVP end-to-end. These criteria define what success looks like for this specific feature. The focus is on clearly stating what the software should do in response to a list containing duplicate product codes. Each criterion must be verifiable with concrete evidence.

For example, an initial acceptance criterion could be — "When importing a list with duplicate product codes, the system displays an error message indicating the presence of duplicates." To verify this, Maya would need to simulate importing a list with duplicates and observe if the system generates the expected error message. The specific wording of the error message should also be captured as evidence.

Another criterion could be — "The system prevents the import of a list containing duplicate product codes unless the user explicitly chooses to overwrite existing entries." This can be verified by attempting to import a list with duplicates and observing if the system prompts the user for confirmation before overwriting.

A failure scenario could involve the system silently importing the duplicate product codes without any notification or error message. To recover, Maya would need to investigate the code responsible for handling duplicate entries and ensure it correctly flags and handles them. The evidence here would be debugging logs and code changes made to address the issue.

Evidence of successful completion is captured in private GitHub issues and reviewed pull requests. These platforms allow for detailed documentation, code reviews, and discussions around each step of the development process. Maya can link specific acceptance criteria to corresponding GitHub issues and track their progress through the review cycle.

Ultimately, the CTO makes formal decisions on all aspects of the project, including the final approval of the MVP boundary and acceptance criteria set. This ensures alignment between technical implementation and product vision.

Let's say the system displays an error message stating "Duplicate product codes detected" but fails to list the specific duplicate entries. A user importing a large product catalog encounters this error without knowing which codes are duplicated, hindering their ability to resolve the issue. Debugging reveals that the code responsible for identifying duplicates correctly flags them but lacks functionality to display these in the error message.

Before recovery, the evidence would include the generic error message captured in the logs and user feedback describing the lack of specific details. The code responsible for generating the error message would show a function that identifies duplicates but doesn't include any logic to present them in the output. After implementing the fix, the error message now clearly lists all duplicate product codes, making it easier for the user to identify and resolve the issue. The updated logs would reflect this change, showing the specific duplicated codes alongside the generic "Duplicate product codes detected" message.

A reviewer might miss a boundary case where the system encounters an extremely large number of duplicates, potentially overwhelming the error message display. This could lead to truncated or incomplete lists of duplicate codes, still hindering the user's ability to fully address the issue. Thorough testing with various input sizes, including those with a high volume of duplicates, would be crucial to uncover such edge cases and ensure the system handles them gracefully.

## 18) Traceability start

> **1.1.18 · Maya Chen · Product brief**
>
> Establish a mapping from each MVP feature → spec section → planned steps (so drift can be detected later).
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Operational Instruction — Convert the seed into a scoped problem statement and MVP boundary with traceability defined. This process establishes clear links between features, specifications, and planned steps to ensure alignment and prevent drift.

A well-defined scope is crucial for successful software development. It acts as a guide, keeping the project focused and preventing feature creep. The initial "seed" often lacks this structure. It might be a vague idea or a list of desired functionalities without clear prioritization or boundaries. This process transforms the seed into a concrete problem statement with defined MVP (Minimum Viable Product) boundaries.

The input for this process is the original, immutable seed document. This document captures the initial vision and goals of the project. It should be treated as a reference point throughout development. Prerequisites include a shared understanding of the target audience and their needs, derived from user research and market analysis. The CTO makes formal decisions on scope adjustments based on technical feasibility and business value.

The first step is to define the MVP features. These are the core functionalities that will be included in the initial release of the product. Prioritization is key here, focusing on features that deliver the most value to users and meet the essential requirements for a successful launch. Next, each MVP feature must be mapped to specific sections within the technical specifications document. This ensures that the development team has a clear understanding of the desired functionality and its implementation details.

Finally, planned steps are defined for each feature. These steps outline the individual tasks required to develop and test the feature. Each step should be small and manageable, focusing on a specific aspect of the development process. For example, if an MVP feature is "User login," planned steps might include — "Design user interface for login form," "Implement backend authentication logic," "Write unit tests for login functionality."

Consider a hypothetical case where the seed states "Build a website for selling baked goods." The scoped problem statement becomes "Develop an MVP website allowing users to browse and purchase pre-selected cakes online, with secure payment processing." Each feature (browsing, purchasing, secure payments) is mapped to spec sections detailing design, functionality, and security requirements. Planned steps include tasks like "Design cake display page," "Implement shopping cart logic," "Integrate payment gateway API."

A potential failure scenario occurs when a planned step lacks clear definition or measurable outcome. This can lead to ambiguity and delays in development. Recovery involves revisiting the spec section and refining the step description, ensuring it is specific, actionable, and verifiable. For example, instead of "Design cake display page," the step could become "Create wireframes for cake listing page with product images, descriptions, and pricing."

Evidence for traceability can be found in the private GitHub issue tracking each feature. Each issue contains a link to the relevant spec section and a detailed breakdown of planned steps. Pull requests for code changes are also linked to specific issues, ensuring clear accountability and auditability.

## 19) Review-ready checkpoint definition

> **1.1.19 · Maya Chen · Product brief**
>
> Define what must be true at the end of Phase 2 so the user can approve specs confidently (Stage 2 Gate).
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define a “review-ready” problem statement that clearly articulates the user need and desired outcome for the high contrast view feature on a shared tablet. This statement must be specific enough to guide development but flexible enough to accommodate potential refinements during the review process.

The input for this phase is the original brief outlining the user's desire for a high contrast view. The prerequisite is a clear understanding of the target platform and its capabilities, including screen size, resolution, and color management options. Additional context includes any existing accessibility guidelines or standards relevant to the project.

First, identify the specific user need driving this request. What problem does the high contrast view solve for the user? Next, articulate the desired outcome in concrete terms. For example, “Users should be able to easily read text and distinguish between elements on the shared tablet screen, regardless of ambient lighting conditions.” This statement clearly defines the user benefit and sets expectations for the feature's functionality.

Consider a hypothetical scenario — a user with low vision needs to view a document on a shared tablet in a brightly lit room. The high contrast view should make the text more legible by increasing the difference between foreground and background colors. The review-ready problem statement might read — “Users with visual impairments can easily read and understand documents on a shared tablet screen, even in bright lighting conditions, thanks to a high contrast view option.”

A potential failure scenario arises if the problem statement lacks specificity about the target user group or fails to define the desired outcome clearly. For instance, a vague statement like "improve readability" does not provide actionable guidance for developers. In such cases, conduct further research and gather user feedback to refine the problem statement until it adequately addresses the user need and desired outcome.

Evidence of a successful review-ready checkpoint includes a well-defined problem statement that clearly articulates the user need, desired outcome, and target audience. This statement should be concise, specific, and measurable, allowing developers to understand the scope of the feature and its intended impact on users. The CTO can review this document in a private GitHub issue to ensure it meets these criteria.

Imagine the problem statement reads — "Users can adjust text size on the shared tablet." This seems straightforward but lacks crucial details. A user attempting to resize text finds only three preset options – small, medium, and large – offering no granular control. They report this as a defect, stating they need finer adjustments for optimal readability. Examining the code reveals that the "adjust text size" functionality was implemented with a fixed set of predefined sizes, ignoring any potential for user-defined scaling.

Before recovery, the evidence points to a misinterpretation of the problem statement. The initial implementation focused on providing a limited set of options instead of enabling true text resizing. This discrepancy highlights the importance of defining the scope and granularity of desired functionality within the review-ready checkpoint. After addressing this defect, the code now allows users to input their preferred text size, ensuring accurate implementation aligned with user expectations.

A boundary case a reviewer might miss is the handling of extremely large or small text sizes. While the revised code allows for user-defined scaling, it lacks safeguards against excessively large or small values that could render the text unreadable or obscure elements on the screen. A robust review should include testing for these edge cases to ensure the feature functions reliably across a wide range of input values, preventing usability issues.

## 20) Phase exit checklist

> **1.1.20 · Maya Chen · Product brief**
>
> A Phase 1 exit is valid when the seed has been converted into: a scoped MVP, explicit non-goals, initial acceptance criteria, and a list of P0 questions (if any).
>
> **human review** · Check the scope boundary, constraints and explicit exclusions in the brief.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a colleague requests a preview of a trail guide draft, Maya, the product manager, must ensure the project meets the Phase 1 exit criteria before granting access. This means converting the initial seed idea into a scoped MVP with clear boundaries and testable requirements.

The input for this phase is the original brief describing the trail guide concept. Prerequisites include understanding the target audience, desired functionality, and platform constraints. Maya must analyze the brief to identify core features that align with the user's needs and feasibility within the given limitations.

First, Maya defines the MVP scope by selecting the essential features for a functional initial release. She documents these as "Must-haves" in a private GitHub issue. Next, she outlines explicit non-goals—features excluded from this MVP—to prevent scope creep. These are listed as "Not-in-scope" within the same issue.

To ensure testability, Maya defines acceptance criteria for each "Must-have" feature. These criteria specify measurable conditions that must be met for a feature to be considered complete and functional. For example, an acceptance criterion for a "Trail map display" could be — "The map accurately shows trail markers, distances, and elevation changes."

Maya also identifies any outstanding questions requiring further clarification or research before proceeding. These are listed as "P0 questions" in the issue, marked with their urgency level (e.g., "Must be resolved before design"). If no P0 questions exist, this step is omitted.

Let's consider a hypothetical example — The original brief mentions a trail guide featuring maps, reviews, and user profiles. Maya defines the MVP scope as "Map display" and "Trail search functionality," excluding reviews and profiles for now. Acceptance criteria include — "The map accurately displays trails," "Users can search by name or location," and "Search results show relevant trails." No P0 questions arise, so this step is skipped.

A potential failure occurs if Maya fails to define clear acceptance criteria for a feature. This ambiguity leads to misunderstandings during development and testing. Recovery involves revisiting the issue, collaborating with developers to clarify expectations, and documenting precise acceptance criteria.

A colleague requesting a preview can verify each claim by inspecting the private GitHub issue containing the project details. They can examine the "Must-haves," "Not-in-scope," acceptance criteria, and P0 questions listed within the issue to assess whether the Phase 1 exit criteria have been met. This transparency ensures alignment and facilitates informed decision-making throughout the development process.

Imagine Maya defines "Trail map display" as a must-have feature for the MVP. She lists acceptance criteria like — "The map accurately shows trail markers," "Users can zoom in/out," and "Markers indicate trail difficulty." However, she omits a crucial criterion — "Markers are color-coded based on difficulty level." During development, the team implements zooming and marker placement but neglects color coding. Testers discover this omission during QA, leading to user confusion as they cannot easily differentiate trails by difficulty.

The evidence before recovery reveals a missing acceptance criterion in the GitHub issue. The "Trail map display" section lacks any mention of color-coding based on difficulty. Developers might have misinterpreted "accurately shows trail markers" to encompass only location and placement, overlooking the nuanced requirement for visual differentiation. After recovery, Maya adds the missing criterion — — "Markers are color-coded according to difficulty levels (easy, moderate, difficult)." This clarifies expectations and prevents future implementation errors.

A reviewer might miss a boundary case — What if a user wants to customize marker colors based on personal preferences? The current criteria focus solely on pre-defined difficulty levels. A thorough review should consider potential user customization needs and either explicitly exclude them or add an acceptance criterion for such flexibility.

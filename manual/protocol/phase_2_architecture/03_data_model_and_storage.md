# Phase 2.3 — Data Model & Storage

Teamroom working edition · Draft for independent review

Define entities, relationships, invariants, and storage choices before writing persistence code.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Theo Park · Systems architect

## 1) Data model scope

> **2.3.1 · Theo Park · Architecture proposal**
>
> Define what data must exist for the MVP and what data is explicitly out-of-scope.
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the data needed for an MVP of a conference schedule export feature for mobile viewing. The original brief defines the project scope and target audience. Assume the system already handles conference registration and session scheduling.

The input is the existing project brief outlining the desired functionality and user experience. This document should clearly state the intended purpose, target users, and key features of the mobile view. Prerequisites include a thorough understanding of the existing data model for conferences, sessions, speakers, and attendees. Familiarize yourself with the current database schema and any relevant APIs used to access this data.

Begin by identifying the core entities required for the MVP. These are likely to include Conference, Session, Speaker, and Attendee. Next, define the relationships between these entities. For example, a conference can have many sessions, a session can have multiple speakers, and an attendee can attend multiple sessions. Define invariants that govern the data model. These are constraints that must always hold true, such as a speaker cannot be assigned to a session before they are registered for the conference.

Consider a hypothetical case — a conference with three days of sessions, each featuring multiple speakers. For the MVP, focus on displaying the schedule by day and time, listing speakers and session titles. The data model should include fields for session start and end times, speaker names, and short descriptions. The relationship would be — Conference has many Sessions, Session has many Speakers.

A potential failure scenario involves missing data in the existing system. For example, if speaker biographies are not consistently stored, the MVP might lack this information. In such cases, consult with stakeholders to determine the best course of action. This could involve adding fields to the database schema or relying on external sources for speaker information.

The evidence for a well-defined data model scope can be found in the form of detailed documentation and code reviews. The documentation should clearly outline the entities, relationships, invariants, and storage choices made for the MVP. Code reviews allow peers to verify the implementation against the defined data model and raise any potential inconsistencies or issues.

Consider a scenario where the MVP requires displaying session locations on the mobile view. Initially, the data model only includes fields for session title, time, speakers, and a generic description. However, during development, it becomes apparent that sessions are held in different rooms within the conference venue. This information is crucial for attendees to navigate the event effectively. The defect symptoms manifest as an inability to display room locations on the mobile schedule, leading to user confusion and frustration.

Before recovery, evidence suggests a missing entity or relationship in the data model. The database schema lacks fields for "Room" and its association with "Session." Reviewing the code reveals attempts to display location information that result in null values or errors. The documentation fails to mention any considerations regarding session locations. After implementing the solution, the data model now includes a "Room" entity with attributes like name and capacity. A relationship is established between "Session" and "Room," indicating which room hosts each session. The updated database schema reflects these changes, and code now fetches and displays room information alongside session details on the mobile view.

A reviewer might miss a boundary case where a session spans multiple rooms due to logistical constraints. The initial data model may not account for this scenario, leading to incomplete or inaccurate location information. To address this, consider adding an attribute to the "Session" entity that allows for multiple room assignments, potentially with timestamps indicating when the session is held in each room. This ensures a more comprehensive and accurate representation of session locations on the mobile view.

## 2) Entity list (canonical)

> **2.3.2 · Theo Park · Architecture proposal**
>
> List all entities and their purpose; decide which are first-class vs derived.
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

List all entities required to model the system's behavior. Each entity must have a clear purpose and be classified as either first-class or derived. First-class entities are independent, persistent data units. Derived entities are calculated on demand from existing first-class entities and do not persist independently. This step ensures a comprehensive understanding of the system's core components before diving into persistence logic.

The input for this task is the original project brief outlining the system's functionality. Prerequisites include a shared understanding of the project scope and domain knowledge relevant to the system's purpose. For example, if the system manages library resources, understanding library operations and data structures is crucial.

Begin by brainstorming potential entities based on the project brief. Consider actions users perform within the system and the information required to support these actions. For instance, a library management system might involve entities like "Book," "Member," "StudyRoom," "Reservation." Classify each entity as first-class or derived based on its persistence requirements.

Consider the scenario where two people attempt to reserve the last available study room slot. The "StudyRoom" entity would be first-class, persisting independently with attributes like "roomNumber," "capacity," and "availability status." The "Reservation" entity could be derived, representing a specific booking instance linked to both "Member" and "StudyRoom" entities. This derived entity would hold details like "reservationStart" and "reservationEnd."

A potential failure occurs when an entity's purpose remains unclear or its classification as first-class or derived is ambiguous. This can lead to inconsistencies in data modeling and implementation. To recover, revisit the project brief and domain knowledge to clarify the entity's role and persistence requirements. Engage in discussions with stakeholders to ensure a shared understanding of the entity's purpose.

Evidence for successful completion includes a documented list of entities with clearly defined purposes and classifications as first-class or derived. This document should be accessible through private GitHub issues and reviewed pull requests, allowing for transparency and collaboration throughout the development process.

Imagine the system allows users to create playlists of songs, where each song has attributes like title, artist, genre, and duration. Initially, an entity called "Playlist" is defined as first-class, with attributes for its name, creator, and a list of associated "Song" entities. However, during code review, it's discovered that the system also needs to track playlist popularity based on the number of times songs within it have been played.

This introduces a new requirement — a "PlaylistPopularity" entity is needed to store this information. The defect symptoms are unclear data flow and potential inconsistencies in how popularity is calculated. Initially, the evidence shows only the "Playlist" entity with attributes for songs but no mechanism to track individual song plays or aggregate playlist popularity. After recovery, the documented entity list now includes "PlaylistPopularity," classified as derived, linked to both "Playlist" and "Song" entities. This new entity holds the count of plays for each song within a specific playlist.

A boundary case the reviewer might miss is how "PlaylistPopularity" handles deleted songs. Does it remove the song's play count from the playlist's total? Or does it keep a historical record of plays even after deletion? This requires further clarification in the entity definition and documentation to ensure accurate data representation and avoid potential inconsistencies.

## 3) Entity identity rules

> **2.3.3 · Theo Park · Architecture proposal**
>
> Define primary keys/IDs, uniqueness constraints, and ID formats.
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define primary keys for all entities in your data model. A primary key uniquely identifies each record within an entity. Select a suitable data type like integers or UUIDs. Ensure the chosen type can handle potential growth and avoid collisions.

Review the defined relationships between entities. Identify foreign keys that link records across different entities. These keys must reference the primary keys of related entities to establish correct associations. Consider using composite primary keys if necessary, combining multiple attributes to ensure uniqueness. Verify each relationship by inspecting the database schema and ensuring proper referencing.

Implement uniqueness constraints on relevant columns. Uniqueness constraints prevent duplicate values within a column for a specific entity. For example, email addresses should be unique within a "users" table. Define these constraints in your database schema definition language (DDL). Validate the implementation by querying the database and confirming that no duplicate values exist.

Choose an appropriate ID format for each entity. Consider using auto-incrementing integers, UUIDs, or other suitable formats based on your specific needs. Auto-incrementing IDs are simple to manage but can potentially reveal data patterns. UUIDs offer better security and distribution properties. Choose a format that aligns with your application's requirements and scalability goals.

Example — Consider an "users" entity with attributes like "username," "email," and "password." The primary key should be a unique identifier for each user. A suitable choice could be an auto-incrementing integer column named "user_id." Additionally, enforce uniqueness constraints on the "username" and "email" columns to prevent duplicates.

Failure Scenario — Imagine a scenario where duplicate user IDs are generated due to a bug in the ID generation logic. This can lead to data inconsistency and incorrect record retrieval. Recovery involves identifying and fixing the bug in the ID generation code. Subsequently, re-generate unique IDs for affected records and update relevant relationships. Verify the fix by querying the database and confirming that all user IDs are distinct.

Evidence — A colleague can inspect the database schema definition (DDL) to verify primary key definitions, foreign key constraints, and uniqueness constraints. They can also query the database to examine the actual data and confirm the presence of unique identifiers and adherence to defined rules.

Consider an "orders" entity with attributes like "order_id," "customer_id," "order_date," and "total_amount." The primary key for this entity is "order_id," which should be unique for each order placed. However, a defect arises where duplicate "order_id" values are generated due to an issue in the ID generation logic during peak traffic periods. This results in erroneous order retrieval, as multiple orders might share the same "order_id," leading to confusion and potential financial discrepancies.

Before recovery, querying the database for specific orders using a particular "order_id" would return multiple records, each seemingly representing the same order but with potentially different details like "order_date" or "total_amount." Examining the "orders" table directly would reveal duplicate values in the "order_id" column. This inconsistency can be further confirmed by analyzing logs and monitoring data during peak traffic periods, where spikes in duplicate "order_id" generation are observed.

After implementing a fix to ensure unique "order_id" generation, querying for a specific "order_id" would return only one record with consistent details. The "orders" table would show distinct values in the "order_id" column, reflecting accurate order identification. Logs and monitoring data would no longer exhibit spikes in duplicate "order_id" generation. A boundary case that a reviewer might miss is the scenario where an existing database backup with duplicate "order_ids" is restored. This could reintroduce the issue unless the ID generation logic is thoroughly reviewed and updated even during restoration procedures.

## 4) Relationship model

> **2.3.4 · Theo Park · Architecture proposal**
>
> Define one-to-many/many-to-many relationships and ownership rules.
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the relationship between "Event" and "Attendee" as one-to-many. One event can have many attendees, but each attendee can attend multiple events. An attendee is not inherently tied to a single event. they can participate in various events independently.

To establish this relationship model, review existing data structures for both "Event" and "Attendee." Analyze the attributes of each entity and identify potential connections. For instance, an "Event" might have an attribute like "attendees," which would be a list or collection storing references to individual "Attendee" entities.

Consider ownership rules within this relationship. In our case, an "Attendee" does not own an "Event." Instead, the "Event" owns the list of its attendees. This means modifications to the attendee list should occur through the "Event" entity. For example, if a user registers for an event, their information is added to the "attendees" list within the corresponding "Event" record.

Let's illustrate this with a scenario — an event planner modifies a meeting time across time zones. They access the "Event" record, update the meeting time attribute, and potentially send notifications to attendees through a separate process. The attendee information remains stored within the "Event" entity, reflecting their participation in that specific event.

A potential failure could occur if the system attempts to modify an "Attendee" directly without going through the "Event." This violates the established ownership rule and can lead to inconsistent data. For example, attempting to remove an attendee from a list stored outside of the "Event" record would result in orphaned attendee data.

To recover from such a failure, identify the source of the incorrect modification. If an external process is directly manipulating attendee information, ensure it adheres to the defined ownership rules and interacts with the system through the appropriate "Event" entity. Verify that all changes are reflected correctly within the "Event" record and that no orphaned attendee data exists. This can be confirmed by inspecting database logs and reviewing the code responsible for managing attendees.

Consider an event planner scheduling a webinar on "Effective Project Management." The system correctly establishes a one-to-many relationship between "Webinar" and "Attendee," allowing multiple attendees to register for the same webinar. However, during registration, a user accidentally enters their email twice, creating duplicate attendee records linked to the same webinar. This results in the system sending two confirmation emails to the same person, causing confusion and potential spam concerns.

Before recovery, evidence of this defect includes duplicated attendee records within the "Webinar" entity's "attendees" list, each with identical information except for a unique ID. Database logs would show multiple registration attempts using the same email address. After implementing a fix, the database should reflect a single attendee record linked to the webinar, with all relevant information consolidated. The system logs should indicate successful deduplication and only one confirmation email sent to the user.

A boundary case a reviewer might miss is the scenario where an attendee registers for multiple webinars using different email addresses intentionally. This could be due to personal preferences or organizational requirements. The system should handle this situation gracefully, recognizing each unique email address as distinct, even if it corresponds to the same individual. This requires careful consideration of data normalization and potential use cases during the initial relationship model definition.

## 5) Field definitions

> **2.3.5 · Theo Park · Architecture proposal**
>
> Define fields, types, validation rules, and defaults for each entity.
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define each field used to store data about measurements recorded by field workers. Each field must have a name, type, validation rules, and a default value. This ensures consistency and accuracy in the data model.

Before defining fields, understand the context of measurement recording. Field workers use devices that may lose connectivity intermittently. When this happens, they record measurements locally and upload them later when connectivity is restored. Assume each field worker carries a device with GPS capabilities and records temperature, humidity, and light intensity measurements.

Start by identifying the entities involved. In this case, the primary entity is "Measurement." Define fields for this entity based on the data collected. For example, "timestamp" should be a datetime type with validation ensuring it's in the past or present. "latitude" and "longitude" should be float types representing GPS coordinates, validated against known ranges.

Consider the "temperature" field. It should be a float type, validated to be within a reasonable range (e.g., -40°C to 80°C). A default value of null can be set as measurements are not taken until the device is operational. For each field defined, document its purpose, data type, validation rules, and default value in the project's documentation repository.

Verify each claim by inspecting the documentation. If evidence for a specific field definition is missing, raise a GitHub issue to request clarification from the architect or CTO. This ensures all stakeholders are aligned on the data model before writing persistence code.

A plausible failure occurs when a field type is incorrectly defined, leading to data corruption during storage or retrieval. For example, if "temperature" is defined as an integer instead of a float, it cannot accurately store decimal values. The recovery involves correcting the field definition in the documentation and updating any relevant code. This requires a pull request for review and approval by the architect before merging into the main branch.

Consider the "humidity" field for our measurement entity. Initially, it was defined as an integer type with validation ensuring values between 0 and 100. This seemed sufficient, but during testing, it became apparent that humidity readings often included decimal places (e.g., 65.7%). The defect symptoms were evident in the database — humidity values were truncated to whole numbers, leading to inaccurate representation of real-world data.

Before recovery, the documentation repository showed "humidity" defined as an integer type with validation rules for 0 to 100. Code reviewing the persistence layer revealed that it was directly storing integer values from the measurement object without any conversion. After addressing the issue, the documentation was updated to reflect "humidity" as a float type with validation ensuring values between 0.0 and 100.0. The code was modified to store float values accurately. The database schema was also adjusted to accommodate the new data type.

A boundary case a reviewer might miss is the potential for negative humidity values. While unlikely, it's important to consider edge cases during validation. Adding an explicit check in the validation rules to ensure "humidity" remains non-negative would provide robust protection against unexpected input. This could be achieved by adding a condition like "humidity >= 0.0" within the validation logic.

## 6) Invariants and constraints

> **2.3.6 · Theo Park · Architecture proposal**
>
> Define invariants that must always hold (and how to enforce them).
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define invariants that describe the valid states of your data model. Invariants are conditions that must always hold true. Think of them as rules governing how your data can be structured and modified. For example, a card in our system might have an "assigned_to" field. An invariant could state that this field can never be null if the card is in a "in progress" queue.

Before defining invariants, ensure you understand the core functionalities of your system. What are the different states a data entity can be in? What actions can be performed on these entities? Documenting these aspects will help you identify potential constraints that need to be enforced. Consider the lifecycle of a card in our system. It might move between queues like "to do," "in progress," and "done." Each queue has specific rules about what kind of cards can be present.

To define an invariant, clearly state the condition that must always hold true. Use unambiguous language and avoid vague terms. For instance, instead of saying "the card's status should be valid," specify "the card's status must be one of 'to do,' 'in progress,' or 'done.'" You can also use formal logic notation if it helps clarify the invariant.

Let's say we want to ensure that a card cannot be moved to the "done" queue unless its "status" field is set to "completed." This can be expressed as an invariant — "If a card is in the 'done' queue, then its status must be 'completed.'" To verify this invariant, you can write tests that simulate moving cards between queues and check if the "status" field is correctly updated.

Imagine two team members working simultaneously on a card. One moves it to the "in progress" queue while another edits its details. This could potentially violate our invariant. If the first action happens before the second, the card might be in the "in progress" queue with an invalid status. To recover from this, you would need to identify and correct the conflicting changes. This might involve rolling back one of the actions or manually updating the card's status.

A colleague reviewing your work can inspect the code that defines the invariant and the tests that verify it. They can also examine the logs for any errors or warnings related to the invariant being violated. By analyzing these artifacts, they can assess the validity of your implementation and identify potential issues.

Consider an invariant that states a "user" entity cannot have duplicate email addresses. A symptom of this invariant being violated could be a new user registration failing unexpectedly, or an error message appearing during an attempt to update a user's profile. Examining the system logs might reveal an exception related to a unique constraint violation on the "email" column in the "users" table. Before recovery, the database would contain duplicate email addresses for different users, potentially leading to confusion and authentication issues.

After recovery, the duplicate entries would be removed or corrected, ensuring that each user has a unique email address. The logs would now show successful updates or registrations, and the system should function as expected. However, a reviewer might miss a boundary case where a user changes their name but keeps the same email address. While this doesn't technically violate the "duplicate email" invariant, it could lead to confusion if the system relies on email addresses for unique identification in other contexts, such as sending notifications or managing access permissions.

To fully address this potential issue, the reviewer should consider additional invariants beyond just preventing duplicate emails. For instance, they might recommend implementing a mechanism to ensure that user identifiers are consistently used across different systems and functionalities within the application. This would help prevent ambiguity and maintain data integrity even in cases where users change their names or other personal information.

## 7) Lifecycle rules

> **2.3.7 · Theo Park · Architecture proposal**
>
> Define create/update/delete semantics and soft-delete vs hard-delete.
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define clear lifecycle rules for each entity in your data model. This means specifying the allowed actions (create, update, delete) and their semantics for each entity type.

For example, a "Product" entity might allow creation with details like name, code, and price. Updating could modify these attributes, but not the product code. Deletion should permanently remove the product record from storage. These rules form the foundation of your persistence logic and ensure data integrity. Document them in a dedicated section within your data model documentation.

Lifecycle rules also dictate how soft-delete vs hard-delete is implemented. Soft-delete marks an entity as inactive without physically removing it, allowing for potential recovery. Hard-delete permanently removes the entity from storage. Choose the approach based on your application's needs and legal/regulatory requirements. For instance, a "User" entity might use soft-delete to allow account reactivation, while a "Transaction" entity might employ hard-delete due to its permanent nature.

Consider the scenario where a catalog editor imports a list containing a duplicate product code. The system should identify this conflict and handle it according to predefined rules. If updates are allowed, the system might prompt the editor to choose which product to keep or merge them. If updates are not permitted, the import process should flag the duplicate and prevent its insertion. This ensures data consistency and avoids unintended consequences.

To verify these rules, conduct thorough testing covering all lifecycle scenarios for each entity. Input sample data, including duplicates and edge cases, and observe the system's behavior. Compare the results against the defined rules documented in your model. If discrepancies arise, investigate the root cause and update the rules or code accordingly.

Evidence of this process can be found in test cases documented in a private GitHub issue, linked to the relevant pull request for review. Each test case should clearly describe the input data, expected outcome, and actual result obtained during execution. This allows for transparent tracking and verification of adherence to defined lifecycle rules.

A "Customer" entity allows creation with details like name, address, and email. Updating is permitted for all attributes except the customer ID, which is unique and immutable. Deletion should permanently remove the customer record. However, during testing, a customer's email address was updated to an invalid format (e.g., containing special characters). The system failed to reject this update, resulting in a corrupted customer record.

Reviewing the relevant code revealed a logic error within the update function. It lacked validation for the email format, allowing any input regardless of its correctness. This led to data inconsistency and potential issues with communication attempts using the invalid email address. The evidence before recovery was a failing test case demonstrating the incorrect update and the corrupted customer record in the database. After correcting the logic to include email format validation and re-running the tests, the system successfully rejected the invalid input and maintained data integrity.

A boundary case a reviewer might miss is an attempt to update the "Customer" entity with a duplicate name but different email addresses. While this scenario doesn't violate the unique ID constraint, it could lead to confusion and potential conflicts if not handled appropriately. The system should either prevent such updates or provide a clear mechanism for resolving duplicates based on additional criteria like registration date or last activity. This ensures data accuracy and avoids misleading information in customer records.

## 8) Auditability requirements

> **2.3.8 · Theo Park · Architecture proposal**
>
> Define what must be auditable (who changed what, when) and retention policies.
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define what data requires an audit trail. This includes all changes to the core system, like user accounts, orders, and inventory. It also covers actions with significant impact, such as deleting data or changing permissions. Auditability is not about recording every keystroke. focus on decisions that alter the state of your system.

Determine the level of detail needed for each auditable action. Who made the change? What was changed? When did it happen? What was the original value and the new value? This information allows for reconstruction of events and identification of potential issues.

For example, if a user modifies an order, the audit trail should record the user's ID, the order ID, the date and time of the change, the field modified (e.g., shipping address), the original value, and the new value. This level of detail provides a complete picture of the modification.

Consider data retention policies based on legal requirements and business needs. How long must you keep audit logs? Define clear rules for log storage and deletion. For example, financial transaction logs might need to be retained for seven years, while user activity logs might only require one year of retention.

Imagine a baker scaling a recipe. They need fractional quantities to survive a reload. The system needs to track ingredient changes with precision. If they add 0.5 cups of flour, the audit trail records the original amount (e.g., 2 cups) and the change (+0.5 cups), resulting in the new total (2.5 cups). This ensures accurate tracking even for small adjustments.

A potential failure occurs when the system fails to record an audit event. This could be due to a software bug, hardware malfunction, or network issue. If this happens, investigate the cause immediately and implement corrective measures. Review logs for any errors or warnings related to the missing event. Verify that all components involved in logging are functioning correctly.

Consider a scenario where a user attempts to delete an order. The system logs this action, recording the user's ID, the order ID, the date and time of the deletion attempt, and the original status of the order (e.g., "pending"). However, due to a bug in the deletion logic, the order is not actually deleted from the database. This results in a discrepancy between the audit trail and the actual state of the data.

The symptom of this defect is that users can seemingly delete orders, but the orders remain visible in the system. Upon investigation, the evidence before recovery reveals an audit log entry indicating a successful deletion attempt, but the order still exists in the database. After fixing the bug and successfully deleting the order, the updated audit trail now reflects both the deletion attempt and the subsequent successful deletion of the order from the database. The original entry remains unchanged.

A boundary case a reviewer might miss is an attempted deletion by an unauthorized user. While the system logs the action, it should also flag this as an anomaly and potentially trigger an alert. The audit trail should clearly indicate the user's permissions level and any discrepancies between attempted actions and authorized access. This ensures that even seemingly benign deletions are scrutinized for potential security breaches.

## 9) Privacy classification

> **2.3.9 · Theo Park · Architecture proposal**
>
> Define which fields are sensitive/PII and required protections.
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Every data field collected by the system must be classified according to its sensitivity level. This classification determines the required protections for that data. Fields containing Personally Identifiable Information (PII) require the highest level of protection.

The input for this process is the list of all data fields defined in the data model. The prerequisite is a clear understanding of the legal and regulatory requirements regarding PII handling, as well as the organization's internal policies on data security.

Begin by reviewing each field in the data model. Consider what information it contains and whether it could be used to identify an individual. For example, a field storing a user's name and email address would likely be classified as PII. Fields containing less sensitive information, such as user preferences or activity logs, would be classified at a lower level.

Consider this hypothetical scenario — a user selects a high contrast view on a shared tablet. This action might record the user’s preference for high contrast mode in a field called "user_preferences". This field, while not containing directly identifiable information, could potentially be linked to a specific user if combined with other data points like login timestamps or device IDs. Therefore, "user_preferences" should be classified as "sensitive" and protected accordingly.

If evidence is missing about the potential sensitivity of a field, err on the side of caution and classify it as "sensitive." This ensures that appropriate protections are in place even if the full impact of the data is not immediately clear. Document the reasoning behind each classification in the data model documentation.

A colleague reviewing your work can verify your classifications by examining the data model documentation and comparing it to the organization's policies on PII handling. They can also assess the potential risks associated with each field based on its content and context. If inconsistencies or gaps are found, they can raise issues for discussion and resolution.

Imagine a field called "location_history" storing user GPS coordinates at various timestamps. Initially, this field was classified as "non-sensitive" because it didn't contain explicit personal identifiers like names or addresses. However, during code review, a colleague pointed out that analyzing this data could potentially reveal sensitive information about the user's routine, home address, and even frequented locations. This analysis could lead to privacy violations if the data were compromised.

The evidence before recovery showed that the "location_history" field was incorrectly classified as "non-sensitive" in the data model documentation. The code implementing this field did not include any specific security measures or anonymization techniques. After reviewing the colleague's feedback and conducting a thorough risk assessment, the classification of "location_history" was updated to "sensitive" in the documentation. The code was then modified to implement appropriate encryption and access controls for this field, ensuring that only authorized personnel could access and process it securely.

A boundary case a reviewer might miss is the potential use of location history data for targeted advertising. Even if the raw GPS coordinates are anonymized, analyzing aggregated location patterns over time could still reveal sensitive information about user preferences and behaviors. This requires careful consideration during the privacy classification process and the implementation of robust safeguards to prevent misuse of location data for any purpose beyond its intended functionality.

## 10) Storage technology selection

> **2.3.10 · Theo Park · Architecture proposal**
>
> Select DB/storage type and justify (SQL/NoSQL/files) based on constraints.
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Instruction — As the architect, determine the best storage technology for a trail guide application's route drafts feature.

Trail guides create routes as drafts and can share them with colleagues for preview. A colleague requests a preview of a draft route before it is finalized. This scenario involves storing route data, likely including waypoints, descriptions, and possibly user metadata. The system needs to efficiently retrieve and present route information based on draft IDs.

Before selecting a storage technology, gather requirements. Identify the volume of routes expected, the frequency of reads and writes, and any performance or scalability needs.

Consider your options — SQL databases are suitable for structured data with relationships, like linking waypoints to descriptions. NoSQL databases offer flexibility for unstructured or semi-structured data, potentially useful if routes have complex metadata or variations in format. File storage might be appropriate for large binary files associated with routes, such as maps or images.

Example — Assume the application anticipates thousands of route drafts, frequent reads for previews, and moderate write operations for updates. A relational SQL database like PostgreSQL could efficiently store route data with relationships between waypoints, descriptions, and user information. It supports indexing for fast retrieval based on draft IDs.

A potential failure scenario involves choosing a file-based storage system without considering the performance implications of searching through numerous files for specific routes. This could lead to slow preview loading times and hinder user experience. Recovery involves switching to a database solution that allows efficient querying and indexing.

Evidence — The chosen storage technology, its rationale, and any performance benchmarks are documented in a private GitHub issue linked to the project's architecture plan. A colleague can review this issue for details about the selected technology, its suitability for the requirements, and any supporting evidence like benchmark results or comparisons with alternative technologies.

Imagine a trail guide application experiences slow preview loading times for draft routes. Users report delays of several seconds when requesting a preview, impacting their workflow and user experience. Initial investigation reveals that the application is using a file-based storage system to store route data. Each route is saved as a separate JSON file, and the application sequentially reads through all files to find the requested draft. This linear search approach becomes inefficient as the number of routes increases.

Reviewing the project's GitHub issue history reveals an initial discussion about storage technology selection where the architect favored file storage due to its simplicity for handling relatively small amounts of data. However, there is no evidence of performance testing or consideration of scalability issues. The chosen technology was not adequately evaluated against alternatives like a NoSQL database that could efficiently handle large datasets and provide faster retrieval based on route IDs.

After identifying the defect, the team switches to a MongoDB database for storing route drafts. MongoDB's document-oriented structure allows for flexible schema design and efficient querying based on unique identifiers. Implementing indexing on the route ID field further accelerates data retrieval. Post-migration, preview loading times are significantly reduced, with users reporting near-instantaneous responses. This illustrates the importance of thorough evaluation and performance testing during storage technology selection, even for seemingly simple applications. A boundary case the reviewer might miss is the potential impact of large binary files associated with routes, such as maps or images. While MongoDB can handle text data efficiently, it might not be the optimal solution for storing large binary files. This scenario highlights the need to consider diverse data types and their storage requirements during technology selection.

## 11) Migration strategy

> **2.3.11 · Theo Park · Architecture proposal**
>
> Define how schema changes are applied safely and how to roll forward/back.
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before writing persistence code, define the data model and storage choices. This includes identifying entities, relationships, invariants, and how to store the data. A key part of this process is defining a migration strategy.

A migration strategy outlines how schema changes are applied safely and reversibly. Schema changes can include adding new columns, modifying existing ones, or altering table structures. Without a clear strategy, applying these changes can lead to data loss or inconsistencies.

The input for defining a migration strategy is the current data model and the proposed changes. Prerequisites include understanding the database system being used (e.g., PostgreSQL, MySQL) and its capabilities for schema management. The architect, Theo, defines the migration strategy in a private GitHub issue. This includes detailed steps for applying each change, rollback procedures, and testing instructions.

The CTO makes formal decisions on all proposed changes. Each step in the migration process should be implemented as a separate pull request. Each pull request undergoes code review and testing before being merged into the main branch. The goal is to ensure that each change is applied safely and thoroughly tested.

Consider a scenario where a research team archives a collection of documents and later needs to restore a specific item. The initial data model might only include fields for document title, author, and date created.

Later, the team decides to add a field for document type (e.g., report, article, thesis). Using a well-defined migration strategy, they can safely add this new field to the database schema without impacting existing documents. The migration script could automatically populate the new field based on heuristics or require manual input for each document.

A potential failure scenario involves an error during the application of a migration script, leading to data corruption. In such cases, the rollback procedure defined in the migration strategy should be executed immediately. This might involve reverting the database schema to its previous state and restoring from a backup.

A colleague reviewing the GitHub issue can inspect the proposed changes, testing instructions, and rollback procedures. They can also examine the code implementation of the migration script and verify that it adheres to the defined strategy. If evidence is missing or incomplete, they should raise a comment in the pull request requesting clarification or additional information.

Imagine a scenario where a new field, "publication_status", is added to track the publication status of research papers. The initial schema has fields like "title," "author," "date_submitted," but lacks this new field. The migration script aims to add this field and populate it based on existing metadata. During testing, some papers with a "date_published" field show up as "draft" despite being published. Examining the database logs reveals that the migration script incorrectly prioritized a manual override flag over the "date_published" field for status determination.

The evidence before recovery shows inconsistent publication statuses, with some published papers labeled as "draft." The database log indicates the incorrect logic used by the migration script. After applying the fix, which prioritizes the "date_published" field over manual overrides, all papers are correctly classified based on their publication date. Now, the logs reflect the corrected logic and all papers accurately reflect their publication status.

A boundary case a reviewer might miss is how the migration handles papers with both a "date_submitted" and "date_published" field but no manual override flag. The script should default to "published" in this scenario. The reviewer needs to ensure the migration logic correctly identifies these cases and sets the status accordingly, avoiding potential misclassifications due to missing or conflicting data.

## 12) Indexing strategy

> **2.3.12 · Theo Park · Architecture proposal**
>
> Define indexes based on expected queries; avoid premature optimization.
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define indexing strategies for the conference schedule data model based on expected queries for an accessible mobile view. Assume the system stores session information (title, speaker, time, location) and attendee registrations.

The inputs are a finalized data model with defined entities, relationships, and invariants, along with documented usage scenarios for the mobile app. This document relies on the assumption that the CTO has approved the overall database technology choice.

Start by identifying common queries expected from users of the mobile app. Examples include searching for sessions by topic, speaker, or time slot, viewing a personalized schedule based on attendee registrations, and finding nearby sessions during a specific timeframe.

For each query type, pinpoint the data attributes that are frequently accessed together. For example, searching for sessions by topic might require indexing the 'title' and 'topic' attributes. Create indexes on these attribute combinations to speed up retrieval operations.

Consider a scenario where a user wants to find all sessions on "Mobile App Development" happening between 10:00 AM and 12:00 PM. An index on the combination of 'title', 'topic', and 'time' would be beneficial here, allowing for efficient retrieval of relevant session data.

A potential failure could occur if an index is not created for a frequently used query type, leading to slow performance. This can be detected through monitoring application response times and analyzing database query logs. If evidence of slow performance related to a specific query exists, create the necessary index based on the attributes involved in that query.

Verify each indexing decision by reviewing the generated indexes in the database management system. Analyze query execution plans for relevant queries to confirm that the chosen indexes are being utilized effectively. Evidence can be found in the database logs and performance monitoring tools used by the development team.

Imagine a user searches for sessions happening within a specific radius of their current location. This query involves finding sessions based on both time and proximity to the user's coordinates. Without proper indexing, this operation could become extremely slow as the database needs to scan through all session records to find those meeting both criteria.

The symptom would be a significant delay in displaying search results for location-based queries. Monitoring tools might show an increase in query execution time and resource consumption during these searches. Evidence of this defect could be found in application performance logs, which record the time taken to execute specific queries. Before recovery, these logs would likely show long execution times for queries involving both 'time' and 'location' attributes. After implementing a spatial index on the 'location' attribute, these logs should demonstrate a significant reduction in query execution time for location-based searches.

A boundary case that a reviewer might miss is the scenario where users search for sessions happening at a very specific time but within an extremely large radius. While indexing based on 'time' and 'location' would be beneficial for general proximity searches, this specific case could still lead to performance issues if the database needs to scan through a vast number of records even with an index. In such scenarios, additional optimization techniques like limiting the search radius or using more sophisticated spatial partitioning strategies might be necessary.

## 13) Query patterns

> **2.3.13 · Theo Park · Architecture proposal**
>
> Define common query patterns and expected performance characteristics.
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define common query patterns used to retrieve data about study room reservations.

A typical query pattern involves retrieving information about a study room reservation based on specific criteria like the date, time slot, and reserved by user. This could involve finding all reservations for a particular day, or all reservations made by a specific user. Other patterns include retrieving details about a single reservation using its unique identifier, or listing all available study rooms for a given time period.

Before defining query patterns, ensure you understand the data model representing study room reservations. The model should clearly define entities like "StudyRoom," "User," and "Reservation," along with their attributes and relationships. For example, a "StudyRoom" entity might have attributes like "id," "capacity," and "location," while a "Reservation" entity could have attributes like "id," "studyRoomId," "userId," "startTime," and "endTime."

For each defined query pattern, specify the expected performance characteristics. This involves estimating the time complexity of executing the query based on the size of the dataset. For instance, retrieving all reservations for a specific day might involve scanning through a list of reservations, leading to a linear time complexity. However, querying a single reservation by its unique identifier could be achieved in constant time if implemented using an appropriate data structure like a hash map.

Consider the following example — "Retrieve all study room reservations made by user 'Alice' on '2023-10-27'." This query pattern would involve searching through the dataset of reservations, filtering for entries where the "userId" attribute matches "Alice" and the "startTime" falls within the date range of "2023-10-27". The expected performance characteristic is linear time complexity, as we need to scan through all reservations.

A plausible failure scenario involves an incorrect implementation of the query pattern leading to unexpected results or performance issues. For instance, if the filtering logic for user ID or date range is faulty, the returned results might include irrelevant entries or miss crucial information. To recover from this, review the code implementing the query pattern and ensure the filtering logic accurately reflects the intended behavior.

Verify each claim by inspecting the code implementing the query patterns, unit tests covering different scenarios, and performance benchmarks measuring execution time for various dataset sizes. If evidence is missing, raise a GitHub issue requesting the necessary information or documentation.

Consider the query pattern — "Find all study rooms available for booking between '2023-10-27' and '2023-10-28'." This pattern should return a list of study rooms with no existing reservations during the specified time period. The expected performance characteristic is potentially complex, depending on indexing strategies used to efficiently locate available rooms within the dataset. A defect symptom might be returning study rooms that are already booked during the requested timeframe.

Analyzing the code implementing this query pattern reveals a bug in the date comparison logic. The code was incorrectly comparing reservation start times with the end of the requested period instead of the beginning. This resulted in incorrectly identifying rooms as available even if they had reservations overlapping the specified time range.

Evidence before recovery would include test cases failing to identify booked rooms correctly and logs showing incorrect room availability status. After fixing the date comparison logic, test cases should pass consistently, accurately identifying booked rooms and returning only truly available options. A boundary case the reviewer might miss is a reservation starting at the very end of '2023-10-27' and ending on '2023-10-28'. The fix should handle this scenario correctly to ensure that rooms with overlapping reservations are not mistakenly returned as available.

## 14) Transactions and concurrency

> **2.3.14 · Theo Park · Architecture proposal**
>
> Define consistency requirements and how concurrent edits are handled.
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the consistency requirements for concurrent edits to reading lists. A reading list can have multiple users making changes simultaneously.

Decide how these changes are handled. For example, will the system allow conflicting updates? If so, define a strategy for resolving conflicts. Will it use optimistic concurrency control or pessimistic locking? Document your chosen approach and its rationale.

Before implementing any code, create a GitHub issue to outline the proposed solution. Include a clear description of the consistency requirements, the chosen concurrency control mechanism, and any assumptions made. This issue should serve as the central point for discussion and review.

Once the architecture is approved, implement the chosen concurrency control mechanism. For example, if using optimistic concurrency control, ensure that each edit includes a version number. When updating a reading list, compare the current version with the one stored in the database. If they match, proceed with the update. Otherwise, abort the transaction and inform the user of a conflict.

Consider a scenario where two users edit the same reading list simultaneously. User A adds a book titled "The Hitchhiker's Guide to the Galaxy" while User B removes it. With optimistic concurrency control, both edits would include version numbers. If User A's edit is processed first, User B's edit would be rejected because the version numbers wouldn't match. This ensures that only one version of the truth is stored in the database.

To verify the implementation, write unit tests that simulate concurrent edits and check for correct handling of conflicts. Use a test framework to execute these tests and ensure they pass. If any tests fail, investigate the cause and fix the issue. The test results should be documented in the GitHub issue and reviewed by other team members.

Imagine two users simultaneously attempt to add the same book, "The Lord of the Rings," to their reading lists. User A starts the transaction first, adds the book, but then their internet connection drops before they can commit the change. Meanwhile, User B successfully completes adding "The Lord of the Rings" to their list. When User A reconnects and their transaction is finally committed, the system throws an error indicating a conflict because the book already exists in their reading list.

This scenario highlights the importance of handling concurrent edits properly. The evidence before recovery would be the failed transaction from User A, displaying the conflicting data. The database logs would also show that "The Lord of the Rings" was added by User B during this period. After recovery, User A would receive a notification about the conflict and could choose to either abandon their edit or review the changes made by User B and potentially merge them.

A boundary case a reviewer might miss is when both users attempt to add different books with the same title but distinct authors. This could lead to confusion if the system doesn't differentiate between these variations. The evidence in this case would be multiple entries for "The Lord of the Rings" with different authors, potentially causing data inconsistency. To prevent this, implement a unique identifier for each book entry based on both title and author, ensuring that only distinct books are added to reading lists.

## 15) Caching and denormalization

> **2.3.15 · Theo Park · Architecture proposal**
>
> Define whether caching/denormalization is allowed and how to keep correctness.
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define whether caching/denormalization is allowed for this project. The CTO makes the final decision after reviewing Theo’s proposal and any concerns raised by other team members. This decision will be documented in a private GitHub issue with a clear description of the rationale and any limitations.

If caching/denormalization is permitted, create a document outlining the specific areas where it will be used. This document should clearly define the entities involved, the relationships between them, and the invariants that must be maintained. For example, if we have an entity 'Meeting' with attributes like 'startTime', 'endTime', and 'location', and another entity 'Attendee' linked to a meeting, the document would specify how caching affects these attributes and how consistency is ensured across different data stores (e.g., database and in-memory cache).

For each caching/denormalization strategy, define its purpose and scope. This includes identifying the specific queries that will benefit from caching and the types of data that will be cached. Consider factors like query frequency, data volatility, and potential performance gains. For example, if a frequently accessed report requires joining data from multiple tables, caching the results of this join operation could significantly improve response times.

Assume an event planner changes a meeting time across different time zones. The system needs to reflect this change accurately in all relevant places. If we have a cached version of the meeting details, how do we ensure that the updated information is reflected in the cache? This involves implementing a mechanism for invalidating stale cached data and refreshing it with the latest information from the database.

A plausible failure scenario could involve a race condition where multiple requests attempt to update the same cached data simultaneously. This could lead to inconsistent data across different clients. To recover from this, implement locking mechanisms or use optimistic concurrency control techniques to ensure that only one update is applied at a time.

A colleague can verify these claims by inspecting the private GitHub issue documenting the caching/denormalization strategy, reviewing the code implementing the caching logic, and running tests that simulate concurrent updates to cached data. The evidence should include test cases demonstrating the successful handling of data updates and concurrency scenarios.

Imagine a scenario where we have a cached representation of user profiles to speed up display times on a web page. A user updates their profile information, including their email address. If the caching strategy does not properly invalidate stale cached data, other users viewing the same cached profile might see an outdated email address. This discrepancy could lead to confusion and potential communication issues.

Evidence of this defect would include user reports of seeing different email addresses for the same user on different page loads or browser sessions. Examining server logs could reveal requests for cached profiles with outdated information. After implementing a mechanism to invalidate cached data upon profile updates, these discrepancies should disappear. Logs would show successful cache invalidation requests and subsequent retrieval of updated profile information.

A boundary case that a reviewer might miss is the scenario where a user changes their email address multiple times within a short period. If the caching strategy relies on a single update event to trigger invalidation, it could lead to a situation where the cache remains stale despite repeated updates. To address this, consider implementing a mechanism for monitoring recent profile updates and proactively invalidating cached data based on a time window or update frequency.

## 16) Data validation layering

> **2.3.16 · Theo Park · Architecture proposal**
>
> Define validation in UI, API, and DB layers; avoid relying on one layer only.
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define data validation rules for field worker measurements before writing persistence code. This ensures accuracy and consistency across the system.

Validation happens in three layers — UI, API, and Database. Each layer performs checks based on its context and capabilities. Relying solely on one layer creates vulnerabilities. For example, a faulty UI could allow invalid data to reach the API, bypassing validation. Similarly, database constraints alone cannot catch issues introduced during user input or API calls.

A field worker records a measurement when their device loses connectivity. The measurement is temperature in Celsius and must be between -40 and 80 degrees. The UI should display an alert if the entered value is outside this range. The API should reject the request with an error code if the validation fails, preventing invalid data from reaching the database. Finally, the database schema should enforce the constraint, ensuring that only valid temperature values are stored.

Consider a scenario where a worker enters -100 degrees Celsius. The UI should immediately display an alert, informing them of the invalid input. When the worker submits the measurement through the API, it will receive an error code indicating that the temperature value is out of range. This prevents the invalid data from being stored in the database.

If a faulty API allows an invalid measurement to reach the database, the database constraint should fail. This triggers an error log entry and potentially rolls back the transaction. Manual intervention may be required to correct the corrupted data.

To verify these claims, inspect the UI code for validation logic, review API documentation for error codes, examine database schema for constraints, and analyze log files for error messages. Missing evidence suggests a gap in the validation process that requires immediate attention.

A field worker enters a measurement for humidity as "120%". The UI displays no alert, allowing the data to be submitted through the API. The API fails to validate the input, accepting the value and sending it to the database. The database constraint triggers an error, preventing the invalid data from being stored. However, the API logs a success message despite the validation failure, potentially misleading developers.

Upon investigation, the evidence reveals that the UI lacked any humidity validation logic. The API's documentation mentioned humidity range checks but failed to specify the actual range. The database schema correctly enforced a maximum humidity value of 100%. After recovery, the UI was updated with a validation rule for humidity, ensuring it never exceeds 100%. The API documentation was revised to clearly state the accepted humidity range, and a new error code was implemented to handle invalid humidity values.

A reviewer might miss the boundary case where a worker enters "100%" for humidity. While this value technically falls within the allowed range, it could still indicate an error in the measurement device or sensor calibration. Adding a warning message in the UI and API for values close to the maximum limit would enhance data quality and prevent potential issues arising from borderline measurements.

## 17) Seed/test data strategy

> **2.3.17 · Theo Park · Architecture proposal**
>
> Define how sample data is represented for development and tests.
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define how sample data is represented for development and tests in this project. This includes the format, structure, and content of seed data used to initialize the database during development and testing.

Assume a typical software project with a database storing information about tasks, users, and projects. Seed data would represent a small set of these entities, demonstrating their relationships and expected values. For example, it might include a few tasks assigned to different users within specific projects.

The input for this process is the defined data model and storage choices documented in the Data Model & Storage chapter. This includes the entities, their attributes, relationships, and any invariants or constraints. Prerequisites are a clear understanding of the software's functionality and the types of data it will handle.

To define seed data, first identify key entities and attributes that need to be represented. Then, create sample data instances for each entity, ensuring they adhere to the defined data model and relationships. For example, if the model defines a "Task" entity with attributes like "title," "description," "status," and "assignee," seed data might include a task titled "Write documentation," assigned to a user named "Theo," with a status of "In Progress."

Consider a scenario where a team moves a card between queues while another person edits it. This highlights the need for robust concurrency controls in the database and application logic to prevent inconsistencies. Seed data should reflect realistic scenarios, including potential edge cases or invalid input values, to ensure thorough testing.

A plausible failure could be using seed data that doesn't accurately represent the expected behavior of the software. For example, if seed data lacks tasks with specific statuses, tests relying on those statuses might fail. Recovery involves reviewing and updating the seed data to reflect the actual requirements and expected scenarios. This process should involve verifying the updated seed data against the defined data model and functional specifications.

A colleague can inspect the seed data files stored in the private GitHub repository. These files should be clearly labeled and documented, outlining their purpose, content, and any assumptions made during creation. Additionally, unit tests that utilize the seed data can be reviewed to verify its effectiveness and accuracy.

Consider a scenario where the software includes functionality for users to create projects and assign tasks to other users within those projects. The seed data initially included a few projects and tasks, but it lacked any instances of tasks assigned across different projects. During testing, developers noticed that certain test cases involving multi-project task assignments failed unexpectedly.

The defect symptoms manifested as incorrect task assignment logic and inconsistent project relationships in the database. Evidence before recovery showed that the seed data only included tasks assigned within a single project. Reviewing the test case logs revealed failures specifically when attempting to assign tasks across multiple projects, indicating a missing scenario in the seed data. After updating the seed data to include tasks assigned to different projects, the affected tests passed successfully. This demonstrated that the initial lack of multi-project task assignments in the seed data was the root cause of the testing failure.

A boundary case a reviewer might miss is the handling of empty project names or invalid character sets within project names. While the focus on multi-project assignments is crucial, ensuring that the seed data includes edge cases like these can reveal potential vulnerabilities in the application's input validation and data storage logic. A thorough review should encompass both functional scenarios and boundary conditions to ensure comprehensive test coverage and robust software behavior.

## 18) Backups and recovery

> **2.3.18 · Theo Park · Architecture proposal**
>
> Define backup expectations and recovery steps (even if “not supported” in MVP).
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Catalog editors must ensure product codes are unique. A duplicate code breaks the system’s data integrity and can cause errors during searches and orders. Before implementing a solution, define how to handle this situation.

The system should identify duplicate product codes when an editor imports a list. This requires comparing the new codes against existing ones in the database. The input is a list of product codes provided by the editor. A prerequisite is a working database schema with a table storing product codes.

To handle duplicates, first check for existing codes in the database. For each new code, query the database to see if it already exists. If a match is found, flag the duplicate code and prevent its import. If no match exists, add the new code to the database. This ensures that only unique product codes are stored.

Imagine an editor imports a list containing the product codes "ABC123" and "ABC456". The system queries the database for both codes. "ABC123" is not found, so it's added to the database. However, "ABC456" already exists. The system flags this duplicate and prevents its import, informing the editor about the conflict.

A potential failure scenario is a database error during the check for existing codes. This could prevent the system from identifying duplicates and lead to incorrect data storage. To recover, implement error handling mechanisms that log the error and provide alternative actions. For example, the system could attempt to retry the query or notify the administrator about the issue.

A colleague can verify this process by inspecting the database schema, import logs, and error logs. The database schema should define a table for product codes with a unique identifier. Import logs should record each imported code and any conflicts encountered. Error logs should document any database errors and their resolution attempts.

A catalog editor imports a new product list containing hundreds of items. The next day, the system fails to start. Logs indicate a database corruption error preventing access to product data. This suggests a backup failure or improper recovery process.

Before recovery, the database is inaccessible, and editors cannot view or modify existing products. The import logs from the previous day show successful completion but lack any information about potential backups taken. Reviewing the system's configuration files reveals that automated backups are scheduled daily but no recent backups exist in the designated storage location. This indicates a possible failure in the backup process itself.

To recover, the team restores the last known good database snapshot from a week prior. After restoring, the system starts successfully, and product data is partially recovered. However, all product imports made after the last successful backup are lost. The import logs now reflect this gap, showing a sudden discontinuity in recorded entries. A reviewer might miss the boundary case where a partial recovery leaves some data intact while others are lost. This highlights the need for thorough testing and verification of the entire backup and recovery process to ensure minimal data loss in case of failures.

## 19) Data model verification

> **2.3.19 · Theo Park · Architecture proposal**
>
> Define how to test invariants (unit tests, integration tests, migration tests).
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Verify data model invariants before writing persistence code. Invariants are rules that must always hold true about your data. They ensure data consistency and integrity. A good example is a baking recipe where the ratio of flour to sugar must remain constant even when scaling up or down the recipe.

To verify invariants, you need a clear understanding of your entities, relationships, and constraints defined in the data model. You'll also need test cases that cover various scenarios, including edge cases and invalid inputs. These tests should assert that the invariants hold true under different conditions.

Start by defining unit tests for individual entities and their methods. For example, if you have an 'Ingredient' entity with properties like 'name', 'quantity', and 'unit', you would write unit tests to ensure that setting a quantity less than zero throws an exception or returns an error message. Similarly, test methods that calculate values based on the data model, such as calculating total weight of ingredients for a recipe.

Assume a 'Recipe' entity has properties like 'name', 'ingredients', and 'instructions'. An invariant could be that each ingredient in a recipe must have a positive quantity. A test case could create a recipe with an ingredient having a negative quantity and assert that the operation fails, throwing an exception or returning an error message.

If a test fails, analyze the failure reason carefully. It might indicate a bug in your data model definition, implementation logic, or test case itself. Fix the underlying issue and re-run the tests. If multiple tests fail repeatedly, it's time to involve the architect for further guidance and review of the data model.

The evidence for successful verification is stored in private GitHub issues and pull requests. Each step includes a detailed description of the test case, expected outcome, and actual result. Failed tests are flagged with clear explanations and links to relevant code changes. This allows for thorough review and traceability of all changes made to the data model.

Consider an 'Order' entity with properties like 'customer_id', 'order_date', and 'items'. An invariant is that each order must have at least one item. A test case could create a new order without any items and assert that the operation fails, throwing an exception or returning an error message indicating that an order requires at least one item.

Imagine a scenario where the test for this invariant passes initially but later starts failing intermittently. The defect symptoms might be unexpected errors during order creation or inconsistent data in the database. Examining the code logs before recovery reveals that the 'items' property of the 'Order' entity is sometimes being set to an empty list instead of throwing an error. This suggests a bug in the validation logic for the 'order_creation' method. The evidence after recovery would show corrected validation logic, ensuring that an empty 'items' list triggers an exception or returns an error message as expected.

A boundary case a reviewer might miss is when the 'items' property is set to a list containing only null values. While this technically satisfies the minimum quantity requirement, it represents invalid data and should also trigger an error. The reviewer should ensure that the validation logic handles this scenario appropriately by checking for null values within the 'items' list and raising an exception or returning an error message accordingly.

## 20) Data model exit checklist

> **2.3.20 · Theo Park · Architecture proposal**
>
> Define what must be true for Stage 2 review readiness.
>
> **human review** · Identify the source of truth, access rules, retention and recovery for stored data.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define all entities needed to represent the system state. An entity is anything tangible that exists within the system boundaries. This includes users, devices, shared settings, and data objects like posts or messages. Each entity must have a unique identifier. For example, if we have 'User' entities, each user needs a globally unique ID.

Determine the relationships between these entities. Relationships describe how entities interact with each other. They can be one-to-one (e.g., a user has one profile), one-to-many (e.g., a user can create many posts), or many-to-many (e.g., users can follow multiple other users, and vice versa). Define the cardinality of each relationship, specifying how many instances of one entity can be related to another.

Establish invariants for each entity and relationship. Invariants are constraints that must always hold true. For example, a 'User' entity might have an invariant stating that their username must be unique. Relationships might have invariants like "a User can only follow other Users." These invariants ensure data integrity and consistency.

Choose the appropriate storage mechanism for each entity and relationship. Consider factors like performance requirements, scalability needs, and data access patterns. Options include relational databases, NoSQL databases, key-value stores, or file systems. For example, 'User' entities might be stored in a relational database with tables for users, profiles, and relationships.

Assume a user chooses the high contrast view option on a shared tablet. Upon returning to the app after some time, they see their chosen setting has been retained. This scenario involves multiple entities — 'User', 'Device', 'Setting'. The relationship between 'User' and 'Device' is one-to-many, as a user can use multiple devices.

The 'Setting' entity could be stored in a key-value store where the key is the combination of 'User ID' and 'Device ID' and the value is the selected setting (e.g., "high contrast"). This allows for fast retrieval and modification of individual user settings based on their device. The invariant here would be that each 'Setting' entry must have a valid 'User ID' and 'Device ID'.

If, upon returning to the app, the user does not see their high contrast setting, this indicates a potential failure in data persistence. First, verify if the 'Setting' entity exists in the key-value store with the correct key (user ID + device ID). If it doesn't exist, check if the setting was properly saved when the user initially selected it. Review the code responsible for saving user settings and ensure there are no errors or logic flaws.

A colleague reviewing this implementation can inspect the code that handles saving and retrieving user settings. They can also examine the key-value store to confirm the existence of the 'Setting' entity with the correct key and value. This allows them to pinpoint the exact location of the failure and suggest appropriate fixes.

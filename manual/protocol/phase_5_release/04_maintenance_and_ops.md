# Phase 5.4 — Maintenance & Ops

Teamroom working edition · Draft for independent review

Define “day 2” operations: how to handle bugs, performance, incidents, and iterative improvements after release.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Leo Fischer · Release manager

## 1) Maintenance scope

> **5.4.1 · Leo Fischer · Release plan**
>
> Define what is maintained (product code, infra configs, docs) and what is explicitly not maintained.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a bug appears in the product code after release, the Release Manager must determine if it falls within the defined maintenance scope. This involves reviewing the original project brief and understanding which components are explicitly covered by ongoing support. The brief acts as the immutable foundation, outlining what was initially agreed upon for development and maintenance.

Before addressing any issue, the Release Manager needs access to the original project brief. This document, stored securely in a private repository, outlines the initial scope of work, including the specific product code, infrastructure configurations, and documentation considered part of the project's deliverables. The CTO makes formal decisions about the maintenance scope based on this document and any subsequent changes formally documented and approved.

If a bug report relates to a component explicitly listed in the brief as being maintained, the Release Manager proceeds with troubleshooting and resolution. This might involve reviewing code commits, analyzing logs, and collaborating with developers to identify the root cause of the issue. If the bug stems from a component outside the defined scope, the Release Manager informs the reporting party that it falls outside the current maintenance agreement.

Consider a scenario where a user reports an unexpected error message within the product's core functionality. The Release Manager consults the original project brief and confirms that the relevant code module falls under the "maintained" category. They then open a private GitHub issue to track the bug report, assign it to the appropriate developer, and request detailed logs from the affected user.

A potential failure scenario arises when the original project brief is missing or incomplete. In this case, the Release Manager must reach out to the CTO for guidance on determining the maintenance scope. They can also review past communication records, such as emails or meeting notes, to gather information about the initial project scope. If evidence is still lacking, the Release Manager may need to defer addressing the bug report until a clearer understanding of the maintenance boundaries is established.

A colleague inspecting the workflow can examine the private GitHub issue for the bug report, including its description, assigned developer, and any attached logs or screenshots. They can also review the original project brief stored in the private repository to verify the defined maintenance scope. This level of transparency ensures accountability and allows for collaborative problem-solving within the team.

A user reports that after upgrading their device's operating system, the product no longer displays images correctly. They describe distorted visuals and missing elements within the image gallery. The Release Manager investigates by reviewing the original project brief and identifies that the image rendering functionality falls under "maintained" components. They then open a private GitHub issue to track the report, assigning it to the developer responsible for the image display module.

The developer analyzes the codebase and discovers that the recent operating system update introduced changes in how image files are handled. This incompatibility caused the product's existing rendering logic to malfunction. The developer creates a pull request proposing a modified image processing function that adapts to the new operating system behavior. After thorough code review and testing, the pull request is merged, resulting in a corrected image display functionality.

The user confirms the issue is resolved after updating the product to the revised version. They can now view images correctly without distortion or missing elements. A reviewer examining this scenario might miss the boundary case where the user's device lacks sufficient processing power for the updated image rendering algorithm. If this occurs, the product might still display issues despite the code fix. The Release Manager should consider documenting potential performance-related limitations alongside the maintenance scope to ensure a comprehensive understanding of the supported environment.

## 2) Bug intake process

> **5.4.2 · Leo Fischer · Release plan**
>
> Define how bugs are reported, triaged, and turned into deterministic tasks.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a user reports an issue, it must be documented in a new private GitHub issue. The issue title should clearly describe the problem. For example, “High contrast view persists after switching back to standard view on shared tablet.” The description should include details about the steps taken to reproduce the issue, the expected behavior, and the actual observed behavior. Include screenshots or screen recordings if applicable.

The bug intake process begins with a triage assessment. This involves reviewing the reported issue and determining its severity, priority, and potential impact. A simple triage matrix can be used to classify bugs based on criteria like functionality affected, user impact, and urgency. The release manager will assign a preliminary label to the issue based on this assessment. Labels help categorize issues for easier tracking and management.

Once an issue is triaged, it needs to be transformed into a deterministic task. This involves breaking down the bug fix into smaller, manageable steps that can be tracked and verified. Each step should have a clear objective and expected outcome. The release manager will create a new pull request in GitHub for each task. The pull request title should reflect the specific task being addressed. For example, "Fix — High contrast view persists after switching back to standard view on shared tablet."

Consider the user reporting that high contrast view persists after switching back to standard view on a shared tablet. The release manager creates a private GitHub issue titled “High contrast view persists after switching back to standard view on shared tablet.” The description includes details about the steps to reproduce the issue, the expected behavior (standard view should apply), and the actual observed behavior (high contrast remains). A screenshot of the persistent high contrast view is attached.

The release manager triages this issue as "High" priority due to user impact and assigns the label "UI Bug." A new pull request titled "Fix — High contrast view persists after switching back to standard view on shared tablet" is created. The first step in the pull request aims to identify the code responsible for maintaining the high contrast setting even after switching views. This involves reviewing relevant code files and debugging to pinpoint the issue.

If a third verification fails during the implementation process, work stops. The release manager raises this issue in the pull request's discussion section, attaching logs or other evidence of the failure. The CTO then reviews the situation, potentially requesting additional information or suggesting alternative solutions. This ensures that any technical decisions are thoroughly evaluated and documented before proceeding.

## 3) Severity levels

> **5.4.3 · Leo Fischer · Release plan**
>
> Define severity levels (S0–S3) and response expectations.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a user reports an issue after release, the first step is to assess its severity using the defined S0-S3 scale. This classification guides the response time and resources allocated to address the problem.

Severity levels are pre-defined by the CTO based on potential impact and urgency. S0 represents a critical failure halting core functionality, demanding immediate attention. S1 signifies a major issue disrupting user experience, requiring rapid resolution within the hour. S2 denotes a minor inconvenience impacting specific users, addressed within a few hours. S3 encompasses cosmetic issues or suggestions for improvement, tackled during regular maintenance cycles.

To determine the severity of a reported issue, gather all available information from the user report. This includes error messages, steps to reproduce the problem, affected systems, and the user's role and environment. Analyze this data against the pre-defined criteria for each severity level. For example, if a user reports an error preventing them from logging in, investigate its impact on other functions and users. If it affects all users and halts core functionality, classify it as S0.

Consider the hypothetical case of a trail guide saving a route as a draft and a colleague requesting a preview. The colleague encounters an error message preventing them from viewing the draft. This falls under S2 severity as it impacts a specific user's workflow but doesn't disrupt core functionality or affect other users. The response would involve investigating the error, fixing the issue within a few hours, and notifying the trail guide about the resolution.

A potential failure scenario could occur if insufficient information is provided in the user report. Without clear details on the problem's nature and impact, accurately classifying its severity becomes challenging. In such cases, escalate the issue to the release manager for further clarification and guidance. They can reach out to the user for additional details or gather logs and system data to assess the situation accurately.

Evidence of severity classification is documented in a private GitHub issue linked to the reported problem. The issue contains a detailed description of the user report, the analysis conducted, the assigned severity level, and the planned response actions. This ensures transparency and traceability throughout the issue resolution process.

Consider this scenario — a user reports that they cannot upload images larger than 5MB. They receive an error message stating "File size exceeds limit." Investigating further reveals that the maximum allowed file size is indeed 5MB, as defined in the server configuration. However, the frontend code incorrectly displays a 10MB limit, leading to user confusion and frustration.

Analyzing this issue, we can classify it as S2 severity. While it doesn't prevent core functionality (users can still upload smaller images), it significantly impacts user experience by causing confusion and potentially discouraging larger uploads. The evidence supporting this classification includes the user report detailing the error message and file size limit discrepancy, server logs confirming the actual 5MB limit, and code review revealing the frontend display inconsistency.

After fixing the frontend code to accurately reflect the 5MB limit, users can now upload images within the specified size without encountering errors. The updated code reflects the correct limit, and subsequent user testing confirms successful image uploads within the defined range. A boundary case a reviewer might miss is if the error message itself is misleading, implying a different issue altogether. For example, instead of stating "File size exceeds limit," it could say "File type not supported." This ambiguity could lead to misclassification as an S3 issue, requiring further investigation to identify the actual problem.

## 4) Hotfix policy

> **5.4.4 · Leo Fischer · Release plan**
>
> Define when hotfixes are allowed and what verification is required.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a production bug impacts user experience, the release manager must decide if a hotfix is necessary. A hotfix is a small code change deployed quickly to fix a critical issue.

Before requesting a hotfix, gather all relevant information — the bug description, its severity level, potential impact on users, and any existing workaround. Verify the bug exists in production using monitoring tools, user reports, and internal testing. If evidence of the bug is missing, escalate the request to the CTO for review and guidance.

To initiate a hotfix, create a private GitHub issue detailing the problem, proposed solution, and potential impact. Attach relevant logs, screenshots, or test results as evidence. The release manager will then review the issue and decide if it warrants a hotfix. If approved, proceed with coding the fix according to established best practices.

Assume a research team accidentally archives a valuable dataset. Later, they need to restore a specific item from the archive. This situation requires careful analysis and verification before deploying a hotfix. The release manager should investigate the issue thoroughly, confirming the data loss and its impact on users. They must also verify that restoring the specific item won't introduce new problems or conflicts.

A potential failure occurs when a hotfix introduces unintended consequences, causing further issues in production. If this happens, immediately roll back the hotfix and revert to the previous stable version. Analyze the root cause of the issue, identify the faulty code, and implement corrective measures. Thoroughly test the fix before deploying it again.

A colleague reviewing the hotfix process can inspect the private GitHub issue for details about the bug, proposed solution, and evidence provided. They can also examine the code changes made during the hotfix implementation and review any relevant logs or test results. The transparency of this process ensures accountability and allows for effective collaboration in resolving production issues.

A user reports that certain search queries return irrelevant results. The issue appears randomly and only affects a small percentage of users. Monitoring tools show an increase in 404 errors for specific API endpoints related to search functionality. Examining logs reveals a pattern — when the user's locale is set to "Spanish," the search engine incorrectly interprets query terms containing accented characters, leading to inaccurate results. This suggests a bug in the character encoding handling within the search algorithm.

Before applying a hotfix, the release manager verifies the issue by reproducing it on a staging environment mirroring production settings. They confirm that users with "Spanish" locale experience incorrect search results while others do not. They also analyze the affected code and identify a potential fix — updating the character encoding library to ensure proper handling of accented characters. The proposed hotfix is documented in a private GitHub issue, including detailed steps, expected outcome, and potential risks.

After deploying the hotfix, the release manager monitors production logs and user feedback closely. Within hours, 404 errors related to search functionality decrease significantly, and users report improved search accuracy for queries containing accented characters. The boundary case a reviewer might miss is that the issue only affects specific browsers or operating systems with particular locale settings. This highlights the importance of comprehensive testing across diverse environments to ensure the hotfix addresses all potential scenarios effectively.

## 5) Incident response workflow

> **5.4.5 · Leo Fischer · Release plan**
>
> Define how incidents are detected, escalated, and resolved.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When an incident impacts the conference app's accessibility feature, immediately open a new GitHub issue labeled "Incident." Describe the problem briefly. For example — "Conference app schedule inaccessible on mobile view after latest deployment." Add relevant logs and screenshots as attachments.

The incident response workflow starts with detection. This can come from monitoring systems, user reports, or internal testing. If an accessibility issue is detected, it must be escalated to the Release Manager. The CTO makes final decisions regarding incident severity and resolution.

Next, gather all available information about the incident. This includes logs, error messages, user feedback, and any recent code changes. Analyze these details to pinpoint the root cause of the problem. For instance, if the schedule is inaccessible, check logs for errors related to mobile view rendering or data retrieval. Review the last deployment's commit history for potential code changes affecting accessibility features.

Assume a new update included a change in CSS styling that inadvertently broke the mobile layout. The Release Manager creates a pull request to fix the issue, providing detailed explanations and unit tests. A colleague reviews the proposed solution and approves the pull request if it addresses the root cause effectively. Once approved, the code is merged into the main branch.

If the initial fix doesn't resolve the issue, further investigation is required. This might involve consulting with developers who worked on the affected code, analyzing system performance metrics, or testing different browser configurations. In our example, if the mobile view remains broken after the CSS fix, the team might investigate JavaScript interactions or database queries related to schedule data display.

To verify each step, a colleague can inspect the GitHub issue for detailed descriptions and logs. They can also review the pull request for code changes, explanations, and test results. If evidence is missing, it's crucial to document the lack of information and raise a concern with the Release Manager. This ensures transparency and accountability throughout the incident response process.

Imagine users report that the conference app's schedule display shows duplicate events for certain sessions. The "Incident" GitHub issue describes this symptom — "Conference app schedule displays duplicate event entries for some sessions." Logs show repeated API calls to retrieve session data, but no errors are reported. Screenshots illustrate the duplicate entries on mobile view.

After reviewing the logs and code changes related to the schedule feature, the Release Manager discovers a bug in the data processing logic. The issue stemmed from an incorrect merge operation during the recent update. This resulted in duplicated session information being added to the displayed schedule. A pull request is created to correct the merge logic and add unit tests to prevent similar issues in the future.

A reviewer might miss a boundary case where a session has multiple tracks or formats, leading to duplicate entries if the code doesn't handle such cases properly. To ensure thoroughness, the reviewer should test with sessions having various configurations and verify that the schedule displays only unique entries. After the fix is implemented, logs show successful API calls and no repeated data retrieval attempts. Screenshots confirm that the duplicate entries are resolved, and the schedule displays only unique session information for each time slot.

## 6) Postmortem workflow

> **5.4.6 · Leo Fischer · Release plan**
>
> Define how postmortems are written and how action items are tracked.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

After any incident impacting production systems, the release manager initiates a postmortem investigation within 24 hours. This process aims to understand the root cause of the incident and define actionable steps to prevent recurrence. The postmortem document serves as a record of the event, analysis, and agreed-upon actions.

The initial input for a postmortem is a concise summary of the incident provided by the on-call engineer. This summary should include the time of occurrence, affected systems, observed symptoms, and immediate actions taken to mitigate the impact. The release manager then gathers additional information from relevant stakeholders, such as developers, system administrators, and users, through interviews or surveys.

The postmortem workflow begins with drafting a document outlining the incident timeline, technical details, potential contributing factors, and initial hypotheses about the root cause. This draft is reviewed by the involved team members to ensure accuracy and completeness. The release manager then facilitates a discussion to analyze the gathered information, refine the hypotheses, and identify the most likely root cause of the incident.

For example, imagine an incident where user logins were intermittently failing due to a database connection timeout. The postmortem document would detail the timeline of events, technical specifications of the affected systems, user reports, and logs indicating connection timeouts. Through analysis and discussion, the team might identify a misconfigured database server as the root cause, leading to an action item for adjusting the server settings.

If evidence supporting a particular hypothesis is missing, the release manager should clearly document this gap in the postmortem. This could involve requesting additional logs or tracing information from relevant systems. If the missing evidence cannot be obtained within a reasonable timeframe, the analysis should acknowledge the limitations and propose alternative approaches to investigate the root cause.

Once the root cause is identified and documented, the postmortem document outlines actionable steps to prevent recurrence. These actions may include code changes, configuration updates, process improvements, or training for team members. Each action item should be assigned to a specific individual, with a clear deadline for completion. The release manager tracks progress on these action items and reports back to the CTO for formal decisions and approvals. The postmortem document and action items are tracked in private GitHub issues and reviewed pull requests, ensuring transparency and accountability throughout the process.

Consider an incident where users reported intermittent errors while uploading files to the platform. The error message indicated "File upload failed — Server timeout." Initial logs showed frequent connection timeouts between the web server and the file storage service. After rebooting the file storage service, the issue resolved, with subsequent logs indicating stable connections.

The postmortem document would detail this timeline, including user reports, log entries showcasing the connection timeouts before and after the reboot, and network monitoring data during the incident. It would also list potential causes like overloaded storage servers, faulty network configuration, or software bugs in either service. The team's analysis might point to a resource contention issue on the file storage server as the most likely root cause, supported by evidence of high CPU utilization and memory pressure during the incident.

A reviewer might miss a boundary case where the upload failure occurs only for specific file types or sizes. This could indicate a bug in the file handling logic rather than a server-side resource issue. To address this, the postmortem should explicitly mention that further investigation into file type compatibility and size limits is needed if similar incidents occur with specific file characteristics. This ensures a comprehensive analysis and prevents overlooking potential software defects.

## 7) Observability maintenance

> **5.4.7 · Leo Fischer · Release plan**
>
> Define how logs/metrics/traces are monitored and improved over time.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a new feature is released, ensure the monitoring setup captures its relevant data points. This means identifying which metrics, logs, and traces are essential for understanding the feature's performance and behavior in production. Consult with developers who built the feature to understand potential bottlenecks, error codes, or user interactions specific to the new functionality.

Before making changes to existing monitoring infrastructure, review the current setup. Analyze existing log formats, metric definitions, and trace collection patterns. Identify any gaps in coverage that need to be addressed for the new feature. This analysis should consider both immediate needs and potential future requirements.

To add new monitoring components, follow the established branching and pull request workflow within the private GitHub repository. Create a clear issue outlining the proposed changes, including the specific data points to be captured, the tools or technologies used, and the rationale behind the modifications. Submit a pull request with the necessary code changes, accompanied by unit tests and documentation.

Assume a new feature introduces API calls for user authentication. The monitoring setup should capture metrics like request latency, error rates, and successful login counts. Logs should include details about authentication attempts, including user IDs, timestamps, and any errors encountered. Traces could follow the flow of requests through different services involved in the authentication process.

If a new metric consistently shows high values indicating performance degradation, investigate the root cause. Analyze corresponding logs to identify patterns or error messages associated with the slow performance. Use tracing tools to follow the execution path of requests and pinpoint bottlenecks within the system. This analysis might reveal issues with database queries, network latency, or inefficient code logic.

The evidence for successful observability maintenance is documented in the private GitHub repository. Each pull request includes a description outlining the changes made, the rationale behind them, and the expected impact on monitoring. Unit tests verify the functionality of the new components. Logs and metrics captured by the updated system provide real-time data about the feature's performance and behavior.

A user reports slow performance when browsing product listings, particularly on mobile devices. The average page load time increases significantly during peak hours. Analyzing logs reveals a spike in errors related to database queries for retrieving product information. Metrics show increased latency for these database calls, indicating potential performance bottlenecks.

Before recovery, the error logs indicate generic database connection issues without specifying the affected tables or queries. Metric dashboards only display overall database response times, lacking granular insights into individual query performance. This lack of detail makes it difficult to pinpoint the exact cause of the slowdowns. However, reviewing the recent pull requests related to product listing updates reveals a change in the query structure for retrieving product images.

After recovery, new logs include detailed information about each database query, including its execution time and affected tables. Metrics now track individual query performance separately, allowing for precise identification of bottlenecks. The recovered system also includes tracing capabilities that visualize the flow of requests through different services, revealing a specific image retrieval query causing significant delays. This granular data helps pinpoint the root cause as inefficient indexing on the product images table, which is addressed by optimizing the database schema. A reviewer might miss the boundary case where mobile devices have limited network bandwidth, exacerbating the impact of slow database queries even after performance improvements.

## 8) Performance monitoring

> **5.4.8 · Leo Fischer · Release plan**
>
> Define what performance metrics are tracked and what triggers investigation.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Monitor the event planner application's API response time after each code change. This metric indicates how quickly the system responds to requests. Track it using a dedicated monitoring tool and set an alert threshold of 200 milliseconds. Any request exceeding this threshold triggers an investigation.

Before investigating performance issues, ensure you have access to relevant logs and metrics. These provide insights into the application's behavior and potential bottlenecks. Verify log data by cross-referencing timestamps with API calls and monitoring tool readings. If evidence is missing, escalate the issue to the development team for further investigation.

When an alert triggers, gather detailed information about the event. This includes the time of occurrence, affected endpoints, user activity, and system resource utilization. Analyze logs and metrics to identify the root cause of the performance degradation. For example, if a specific API endpoint consistently experiences slow response times, analyze its code and database queries for potential inefficiencies.

Consider a scenario where an event planner modifies meeting times across multiple time zones. This change could impact the application's performance due to increased database queries or complex calculations. If the API response time for updating meeting schedules exceeds the threshold, investigate logs and metrics to pinpoint the bottleneck. Analyze database query logs to identify slow-performing queries related to time zone conversions.

A potential failure scenario involves a spike in traffic overwhelming the system's resources. This could lead to increased response times and service disruptions. To recover from this situation, scale up server instances or implement load balancing techniques. Monitor resource utilization metrics closely to ensure the system can handle peak loads effectively.

To verify the effectiveness of implemented solutions, track API response time over a period of time. Analyze trends in performance metrics and compare them with baseline data before the incident. Share your findings with the development team and stakeholders through clear reports and visualizations. This documentation serves as evidence for future reference and continuous improvement efforts.

Imagine users report sluggish performance when viewing event attendee lists, particularly for large events. API response times spike significantly during these interactions, exceeding the 200 millisecond threshold. Monitoring logs reveal frequent database queries related to retrieving attendee information. Analyzing query execution times shows a particular query responsible for fetching attendees' contact details takes an unusually long time.

Before recovery, the system's CPU utilization remains consistently high, indicating heavy processing load. Network traffic spikes during user interactions with attendee lists, suggesting inefficient data retrieval. Database performance metrics highlight slow query execution and increased read latency. After implementing a database index on the "contact_details" field, logs show a significant reduction in query execution time for retrieving attendee information. CPU utilization stabilizes, network traffic normalizes, and database performance metrics return to acceptable levels.

However, a reviewer might overlook the potential impact of large events with numerous attendees across different time zones. While indexing improves performance for general attendee list retrieval, it might not be sufficient for complex queries involving time zone conversions. Additional optimization strategies, such as caching frequently accessed attendee data or utilizing dedicated database servers for high-volume events, could further enhance performance in these boundary cases.

## 9) Security monitoring

> **5.4.9 · Leo Fischer · Release plan**
>
> Define how security issues are tracked and how dependency alerts are handled.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a security alert is triggered, the release manager must immediately investigate and document the event in a private GitHub issue. The issue should include the type of alert, the affected system(s), the time of occurrence, and any relevant logs or error messages. This documentation serves as the initial record of the security incident and allows for tracking and resolution.

Before investigating an alert, ensure you have access to the necessary security monitoring tools and dashboards. These tools provide real-time visibility into system activity and can help pinpoint the source of the alert. Familiarize yourself with the alerts generated by these tools and understand their meaning. For example, a "failed login attempt" alert indicates that an unauthorized user tried to access a system.

To investigate a security alert, start by reviewing the logs associated with the affected system(s). Look for suspicious activity, such as unusual login attempts, data access patterns, or file modifications. Analyze these logs in conjunction with the security monitoring tools' output to gain a comprehensive understanding of the incident.

Consider this example — A "suspicious network traffic" alert is triggered on the web server. Reviewing the server logs reveals multiple failed login attempts from an unknown IP address within a short timeframe. Examining the firewall logs confirms that these attempts originated outside the company's trusted network. This information suggests a potential brute-force attack against the web server.

If evidence is missing or inconclusive, escalate the issue to the CTO for further guidance. They may authorize additional investigation techniques or involve specialized security personnel. Continuously update the GitHub issue with your findings and actions taken throughout the investigation process.

A colleague can verify the investigation by reviewing the private GitHub issue containing the documented steps, log excerpts, and any relevant evidence collected during the process. This transparency ensures accountability and allows for peer review and knowledge sharing within the team.

A security alert flagged unusual network traffic originating from a device on the internal network attempting to access restricted resources on the internet. The device's user reported no activity during that time, leading to suspicion of unauthorized access. Reviewing the firewall logs revealed multiple outgoing connections from the device to known malicious domains, exceeding typical usage patterns.

Analyzing the device's system logs showed a new process running with unusual permissions attempting to communicate with those same malicious domains. This process was not listed in any standard software installations on the device and lacked any identifiable signature. Further investigation revealed that this rogue process had modified the device's network configuration, allowing it to bypass existing security protocols.

After isolating the affected device and removing the malicious process, the firewall logs showed no further suspicious activity. The system logs were cleared of the rogue process, and the network configuration reverted to its original state. A boundary case a reviewer might miss is if the attacker had used a legitimate software update as a cover for installing the malicious code. This could make it harder to identify the root cause of the infection, as the rogue process might appear legitimate at first glance.

## 10) Data integrity monitoring

> **5.4.10 · Leo Fischer · Release plan**
>
> Define how data integrity is checked and what happens on corruption/violations.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Perform daily data integrity checks at the start of each working day. These checks ensure that all stored data conforms to defined schemas and constraints. The system uses a combination of automated scripts and database triggers to detect inconsistencies.

Data integrity monitoring relies on pre-defined rules and constraints for each data entity. These rules specify acceptable data types, ranges, formats, and relationships between entities. The system's schema definition language (SDL) defines these rules. A separate repository holds the SDL files, version controlled like any other code. These files are reviewed during pull requests before merging into the main branch.

To initiate a data integrity check, run the designated script against the relevant database tables. The script compares actual data values with the defined constraints in the SDL files. If any violation is detected, the script logs the inconsistency, including the affected table, column, and value. It also flags the severity of the violation (e.g., warning, error).

Consider a scenario where the system stores customer orders. A constraint might specify that the "order_date" field must be in the future. If a script detects an order with a past date, it logs this as an error. The log entry would include details like the order ID and the incorrect date value. This allows for quick identification and resolution of data corruption issues.

A plausible failure scenario involves a database connection error during the integrity check. This could prevent the script from accessing the required tables and generating the expected output. In such cases, verify the database connection settings and ensure that the user account has sufficient permissions. If the issue persists, escalate to the database administrator for further assistance.

To review the evidence of data integrity checks, examine the log files generated by the monitoring script. These logs are stored in a dedicated directory with timestamps indicating the time of each check. A colleague can access these logs and analyze them to verify the results of the checks, identify any detected violations, and understand the actions taken based on those violations.

Imagine a scenario where the system tracks product inventory levels. A user reports that certain products appear to be out of stock despite recent shipments recorded in the system. Investigating this issue, you discover that the "quantity_in_stock" field for these specific products is consistently showing zero, even though the corresponding "shipment_log" table records new arrivals. Examining the data integrity check logs reveals an error message indicating a violation of the constraint that "quantity_in_stock" must always be greater than or equal to the sum of all incoming shipments.

Analyzing the database schema and SDL files, you find that the constraint is correctly defined. However, upon closer inspection, you notice that the script responsible for updating "quantity_in_stock" based on shipment data has a logic error. It only considers the most recent shipment record, ignoring previous arrivals. This leads to an incorrect calculation of the total quantity in stock, resulting in the reported discrepancy.

The evidence before recovery includes the user's report, the discrepancy between "quantity_in_stock" and "shipment_log" data, and the error message from the data integrity check log. After fixing the script to accurately sum all shipments, the "quantity_in_stock" field reflects the correct value, aligning with the shipment records. A boundary case a reviewer might miss is that the system handles negative quantities in specific scenarios (e.g., returns). The script should account for these cases and ensure the constraint remains valid even when dealing with negative values.

## 11) Backup and restore drills

> **5.4.11 · Leo Fischer · Release plan**
>
> Define whether backup/restore is tested and how frequently.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Perform backup and restore drills every quarter to ensure the system can recover from data loss. Each drill must involve a full system backup, restoration to a test environment, and verification of all critical data integrity. The release manager is responsible for scheduling and overseeing these drills.

The CTO makes final decisions regarding backup strategy and recovery procedures. All documentation, code changes, and test results related to backups are tracked in private GitHub issues and reviewed pull requests. This ensures transparency and accountability within the development team.

Before a drill, ensure you have access to the latest system configuration files and any relevant scripts for backup and restore operations. Verify that your test environment is isolated from production systems and has identical hardware and software configurations. This allows for accurate simulation of a real-world recovery scenario.

During a drill, initiate a full system backup using the designated tools and procedures. This includes backing up all databases, application code, configuration files, and any other essential data. After the backup is complete, restore the backed-up data to the test environment. Carefully monitor the restoration process for any errors or inconsistencies.

For example, imagine a scenario where a catalog editor imports a list containing duplicate product codes into the system. During a backup and restore drill, this potential issue can be simulated by intentionally introducing duplicate product codes into the test environment before initiating the backup. After restoring the data, verify that the duplicate product codes are handled correctly. The expected outcome is that the restoration process identifies and resolves the duplicate product code issue, ensuring data integrity in the restored system.

A plausible failure scenario could involve a corrupted backup file or an error during the restoration process. If this occurs, immediately halt the drill and investigate the cause of the failure. Review the backup logs and restore process messages for any clues. Consult with the relevant technical personnel to determine the best course of action. This might involve attempting a recovery from a previous backup or contacting the backup software vendor for support.

A colleague can inspect the private GitHub issue tracking the drill, which should contain detailed logs of the backup and restore processes, screenshots of any errors encountered, and a summary of the findings. Additionally, they can review the test environment after the drill to verify the accuracy and completeness of the restored data.

Imagine a scenario where users report an issue accessing certain product categories on the website. Investigating further reveals that specific product category records are missing from the database. This points to a potential data loss issue during a recent system update. To investigate, initiate a backup and restore drill using a backup taken before the update.

After restoring the system to a test environment, verify that all product categories are present and accessible. Compare the restored database schema and data with the known state before the update. Examine the logs from both the backup and restore processes for any errors or warnings related to specific product category records. If the restored database reflects the expected state before the update, it confirms that the backup and restore process successfully recovered the missing data.

However, a reviewer might miss a boundary case — if the system relies on external data sources for product categories, the restoration process might only recover the internal database portion. This could lead to a scenario where some product categories appear in the restored system but lack associated information from external sources. To address this, verify that all dependencies and integrations are functioning correctly after the restore. This includes checking for any missing or incomplete data from external sources that should be reflected in the product category records.

## 12) Dependency update cadence

> **5.4.12 · Leo Fischer · Release plan**
>
> Define how often dependencies are updated and how updates are verified.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Update dependencies every six weeks. This cadence balances keeping software current and minimizing disruption from changes. Before updating, review the dependency's release notes. If the notes mention breaking changes, a deeper analysis is needed.

Dependencies are software components our project relies on. These could be libraries for networking or databases, frameworks for building user interfaces, or tools for testing. Keeping them updated ensures we benefit from bug fixes, security patches, and new features offered by their maintainers. However, frequent updates can introduce unexpected issues, so a balance is crucial.

To update a dependency, first identify the specific package needing change. Next, consult its documentation for instructions on updating. This often involves using a package manager like npm or pip to upgrade the package version. After updating, run all automated tests to ensure functionality remains intact. If any tests fail, investigate and fix the issue before proceeding.

Assume a project uses a database library called "DataBridge". Its release notes indicate a new feature for faster query execution. To update DataBridge, use the package manager to upgrade it to the latest version. Then, run all unit tests that interact with the database. If these tests pass, the update is successful.

A potential failure could occur if the updated DataBridge version introduces incompatibility with our project's code. This might result in runtime errors or unexpected behavior. To recover, revert to the previous DataBridge version and analyze the release notes for details about the incompatible change. This analysis helps determine whether a code modification is needed to accommodate the new version.

Evidence of successful dependency updates can be found in several places. First, the commit history of the project repository will show the changes made during the update process. Second, automated test results documenting passing tests after the update are crucial. Finally, any documentation or issue reports detailing the analysis and resolution of potential issues provide valuable insight into the update process.

A developer reports that an application's user authentication system is failing intermittently. Users experience unexpected logouts or are unable to log in successfully. Further investigation reveals that the issue stems from a recently updated dependency, "AuthLib", responsible for handling password hashing and validation. The error messages point to a specific function within AuthLib that seems to be malfunctioning. Reviewing the release notes for AuthLib version 2.5.1, the latest installed version, confirms that this function underwent significant changes in its implementation.

Analyzing the project's codebase reveals that our application relies heavily on the deprecated functionality of the old AuthLib version. The updated version introduces a new API for password hashing, which was not adopted in our code. This discrepancy between the expected and actual behavior within AuthLib is causing the authentication failures. To recover, we need to update our code to utilize the new API provided by AuthLib 2.5.1. This involves modifying existing functions that interact with the "AuthLib" library, ensuring they now use the correct methods for password hashing and validation.

After implementing these changes and re-running automated tests, the authentication system operates as expected. The intermittent logouts and login failures cease, and users can successfully authenticate. However, a reviewer might miss a boundary case — what if our application relies on specific hashing algorithms supported by the older AuthLib version, but not by the newer one? This could lead to data incompatibility or security vulnerabilities that need to be addressed separately. Thorough testing and documentation are crucial to identify such edge cases and ensure a smooth transition during dependency updates.

## 13) Compatibility testing cadence

> **5.4.13 · Leo Fischer · Release plan**
>
> Define how compatibility is retested across supported platforms/browsers.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a user changes the display settings on a shared device, compatibility testing must ensure that the application functions correctly in the new environment. This includes verifying text readability, color contrast, and overall usability.

Compatibility testing is performed after every code change that could potentially impact the user interface or functionality across supported platforms and browsers. The Release Manager defines the cadence for these tests based on the frequency of code changes and the potential impact on compatibility.

For each supported platform and browser combination, a dedicated test suite must be executed. These suites include a set of predefined scenarios and user flows that cover critical application functionalities. The test cases should specifically target elements affected by display settings like text size, color schemes, and layout adjustments.

Assume a user chooses a high contrast view on a shared tablet running the application. Upon returning to the application after switching back to the default view, the interface should seamlessly adapt to the new setting without any visual glitches or functional issues.

If, during testing, a discrepancy is observed between the expected and actual behavior in the high contrast view, the issue must be reported immediately through a private GitHub issue. The issue description should include detailed steps to reproduce the problem, screenshots capturing the unexpected behavior, and the specific platform and browser combination where the issue occurs.

A colleague reviewing the issue can inspect the provided evidence to understand the nature of the compatibility problem. They can then analyze the code changes introduced since the last successful compatibility test run to identify the potential root cause. Once identified, the developer responsible for the problematic code needs to implement a fix and re-run the affected tests to ensure the issue is resolved.

Consider a scenario where a new feature is introduced that allows users to customize their notification sounds. The code change includes updating the user interface to display a dropdown menu of available sound options and modifying the backend logic to handle the selection and playback of different audio files. After deploying this change, a compatibility test reveals an issue on older versions of Internet Explorer where the dropdown menu fails to render properly, displaying only a blank space instead of the list of sound options.

The evidence collected includes screenshots showing the broken dropdown menu in the affected browser version and the corresponding code changes that introduced the new feature. Further investigation reveals that the issue stems from a conflict between the updated CSS styling and the outdated JavaScript engine used by older Internet Explorer versions. The developer then modifies the CSS rules to use more widely compatible selectors and syntax, ensuring the dropdown menu renders correctly across all supported browsers.

After implementing the fix, re-running the compatibility tests on the affected browser version confirms that the issue is resolved, with the dropdown menu now displaying the sound options as expected. However, a reviewer might overlook a boundary case where a user selects an unsupported audio file format. This could lead to unexpected behavior or errors during playback, highlighting the need for comprehensive testing beyond just visual rendering issues.

## 14) Tech debt paydown policy

> **5.4.14 · Leo Fischer · Release plan**
>
> Define when tech debt is paid down and how it is prioritized.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a trail guide saves a route draft as “private” it can be previewed by colleagues with the appropriate permissions. The CTO decides when to pay down tech debt based on the severity and impact of identified issues. This policy ensures that critical technical challenges are addressed promptly, while less urgent items can be tackled strategically.

The input for this decision is a list of known tech debts captured in private GitHub issues. Each issue should include a detailed description of the problem, its potential impact, and proposed solutions. The severity level is assigned based on predefined criteria, such as the frequency of occurrence, potential business disruption, or security risks associated with the debt.

To determine the priority for addressing tech debt, the release manager analyzes the list of issues and their severity levels. They then consider factors like upcoming releases, resource availability, and the overall project roadmap. The release manager presents a prioritized list of tech debts to the CTO for final approval. This collaborative approach ensures that decisions are made based on a comprehensive understanding of the technical landscape and business priorities.

For example, imagine a trail guide identifies a bug in the route preview feature where certain waypoints aren't displayed correctly. This issue is documented as a private GitHub issue with the severity level "High" due to its potential impact on user experience and trust in the platform. The release manager reviews this issue alongside others and prioritizes it for immediate resolution, considering the upcoming launch of a new route-sharing feature.

A plausible failure scenario could occur if the evidence required to assess the severity of a tech debt is missing from the GitHub issue. In such cases, the release manager should reach out to the original reporter or relevant stakeholders to gather the necessary information. This might involve reviewing logs, conducting user interviews, or performing further testing to understand the full impact of the issue.

A colleague can inspect the evidence by reviewing the private GitHub issues and pull requests related to tech debt management. Each issue should contain a clear description of the problem, its severity level, proposed solutions, and any relevant documentation or code changes. This transparency ensures that all stakeholders have access to the information needed to make informed decisions about prioritizing and addressing technical debt.

A trail guide notices that route previews sometimes display incorrect elevation profiles for mountain trails. Users report feeling misled when the preview shows a gradual ascent where the actual trail is steep. This issue is documented as a private GitHub issue labeled "Medium" severity due to its potential impact on user experience and trust in the platform's accuracy. The trail guide includes screenshots of the incorrect elevation profiles alongside user feedback reports.

The release manager reviews this issue and considers its impact on upcoming releases, resource availability, and the overall project roadmap. They prioritize it for resolution in the next sprint, recognizing that accurate elevation data is crucial for user safety and enjoyment. A developer analyzes the code responsible for generating the elevation profiles and identifies a bug where the algorithm fails to correctly interpret elevation data points for certain terrain types.

After implementing a fix, the developer tests the route preview feature with various mountain trails and confirms that the elevation profiles are now displayed accurately. They update the GitHub issue with evidence of the fix, including code changes, test results, and screenshots of corrected previews. A boundary case the reviewer might miss is that the bug only occurs when displaying routes longer than a certain length. This could be overlooked if testing focuses primarily on shorter trails. The reviewer should ensure that the fix is tested thoroughly across a range of route lengths to avoid potential regressions in edge cases.

## 15) Roadmap evolution

> **5.4.15 · Leo Fischer · Release plan**
>
> Define how new feature requests are evaluated and scheduled.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When new feature requests arrive, the Release Manager prioritizes them based on impact and feasibility. This assessment considers user feedback, market trends, and technical constraints. The Release Manager then drafts a brief proposal outlining the proposed feature, its potential benefits, and estimated development effort.

The CTO reviews all proposals and makes the final decision on which features will be included in the roadmap. This decision is based on strategic alignment with the company's goals and available resources. Once a feature is approved, the Release Manager assigns it to the appropriate engineering team and sets a target release date.

A new feature request might propose a search function for archived research materials. The Release Manager would assess its impact on user experience, potential development complexity, and alignment with existing functionalities. They would then draft a proposal outlining the proposed search functionality, expected benefits like improved discoverability of specific items, and estimated development time.

The CTO reviews this proposal, considering factors like resource availability and strategic importance. If approved, the CTO communicates the decision to the Release Manager, who assigns the feature to the engineering team responsible for the archive system. A target release date is then set based on the team's workload and project timeline. This ensures that new features are integrated into the roadmap in a structured and controlled manner.

Suppose the research team requests a function to restore specific items from the archive. The Release Manager evaluates its impact on user workflow, potential development complexity, and alignment with existing functionalities. They draft a proposal outlining the restoration functionality, expected benefits like efficient retrieval of specific archived data, and estimated development time. The CTO reviews this proposal, considering factors like resource availability and strategic importance. If approved, the CTO communicates the decision to the Release Manager, who assigns the feature to the engineering team responsible for the archive system. A target release date is then set based on the team's workload and project timeline.

If evidence of a request, proposal, or decision is missing from the private GitHub issue, the Release Manager initiates a communication with the CTO and relevant engineers to gather the necessary information. This ensures that all decisions and actions are properly documented for future reference and transparency. The Release Manager maintains a record of all communications and decisions related to roadmap evolution in the private GitHub issue.

A user reports that searching for specific research papers within the archive returns irrelevant results. Further investigation reveals that the search function is not properly indexing newly added documents. The Release Manager reviews the issue report, identifies the defect as a bug in the search indexing process, and logs it in the private GitHub issue dedicated to Roadmap evolution. The CTO confirms the severity of the issue and prioritizes its resolution within the next release cycle.

Evidence before recovery includes user reports detailing irrelevant search results, log files indicating incomplete indexing of new documents, and test results demonstrating the failure of the search function to retrieve relevant papers. After the fix is implemented, the Release Manager verifies that the search function now correctly indexes all documents, including newly added ones. Updated test results confirm successful retrieval of relevant papers based on various search queries. The private GitHub issue is updated with the resolved bug report, a summary of the fix, and links to the updated code and test results.

A boundary case the reviewer might miss is the handling of special characters in research paper titles. The current implementation might not properly handle these characters during indexing, leading to inaccurate search results for papers containing them. The Release Manager should ensure that the fix addresses this boundary case by verifying that the search function correctly handles various special characters and symbols commonly found in research paper titles. This thorough review ensures that the resolved bug does not introduce new issues or regressions.

## 16) Support and feedback loop

> **5.4.16 · Leo Fischer · Release plan**
>
> Define how user feedback is captured and converted into requirements.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a user reports an issue with the exported schedule view, create a new GitHub issue. The issue title should clearly describe the problem. For example, "Schedule export — Time slots not displayed correctly on mobile." Include the user's operating system and device model in the description. Attach screenshots if possible to illustrate the issue.

Before creating a new issue, ensure you have access to the relevant repository. This usually involves being added as a collaborator by the project owner or having appropriate permissions through your organization's access control system. Verify your permissions by attempting to create a new issue. If you encounter an error, contact the repository owner for assistance.

Once the issue is created, assign it to the appropriate team member based on their expertise. For example, if the issue relates to the mobile view rendering, assign it to the front-end developer responsible for that area. The assigned team member will then investigate the reported issue and determine the necessary steps to resolve it.

Consider this scenario — a user reports that the time slots in the exported schedule are not displayed correctly on their iPhone running iOS 16. The new GitHub issue should be titled "Schedule export — Time slots not displayed correctly on mobile" with a description including "iOS 16, iPhone 14 Pro." Attach screenshots showing the incorrect display of time slots.

If the investigation reveals that the issue is due to a bug in the code responsible for rendering time slots on mobile devices, the team member will create a pull request proposing a fix. This pull request should include detailed changes made to the code and clear explanations of the intended solution. The proposed fix will undergo code reviews by other team members to ensure its quality and correctness.

If the pull request fails verification during automated testing or manual review, the team member will need to address the identified issues and resubmit the pull request. Repeated failures may require further investigation and potentially escalation to a senior developer for guidance. The evidence of these steps can be found in the GitHub issue thread and the associated pull request.

A user reports that when viewing the exported schedule on their Android tablet, some event descriptions are truncated, displaying only the first few words. They provide screenshots showing the incomplete descriptions. The issue title is "Schedule export — Event descriptions cut off on Android tablets." In the description, they mention using Android 13 on a Samsung Galaxy Tab S8. The assigned developer checks the exported schedule file and confirms that the event descriptions are indeed truncated in the XML format used for export.

They analyze the code responsible for generating the XML output and discover a hardcoded character limit for event descriptions. This limit is set too low to accommodate longer descriptions on larger screens like those found in tablets. The developer creates a pull request proposing an increase to the character limit, along with unit tests to ensure that descriptions are now exported correctly across various screen sizes. After code review and successful test runs, the pull request is merged into the main branch.

The reviewer should pay attention to boundary cases where event descriptions contain special characters or emojis. While the increased character limit addresses most scenarios, it's crucial to ensure that these special characters are handled properly during XML encoding and decoding to avoid further truncation or display issues. The evidence of this issue and its resolution can be found in the GitHub issue thread, pull request, and accompanying test results.

## 17) Documentation updates

> **5.4.17 · Leo Fischer · Release plan**
>
> Define when docs must be updated during maintenance.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a bug fix or feature change requires documentation updates, the Release Manager must initiate a new GitHub issue. This issue should clearly state the nature of the change and its impact on existing documentation. The issue title should be concise and descriptive, using keywords that reflect the content of the update. For example, "Update API Reference for New Function — calculate_average".

Before making any changes to documentation, the Release Manager must verify the accuracy of the information in the current version. This involves reviewing existing documentation for completeness, consistency, and clarity. Any discrepancies or outdated information should be noted in the GitHub issue. The Release Manager can use tools like code review platforms, version control systems, and internal wikis to access and compare different versions of documentation.

Once the Release Manager has verified the current state of the documentation, they can proceed with making the necessary updates. Changes should be made in a clear and concise manner, using consistent language and formatting. The Release Manager should also ensure that all updates are properly documented within the GitHub issue itself. This includes explaining the rationale behind each change and providing any relevant context or references.

Let's consider an example — imagine a bug fix for a function called "calculate_sum" requires updating the API reference documentation. The Release Manager would create a new GitHub issue titled "Update API Reference for Bug Fix — calculate_sum". They would then review the existing documentation for this function, ensuring its accuracy and completeness. After verifying the information, they would make the necessary changes to reflect the bug fix in the API reference, clearly documenting each alteration within the GitHub issue.

A potential failure scenario could arise if the Release Manager encounters conflicting information while reviewing the existing documentation. In such cases, they should immediately raise a discussion within the GitHub issue, seeking clarification from relevant stakeholders or experts. This ensures that all updates are based on accurate and consistent information.

The evidence of these actions is readily accessible to colleagues through the private GitHub issue and its associated pull request. They can review the original issue description, the proposed changes, and any discussions held within the platform. This transparency allows for accountability and collaborative review throughout the documentation update process.

Imagine a user reports difficulty using a feature called "bulk upload". They describe an error message appearing when attempting to upload multiple files simultaneously, stating "Invalid file format — .docx". The Release Manager investigates further and discovers that while the system correctly identifies .docx files as valid, it fails to process them during bulk uploads. This discrepancy stems from outdated documentation stating that only .txt and .pdf files are supported for bulk uploads.

The Release Manager creates a GitHub issue titled "Update Documentation — Bulk Upload Supports .docx". They review existing documentation, noting the incorrect file format restriction. The Release Manager then updates the relevant section to accurately reflect that .docx files are now supported for bulk uploads. They also add a note explaining the previous limitation and its resolution. This update is accompanied by a pull request containing the revised documentation.

A reviewer might miss a boundary case — users attempting to upload a mixture of valid and invalid file formats in a single bulk upload. The updated documentation should clarify that while .docx files are now supported, the system still enforces restrictions on other file types. For instance, it could state "Supported file formats for bulk uploads include .txt, .pdf, and .docx. Uploading unsupported file types will result in an error message." This ensures users understand the complete set of rules governing bulk uploads, preventing confusion and potential errors.

## 18) Automation re-entry

> **5.4.18 · Leo Fischer · Release plan**
>
> Define how automation is restarted for new seeds/features without breaking invariants.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When deploying new seeds or features, automated processes must be reliably restarted without disrupting existing system invariants. This ensures smooth integration of changes and prevents unintended consequences.

Before restarting automation, confirm the new seed or feature is fully integrated into the relevant codebase and all unit tests are passing. Verify that the updated documentation accurately reflects the changes and any potential impacts on existing workflows. Access the latest version control commit history to ensure all necessary modifications are present and reviewed.

To restart automation for a specific seed or feature, first identify the corresponding automated tasks in the configuration files. These files define the sequence of operations performed by the automation system. Update the configuration files to include the new seed or feature-specific tasks. Ensure these tasks are integrated seamlessly with existing workflows and do not introduce conflicts or redundancies.

Consider a scenario where a new feature involves generating synthetic data for testing purposes. The automation script would need to be updated to include tasks for data generation, validation, and storage. The input would be the configuration for the new feature, including data specifications and storage location. The expected outcome is the successful generation and storage of synthetic data according to the defined specifications.

A potential failure scenario could involve an error during data generation due to incorrect specifications or insufficient resources. If this occurs, the automation system should log the error message and halt the process. The recovery procedure involves investigating the error message, correcting any issues in the configuration files, and restarting the data generation task.

Evidence of successful automation re-entry can be found in the system logs, which record all executed tasks and their outcomes. Review the logs for successful completion of the new seed or feature-specific tasks. Additionally, verify that the generated data meets the specified requirements by comparing it against predefined validation rules.

Imagine a new seed introduces a feature to automatically generate reports based on user activity. The automation script is responsible for collecting data from various sources, processing it, and generating the final report in a specific format. After deployment, users report that their reports are incomplete, missing data points related to certain actions within the system. Examining the logs reveals an error message indicating a failure to retrieve data from one of the source systems. The system's configuration file confirms the correct connection details for this source system.

Further investigation reveals that the new seed introduced a change in the data schema for user activity, which was not reflected in the automation script's data retrieval logic. This discrepancy caused the script to miss specific data points during processing. To recover, the script needs to be updated to accommodate the new data schema. This involves modifying the code responsible for querying and extracting data from the source system, ensuring it now retrieves all relevant information based on the updated schema. After implementing this change and restarting the automation process, users confirm that their reports are now complete and accurate, including the missing data points.

A boundary case a reviewer might miss is the scenario where the new seed introduces a feature that interacts with multiple source systems. The script's logic for handling data retrieval and processing needs to be thoroughly reviewed to ensure it correctly accounts for dependencies between these systems. A failure in one system could potentially cascade and impact other systems, leading to unexpected errors or incomplete reports. The reviewer should verify that the automation script has robust error handling mechanisms in place to address such scenarios and prevent cascading failures.

## 19) Decommissioning policy

> **5.4.19 · Leo Fischer · Release plan**
>
> Define what happens if the system is retired (data export, shutdown, communication).
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a system reaches its end of life, the Decommissioning Policy dictates how to handle it responsibly. This includes data export, system shutdown, and clear communication with stakeholders. The Release Manager is responsible for executing this policy under the CTO's final approval. All documentation, code changes, reviews, tests, and evidence are tracked in private GitHub issues and pull requests.

Before initiating decommissioning, gather all relevant information about the system. This includes its purpose, dependencies, data storage locations, user base, and any legal or regulatory requirements for data handling. The Decommissioning Policy document should be reviewed and updated if necessary to reflect the specific needs of this system.

The decommissioning process begins with a detailed plan outlining each step, including timelines, responsibilities, and potential risks. This plan must be approved by the CTO before proceeding. Next, ensure all data is backed up according to established procedures. This includes identifying critical data, determining appropriate storage locations, and verifying successful backups.

Consider the example of a small event planner system that manages meeting schedules across time zones. The Decommissioning Policy would outline how to export user data, including meeting history and contact information. It would also specify how to shut down the system's servers and databases, ensuring no data loss occurs. Communication with users should be clear and timely, informing them about the decommissioning process and providing alternative solutions if necessary.

A potential failure could occur during the data export process, resulting in incomplete or corrupted data. To recover from this, implement a rollback plan that allows restoring from a previous backup. Thoroughly verify the integrity of the exported data against the original system before proceeding with shutdown. If evidence of successful data export is missing, review the backup logs and system activity records to identify potential issues.

A colleague inspecting the process can review the private GitHub issue containing the decommissioning plan, approved by the CTO. They can also examine the pull requests documenting code changes made during the process and the test results verifying data integrity. The final step involves closing all related tickets and archiving relevant documentation for future reference.

Consider an internal employee directory system that stores contact information and team assignments. During decommissioning, the system's database needs to be fully exported for archival purposes. The export script successfully generates a CSV file containing all user data, but upon review, it's discovered that some recent changes, such as new hires and updated job titles, are missing from the export. This indicates a defect in the script's logic or timing.

Before recovery, the evidence points to a potential issue with the script's query parameters, which might not be retrieving the latest data updates. The system logs could reveal timestamps of user changes and script executions, helping pinpoint the discrepancy. Additionally, comparing the exported CSV file with a snapshot of the database at the time of export can highlight specific missing entries. After implementing a fix that ensures the script captures all recent changes, a new export should accurately reflect the complete employee directory data.

A boundary case the reviewer might miss is the handling of inactive or deleted user accounts. The decommissioning policy should explicitly address how to manage these records in the exported data. Does the export include inactive users with their details? Or are they excluded entirely? The reviewer should verify that the script handles both active and inactive accounts appropriately, ensuring data integrity and compliance with privacy regulations.

## 20) Maintenance exit checklist

> **5.4.20 · Leo Fischer · Release plan**
>
> Define what must be true to consider maintenance processes established.
>
> **human review** · Identify issue intake, support responsibility and operational stop conditions.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a software release reaches its final stage, the Release Manager must ensure that all necessary maintenance processes are in place before declaring it ready for production. This is achieved through a comprehensive Maintenance Exit Checklist, which verifies the existence and functionality of critical components required for ongoing support.

The checklist acts as a gatekeeper, ensuring that teams have adequately prepared for post-release scenarios such as bug fixes, performance optimizations, and feature enhancements. It serves as a shared understanding between developers, testers, and operations personnel, outlining their respective responsibilities and expectations in maintaining the software's health and stability.

Before initiating the checklist, several prerequisites must be met. Firstly, all code changes related to the release must have undergone rigorous peer review and testing, ensuring that they adhere to established coding standards and functionality specifications. Secondly, comprehensive documentation detailing the software's architecture, functionalities, and known issues should be readily accessible to the maintenance team.

The checklist itself comprises a series of actionable steps, each focusing on a specific aspect of post-release maintenance. For instance, one step might require verifying the existence of a dedicated bug tracking system with clear escalation procedures for reporting and resolving issues. Another step could involve confirming the availability of performance monitoring tools capable of capturing relevant metrics and alerting personnel in case of anomalies.

Let's consider a hypothetical scenario where a field worker reports an issue — their device records inaccurate measurements when connectivity is lost. This triggers an incident response protocol outlined in the checklist. The operations team investigates the reported issue, utilizing logs and performance data to pinpoint the root cause. They identify a communication error within the device's firmware that leads to inaccurate readings during disconnections.

In case of a failure to meet any checklist criteria, the Release Manager must initiate corrective actions. For example, if the bug tracking system is deemed insufficient, they would engage with the development team to implement necessary enhancements. If performance monitoring tools lack critical metrics, they would collaborate with operations personnel to configure additional data collection points.

The evidence supporting each checklist item's completion can be readily inspected by colleagues. This could include screenshots of configured systems, documentation outlining incident response procedures, and test reports verifying the functionality of bug tracking and performance monitoring tools. Each step’s success is documented in a private GitHub issue, ensuring transparency and traceability throughout the process.

Imagine a field worker reports that their device consistently records zero battery level despite being fully charged. This symptom indicates a potential issue within the software responsible for battery percentage display. The Release Manager investigates this report by reviewing the bug tracking system, confirming a new entry with detailed descriptions of the defect and its observed behavior. They then analyze the device logs captured during the reported incident, revealing an error message indicating a communication failure between the software and the hardware battery sensor.

After identifying the root cause, the development team implements a fix addressing the faulty communication protocol. They submit a pull request containing the code changes for review and testing. Once approved, the updated code is deployed to a staging environment where it undergoes rigorous testing to ensure the corrected behavior. The Release Manager verifies the fix by deploying the updated software on a device known to exhibit the original defect. Upon restarting the device, the battery percentage is accurately displayed, confirming the successful resolution of the issue.

A reviewer might miss a boundary case where the device experiences intermittent connectivity issues with the battery sensor. While the initial fix addresses the primary communication failure, it may not account for scenarios where the connection fluctuates. This could lead to inaccurate readings during periods of weak signal strength. To address this potential oversight, the Release Manager should request additional testing that simulates varying network conditions to ensure the fix is robust across all possible scenarios.

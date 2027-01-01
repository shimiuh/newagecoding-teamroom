# Phase 5.2 — Deployment & Delivery

Teamroom working edition · Draft for independent review

Define how artifacts are delivered to users/environments and what “successful deployment” means.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Leo Fischer · Release manager

## 1) Deployment target definition

> **5.2.1 · Leo Fischer · Release plan**
>
> Define the target environment(s): local, staging, production, app store, etc.
>
> **human review** · Confirm that the requested deliverable ends at a local handoff.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the target environment(s) for each software release. This includes local development machines, staging environments for testing, and production systems where users access the software. Clearly document all target environments in a private GitHub issue linked to the relevant pull request.

For every deployment, list each target environment and its purpose. State whether it is for development, testing, or user access. Specify if the environment mirrors production infrastructure or uses simplified configurations. For instance, a mobile app might have local development targets on Android Studio and Xcode, a staging target mirroring the app store's environment, and a production target directly linked to the app stores.

Verify each claim about the target environment by inspecting the documentation in the private GitHub issue. Look for specific details about operating systems, hardware specifications, software versions, network configurations, and security protocols. If evidence is missing, raise a question with the responsible engineer in a comment on the issue.

Consider a hypothetical case — a conference organizer develops an accessible mobile app to display their schedule. The target environments could include local development machines running Android Studio and Xcode for individual developers, a staging environment mirroring a live app store configuration for testing accessibility features, and production targets within the Google Play Store and Apple App Store for user access.

A failed deployment might occur if the staging environment doesn't accurately reflect the production app stores. This could lead to accessibility issues discovered only after the app is released. To recover, compare the staging environment's configuration with the production target specifications. Identify discrepancies and address them by adjusting the staging environment. Thoroughly test the updated staging environment before proceeding with the production deployment.

Evidence of a successful target environment definition includes the complete documentation within the private GitHub issue. This should include a clear list of all target environments, their purposes, configurations, and any relevant security protocols. Additionally, comments from reviewers and the release manager confirming the accuracy and completeness of the information provide further evidence.

Consider a software update for an online learning platform that introduces new interactive exercises. The initial deployment plan lists only production targets — the main website accessible to users and a separate staging environment for internal testing. However, during development, several engineers request access to dedicated local environments to test specific exercise functionalities. These requests are approved by the CTO, who adds "Local Development Environments (LDEs)" as a new target environment in the private GitHub issue.

Upon deploying the update, users on the main website encounter errors when interacting with the new exercises. Further investigation reveals that certain code changes were not properly integrated across all environments. The staging environment, lacking the LDE configurations, failed to replicate the full scope of the update's impact. Reviewing the private GitHub issue, the reviewer notices the addition of "LDEs" but fails to verify if these environments are adequately configured and synchronized with the production target. This oversight highlights a potential boundary case — even when new target environments are introduced, existing ones might require adjustments to maintain consistency across deployments.

To recover, the release manager coordinates with engineers to configure LDEs mirroring the production environment's settings. This ensures that future development cycles account for all relevant target environments. The private GitHub issue is updated to reflect this change, including detailed descriptions of the LDE configurations and their synchronization process. This revised documentation serves as evidence of a successful recovery, preventing similar issues in future deployments.

## 2) Deployment ownership

> **5.2.2 · Leo Fischer · Release plan**
>
> Define what the agent may do vs what is user-owned (credentials, infrastructure).
>
> **human review** · Confirm that the requested deliverable ends at a local handoff.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When deploying software artifacts to user environments, the release manager is responsible for orchestrating the process. This includes managing access to infrastructure, scheduling deployments, and verifying successful delivery. Users are responsible for providing necessary credentials and configuring their environments to receive the deployed artifacts.

Deployment ownership clarifies who handles what tasks during the deployment process. The release manager owns the overall deployment plan, including selecting deployment targets, scheduling deployments, and monitoring progress. They also manage access to infrastructure required for deployment, such as servers and cloud resources. Users are responsible for providing their unique credentials, like API keys or SSH keys, necessary for accessing their environments and configuring them to receive deployed artifacts.

Consider a scenario where the library staff reserves a study room. Two people choose the same last slot. The library manager (release manager) decides who gets the room based on pre-defined rules, such as first come, first served. Both individuals are responsible for bringing their own materials and cleaning up after themselves. This analogy highlights how the release manager manages the shared resource (study room/deployment environment) while users are responsible for their individual contributions (materials/credentials).

To verify deployment ownership, review the deployment plan and access control lists. The plan should clearly outline the roles and responsibilities of the release manager and users. Access control lists should confirm that the release manager has permissions to manage infrastructure and deploy artifacts, while users have access only to their own environments. If evidence is missing, consult with the CTO for clarification on ownership boundaries.

The release manager initiates the deployment process by configuring the deployment pipeline according to the approved plan. They then trigger the pipeline, which automates the delivery of artifacts to designated user environments. Users receive notifications about the deployment and can verify successful delivery by checking their environment logs and confirming that the deployed artifacts are functioning correctly.

A potential failure occurs when a user's environment is misconfigured, preventing the deployment from succeeding. The release manager would investigate the issue, collaborate with the user to resolve the configuration problem, and retry the deployment once the issue is fixed. Evidence of this scenario includes failed deployment logs, communication records between the release manager and user, and documentation of the resolved configuration issue.

A user reports that their application is not receiving updates from the central database. They can access previous data but new entries are not appearing. Reviewing the deployment logs reveals that the pipeline successfully delivered the updated code to the user's environment. However, the user's environment log shows an error message indicating an authentication failure when attempting to connect to the database.

The release manager verifies that their credentials for accessing the database server are correct and up-to-date. They then contact the user to confirm their credentials and ensure they are being used correctly within their application configuration. The user confirms they have entered their credentials accurately but suspects a recent change in their environment's security settings might be causing the issue. After collaborating with the user, the release manager discovers that a new firewall rule was implemented on the user's server, blocking the connection to the database.

The release manager works with the system administrator to adjust the firewall rule, allowing the required connections. After this change, the user's application successfully connects to the database and receives updates. The deployment logs now show successful database access, and the user's environment log reflects normal operation. A boundary case a reviewer might miss is that the user's credentials may have expired or been revoked by their organization without them being aware. This could lead to an authentication failure even if the pipeline successfully delivered the code and the user's configuration appears correct.

## 3) Deployment strategy

> **5.2.3 · Leo Fischer · Release plan**
>
> Define the strategy (blue/green, rolling, canary, manual) and why.
>
> **human review** · Confirm that the requested deliverable ends at a local handoff.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Deploy new software features to production using a chosen strategy — blue/green, rolling, canary, or manual. The Release Manager, Leo, defines the strategy in consultation with the CTO and documents it in a private GitHub issue. This decision depends on factors like application complexity, risk tolerance, and user impact.

Before choosing a strategy, review the current deployment process, its limitations, and any past incidents. Analyze the application's dependencies, potential downtime, and recovery procedures. Gather feedback from developers, operations staff, and stakeholders. This input informs the selection of the most suitable strategy for your specific needs.

The chosen strategy dictates the deployment workflow. For instance, a blue/green deployment involves running two identical environments — blue (production) and green (staging). New code is deployed to the green environment. Once verified, traffic is switched from blue to green, effectively deploying the new version. Conversely, a rolling deployment gradually updates individual servers or instances within the production environment.

Consider a scenario where a new feature requires minimal downtime. A canary deployment might be appropriate. This involves releasing the update to a small subset of users first. Monitoring their experience allows for early detection of issues before wider rollout. If successful, the update is progressively released to more users.

A failure could occur during any stage of deployment. For example, a rolling update might encounter an unexpected error on a particular server, causing service disruption. In such cases, immediately halt the deployment and investigate the root cause. Roll back to the previous stable version if necessary. Document the incident, including steps taken and lessons learned.

Evidence of successful deployment includes logs, monitoring data, and user feedback. The Release Manager should track these metrics in the private GitHub issue. Logs record deployment events, while monitoring tools provide insights into application performance and resource utilization. User feedback channels can reveal any issues or unexpected behavior after deployment.

Imagine deploying a new payment processing feature using a rolling update strategy. During the deployment, users on certain servers start experiencing errors while attempting to complete transactions. The error message indicates an issue connecting to the payment gateway. Monitoring tools show increased latency and request failures specifically for those servers undergoing the update.

The Release Manager investigates further by analyzing logs from the affected servers. They discover that the updated code incorrectly configures the connection parameters to the payment gateway, causing communication failures. This evidence points to a coding error in the deployed version. The team immediately halts the rolling update and rolls back to the previous stable version, restoring normal functionality for all users.

After recovery, the Release Manager verifies successful rollback by observing the return of normal transaction processing behavior and consistent monitoring data across all servers. They also review the code changes introduced in the failed deployment to identify and correct the configuration error. A potential boundary case a reviewer might miss is the impact on specific user segments who rely on older browsers or devices. These users might experience different error messages or unexpected behavior due to compatibility issues with the updated code, even after rollback.

## 4) Infrastructure assumptions

> **5.2.4 · Leo Fischer · Release plan**
>
> Define infra assumptions (cloud provider, hosting, DB, object storage) or explicitly mark unknown.
>
> **human review** · Confirm that the requested deliverable ends at a local handoff.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before deploying any artifact, clearly define the target infrastructure. This includes the cloud provider (e.g., AWS, Azure, GCP), hosting platform (e.g., virtual machines, containers), database system (e.g., PostgreSQL, MySQL), and object storage solution (e.g., S3, Google Cloud Storage).

List all required infrastructure components as inputs to the deployment process. For example, if deploying a web application, list the specific virtual machine type, operating system, web server software, database instance details, and object storage bucket for static assets.

The Release Manager is responsible for documenting these assumptions in a private GitHub issue linked to the relevant pull request. All infrastructure decisions must be reviewed and approved by the CTO before proceeding. This ensures alignment with organizational policies and resource constraints.

Consider a scenario where an event planner application needs to update meeting times across different time zones. The deployment might require a database capable of handling timezone calculations, potentially PostgreSQL with its robust date/time functions. Object storage could be used for storing user-uploaded event files like presentations or agendas.

Verify the availability of these components by checking cloud console dashboards, reviewing existing infrastructure documentation, and confirming access permissions. If evidence is missing, raise a GitHub issue to initiate a discussion and gather the necessary information. For instance, if the required database instance type is unclear, create an issue requesting clarification from the DevOps team responsible for managing databases.

A potential failure could occur if the object storage bucket used for event files is incorrectly configured or inaccessible. This would prevent users from uploading or downloading files. Recovery involves identifying the issue through error logs and communication with the cloud provider's support team. Once the problem is resolved, redeploy the application to ensure it can access the corrected object storage configuration.

A colleague reviewing this process can inspect the private GitHub issue containing the infrastructure assumptions, linked pull requests, and any related discussions or decisions documented within the platform. This provides a transparent audit trail of the deployment process and allows for efficient collaboration and knowledge sharing among team members.

Imagine deploying a new feature for our event planner application — automated reminders sent via email to attendees. The deployment plan specifies using an external email service API for sending emails. During the deployment, users report that they aren't receiving reminder emails. Investigating further, we find error logs indicating "API key invalid" and "Connection refused" messages. This suggests a problem with our integration with the email service.

Reviewing the private GitHub issue linked to the pull request reveals that the infrastructure assumptions document lists using "EmailServiceX API v2" for sending reminders. However, upon checking the EmailServiceX documentation, we discover that v2 was deprecated in favor of v3 six months ago. We've likely been using an outdated API key and connection parameters. The evidence points to a mismatch between our assumed infrastructure and the actual service version.

To recover, we update the deployment plan to use the correct EmailServiceX API v3. This involves updating the API key, connection parameters, and potentially modifying code that interacts with the email service. After implementing these changes and redeploying, users start receiving reminder emails. A boundary case a reviewer might miss is assuming that simply using "EmailServiceX" implies any version would work. The specific version number should be explicitly stated in the infrastructure assumptions to avoid such discrepancies.

## 5) Configuration injection

> **5.2.5 · Leo Fischer · Release plan**
>
> Define how config/env vars are set at deploy time.
>
> **inapplicable** · Local delivery creates no hosted service or production deployment. Reassess before changing delivery scope.
>
> Reopen the design for any deployment request.

<!-- draft procedure -->

When deploying software updates to field devices, ensure configuration settings are correctly injected into the deployed artifacts. Configuration injection allows us to customize application behavior based on the target environment without modifying source code. This process is crucial for adapting our application to diverse deployments like different regions, network conditions, or user roles.

Field devices often operate in remote locations with limited connectivity. A field worker may record a measurement even when the device loses connection temporarily. Upon re-establishing connectivity, the recorded data should be automatically synced with the central server. This requires injecting specific configuration settings into the deployed application that dictate how data is handled during offline periods and upon reconnection.

Before deploying any changes, review the existing deployment plan documented in a private GitHub issue. The plan outlines the target environments, desired configurations, and any dependencies on other systems. Verify that the required environment variables are defined in the configuration management system used for your project. These variables will be injected into the deployed application during the build process.

To inject configuration settings, utilize your chosen deployment pipeline tool. This tool typically allows you to define environment-specific variables and templates that are merged into the final application package before deployment. For example, if deploying to a region with strict data privacy regulations, inject a variable setting the data encryption level accordingly. The pipeline should generate separate build artifacts for each target environment, ensuring configurations are tailored to their specific needs.

Consider a scenario where a field device is deployed in an area with unreliable cellular connectivity. Inject a configuration variable named "offline_data_storage" set to "true". This instructs the application to store recorded measurements locally until a stable connection is re-established. Upon reconnection, another injected variable, "sync_interval", set to "300" (seconds), triggers data synchronization with the central server every 5 minutes.

A potential failure could occur if the configuration management system fails to properly inject environment variables during the build process. Verify this by inspecting the deployed application package for the presence of the expected configuration variables. If missing, investigate the configuration management system logs and ensure it is correctly configured to read and inject the defined variables. If the issue persists, escalate to the CTO for further guidance.

A colleague reviewing your work can inspect the private GitHub issue containing the deployment plan, the configuration files used by the pipeline tool, and the deployed application package itself. They can verify the presence of the injected configuration variables and confirm that they align with the defined settings in the deployment plan.

## 6) Secret injection

> **5.2.6 · Leo Fischer · Release plan**
>
> Define how secrets are provided securely in the deployment environment.
>
> **inapplicable** · Local delivery creates no hosted service or production deployment. Reassess before changing delivery scope.
>
> Reopen the design for any deployment request.

<!-- draft procedure -->

Before deploying any software update, ensure all secrets are securely injected into the target environment. Secrets include sensitive information like API keys, database credentials, and encryption keys. Improper handling of secrets can lead to serious security vulnerabilities, exposing your system to unauthorized access and data breaches.

To safely inject secrets, we utilize a dedicated secret management tool integrated with our CI/CD pipeline. This tool allows for secure storage, retrieval, and rotation of secrets. Before deployment, the release manager will define the required secrets based on the specific environment's needs. These secrets are then stored securely within the secret management tool.

During the deployment process, the CI/CD pipeline automatically retrieves the necessary secrets from the management tool and injects them into the target environment. This is achieved through environment variables or configuration files that are dynamically populated with the retrieved secrets. The specific method used depends on the platform and application architecture.

Consider a hypothetical scenario where our team deploys an update for a web application. The deployment requires API keys for interacting with external services. The release manager identifies these required API keys and securely stores them within the secret management tool. During the deployment process, the CI/CD pipeline retrieves these API keys and injects them into the web server's environment variables. Upon successful retrieval and injection, the application can now authenticate with the external services using the provided API keys.

A potential failure scenario could occur if the secret management tool experiences an outage or connectivity issue during deployment. This would prevent the CI/CD pipeline from retrieving the necessary secrets, resulting in a failed deployment. To recover from this situation, the release manager should investigate the root cause of the outage and work with the infrastructure team to resolve it. Once the secret management tool is operational again, the deployment can be retried.

To verify successful secret injection, you can inspect the target environment's configuration files or environment variables. For instance, in a web server configuration file, you might find lines like "API_KEY=your_secret_key" indicating that the API key has been successfully injected. If these values are missing or incorrect, it indicates a failure in the secret injection process. You can also review the CI/CD pipeline logs for any errors or warnings related to secret retrieval and injection.

Let's consider a scenario where our team deploys an update for a microservice that interacts with a database. During deployment, the CI/CD pipeline retrieves the database credentials from the secret management tool and injects them into the service's configuration file as environment variables. The expected outcome is that the service can successfully connect to the database and perform its operations. However, after deployment, the service starts logging errors indicating it cannot establish a connection to the database.

Upon investigation, we discover that the database credentials are not being injected correctly into the environment variables. The configuration file shows empty values for the database username and password. Reviewing the CI/CD pipeline logs reveals an error message stating "Failed to retrieve secret 'database_credentials' from secret management tool." This indicates a problem with the communication between the pipeline and the secret management tool. Further investigation might reveal a network connectivity issue or a misconfigured API key used by the pipeline to access the tool.

After resolving the network connectivity issue, we retried the deployment process. This time, the CI/CD pipeline successfully retrieved the database credentials from the secret management tool and injected them into the environment variables. The service now connects to the database without errors, confirming a successful recovery. A boundary case that a reviewer might miss is if the secret name used in the configuration file does not match the actual name stored in the secret management tool. This discrepancy would prevent the pipeline from retrieving the correct secrets, leading to deployment failure despite seemingly successful communication with the tool.

## 7) Build pipeline

> **5.2.7 · Leo Fischer · Release plan**
>
> Define steps from source → artifact → deploy, including gates.
>
> **human review** · Confirm that the requested deliverable ends at a local handoff.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a catalog editor imports a list containing a duplicate product code, the build pipeline must detect and handle this error. The pipeline ensures that only valid data is used to generate the final artifact. The input for the build pipeline is a structured file containing product information. This file can be updated by various teams, including marketing, sales, and product development.

Before starting the build process, several prerequisites must be met. First, the source code repository must be up-to-date. Second, all necessary dependencies should be installed. Third, the environment variables required for the build process must be set correctly. These prerequisites ensure that the build pipeline has everything it needs to function properly.

The first step in the build pipeline is to validate the input data file. This involves checking for duplicate product codes, ensuring that all required fields are present, and verifying that the data conforms to the expected format. If any errors are detected, the pipeline will halt and raise an alert. The next step is to compile the source code. This generates object files which are then linked together to create an executable program.

For example, if the catalog editor imports a list with product codes "ABC123" and "ABC123", the validation step will detect the duplicate and halt the build process. An alert will be raised in the issue tracking system, notifying the relevant team that the input file contains errors. The team responsible for maintaining the product catalog can then investigate and correct the issue before restarting the build process.

A potential failure could occur during the compilation stage if there are syntax errors in the source code. This would prevent the build pipeline from generating the object files required to create the executable program. In this case, the pipeline will halt and provide an error message indicating the location and nature of the syntax error. The development team can then review the error message and correct the source code before restarting the build process.

The evidence for each step in the build pipeline is tracked in the issue tracking system. This includes logs from the validation and compilation steps, as well as any error messages that were generated. A colleague can inspect these records to verify the status of each step and identify any potential issues. The transparency of this process ensures accountability and allows for efficient troubleshooting.

Let's say the build pipeline encounters an issue during the linking stage. The symptom is that the final executable program fails to run, producing an error message indicating missing dependencies. Examining the build logs reveals that several libraries required by the program were not included in the linked binary. This suggests a problem with the dependency resolution process within the build script.

The evidence before recovery would include the error message from the failed executable, the build log showing the missing dependencies, and potentially a list of installed libraries on the build machine. After recovery, the logs should now indicate that the missing dependencies have been successfully resolved and included in the linked binary. The recovered executable should run without errors, and any relevant tests within the pipeline would pass.

A boundary case a reviewer might miss is an incorrect dependency version being used. While the build log might show all dependencies present, if a specific version is required for compatibility or functionality, using a different version could lead to subtle bugs that don't immediately surface during testing. The build logs alone wouldn't necessarily reveal this issue, so reviewing the project's dependency management policies and comparing the used versions against those specified in documentation would be crucial for catching such a potential problem.

## 8) Database migration execution

> **5.2.8 · Leo Fischer · Release plan**
>
> Define when/how migrations run and how to detect failures.
>
> **inapplicable** · Local delivery creates no hosted service or production deployment. Reassess before changing delivery scope.
>
> Reopen the design for any deployment request.

<!-- draft procedure -->

Run database migrations before deploying new code to production. Migrations update the schema of your database to reflect changes in your application's logic. This ensures data integrity and functionality. A successful deployment requires a fully updated database schema matching the deployed application.

Database migrations are defined as SQL scripts stored in a dedicated repository. Each script represents a specific change to the database schema. These scripts must be carefully reviewed and tested before execution. The migration process relies on a dedicated tool that executes these scripts in a controlled manner. This tool ensures that each migration is applied sequentially and atomically, meaning either all changes are successful or none are.

Before executing migrations, verify the following — 1) The latest version of the database schema is documented. 2) All relevant stakeholders have reviewed and approved the proposed changes. 3) Automated tests for the new schema functionality are in place and passing. If any of these prerequisites are missing, halt migration execution and address the issue.

To execute migrations, use the designated tool following its documentation. Specify the environment (development, testing, production) and the desired migration direction (up or down). For example, if deploying a new feature requires changes to the user table, run the "up" command on the relevant migration script for that change in the specified environment.

Consider a scenario where a new field is added to the "product" table. The corresponding migration script would define this new field and its data type. Running the "up" command on this script will add the field to the "product" table in the target environment. The expected outcome is that the database schema reflects the change, and all subsequent operations involving the "product" table function correctly.

A potential failure could occur if a migration script encounters an error during execution. This could be due to syntax errors in the script or conflicts with existing data. The tool should provide detailed error messages indicating the issue. Recovery involves identifying and resolving the cause of the error, potentially requiring manual intervention. Once resolved, re-run the affected migration script.

Evidence of successful migration execution includes — 1) Log files from the migration tool showing successful completion. 2) Database schema inspection confirming the applied changes. 3) Automated tests verifying functionality with the updated schema. Any discrepancy between these sources indicates a potential issue requiring investigation and resolution.

Imagine deploying a feature that allows users to upload product images. The corresponding database migration script adds a new "image_url" column to the "product" table. After running the "up" command, you notice that while the column appears in the schema, no uploaded images are saved. The log file from the migration tool shows successful completion, but inspecting individual product records reveals an empty "image_url" field for newly created products.

This discrepancy indicates a potential defect in how image uploads interact with the database. The symptom is that uploaded images are not being stored even though the schema change was applied successfully. Before recovery, evidence points to a mismatch between the schema update and the application logic handling image uploads. The migration script correctly added the "image_url" column, but the application code might be missing the logic to populate it with uploaded image URLs.

After addressing this issue in the application code, ensure that newly created products now have populated "image_url" fields after successful image uploads. This confirms a successful recovery. A boundary case the reviewer might miss is testing edge scenarios like uploading very large images or images with unusual file extensions. These cases can reveal hidden bugs in both the migration script and the application logic handling image uploads.

## 9) Health checks

> **5.2.9 · Leo Fischer · Release plan**
>
> Define health checks and what constitutes “healthy”.
>
> **inapplicable** · Local delivery creates no hosted service or production deployment. Reassess before changing delivery scope.
>
> Reopen the design for any deployment request.

<!-- draft procedure -->

Before deploying any software update, perform health checks to ensure the system functions correctly. A successful deployment requires a healthy system that meets defined criteria. These criteria are documented in the private GitHub issue associated with the deployment.

Health checks assess various aspects of the system, including application performance, database connectivity, and API responsiveness. Each check has specific inputs and expected outcomes. For example, a health check for API responsiveness measures the time it takes for an API endpoint to respond to a request. The input is a request sent to the API endpoint, and the expected outcome is a response within a defined timeframe.

To perform a health check, send a request to the relevant system component and analyze the response. If the response meets the predefined criteria, the check passes. If not, the check fails, indicating a potential issue. For instance, if a user chooses a high contrast view on a shared tablet, the system should display the content accordingly upon their return. A health check for this functionality involves simulating the user interaction and verifying that the content is displayed in the chosen view.

If evidence of successful execution is missing, investigate further. Examine logs, trace requests, and review configuration settings to identify the cause of the failure. For example, if a database connection fails during a deployment, review the database logs for error messages and check the connection string for accuracy. Once the issue is identified, take corrective action. This may involve updating configurations, restarting services, or resolving underlying infrastructure problems.

A plausible failure scenario involves an API endpoint returning an unexpected error code. This could indicate a bug in the application logic or a problem with the underlying infrastructure. To recover from this failure, analyze the error message and logs to determine the root cause. If the issue is related to the application code, fix the bug and redeploy the software. If the problem stems from infrastructure issues, contact the relevant support team for assistance.

After resolving a health check failure, verify the fix by repeating the original check. Ensure that the system now meets the predefined criteria. Document the failure, resolution steps, and verification results in the associated GitHub issue. This provides a record of the incident and helps prevent similar issues in the future.

Consider a health check for the system's user authentication mechanism. The check involves simulating a login attempt with valid credentials and verifying that the user is successfully authenticated and redirected to their dashboard. A failure symptom could be an infinite loading screen after entering valid credentials, indicating a problem with the authentication process. Before recovery, logs might show repeated failed authentication attempts despite correct input, suggesting a server-side issue. The database log could reveal an error querying user information based on the provided username and password.

After implementing a fix, such as updating the authentication library or correcting a query in the database, the health check should now successfully authenticate the user and redirect them to their dashboard. Logs would now show a successful authentication attempt with relevant timestamps and user information. The database log would demonstrate a successful query retrieving the user's data based on the provided credentials.

A boundary case that a reviewer might miss is testing for invalid input during authentication. While the primary focus is on successful logins, it's crucial to ensure the system handles invalid inputs gracefully. This involves trying to log in with incorrect usernames or passwords and verifying that the system displays appropriate error messages instead of crashing or exposing sensitive information.

## 10) Observability checks post-deploy

> **5.2.10 · Leo Fischer · Release plan**
>
> Define what metrics/logs must be checked after deploy.
>
> **inapplicable** · Local delivery creates no hosted service or production deployment. Reassess before changing delivery scope.
>
> Reopen the design for any deployment request.

<!-- draft procedure -->

After deploying new code to the staging environment, the Release Manager must perform observability checks to ensure the system functions correctly. This involves monitoring key metrics and logs to verify that the deployed changes have not introduced any regressions or unexpected behavior.

The Release Manager uses a predefined checklist of metrics and logs specific to each application. These include metrics like request latency, error rates, and throughput, as well as log messages related to critical functionalities. The checklist is maintained in the private GitHub repository, alongside other deployment documentation.

First, the Release Manager verifies that all deployed services are running and accessible. This involves checking system health dashboards and monitoring tools for any service outages or errors. Next, they examine the application logs for any warnings, errors, or unexpected messages related to the deployed changes. The focus is on identifying any issues that could indicate a malfunctioning component or data inconsistency.

For example, if a new feature was implemented that involves interacting with a database, the Release Manager would check the database logs for successful queries and any potential errors during data access. They would also monitor the application logs for messages indicating successful execution of the new feature and any exceptions or failures encountered during its use. The expected outcome is that all deployed services are running smoothly, logs show no critical errors related to the changes, and the new feature functions as intended.

A plausible failure scenario could involve a database query failing due to an incorrect syntax in the newly deployed code. This would result in application errors and log messages indicating database connection issues or query failures. To recover from this, the Release Manager would investigate the logs for specific error messages related to the database query and identify the faulty code. They would then fix the issue and redeploy the corrected code, repeating the observability checks to ensure the system is functioning correctly.

The evidence a colleague can inspect includes the system health dashboards, application logs, and database logs. These records provide detailed information about the system's state during and after the deployment, allowing for thorough analysis of any potential issues. The Release Manager would document all findings and actions taken in a private GitHub issue, ensuring transparency and traceability throughout the deployment process.

A trail guide saves a route as a draft and a colleague requests a preview. The preview displays correctly on the colleague's device, but when they try to share it, an error message appears stating "Unable to share route — Invalid coordinates." The Release Manager investigates by examining the application logs and finds several entries related to the sharing functionality, all indicating errors during coordinate validation.

The logs show that the system is attempting to validate the coordinates against a predefined set of acceptable ranges. However, the validation logic appears to be incorrectly handling certain boundary cases, resulting in false positives for valid coordinates. For example, one log entry reads — "Coordinate X value exceeds maximum allowed range — 100. Coordinates are invalid." This indicates that the system is rejecting valid coordinates because they fall slightly outside the predefined range.

Before recovery, the logs would show repeated errors related to coordinate validation and share failures. After fixing the issue in the validation logic, the logs would display successful coordinate validation and no longer show any sharing errors. A reviewer might miss the boundary case scenario where a valid coordinate falls just outside the specified range due to rounding errors or slight variations in data input. This could lead to persistent issues for users encountering such edge cases.

## 11) Rollback procedure

> **5.2.11 · Leo Fischer · Release plan**
>
> Define how to rollback and the conditions that trigger rollback.
>
> **human review** · Confirm that the requested deliverable ends at a local handoff.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When deploying software updates, the release manager must have a clear rollback procedure in place to mitigate potential issues. A successful deployment is defined as one where all functionalities operate as expected without introducing new bugs or regressions. If a deployment causes unexpected behavior or errors, the release manager initiates a rollback to restore the previous stable version.

The rollback procedure begins with identifying the specific deployment that needs to be reversed. This information can be obtained from deployment logs, change management records, and communication channels. The next step involves gathering all relevant artifacts associated with the previous stable version, including code commits, configuration files, and database backups. These artifacts should be readily accessible in a secure repository.

To initiate the rollback process, the release manager contacts the development team to halt any ongoing deployments or changes. They then use automated tools or scripts to restore the previous stable version of the software across all target environments. This typically involves replacing deployed code with older versions, reverting database schema changes, and updating configuration files.

Consider a hypothetical scenario where a research team deploys an update that archives a collection of data. Later, they realize they need to restore a specific item from the previous version. The release manager identifies the deployment responsible for archiving the data and retrieves the necessary artifacts from the repository. They then use scripts to revert the database schema changes made during the deployment, effectively restoring the previously archived item.

A potential failure during rollback could occur if critical artifacts are missing or corrupted. This can happen due to storage issues, accidental deletion, or human error. In such cases, the release manager must investigate the source of the problem and attempt to recover the missing artifacts from backup sources or previous versions. If recovery is not possible, they need to escalate the issue to the CTO for further guidance.

Colleagues can verify the success of a rollback by inspecting deployment logs, comparing current software versions with previous stable versions, and testing critical functionalities. They can also review communication records and GitHub issues related to the rollback process. If evidence of the rollback is missing or incomplete, colleagues should raise concerns with the release manager to ensure proper documentation and accountability.

A recent deployment introduced an issue where user authentication failed intermittently. Users reported receiving generic error messages and being unable to log in. Deployment logs indicated successful code updates but showed a spike in database query errors during login attempts. Reviewing the commit history revealed changes to the authentication module that introduced a new validation rule, potentially causing conflicts with existing database schema.

The release manager initiated a rollback procedure by halting further deployments and contacting the development team. They retrieved the previous stable version of the code and database schema from the repository. Automated scripts were used to revert the deployment changes, replacing the faulty code and restoring the original database structure. After the rollback, login functionality was restored, with no further reports of authentication failures. Examining the database logs after recovery showed a significant decrease in query errors, confirming the successful resolution of the issue.

A reviewer might miss the potential impact on cached user sessions during the rollback process. If users were actively logged in before the deployment, their sessions would need to be invalidated and re-authenticated after the rollback. This could lead to user inconvenience if not explicitly addressed in the rollback procedure. The release manager should ensure that session management is handled appropriately during the rollback to minimize disruption for users.

## 12) Downtime policy

> **5.2.12 · Leo Fischer · Release plan**
>
> Define whether downtime is allowed and expected maintenance windows.
>
> **inapplicable** · Local delivery creates no hosted service or production deployment. Reassess before changing delivery scope.
>
> Reopen the design for any deployment request.

<!-- draft procedure -->

Operational Instruction — Before initiating any deployment that could impact user access, confirm the planned downtime aligns with the established policy.

Downtime refers to periods where users cannot access a system or its features. This can occur during maintenance, upgrades, or bug fixes. The goal is to minimize downtime and ensure it occurs during times of least user impact. Our policy defines acceptable downtime windows and procedures for communicating them to users.

The primary input for this process is the planned deployment scope. This includes details about the changes being made, the affected systems, and the potential impact on users. The prerequisite is a clear understanding of the deployment's objectives and the associated risks.

To determine the required downtime, analyze the deployment scope. Consider the complexity of the changes, the number of systems involved, and the potential for unforeseen issues. Consult with relevant stakeholders, including developers, operations engineers, and product managers, to gather input on estimated downtime requirements.

Example — A conference organizer is deploying a new mobile-friendly schedule view. The deployment involves updating the backend API and the mobile app interface. Based on the complexity of the changes, the team estimates a 30-minute downtime window during off-peak hours. They communicate this to users via email and in-app notifications.

A potential failure scenario occurs when unforeseen issues arise during deployment, requiring additional time to resolve. This could involve database errors, unexpected code interactions, or hardware failures. In such cases, the release manager extends the downtime window as needed and communicates any changes to users promptly.

To verify compliance with the downtime policy, review the deployment plan documentation, communication logs, and user feedback. The deployment plan should clearly state the planned downtime window and rationale. Communication logs should document notifications sent to users about the downtime. User feedback can provide insights into the actual impact of the downtime.

A routine database update scheduled for a Sunday morning during minimal user activity unexpectedly caused widespread service disruptions. Users reported slow response times, failed login attempts, and inability to access certain features. The issue stemmed from an incorrect SQL query that inadvertently deleted a significant portion of user data.

Evidence before recovery included error logs indicating database connection failures and queries failing with specific error codes. System monitoring dashboards showed a sharp spike in request latency and a decrease in successful transactions. User feedback channels flooded with complaints about service outages and data loss. After identifying the faulty query, the release manager immediately rolled back the database changes using a recent backup. This restored user access within two hours, but some minor data inconsistencies remained requiring manual resolution. Post-recovery evidence included successfully executed queries, normalized system performance metrics, and a reduction in user complaints.

A boundary case a reviewer might miss is the impact on third-party integrations that rely on our API. While internal users primarily experienced service disruptions, external applications depending on our data feeds could have faced unforeseen errors or delays. A thorough review should consider the potential ripple effects of downtime across all interconnected systems and services.

## 13) Data backfill/reindex procedure

> **5.2.13 · Leo Fischer · Release plan**
>
> Define how backfills run safely and how progress is monitored.
>
> **inapplicable** · Local delivery creates no hosted service or production deployment. Reassess before changing delivery scope.
>
> Reopen the design for any deployment request.

<!-- draft procedure -->

Run data backfills only after a new database schema is deployed and verified by QA. Backfills update existing data to match the new schema. This ensures consistency and accuracy of information across all systems.

Before initiating a backfill, confirm the availability of necessary resources like compute power and storage. Review the target database schema for any changes that require specific handling during the backfill process. Ensure the backfill script is up-to-date and thoroughly tested in a non-production environment. A successful test run should demonstrate accurate data transformation and minimal impact on system performance.

The backfill process begins by identifying the relevant data records that need updating. This can be done using database queries or predefined filters based on specific criteria. The script then iterates through these records, applying the necessary transformations to align them with the new schema. Each transformation should be documented clearly and tested individually to prevent unintended consequences.

Consider a scenario where a new field is added to an existing table. The backfill script would identify all existing records and populate this new field based on predefined rules or logic. For instance, if the new field represents a user's role, the script could assign a default value like "guest" to all existing users until their roles are explicitly updated by administrators.

A potential failure scenario involves an incomplete data transformation due to a bug in the backfill script. This could result in inconsistent or inaccurate data within the database. To recover from such a situation, identify the specific records affected by the error and manually correct them. Implement rigorous logging and monitoring throughout the backfill process to quickly detect and address any issues.

A colleague can verify the successful completion of a backfill by inspecting the logs generated during the process. These logs should record the number of records processed, any errors encountered, and the time taken for each step. Additionally, they can query the target database to confirm that all data has been updated according to the new schema. Any discrepancies between the expected outcome and the actual results should be investigated immediately.

Imagine a scenario where a new "last_login" field is added to the user table during a schema update. The backfill script aims to populate this field with the most recent login timestamp for each user. After running the backfill, some users display an incorrect last login time, while others have no entry in the "last_login" field at all. Investigating further reveals that the script was incorrectly using a hardcoded date instead of retrieving the actual login timestamp from relevant logs.

Before recovery, database queries would show missing or inaccurate values in the "last_login" field for affected users. Log files from the backfill process would contain errors indicating the use of the incorrect date value. Examining the backfill script itself would reveal the hardcoded date within the code responsible for populating the "last_login" field.

After correcting the script to retrieve the actual login timestamp from logs, database queries would now display accurate "last_login" values for all users. The log files would show successful execution with no errors related to the incorrect date value. A boundary case a reviewer might miss is that users who have never logged in before should have a specific default value (e.g., NULL) assigned to their "last_login" field. The script needs to handle this scenario explicitly to avoid unexpected results.

## 14) Feature flag rollout

> **5.2.14 · Leo Fischer · Release plan**
>
> Define how flags are used to enable features gradually.
>
> **inapplicable** · Local delivery creates no hosted service or production deployment. Reassess before changing delivery scope.
>
> Reopen the design for any deployment request.

<!-- draft procedure -->

When deploying new features, use feature flags to control their visibility and activation gradually. This allows for controlled testing and reduces the risk of unintended consequences during rollout.

Before implementing a feature flag, review the relevant requirements and design documentation in private GitHub issues. Ensure that the proposed flag aligns with the overall product strategy and user experience goals. The CTO makes final decisions on feature flag implementation based on these reviews.

To create a feature flag, define a boolean variable within your codebase that determines whether the associated functionality is enabled or disabled. This variable should be accessible to all relevant components that utilize the new feature. Implement the logic for checking the flag's state within each component and conditionally execute the corresponding code based on its value.

Consider a hypothetical scenario where you are implementing a new notification system. You create a feature flag named "notifications_enabled" initially set to false. This flag controls the visibility of all notifications to users. When the flag is true, users see notifications. when it's false, they don't. Deploy this change to your staging environment and verify that the new feature behaves as expected.

A potential failure scenario involves a bug in the implementation of the feature flag logic, leading to unexpected behavior. For instance, if the flag is set to true but the corresponding code remains disabled, users might not receive notifications even though the flag suggests they should. To recover from this, thoroughly review the code implementing the feature flag and debug any inconsistencies.

Verify each step by analyzing the relevant private GitHub issues for documentation, design decisions, and code reviews. Inspect pull requests to confirm that changes adhere to coding standards and are thoroughly tested. Examine log files and monitoring data to assess the behavior of the feature flag in different environments during deployment. If evidence is missing, raise a concern with the responsible team member and request clarification or additional information.

Let's consider a scenario where you are implementing a new "dark mode" feature for your application. You create a feature flag named "dark_mode_enabled" initially set to false. This flag controls whether the user interface uses dark colors or the default light theme. You deploy this change to your staging environment and enable the flag for a small subset of users.

Initially, everything appears to function as expected. Users with the flag enabled experience the dark mode interface, while others continue to see the standard light theme. However, after a few days, reports begin surfacing from users who claim they are seeing elements of the dark mode interface even when the "dark_mode_enabled" flag is set to false. Investigating further, you discover that certain images within the application are being loaded with incorrect paths due to a logic error in the code handling image URLs based on the feature flag's state. This results in some images appearing in dark mode regardless of the user's actual theme setting.

Before recovery, log files show repeated instances of the incorrect image URLs being accessed, while database logs indicate that users with "dark_mode_enabled" set to false are still accessing these dark-themed images. After fixing the logic error and redeploying the updated code, both log files and user feedback confirm that the issue is resolved. Users now consistently see the expected theme based on the "dark_mode_enabled" flag. A boundary case a reviewer might miss is how the feature flag interacts with cached images or assets. Ensure that clearing caches or implementing appropriate cache invalidation strategies are considered during development to prevent lingering issues after the flag's state changes.

## 15) Compatibility testing

> **5.2.15 · Leo Fischer · Release plan**
>
> Define smoke tests across supported platforms/browsers/devices.
>
> **human review** · Confirm that the requested deliverable ends at a local handoff.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Run smoke tests across all supported platforms, browsers, and devices after any code change that might affect user-facing functionality. This ensures the core features remain operational in diverse environments. Successful deployment means these smoke tests pass consistently across all supported configurations.

Compatibility testing aims to verify that our application functions correctly on different operating systems, web browsers, and mobile devices. This is crucial because users access our platform through various setups, and any incompatibility can lead to a poor user experience or even service disruption.

Before running smoke tests, ensure you have the necessary infrastructure set up. This includes virtual machines or physical devices representing each supported platform, browser versions, and screen resolutions. You'll also need automated testing frameworks configured to execute these tests and generate reports.

For example, imagine a small event planner changes a meeting time across different time zones. Smoke tests should verify that the updated time displays correctly for users in various locations. Test cases could involve checking the displayed time on a web browser running on Windows, macOS, and Linux, as well as on mobile devices with iOS and Android operating systems.

If a smoke test fails, investigate the issue immediately. Analyze the test logs and error messages to pinpoint the source of the problem. This might involve examining the code changes introduced recently or checking the configuration settings of the affected environment. If the cause is unclear, escalate the issue to a developer for further investigation.

The evidence of successful compatibility testing is captured in automated test reports generated after each run. These reports detail which tests passed and failed, along with any relevant error messages or logs. A colleague reviewing these reports can quickly assess the overall health of the application across different platforms and browsers.

Consider a scenario where the event planner updates its interface to display meeting durations in both hours and minutes. During smoke testing, a user on an Android device reports that the displayed duration shows only hours, while the minutes are missing. This discrepancy suggests an incompatibility issue with how the time format is rendered on specific Android devices. Examining the browser developer console reveals JavaScript errors related to parsing time values and applying appropriate formatting for different platforms.

Before recovery, the test report for the Android device would indicate a failure in the "Display Meeting Duration" test case. The evidence captured includes screenshots of the incorrect display, JavaScript error logs from the browser console, and the specific device model and operating system version involved. These logs might highlight that the code relies on a specific time formatting library or function that behaves differently across platforms.

After addressing the issue, the developer modifies the code to use a more platform-agnostic approach for time formatting. Retesting on the same Android device now shows the meeting duration correctly displayed in both hours and minutes. The updated test report reflects a successful pass for this test case, along with screenshots demonstrating the corrected display. A reviewer might miss a boundary case where a user's locale setting dictates a different time format (e.g., 12-hour vs. 24-hour). This requires additional tests to ensure the application adapts correctly to various regional preferences.

## 16) Deployment verification checklist

> **5.2.16 · Leo Fischer · Release plan**
>
> Define the post-deploy checks required before declaring success.
>
> **inapplicable** · Local delivery creates no hosted service or production deployment. Reassess before changing delivery scope.
>
> Reopen the design for any deployment request.

<!-- draft procedure -->

Before declaring a deployment successful, the release manager must complete a verification checklist. This ensures that all critical aspects of the software function as expected in the target environment. The checklist is based on the original project brief and any subsequent documentation outlining specific requirements and functionalities.

The inputs for this process are the deployment artifacts, which include compiled code, configuration files, and any necessary dependencies. Prerequisites include a functioning target environment mirroring production, access to monitoring tools, and a clear understanding of the deployment script's execution steps.

The first step involves verifying that all deployed artifacts are present and accessible in the target environment. This can be achieved by comparing the list of expected files against the actual file system contents. Any discrepancies should be investigated immediately. Next, the release manager needs to confirm that the deployed code is executing as intended. This often involves running automated tests specific to the deployed functionality.

Consider a hypothetical scenario where the deployment involves an update to a field worker's device app. The new version should record measurements even when the device loses connectivity temporarily. The release manager would verify this by deploying the updated app and simulating a network disconnect during measurement recording. If the app successfully records the data despite the lost connection, it passes this verification step.

Failure can occur at various stages. For instance, if automated tests fail to execute or report unexpected results, the release manager must investigate the root cause. This could involve reviewing test logs, analyzing code execution traces, and consulting with developers to identify and address any bugs or configuration issues. Remediation might involve reverting to a previous working version, fixing the identified issue, and re-deploying the corrected code.

The evidence supporting each verification step should be readily accessible to other team members. This can include screenshots of the deployed files, test execution logs with detailed results, and any relevant error messages or debugging information. By documenting these findings in a clear and concise manner, the release manager ensures transparency and facilitates collaboration within the team.

Let's consider another scenario where the deployment involves an update to the backend API responsible for processing field worker data. The new version should handle a specific error condition gracefully, logging the issue without crashing the system. However, during testing, some field workers report receiving intermittent errors while submitting their measurements. Investigating further reveals that in certain scenarios, the API throws an unhandled exception when encountering a specific invalid data format. This results in the entire system freezing for a few seconds before resuming normal operation.

Before recovery, the evidence points to a deployment issue. Logs from the backend server show frequent occurrences of the unhandled exception during data processing. The error messages indicate a mismatch between the expected data format and the received input. Additionally, network monitoring tools reveal brief spikes in latency coinciding with these errors, confirming the system freeze experienced by field workers.

After fixing the issue, the logs now show that the API successfully handles the invalid data format gracefully, logging an informative error message without crashing. Network monitoring reveals no more latency spikes during data processing. A boundary case a reviewer might miss is when the invalid data format is extremely rare or only occurs under specific conditions. This could lead to the issue remaining undetected during initial testing and surfacing only after deployment in real-world usage. Therefore, it's crucial to simulate diverse input scenarios, including edge cases and potential errors, during both pre-deployment testing and post-deployment monitoring.

## 17) Incident response trigger

> **5.2.17 · Leo Fischer · Release plan**
>
> Define what constitutes an incident and the immediate steps to take.
>
> **inapplicable** · Local delivery creates no hosted service or production deployment. Reassess before changing delivery scope.
>
> Reopen the design for any deployment request.

<!-- draft procedure -->

When an incident occurs, immediately move the relevant GitHub issue to the "Incident" queue. This signals that a critical situation requires immediate attention and prioritizes all actions related to resolving it.

An incident is defined as any event that disrupts normal service operation or poses a significant risk to data integrity, system security, or user experience. Examples include unexpected application crashes, database failures, network outages, or unauthorized access attempts. The definition of an incident should be clearly documented and accessible to all team members.

To determine if an event constitutes an incident, consider its impact on users, the severity level assigned by monitoring systems, and any reported complaints or alerts. If an event meets these criteria, it requires immediate attention and escalation through the established incident response process.

Upon identifying an incident, create a new comment in the relevant GitHub issue detailing the observed symptoms, affected systems, and initial actions taken. Assign the "Incident" label to the issue and notify the on-call engineer responsible for handling incidents. This ensures prompt communication and coordination among team members.

Assume a website experiences intermittent downtime with users reporting slow loading times. The monitoring system flags this as a high severity event. The Release Manager, observing these symptoms, moves the corresponding GitHub issue to the "Incident" queue and creates a comment detailing the observed issues and affected systems. They then notify the on-call engineer responsible for handling website incidents.

If evidence of an incident is missing, such as logs or system reports, immediately attempt to gather it from available sources. If this proves unsuccessful, escalate the situation to the CTO for guidance and decision-making. The CTO may authorize additional actions, such as contacting external support or implementing temporary workarounds.

A user reports that they cannot log into their account, receiving an error message stating "Invalid username or password." The monitoring system shows a spike in failed login attempts for this particular user. Checking the application logs reveals repeated instances of the authentication module failing to verify the user's credentials. This suggests a potential issue with the user database or the authentication mechanism itself.

The Release Manager moves the relevant GitHub issue to the "Incident" queue and creates a comment detailing the reported symptoms, affected user, and observed log entries. They notify the on-call engineer responsible for handling authentication issues. The engineer investigates further and discovers that a recent code change introduced a bug in the password hashing algorithm, rendering previously valid passwords invalid.

After applying a hotfix to correct the hashing algorithm, the user is able to successfully log in. The application logs now show successful authentication attempts for the affected user. A reviewer might miss the boundary case where the user's account was already compromised before the code change. While the fix resolves the immediate issue, it doesn't address potential unauthorized access that may have occurred prior to the incident. This highlights the importance of conducting a thorough security audit after resolving an incident involving sensitive data.

## 18) Release communication

> **5.2.18 · Leo Fischer · Release plan**
>
> Define who is notified and how (release notes, email, in-app).
>
> **inapplicable** · Local delivery creates no hosted service or production deployment. Reassess before changing delivery scope.
>
> Reopen the design for any deployment request.

<!-- draft procedure -->

When a release is ready, the Release Manager notifies all stakeholders. This includes developers, testers, operations staff, and product managers. The notification method depends on the urgency and impact of the release.

For minor releases with minimal impact, an email announcement suffices. It should include a brief summary of the changes, links to detailed release notes, and contact information for support. For major releases or those affecting critical systems, a more formal communication channel like a company-wide meeting or dedicated online forum is preferred. This ensures all stakeholders are informed about potential disruptions and have access to necessary resources.

Release notes provide a comprehensive record of changes included in each release. They should be clear, concise, and easy to understand for users and technical staff alike. Release notes typically include a list of new features, bug fixes, known issues, and any deprecated functionalities.

For example, if a catalog editor imports a list containing a duplicate product code, the release notes should clearly state that this issue was identified and resolved. The specific steps taken to address the duplicate code and prevent future occurrences should also be documented. This ensures transparency and allows users to understand the impact of the release on their experience.

In-app notifications can be used for minor updates or announcements that require immediate user attention. These notifications should be brief, informative, and non-intrusive. They can highlight new features, announce upcoming changes, or provide important reminders.

For instance, if a feature update introduces a new search filter, an in-app notification could inform users about the new functionality and guide them on how to use it. This helps ensure users are aware of new features and can leverage them effectively.

If a release communication fails, the Release Manager should immediately investigate the cause and take corrective action. This might involve resending emails, scheduling an alternative meeting, or updating in-app notifications. It is crucial to ensure all stakeholders are informed about the release and its implications.

A colleague can verify the release communication by reviewing the email logs, meeting minutes, online forum posts, and in-app notification history. They can also consult with the Release Manager for clarification on any specific details.

A user reports that they cannot access certain features within the application. Upon investigation, it is discovered that the release notes for the previous update failed to mention a temporary restriction on these functionalities due to ongoing maintenance. The affected users were not notified about this limitation through any other communication channel either. This resulted in confusion and frustration among users who expected full functionality after the update.

Before recovery, the evidence would include user support tickets detailing the issue, logs showing attempts to access restricted features, and a review of the release notes which lacked any mention of the temporary restriction. The absence of any alternative communication channels notifying users about the limitation further strengthens this claim. After recovery, the Release Manager issued an updated set of release notes clearly stating the temporary restriction on certain functionalities and provided an in-app notification to all affected users explaining the situation and estimated timeframe for resolution.

A reviewer might miss the boundary case where a user accesses a restricted feature through a different interface or work-around not explicitly mentioned in the original defect report. This could lead to an incomplete understanding of the impact of the communication failure and the effectiveness of the recovery efforts. It is crucial to consider all potential user interaction scenarios when assessing the completeness and accuracy of release communications.

## 19) Deployment documentation

> **5.2.19 · Leo Fischer · Release plan**
>
> Define what documentation must be written for future deployments.
>
> **human review** · Confirm that the requested deliverable ends at a local handoff.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before deploying any software artifact, write detailed deployment documentation. This document outlines the exact steps required to successfully deliver the artifact to its intended environment. It serves as a crucial guide for release managers and engineers responsible for executing deployments.

Deployment documentation must include a clear description of the target environment, including hardware specifications, operating system versions, and installed software dependencies. It should specify the deployment method, whether it's manual or automated, and detail any scripts or tools used in the process. The document should also list all relevant configurations, such as network settings, user accounts, and permissions required for successful deployment.

To create this documentation, start by gathering information about the target environment. Consult system administrators or engineers familiar with the infrastructure to ensure accuracy. Document every step involved in the deployment process, from preparing the environment to deploying the artifact and verifying its functionality. Use clear and concise language, avoiding technical jargon whenever possible.

For example, imagine deploying a web application to a cloud server. The documentation would specify the server's instance type, operating system, and required software packages. It would detail the steps for configuring the web server, installing the application, setting up databases, and testing the application's functionality.

If evidence of any step is missing, immediately escalate the issue to the CTO for guidance. This could involve reviewing previous deployments, consulting with engineers who worked on the project, or investigating system logs for relevant information. Missing evidence may indicate a gap in documentation or a potential risk during deployment.

A plausible failure scenario involves deploying an application to a server with incompatible software dependencies. This could lead to deployment errors or unexpected application behavior. To recover from such a situation, first identify the missing or incompatible dependency. Then, update the deployment script or manual instructions to include the necessary steps for installing or configuring the required dependency. Finally, re-deploy the application and verify its functionality.

Suppose the deployment of a new feature for an e-commerce platform fails because users cannot add items to their shopping carts. The error message displayed states "Database connection failed." Examining the deployment documentation reveals that the script used to configure the database server was missing a crucial step — updating the firewall rules to allow incoming connections from the application server. This oversight prevented the application from establishing a connection with the database, leading to the observed defect.

Before recovery, the evidence pointed to a network connectivity issue. Logs on the application server showed repeated attempts to connect to the database but received "connection refused" errors. The firewall logs, however, were silent, masking the root cause. After updating the deployment documentation and adding the missing firewall rule configuration step, the connection was successfully established, and users could add items to their carts without issue. The application server logs now showed successful database connections, confirming the resolution.

A reviewer might miss a boundary case where the database server is already configured with appropriate firewall rules but requires specific ports to be opened for communication with the application server. While the original documentation addressed the general rule of allowing incoming connections, it failed to specify the required port numbers. This oversight could lead to another deployment failure if the application server and database server are not configured to use compatible ports. The reviewer should ensure that the documentation explicitly lists all necessary ports for communication between the application server and the database server.

## 20) Deployment exit checklist

> **5.2.20 · Leo Fischer · Release plan**
>
> Define what must be true to consider deployment complete.
>
> **human review** · Confirm that the requested deliverable ends at a local handoff.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When deploying software, it's vital to ensure all aspects function as intended before making it available to users. This involves a meticulous exit checklist that confirms successful deployment across various environments and user perspectives.

The Deployment Exit Checklist is triggered by the Release Manager upon completion of all build, test, and staging processes. It serves as the final gatekeeper before promoting software to production. The checklist relies on evidence gathered throughout the development lifecycle, documented in private GitHub issues and pull requests. This ensures transparency and traceability for all stakeholders.

The first step involves verifying successful artifact delivery. This means confirming that the compiled code, configuration files, and any necessary dependencies have been successfully transferred to the designated target environment. Tools like deployment scripts or monitoring dashboards can provide evidence of successful transfer. If evidence is missing, the Release Manager must investigate the cause and resolve it before proceeding.

Next, functional tests across all critical user flows must be executed in the deployed environment. This includes testing core features, edge cases, and user interactions. For example, if a recent update introduced a high contrast view option, testing should confirm that this view functions correctly on shared tablets. The test results, including logs and screenshots, serve as evidence of successful functionality. If tests fail, the Release Manager must identify the root cause and address it before marking deployment complete.

Security checks are crucial to ensure no vulnerabilities have been introduced during the development or deployment process. This involves running automated security scans and reviewing code changes for potential weaknesses. Evidence can include scan reports and vulnerability assessments. Any identified vulnerabilities must be remediated before proceeding with deployment.

Finally, monitoring systems need to be activated and configured to track key performance indicators (KPIs) in the deployed environment. These KPIs could include response times, error rates, and resource utilization. The Release Manager should review initial monitoring data to ensure stability and performance meet expectations. If issues arise, they must be addressed promptly before declaring deployment complete.

All evidence gathered during this process must be documented and accessible to all stakeholders. This includes test results, security scan reports, monitoring data, and any communication logs related to the deployment. Maintaining a clear audit trail ensures transparency and accountability throughout the process.

The successful completion of the Deployment Exit Checklist signifies that the software is ready for release to users. It provides confidence that the deployed system meets functional, security, and performance requirements. The Release Manager then formally communicates the successful deployment to the CTO for final approval before making it available to the public.

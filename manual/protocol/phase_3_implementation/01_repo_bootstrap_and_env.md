# Phase 3.1 — Repo Bootstrap & Environment

Teamroom working edition · Draft for independent review

Establish a runnable, verifiable development environment before feature implementation begins.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Jules Reed · Software engineer

## 1) Tool discovery (deterministic)

> **3.1.1 · Jules Reed · Implementation handoff**
>
> Scan the repo for build tooling (package manifests, build scripts) and record findings.
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Scan the software repository for build tooling. This includes package manifests like `package.json` or `pom.xml`, and build scripts such as `Makefile` or `build.sh`. Record all found files in a private GitHub issue titled "Tool Discovery".

This step assumes the repository exists and is accessible to both Jules and Iris. The inputs are the software repository's directory structure and its contents. Prerequisites include familiarity with common package manifest formats and build script conventions. A basic understanding of file extensions and their typical uses within software projects is also assumed.

Begin by navigating into the root directory of the repository using your preferred command-line interface. Then, use the `find` command to search for files matching known patterns for package manifests and build scripts. For example, you could use `find . -name "*.json" -o -name "*.xml"` to find JSON and XML files, often used for package manifests. Similarly, you can use `find . -name "Makefile" -o -name "build.sh"` to find common build script filenames.

Consider the hypothetical case of a repository containing a Node.js project. The command `find . -name "*.json"` might return files like `package.json`, `devDependencies.json`, and `config.json`. The command `find . -name "Makefile"` might return an empty result, indicating that this project uses a different build system. You would record all found files in the "Tool Discovery" issue along with their paths and brief descriptions.

A plausible failure scenario is encountering unexpected file types or missing expected files. If you find a file that doesn't seem to be related to build tooling, document it in the issue with a note about its potential purpose. If you expect a certain type of file but can't find it, add a comment to the issue highlighting this discrepancy and consider reaching out to the CTO for clarification.

The evidence colleagues can inspect is the "Tool Discovery" GitHub issue. It should contain a clear list of all found files related to build tooling, their paths within the repository, and any observations or notes about their potential function. This information serves as a foundation for subsequent steps in establishing a runnable development environment.

Imagine Jules finds a `Dockerfile` within the repository's root directory during the tool discovery process. They record this file in the "Tool Discovery" issue along with its path, noting that it suggests the project utilizes Docker for containerization. However, Iris notices that the `Dockerfile` references an external image named "my-base-image:latest". This raises a concern because relying on a specific external image introduces variability and potential dependency issues.

Iris investigates further by checking if there's any information about this external image within the repository. She searches for files containing "my-base-image" or similar terms but finds nothing. This absence of documentation suggests that the project might be dependent on an external resource without clear instructions on how to obtain or manage it. This scenario violates the principle of deterministic environment setup, as the development environment's behavior relies on an external factor not explicitly defined within the repository.

To address this defect, Iris creates a GitHub issue requesting clarification from the CTO about the "my-base-image" dependency. She also suggests documenting the image's origin, versioning strategy, and any necessary steps to build or pull it locally. This ensures that future developers can consistently reproduce the development environment without relying on external factors. A boundary case Iris might miss is if the project relies on a private Docker registry instead of a publicly accessible one. This scenario requires additional documentation about authentication credentials and registry access configurations, further emphasizing the importance of thorough investigation and communication during tool discovery.

## 2) Environment version capture

> **3.1.2 · Jules Reed · Implementation handoff**
>
> Record runtime/tool versions (node/python/java/etc) when available.
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Record the execution environment before changing a source file. Jules reads the approved task, finds the runtime required by the repository and identifies the process that will actually run the verification command. The interactive terminal, the application server and a disposable worker can select different binaries even on one machine. Record the version inside the environment that matters for the test. If the host launches a container, record the host launcher separately from the software inside the container. Mark a value unavailable if the approved profile offers no way to observe it.

Begin with the commit identifier, processor architecture and operating system family. Inspect the lockfile, the runtime version declaration and the build instructions at that commit. Write down the expected runtime, package manager, language tools and any required test engine. Then collect the observed versions using the allowed read-only operations for the task. For an interpreted service, include the interpreter and the installed package environment. For a web interface, include the browser engine. For compiled code, identify the compiler and target. Include only tools that participate in the result. A full environment dump can contain credentials, private directories and unrelated application details.

Consider a reading list that accepts a title containing accented characters. A developer uses a recent runtime locally. An older integration worker rejects the character handling API during initialization. Record which command failed, the relevant runtime versions on both machines and the first useful error without the personal directory prefix. Reproduce the same fixture against the same revision inside a clean worker using the declared runtime. If the clean run succeeds, the difference in environments now has a concrete effect that the reviewer can reproduce. Retain the original failing evidence alongside the new result.

Compare declared and observed values before deciding how to continue. A lockfile and immutable image reference give another worker a stable starting point. A floating tag can point at a different build on a later day. Capture the resolved identifier wherever the runner makes it available. If an approved version is unavailable, stop the affected task and describe the missing requirement to its owner. Installing a different runtime globally can change unrelated projects. Use an approved disposable environment or request an explicit revision of the supported profile. Keep unrelated work moving where it has a valid baseline.

Check additional factors only when they affect the behavior. A calendar feature may depend on a time zone database. A text comparison may depend on a locale. Record the relevant setting with the fixture, and choose a second boundary case that would expose accidental dependence on the host default. A successful run in one time zone supplies evidence for that configuration alone. Specify the remaining combinations in the test plan.

Attach the compact version record to the baseline check and reference it from subsequent steps. On a changed image, restored workspace, dependency update or new execution host, capture it again and compare the entries before reusing prior evidence. Iris should be able to identify which program executed, how its version was established and which result would need repeating if it changed. Keep every uncertain match visible until the environment owner resolves it.

## 3) Dependency install procedure

> **3.1.3 · Jules Reed · Implementation handoff**
>
> Define the canonical install commands and how failures are handled.
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Install project dependencies using the `install_dependencies.sh` script. This script ensures all required packages are present and configured correctly in your development environment.

Before running the script, verify you have a valid working directory with the project's root folder. The `install_dependencies.sh` script assumes this is the current directory. It also relies on a stable internet connection to download dependencies from their respective package repositories. Ensure your network connection is active and reliable.

Execute the script by typing `./install_dependencies.sh` in your terminal within the project's root folder. The script will first check for an existing `requirements.txt` file, which lists all project dependencies. If it exists, the script will use this file to install the required packages using a package manager like pip or npm, depending on the project's language and framework.

Consider a hypothetical scenario where a trail guide creates a draft route and a colleague requests a preview. The trail guide needs to ensure their development environment is set up correctly to build and run the route preview application. They would execute `./install_dependencies.sh` in their project directory. If the `requirements.txt` file lists Python packages like Flask and SQLAlchemy, the script would use pip to install these dependencies. Upon successful completion, the colleague could then access the route preview through a local web server.

A potential failure scenario occurs if the internet connection is interrupted during the dependency installation process. This can lead to incomplete installations or errors. In such cases, check your network connection and try running `./install_dependencies.sh` again. If the issue persists, consult online resources for troubleshooting steps specific to the package manager used (e.g., pip or npm).

Colleagues can inspect the project's GitHub repository to verify dependency installation success. They can examine the `requirements.txt` file to confirm the listed dependencies and review the script's output log for any error messages or warnings during the installation process. Additionally, they can check if the installed packages are accessible within the development environment by running relevant commands specific to the project's language and framework.

Imagine the `requirements.txt` file lists `requests==2.28.1`. The script attempts to install this package using pip. However, due to a network issue, the download of `requests` is interrupted halfway. Upon completion, running a test script that relies on `requests` would result in an error like "ModuleNotFoundError — No module named 'requests'". This indicates that the dependency was not installed correctly.

Before recovery, the colleague reviewing the pull request would see the script's output log showing an incomplete installation of `requests`. Examining the project directory, they might find a partially downloaded `requests` package file or a corresponding error message in the pip cache. The reviewer should also check if any other dependencies listed in `requirements.txt` are missing or have incorrect versions installed.

A boundary case the reviewer might miss is when a dependency has multiple sub-dependencies. For instance, `requests` itself relies on `urllib3`. If only `requests` appears to be installed but `urllib3` is missing, the test script might still fail silently. The reviewer should verify that all dependencies listed in `requirements.txt`, including their sub-dependencies, are successfully installed and accessible within the development environment. They can achieve this by inspecting the output of `pip freeze` or similar commands that list all installed packages and their versions.

## 4) Baseline verification

> **3.1.4 · Jules Reed · Implementation handoff**
>
> Define the baseline command(s) that must pass before any code changes are attempted.
>
> **automatic** · Confirm the expected failing test in a clean environment.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

Before starting any feature work, establish a baseline environment that guarantees reliable execution of the core application. This baseline represents a known good state and serves as a reference point for all subsequent development activities.

To define this baseline, execute the 'baseline_verify' command. This script runs a series of automated tests against the current repository state. Each test verifies a critical aspect of the application's functionality, ensuring that it operates as expected before any code changes are introduced. The output of 'baseline_verify' is a detailed report indicating the status of each test.

A successful run produces a green light signal for all tests, confirming a stable baseline environment. If any test fails, a red light appears alongside the specific failing test, highlighting the issue that needs attention. This allows engineers to identify and address potential problems before they impact ongoing development.

Consider a hypothetical scenario where a research team archives a collection of digital artifacts and later needs to restore a specific item. This restoration process requires verifying the integrity of the restored data against the original archive. The 'baseline_verify' command can be used in this context to ensure that the restored item matches the expected content and functionality.

If evidence is missing, such as test results or logs, it indicates a potential issue with the baseline verification process. In this case, consult the private GitHub issue associated with the development task. The issue should contain all relevant documentation, code changes, and communication related to the baseline establishment. If the issue lacks sufficient information, contact Jules, the engineer responsible for implementing the baseline, or Iris, the independent code reviewer, for clarification.

The CTO ultimately makes formal decisions regarding the project's direction and progress. They will review the evidence presented in the private GitHub issues and pull requests before approving any changes to the baseline environment. This rigorous process ensures that all development activities are grounded in a verifiable and reliable foundation.

Imagine 'baseline_verify' detects that a user login attempt fails even with valid credentials. The report shows the test "authentication_success" returned an error code 403, indicating forbidden access. Examining the logs reveals repeated entries of "Invalid API key" despite using the correct key provided by the system administrator. This suggests a potential issue with how the application handles API keys during authentication.

Before recovery, the 'authentication_success' test consistently fails with the error code 403 and the "Invalid API key" message in the logs. The source code for the authentication module shows no obvious errors related to API key handling. This discrepancy between the reported error and the code suggests a deeper issue, possibly within a library or external service responsible for validating API keys.

After recovery, the 'authentication_success' test now passes with expected behavior. The logs no longer display the "Invalid API key" message. A review of the code reveals that an outdated dependency was causing the API key validation to fail. Updating this dependency resolved the issue. A boundary case a reviewer might miss is if the system administrator accidentally uses a different API key for testing than the one used in production. This could lead to a false positive during baseline verification, as the test would pass with the correct key but fail in a real-world scenario.

## 5) Minimal “hello world” run

> **3.1.5 · Jules Reed · Implementation handoff**
>
> Define how to prove the project runs in a minimal way (even if feature-incomplete).
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Set up a new repository on GitHub. This repository will hold the project's code and documentation. It should be private to ensure that sensitive information is protected.

Before starting development, it's crucial to establish a minimal "hello world" run in the environment. This serves as a baseline verification that the project can function correctly. The goal is to create a simple program that outputs a basic message to the console. The output should clearly indicate that the code is running and functioning within the established environment.

To achieve this, you'll need a working development environment with all necessary dependencies installed. This includes things like programming languages, frameworks, libraries, and tools specific to your project. Once you have a functional environment, create a new file named "hello_world.py" (for example) in the repository's root directory.

Inside this file, write a simple Python program that prints the message "Hello, world!" to the console. Save the file and execute it from your terminal within the project directory. The expected outcome is for the program to run successfully and print the message "Hello, world!" on the console.

If the program fails to execute or produces an unexpected output, carefully review the error messages and logs. Ensure that all dependencies are correctly installed and configured. Double-check the code for syntax errors or logical flaws. If you're unable to resolve the issue after thorough debugging, seek assistance from a colleague or consult relevant documentation.

Once the "hello world" program runs successfully, create a pull request on GitHub with a clear description of the changes made. Attach screenshots or logs as evidence of the successful execution. This allows for code review and verification by other team members.

Imagine the "hello_world.py" file contains an incorrect import statement — `import nonexistant_module`. When executed, this will result in an ImportError stating that the module 'nonexistant_module' cannot be found. The console output might display something like — `ImportError — No module named 'nonexistant_module'`. Before recovery, the evidence would be the error message itself and a screenshot of the terminal displaying it.

To recover from this defect, you need to identify the correct module name or library required for the program to function. In this case, there is no 'nonexistant_module', so the import statement should be removed entirely if it's not needed. Alternatively, if a specific module is necessary, its correct name needs to be used in the `import` statement. After correcting the import statement, re-execute the program. The console output should now display "Hello, world!" without any errors.

A reviewer might miss a boundary case where the incorrect module name is replaced with a valid one but still irrelevant to the program's functionality. For example, `import matplotlib` when the program only prints text to the console. While this wouldn't cause an immediate error, it indicates a potential misunderstanding of the project's requirements and could lead to unnecessary dependencies later on.

## 6) Formatting and linting setup

> **3.1.6 · Jules Reed · Implementation handoff**
>
> Ensure format/lint configs exist and define how they are run.
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Create a new directory named `.format` inside the project's root directory. This directory will house all configuration files and scripts related to code formatting and linting.

Before starting, assume your project uses Python as its primary programming language. The goal is to establish consistent code style and identify potential issues early in the development cycle. The inputs for this process are the chosen formatting and linting tools, their respective configuration files, and a clear understanding of the desired coding standards. Prerequisites include access to the project repository and the necessary permissions to modify its contents.

Begin by installing the selected formatting and linting tools using a package manager like `pip`. For example, if you choose Black for formatting and PyLint for linting, the command would be — `pip install black pylint`. Next, create two files within the `.format` directory — `.blackrc` for Black configuration and `pylintrc` for PyLint. These files define specific rules and preferences for code style and potential errors.

A worked example demonstrates this process. Suppose you want to enforce a consistent line length of 80 characters using Black. You would add the following line to your `.blackrc` file — `line-length = 80`. Similarly, in your `pylintrc`, you might set the `disable=all` option to deactivate all default rules and manually enable specific checks for your project's needs.

A plausible failure scenario involves missing configuration files or incorrect settings. If a colleague runs the linting command and receives numerous errors due to undefined rules, it indicates a problem with either the `.blackrc` or `pylintrc` files. The solution is to review these files, ensure they exist, and verify that the configurations align with the desired coding standards.

A colleague can inspect the evidence by examining the contents of the `.format` directory within the project repository. They can review the `.blackrc` and `pylintrc` files for specific settings and rules. Additionally, running the formatting and linting commands and observing the output provides further insight into the effectiveness of the setup.

Imagine a developer implements a new feature but forgets to run the formatting tool before committing their changes. Upon pushing the code, Iris, the independent code reviewer, notices inconsistencies in indentation and line spacing during her review. The linting tool also flags several potential issues due to non-adherence to defined coding standards. For example, a function might be missing docstrings or variable names might not follow the project's naming conventions. This discrepancy highlights a critical defect – inconsistent code formatting and lack of adherence to established style guidelines.

Before recovery, Iris observes that the codebase lacks uniformity in indentation, with some lines using four spaces while others use tabs. Variable names are inconsistently capitalized, and docstrings are absent for several functions. The linting tool reports numerous warnings regarding these inconsistencies, indicating potential readability issues and non-compliance with project standards.

After recovery, the developer runs the Black formatter on their code changes, automatically correcting indentation and line spacing issues. They then manually add docstrings to missing functions and ensure all variable names adhere to the defined naming conventions. The linting tool now reports no errors or warnings, confirming that the code is compliant with established standards. However, a boundary case Iris might miss is the use of comments within the code. While formatting tools typically handle whitespace and syntax, they often don't address comment style consistency. A developer might choose to write comments in different formats (e.g., single-line vs. multi-line), which could lead to inconsistencies that require manual review and correction by the reviewer.

## 7) Test harness setup

> **3.1.7 · Jules Reed · Implementation handoff**
>
> Ensure test runner exists; define default test command and structure.
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the default test command. This command runs all tests in the project. It should be easy to type and remember. The command must work consistently across different operating systems. Example — `./test`

The test runner needs to exist before writing any code. Verify this by attempting to run the defined test command. If it fails, install the necessary dependencies or configure the test runner according to documentation. A failed installation can be fixed by checking system logs for error messages and consulting the test runner's documentation. Missing documentation might require reaching out to the test runner's maintainers.

Structure your tests in a clear and consistent manner. Each test should focus on a single aspect of the codebase. Tests should be organized into logical groups within folders. This makes it easier to locate, understand, and maintain tests over time. A common structure is to group tests by functionality or module.

Consider using a naming convention for your tests that clearly indicates their purpose. For example, `test_login_success` or `test_calculate_area`. This improves readability and searchability. If the test runner supports it, use assertions to clearly state expected outcomes within each test. This makes test results more informative and easier to debug.

Assume a new feature requires testing a function that calculates the area of a rectangle. Create a test file named `test_rectangle_area.py` within a folder called `tests/geometry`. Inside the file, write a test function named `test_calculate_area` which takes two arguments — length and width. The function should assert that the calculated area is equal to the product of length and width.

If a test fails, analyze the error message carefully. It often provides clues about the specific issue. Check your code for logic errors or unexpected inputs. Review the test case itself to ensure it accurately reflects the intended behavior. If the problem persists, consult with colleagues or refer to relevant documentation.

Evidence of successful test harness setup includes a working `test` command that executes all tests without errors. The `tests/geometry` folder should contain a file named `test_rectangle_area.py`. This file should define a test function named `test_calculate_area` with assertions verifying the area calculation for different input values.

Imagine a test suite that verifies a function calculating the factorial of a number. The `test_factorial` function should take an integer as input and assert that the calculated factorial matches the expected value. A developer notices that the tests consistently fail for negative inputs, even though the code handles them gracefully by returning 1. Upon closer inspection, they discover that the test runner is incorrectly interpreting the assertion failure as a bug in the factorial calculation function itself.

The evidence before recovery shows failing tests with cryptic error messages pointing to an issue within the `factorial` function. The logs indicate that assertions are failing for negative inputs, but the code logic correctly returns 1 for these cases. After recovering from this defect by carefully configuring the test runner to ignore assertions for negative inputs, the test suite successfully passes for all valid integer values.

A reviewer might miss a boundary case where the input is zero. While the code handles this case correctly, the test suite should explicitly verify this behavior. A thorough review would include adding a test case specifically for zero input to ensure that the `factorial` function returns 1 as expected in this scenario.

## 8) VERIFICATION_COMMAND persistence (mandatory)

> **3.1.8 · Jules Reed · Implementation handoff**
>
> Persist the exact `VERIFICATION_COMMAND` in the project’s engineering doc so future runs stay consistent.
>
> **automatic** · Record a repeatable verification command for each feature.
>
> Correct the failed condition and repeat verification.

<!-- draft procedure -->

Before writing any code, establish a runnable, verifiable development environment. This ensures everyone works with the same setup. The `VERIFICATION_COMMAND` is a crucial part of this process. It’s a single command that, when executed, verifies the project's current state.

Assume an event planner needs to change a meeting time across different time zones. Their software might use a database to store meeting details and a verification command could check if the updated time is reflected correctly in the database for each relevant timezone. This ensures accuracy and avoids confusion.

The `VERIFICATION_COMMAND` must be explicitly documented within the project's engineering documentation. This document serves as the single source of truth for the command. It's essential that this command remains consistent throughout the project's lifecycle. Any changes to the `VERIFICATION_COMMAND` require a formal review and approval process, ensuring everyone is working with the latest and most accurate version.

To verify the `VERIFICATION_COMMAND`, execute it within your development environment. The expected outcome depends on the specific command but should always reflect the project's current state accurately. For example, if the event planner's software updates a meeting time, the `VERIFICATION_COMMAND` should confirm that the updated time is correctly reflected in the database for each timezone.

If the `VERIFICATION_COMMAND` fails, analyze the error message and investigate the cause. This could involve checking your development environment setup, reviewing recent code changes, or consulting with other team members. If the issue persists, escalate it to the CTO for further guidance.

A colleague can verify the existence and accuracy of the `VERIFICATION_COMMAND` by accessing the project's engineering documentation. They should find a clear, concise definition of the command along with its expected outcome. This ensures transparency and allows for collaborative debugging if issues arise.

Imagine the event planner's software needs to generate unique meeting IDs. The `VERIFICATION_COMMAND` checks if newly generated IDs are distinct from existing ones in the database. Initially, this command was hardcoded within a script but wasn't documented properly. When a developer later refactored the ID generation logic, they forgot to update the `VERIFICATION_COMMAND` in the documentation. This led to discrepancies between the actual ID generation and the verification process.

The defect symptoms were subtle — developers would occasionally generate duplicate IDs without realizing it. The automated testing suite failed intermittently due to this inconsistency. Examining the engineering documentation revealed the outdated `VERIFICATION_COMMAND`. A colleague could see that the command referenced an old logic for ID generation, which was no longer in use. After recovery, the developer updated the `VERIFICATION_COMMAND` in the documentation to reflect the new ID generation logic and ensured its consistency with the actual code.

However, a boundary case a reviewer might miss is if developers start using different `VERIFICATION_COMMAND` variations within their local development environments without updating the central documentation. This can lead to inconsistencies between personal setups and the shared project state, making it difficult to debug issues and maintain a unified codebase.

## 9) RUN_COMMAND persistence

> **3.1.9 · Jules Reed · Implementation handoff**
>
> Persist the exact `RUN_COMMAND` for manual verification.
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Engineers must record the exact `RUN_COMMAND` used to start each development environment. This ensures manual verification of setup consistency across team members. The `RUN_COMMAND` string should include all necessary steps to launch a fully functional, runnable environment.

Before recording the `RUN_COMMAND`, ensure your local development environment meets all prerequisites. This includes installing required software dependencies, configuring system settings, and setting up any necessary hardware components. Verify that each dependency is installed correctly by running its associated test suite or checking its output against expected values.

Once your development environment is fully configured and verified, open a terminal window and execute the sequence of commands required to start it. Carefully record each command as you execute it, preserving the exact order and wording. Tools like `script` can capture terminal output for later review. The recorded `RUN_COMMAND` should be a single string containing all necessary steps.

For example, assume your development environment requires installing Python 3.8, configuring a virtual environment named "myenv", and activating it. The `RUN_COMMAND` might look like this — ```bash
python3.8 -m venv myenv && source myenv/bin/activate ```

If the recorded `RUN_COMMAND` fails to produce a runnable environment, investigate the error messages and logs generated during execution. Double-check your prerequisites, verify the accuracy of each command in the `RUN_COMMAND` string, and ensure that all necessary permissions are granted. If you cannot resolve the issue independently, seek assistance from a colleague or raise a GitHub issue for further investigation.

Record the `RUN_COMMAND` in a dedicated file within your project's repository, clearly labeled as "RUN_COMMAND". This ensures easy access and traceability for future reference. The file should contain only the single string of commands, without any additional comments or explanations.

A colleague reviewing your work can verify the accuracy of your `RUN_COMMAND` by executing it in their own development environment. They should compare the output of their execution against the expected behavior documented in relevant project specifications. Discrepancies between observed and expected behavior indicate potential issues with the recorded `RUN_COMMAND` or the underlying environment setup.

Imagine an engineer named Ben records his `RUN_COMMAND` for setting up a development environment to test a feature where field workers record measurements even when their device loses connectivity. His `RUN_COMMAND` includes installing a specific version of a network simulator, configuring its settings for intermittent connectivity, and launching the application under test. He commits this `RUN_COMMAND` to the repository as instructed. However, Iris, the independent code reviewer, notices that Ben's recorded commands don't include a step to explicitly start the simulator.

When Iris attempts to reproduce Ben's setup using his provided `RUN_COMMAND`, the network simulation doesn't activate, and the application behaves as if it has a constant internet connection. This discrepancy between expected and observed behavior indicates a defect in Ben's recorded `RUN_COMMAND`. Ben realizes he inadvertently omitted the crucial step to start the simulator. He updates his `RUN_COMMAND` file to include the missing command, ensuring that the simulator is explicitly launched before starting the application under test.

After updating the `RUN_COMMAND`, Iris can now successfully reproduce Ben's environment. The application behaves as expected, simulating intermittent connectivity and allowing for proper testing of the feature. This highlights a potential boundary case that reviewers might miss — assuming implicit dependencies or steps based on common knowledge. A thorough review should always verify each command explicitly, regardless of how seemingly obvious it may appear.

## 10) Environment variables documentation

> **3.1.10 · Jules Reed · Implementation handoff**
>
> Define required env vars, defaults, and safe handling.
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

An environment variable is part of the interface between an application and the person running it. Document the name the process actually reads, when it is read, the accepted format, whether an empty value is allowed, what happens if it is absent and how to tell which behavior is in effect. Start with the approved component and runtime profile. Check the code that consumes each setting against the startup instructions and deployment configuration. Do not copy the contents of a real environment into a document or an issue.

Classify each value as public configuration, operational metadata or a secret. An application port is usually ordinary configuration. An internal database location may reveal infrastructure details. A token or connection string with credentials is a secret. For an ordinary port, state a documented default and the valid range. For a secret, specify its purpose, the authorized source, which process can receive it and the procedure for replacing it. Never offer a working secret as a default. Leave example secrets unset and show the error an operator should see when a required setting is missing.

Consider a local event scheduler that optionally exports a calendar. The ordinary listening port defaults to 4500. Calendar export requires an operator-provided credential and is disabled when the credential is absent. A reviewer should be able to start the main application without enabling export. Record the expected local address and the disabled state of the export control. An administrator can test the export path separately against an authorized synthetic service. Neither the configuration example nor a test report needs the value of the credential.

Check the absent, empty, malformed and valid cases independently. For a port, choose an unused valid value and confirm that the listening address changes after restarting. A value outside the supported range should fail with an actionable message. For the optional export credential, verify that the feature stays disabled without it. Supply an invalid synthetic credential in a disposable test environment and check that the failure names the integration without printing the supplied value. Capture the resulting status and exit behavior. Remove temporary values after the test.

If the documentation and application disagree, identify the approved contract before changing either. An undocumented fallback can conceal setup errors or route a request to an unintended service. Stop the affected operation when the destination or identity is unclear. Declare the discrepancy in the private issue, identify the owner of the setting and propose one bounded change. Keep unrelated environment changes out of the repair. Repeat the failed case and verify that the normal startup path still works.

Finish with a small configuration table in the project runbook. Link each setting to the relevant component, startup command, validation check and recovery action. Include a redacted example of a successful start. Ask a reviewer with a fresh environment to follow the instructions without relying on a developer's shell profile. If the reviewer needs an undocumented value, record that gap and repeat the exercise after correction.

## 11) Secrets handling enforcement

> **3.1.11 · Jules Reed · Implementation handoff**
>
> Prevent committing secrets; ensure safe local storage patterns.
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before coding any feature related to secrets, create a private GitHub issue detailing the required secret type and its intended use case. This issue serves as the official record of the necessary secret information. Jules, the engineer responsible for implementing the feature, must initiate this issue. Iris, the independent code reviewer, will then review and approve the proposed secret before proceeding.

The purpose of this step is to ensure that all secrets are explicitly documented and reviewed, preventing accidental inclusion or misuse. To verify compliance, inspect the private GitHub issue for a clear description of the required secret type, its intended use case, and Iris's approval. If evidence of this process is missing, halt work and escalate the issue to the CTO for resolution.

Once the secret is approved in the GitHub issue, Jules must implement a secure mechanism for storing the secret locally during development. This mechanism should prevent direct exposure of the secret within the codebase or any publicly accessible files. Jules will choose from approved methods outlined in the engineering handbook and document their choice in the issue.

A valid implementation example involves using environment variables to store sensitive information. Jules would set an environment variable named "API_KEY" with the actual API key value before running the development environment. This approach isolates the secret from the codebase, making it harder for unauthorized access. To verify this, check the local environment file for the defined variable and ensure its value is not directly exposed in any source code files.

A potential failure scenario occurs when Jules accidentally commits the secret to the repository due to a misconfigured workflow or oversight. This exposes the sensitive information publicly, compromising security. In such a case, immediately identify and remove the commit containing the secret from the repository. Notify Iris and the CTO about the incident for further investigation and mitigation measures.

To verify successful recovery, examine the commit history on GitHub. Ensure that the problematic commit has been removed and all subsequent commits are free of sensitive information. Additionally, review the private GitHub issue for any updates or actions taken to address the security breach.

Imagine Jules is developing a feature for the catalog editor that allows importing product lists from external sources. This feature requires an API key to authenticate with the external service. During development, Jules accidentally commits the API key directly into the source code within a function responsible for making API requests. A colleague notices this during a routine code review and flags it as a security vulnerability.

The symptom of this defect is the direct exposure of the API key in the source code, which can be easily accessed by anyone with access to the repository. Before recovery, evidence of this vulnerability includes the commit history on GitHub showing the commit containing the exposed API key, and the source code file itself displaying the API key within the function responsible for making API requests. After recovery, Jules would need to amend the commit, removing the API key from the source code, and replace it with a secure method of storing and accessing the secret, such as environment variables.

A boundary case the reviewer might miss is if Jules utilizes a placeholder variable within the code that resembles a real API key but doesn't actually contain sensitive information. While this approach appears safe, it could still lead to confusion during deployment or future development if developers mistakenly assume the placeholder represents a genuine API key and populate it with actual credentials. To mitigate this risk, the reviewer should verify that all variables used for sensitive information are properly masked or replaced with secure placeholders during code reviews and deployments.

## 12) Local dev scripts

> **3.1.12 · Jules Reed · Implementation handoff**
>
> Define stable scripts (`dev`, `test`, `lint`, `build`) and their semantics.
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before writing code, set up your local development environment using the provided scripts. These scripts simplify common tasks and ensure consistency across developer machines. They act like pre-portioned ingredients for a recipe, allowing you to reliably reproduce the project's state. Each script has a specific purpose and should be executed in order.

The `dev` script starts a local server instance, enabling you to view and interact with your application in real time. It also sets up necessary dependencies and configurations. To verify its success, open your web browser and navigate to the specified URL. You should see the application's welcome page or landing screen. If not, check the console output for error messages that might indicate a problem with dependency installation or server startup.

The `test` script executes automated tests against your codebase. These tests ensure that your changes haven't introduced any regressions and maintain the overall quality of the project. To run the tests, simply execute the `test` script in your terminal. The output will display the results of each test, indicating whether they passed or failed. If a test fails, review its details and identify the source of the issue.

The `lint` script analyzes your code for potential style violations and best practice deviations. It helps maintain code consistency and readability across the entire project. Running the `lint` script will generate a report highlighting any issues found in your code. Address these issues by modifying your code to comply with the established style guidelines.

The `build` script compiles your application into a production-ready format. This typically involves minifying code, optimizing assets, and generating necessary build artifacts. To use the `build` script, execute it in your terminal. The output will indicate the location of the generated build files. These files can then be deployed to a staging or production environment.

For example, if you're working on a feature that involves updating a user profile page, you would first run the `dev` script to start the local server. Then, make the necessary changes to your code and run the `test` script to ensure your changes haven't broken existing functionality. After making sure everything works as expected, run the `lint` script to check for style violations and finally, the `build` script to generate the production-ready build files.

Imagine you're tasked with adding a new feature to display user badges on their profile page. You run `dev` to start your local server, then modify the relevant HTML template and JavaScript code to render the badges dynamically. After making these changes, you execute `test`. The tests fail, reporting an error in the badge rendering logic. You examine the test output and find that the script is expecting a specific CSS class to be present on the badge elements, but it's missing.

Inspecting your code changes, you realize that you inadvertently removed the necessary CSS class during your refactoring. You add the missing class back into your stylesheet and rerun `test`. This time, the tests pass successfully, confirming that your fix resolved the issue. The `test` output now displays all tests as green, indicating a successful run. Additionally, you can manually inspect your local server to see the badges correctly displayed on the user profiles.

However, a reviewer might miss a boundary case — what happens if the user has no badges? The test suite should include a scenario where a user profile has no badges to ensure that the code gracefully handles this edge case and doesn't display any unexpected errors or content. Adding this test case would provide more comprehensive coverage and prevent potential issues in production.

## 13) Repo structure conventions

> **3.1.13 · Jules Reed · Implementation handoff**
>
> Define where code lives, where tests live, and where docs live.
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Every new feature starts with a runnable development environment. This means code, tests, and documentation must be set up correctly before any implementation begins. The project uses a specific repository structure to ensure everyone works consistently.

This guide explains where different elements live within the repository. The goal is clear — each developer should have a consistent starting point for their work. To achieve this, we define clear conventions for file placement and naming.

First, understand the inputs. A new feature request is submitted as a GitHub issue. This issue includes a detailed description of the desired functionality. The next step is to create a new branch in the main repository. This branch will hold all the code changes for the new feature.

The core action involves creating three folders within your new branch — `src`, `tests`, and `docs`. `src` contains all the source code for the feature. The `tests` folder holds unit tests that verify the functionality of each code change. Finally, the `docs` folder houses documentation explaining how to use the new feature.

Consider a hypothetical example — implementing a high contrast view option on a shared tablet application. Within your new branch, you'd create a file named `high_contrast_view.py` inside the `src` folder. This file would contain the code for applying the high contrast theme. Within the `tests` folder, you'd create a file called `test_high_contrast_view.py`. This file would contain unit tests that verify the functionality of the `high_contrast_view.py` file.

A potential failure occurs if the `high_contrast_view.py` file is missing or incomplete. To recover, double-check the feature request to ensure all requirements are met. If needed, consult with the CTO for clarification. The evidence a colleague can inspect includes

* The GitHub issue describing the new feature request.
* Your branch containing the code changes.

Each file should be clearly named and placed within its designated folder. This structure ensures consistency and makes it easier to navigate and understand the project's codebase.

Imagine a new feature request for an "undo" function within our shared tablet application. A developer creates a branch named `feature/undo` and follows the established conventions. They create a file called `undo_manager.py` inside the `src` folder, containing the logic for implementing the undo functionality. Within the `tests` folder, they add a file named `test_undo_manager.py`, which includes unit tests to verify the undo functionality works correctly. Finally, they add a new section to the existing documentation within the `docs` folder, explaining how users can utilize the new "undo" feature.

However, during code review, Iris notices that the developer has placed a file named `undo_history.txt` inside the `src` folder. This file is intended to store the history of user actions for undo functionality. While this file technically adheres to the convention of being within the `src` folder, it's not typical for such data-related files to reside there. Iris raises a concern about this placement during the review process, suggesting that the file might be better suited within a dedicated "data" subfolder under `src`.

The developer agrees with Iris's suggestion and relocates `undo_history.txt` to a new folder named `data` within `src`. This change ensures consistency in file organization and makes it easier for other developers to understand the purpose of different files. Before the recovery, the evidence showed an `undo_history.txt` file directly within the `src` folder. After recovery, the evidence shows `undo_history.txt` placed inside a new `data` subfolder under `src`. A boundary case the reviewer might miss is if the developer creates a separate `tests/data` folder to store test-specific data files related to the undo functionality. This could lead to confusion about where different types of data files belong within the repository.

## 14) Dependency pinning policy

> **3.1.14 · Jules Reed · Implementation handoff**
>
> Define lockfile expectations and when dependency updates are allowed.
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Every new feature starts with a runnable, verifiable development environment. This ensures everyone works on the same codebase and avoids unexpected errors during implementation. To achieve this, we establish a dependency pinning policy that dictates how dependencies are managed within our project.

Before making any changes to dependencies, engineers must understand the existing lockfile structure. The lockfile defines the exact versions of all external libraries used in the project. This ensures consistency across different developer machines and prevents accidental version conflicts. Engineers can verify this by examining the `package-lock.json` file within the project repository. It lists every dependency and its specific version, ensuring a clear understanding of the current state.

The process begins with identifying the required dependencies for the new feature. This might involve researching libraries that offer specific functionalities or reviewing existing code to understand what dependencies are already in use. Once identified, engineers propose these dependencies through a GitHub issue, outlining their purpose and justification.

For example, if a new feature requires image processing capabilities, an engineer might propose adding the `sharp` library. They would create a GitHub issue explaining the need for this library, its intended usage within the feature, and any relevant documentation or examples. This proposal is then reviewed by Iris, who assesses the necessity of the dependency and its compatibility with existing project structures.

A failed verification could occur if the proposed dependency conflicts with existing code or introduces security vulnerabilities. In such cases, Iris would engage in a discussion with Jules, the proposing engineer, to identify alternative solutions or address the identified issues. This might involve finding compatible libraries, modifying existing code to accommodate the new dependency, or exploring workarounds that avoid the conflict altogether.

All discussions, decisions, and proposed changes related to dependencies are documented within private GitHub issues and reviewed pull requests. This ensures transparency and traceability throughout the process. A colleague reviewing this workflow can inspect these issues and pull requests to understand the rationale behind specific dependency choices, any potential conflicts addressed, and the final approved lockfile version.

Consider a scenario where Jules proposes adding the `faker` library to generate sample data for testing purposes. Jules creates a GitHub issue outlining the need for realistic test data and how `faker` will address this. The issue includes links to relevant documentation and examples demonstrating `faker`'s capabilities. Iris reviews the proposal, approves it, and updates the `package-lock.json` file to include the `faker` dependency with its specific version.

However, during subsequent development, a team member reports that the application is consistently generating incorrect timestamps using `faker`. Upon investigation, they discover that the `faker` library's internal clock was not synchronized correctly, leading to inaccurate timestamp generation despite the correct dependency version being installed. This highlights the potential issue of subtle bugs within dependencies even when pinned to specific versions.

Before recovery, the `package-lock.json` file would show the `faker` dependency with its approved version. Examining the application's logs might reveal timestamps consistently off by a certain amount. After resolving the issue, Jules updates the `faker` library to a newer version that addresses the synchronization bug. This new version is then reflected in the `package-lock.json` file. A colleague reviewing this change could miss the boundary case where a seemingly unrelated dependency update inadvertently triggers compatibility issues with another library. This emphasizes the importance of thorough testing and continuous monitoring even after successful dependency updates.

## 15) Optional containerization

> **3.1.15 · Jules Reed · Implementation handoff**
>
> Define whether Docker/devcontainers are used and why.
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Set up a new repository following the established project template. This template includes basic files and structure to ensure consistency across all projects.

Before starting development on any feature, establish a runnable, verifiable development environment. This ensures that every team member works with identical conditions, preventing unexpected errors caused by differing configurations or dependencies.

Consider containerization using Docker or devcontainers for your project. Containerization offers several benefits — consistent environments, easier dependency management, and improved collaboration. It encapsulates all project dependencies within a self-contained unit, guaranteeing reproducibility across various machines and operating systems.

To decide if containerization is suitable, weigh the project's complexity and potential for environment inconsistencies. A complex project with numerous dependencies might benefit significantly from containerization. Conversely, a simple project with minimal dependencies might not require it. The CTO makes the final decision based on input from engineers like Jules and independent code reviewers like Iris.

For instance, imagine a research team archiving a collection of digital artifacts. Later, they need to restore one specific item for analysis. If they used containerization during the initial archiving process, restoring that item becomes straightforward — simply spin up the container with the archived environment. This ensures the restored artifact is analyzed within the exact same conditions as when it was originally archived.

Should evidence of a previous decision regarding containerization be missing from the repository's issue tracker and pull requests? Consult with Jules and Iris to reconstruct the rationale behind the choice. If the original decision remains unclear, escalate the matter to the CTO for guidance. Remember, all project decisions, documentation, code reviews, tests, and evidence are meticulously tracked within private GitHub issues and reviewed pull requests.

Consider a scenario where a developer named Ben implements a new feature for a web application that interacts with a database. He sets up his development environment locally, installs the necessary dependencies, and begins coding. After completing the feature, he runs tests and everything appears to work fine on his machine. However, when another developer named Sarah tries to build and run the code, she encounters an error — "Database connection failed."

Upon investigation, Sarah discovers that Ben's local environment uses a specific version of a database driver that is not compatible with the version used in the shared development environment. This discrepancy highlights the potential pitfalls of relying solely on local environments for development. The evidence before recovery shows a broken build and an error message indicating a database connection failure. There are no containerization instructions or Dockerfiles present in the repository. Sarah's initial investigation reveals that Ben's local setup differs from the shared environment, specifically regarding the database driver version.

After discussing the issue with Jules and Iris, they decide to implement Docker containers for this project. A new Dockerfile is created, defining the required dependencies and ensuring a consistent development environment across all developers. Sarah rebuilds the project within the containerized environment and successfully connects to the database. The evidence after recovery now includes a Dockerfile, instructions on how to build and run the containerized environment, and successful integration tests within the containerized setup. A boundary case the reviewer might miss is that Ben's local machine might have additional configuration files or environment variables that are not reflected in the repository. This could lead to inconsistencies even when using containers if those configurations are not explicitly managed within the Dockerfile.

## 16) Editor configuration (optional)

> **3.1.16 · Jules Reed · Implementation handoff**
>
> Define `.vscode` or equivalent configs, keeping them minimal.
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Create a `.vscode` folder in the root of your project directory. This folder will hold configuration files specific to your chosen code editor (VS Code in this case). Keep these configurations minimal and focused on improving the development experience.

The primary purpose of `.vscode` configurations is to streamline development workflows. For instance, you can define language-specific settings, auto-completion suggestions, formatting rules, and debugging configurations within this folder. These settings ensure consistency across team members' setups and promote efficient code writing.

When configuring your editor, start with a basic `settings.json` file inside the `.vscode` folder. This file allows you to customize various aspects of the editor's behavior. For example, you could adjust font size, theme preferences, or enable specific extensions relevant to your project.

Consider a hypothetical scenario where a developer is working on a mobile-first conference app. They might add settings in `settings.json` to enhance code readability for responsive web design. This could include configuring syntax highlighting for CSS frameworks like Bootstrap and setting indentation rules that align with the project's style guide. The expected outcome is a more organized and visually appealing development environment tailored to the specific needs of the project.

If, during setup, you encounter an error message indicating that a required extension is missing or a configuration file is invalid, carefully review your `settings.json` file for any typos or syntax errors. Ensure that the extensions you are referencing are actually installed and compatible with your editor version. If the issue persists, consult the documentation for your chosen code editor and the specific extensions you are using.

A colleague reviewing your `.vscode` configuration can verify its correctness by inspecting the `settings.json` file directly. They can check for valid syntax, appropriate settings values, and ensure that the configurations align with the project's requirements. If any inconsistencies or potential issues are identified, they can provide feedback and guidance to improve the configuration.

Imagine a developer configuring their editor for a project involving JavaScript and TypeScript. They add the following snippet to their `settings.json` file — `"editor.formatOnSave" — true`. This setting instructs the editor to automatically format the code whenever a file is saved, ensuring consistent indentation and spacing. However, they forget to include the necessary TypeScript configuration within the `.vscode` folder.

When the developer attempts to save a TypeScript file, the automatic formatting fails, resulting in syntax errors and an inconsistent code structure. The evidence before recovery shows an unsaved TypeScript file with incorrect indentation and misplaced semicolons. Upon inspecting the `.vscode` folder, the reviewer discovers the missing `tsconfig.json` file, which defines the TypeScript compiler settings. After adding this configuration file, the automatic formatting works correctly, producing a well-structured and syntactically valid TypeScript file.

A boundary case the reviewer might miss is if the developer has configured multiple language-specific extensions for different programming languages within the project. The reviewer should ensure that each extension's configuration files are present and compatible with the settings defined in `settings.json`. For instance, a developer working on a project with both JavaScript and Python might have separate configurations for each language. If the reviewer only focuses on TypeScript, they might overlook potential conflicts or misconfigurations related to other programming languages used in the project.

## 17) CI parity goal

> **3.1.17 · Jules Reed · Implementation handoff**
>
> Define how local commands map to CI commands to avoid “works on my machine”.
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before starting any new feature, engineers must establish a runnable and verifiable development environment that mirrors the Continuous Integration (CI) setup. This ensures code works consistently across both local machines and the CI pipeline, preventing "works on my machine" issues.

To achieve this, all local commands used for development should have a direct equivalent in the CI environment. This mapping between local and CI commands is crucial for maintaining parity. For example, if a developer uses `npm install` locally to install project dependencies, the CI pipeline must also execute `npm install`. This ensures that both environments are using the same versions of packages and libraries.

Documenting these command mappings in a clear and concise manner is essential. A good practice is to create a dedicated file within the project repository, such as `.ci-mapping.md`, which lists each local command and its corresponding CI counterpart. This file serves as a reference guide for developers and reviewers, ensuring everyone understands how development workflows translate to the CI environment.

Consider a scenario where a developer needs to run unit tests locally. They would execute `npm run test` on their machine. To achieve parity with the CI pipeline, this command should be mirrored in the CI configuration. The `.ci-mapping.md` file would document this mapping — `local — npm run test. CI — npm run test`. This ensures that running tests locally produces the same results as executing them within the CI environment.

If evidence of this mapping is missing, it indicates a potential inconsistency between local and CI environments. In such cases, consult with experienced engineers or review existing documentation to identify the correct CI equivalent for the local command. If uncertainty persists, raise an issue in the project's issue tracker to seek clarification from the team. This collaborative approach ensures that everyone adheres to established practices and maintains consistent development workflows.

Remember, maintaining CI parity is crucial for preventing integration issues, ensuring code quality, and fostering a reliable development environment. By adhering to these guidelines and actively documenting command mappings, engineers can contribute to a smoother and more efficient development process.

Imagine a developer implements a new feature that involves deploying a microservice to a staging environment. Locally, they execute `./deploy-staging` to trigger this deployment. However, during CI testing, the deployment fails silently. The CI logs show no errors, but the microservice remains undeployed in staging. This discrepancy indicates a potential issue with the mapping between local and CI commands.

Upon investigation, it's discovered that the `./deploy-staging` script relies on an environment variable named `STAGING_URL` which is set differently locally compared to the CI environment. The developer had assumed this variable would be automatically configured in both environments, leading to a silent failure during CI. To recover, they update their `.ci-mapping.md` file to explicitly document that `./deploy-staging` requires the `STAGING_URL` variable to be set with its corresponding CI value. They also ensure that the CI configuration properly sets this environment variable before executing the deployment command.

A reviewer might miss a boundary case where the script checks for multiple staging environments based on different flags. If these flags aren't consistently handled in both local and CI setups, it could lead to unexpected behavior. For example, a flag like `--environment=staging-prod` might be used locally but not recognized by the CI environment. This highlights the need for thorough review of all command parameters and their handling across both environments to ensure complete parity.

## 18) Failure triage playbook

> **3.1.18 · Jules Reed · Implementation handoff**
>
> Define how to triage install/build failures deterministically.
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When a developer encounters an install or build failure during the repo bootstrap process, they must follow this playbook to determine the root cause and resolve it.

The inputs for this process are the error messages displayed during the installation or build process. Prerequisites include access to the project's repository, documentation, and communication channels with the development team. Developers should also have a basic understanding of the project's technology stack and build system.

First, developers must carefully analyze the error messages for keywords, codes, or specific file names that might indicate the source of the problem. Next, they should consult the project's documentation and online resources to identify potential solutions or known issues related to the reported errors. If the documentation does not provide a clear solution, developers can reach out to the development team through designated communication channels for assistance.

Consider this example — A developer encounters an error message stating "Could not find module 'numpy' during installation." Analyzing this message reveals that the issue lies in missing dependency 'numpy'. Consulting the project's documentation confirms that 'numpy' is a required dependency. The developer can then install 'numpy' using the appropriate package manager for their operating system.

A plausible failure scenario involves a corrupted build file that leads to a failed compilation step. Upon encountering this, developers should first verify the integrity of the build file by comparing it with a known good version from the repository. If the build file is corrupted, they can download a fresh copy from the repository and re-attempt the build process.

Evidence for each step in this playbook can be tracked through private GitHub issues and pull requests. Developers should document their analysis, attempted solutions, and final resolution within these platforms. This allows for transparency, review by colleagues like Iris, and informed decision-making by the CTO when necessary.

A developer reports an "ImportError — cannot import name 'my_function'" during the bootstrap process. Examining the repository's `requirements.txt` file reveals that the required package containing `my_function` is listed. The developer confirms they have executed the installation command specified in the documentation but still encounters the error. Reviewing the build logs, they notice a timestamped entry indicating "Failed to resolve dependency 'package_a' for target 'package_b'". This suggests an issue with the package manager resolving dependencies correctly.

Further investigation reveals that `package_b` relies on a specific version of `package_a`, and the developer's system might have an outdated or conflicting version installed. The developer uses the package manager to explicitly install the required version of `package_a`. After this step, they re-run the installation command for the project, which now successfully resolves all dependencies and imports `my_function` without errors. The build logs now show successful dependency resolution for both `package_a` and `package_b`, confirming a successful recovery.

A reviewer might miss the boundary case where the issue stems from an incorrect dependency specification within the project's own codebase rather than a package manager problem. For instance, if the project's code directly references a function or module within `package_b` using an outdated or nonexistent name, it could lead to the same "ImportError" despite all dependencies being correctly installed. This requires careful review of both the build logs and the project's source code for potential mismatches between expected and actual dependencies.

## 19) Bootstrap exit checklist

> **3.1.19 · Jules Reed · Implementation handoff**
>
> Define what must be true to start feature work (tests run, commands persisted).
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Before starting work on a new feature, engineers must ensure the development environment is properly set up and verified. This process is called "bootstrap" and ensures everyone works with a consistent and reliable base. Once bootstrap is complete, developers can confidently begin implementing features.

The Bootstrap exit checklist defines the minimum requirements for moving from setup to feature development. It acts as a gatekeeper, preventing work on incomplete or inconsistent environments. Each item on the checklist must be demonstrably true before proceeding. The CTO ultimately decides if a project meets these criteria, but engineers and reviewers collaborate closely throughout the process.

The checklist includes verifying that all necessary dependencies are installed and functioning correctly. This involves running specific commands to check for errors and confirming expected outputs. For example, installing the event planner application's dependencies might require running `pip install -r requirements.txt` followed by a test command like `python manage.py test`. Successful completion of these commands indicates that the environment is ready.

Consider this scenario — an engineer needs to implement a feature allowing users to reschedule meetings across different time zones. After setting up their development environment, they run the dependency installation and testing commands. The output confirms successful installation and passing tests. This satisfies the "dependencies installed and working" checklist item.

However, imagine the `python manage.py test` command fails due to a missing database configuration file. This represents a failure scenario. The engineer would need to identify the missing file, create it with the correct settings, and re-run the tests. If the issue persists after multiple attempts, they should raise a GitHub issue for further assistance from the team.

Store bootstrap evidence in the authorized private project repository. Attach the checks and a short, redacted diagnostic summary to the pull request. Remove host names, raw logs and personal data. This transparency allows reviewers to verify each step and ensure that the development environment meets the required standards before feature implementation begins.

Let's say an engineer is tasked with implementing a feature that allows users to upload event files in various formats like PDF or DOCX. During bootstrap, they install the necessary libraries for file handling and validation using `pip install Pillow PyPDF2` followed by running unit tests like `python manage.py test file_handling`. However, the tests fail with an error message — "ImportError — No module named 'PyPDF2'". This indicates that despite installing the library, it's not being recognized by Python.

The engineer checks their virtual environment activation and confirms they are working within the correct environment. They then inspect the `requirements.txt` file to ensure PyPDF2 is listed correctly. A second attempt at running `pip install -r requirements.txt` yields the same error. The engineer raises a GitHub issue describing the symptoms, including the error message and steps taken so far. The CTO reviews the issue and suggests checking the system's Python path configuration. After verifying that PyPDF2 is indeed installed in the correct location, the engineer updates their code to explicitly specify the module path using `import PyPDF2 from /path/to/PyPDF2`. Re-running the tests now succeeds, confirming a successful resolution.

A reviewer might miss the boundary case where the issue stems not from installation failure but from an outdated version of PyPDF2. While the initial `pip install` command successfully installs the library, the installed version might be incompatible with the project's dependencies or have known bugs. This requires checking the installed version using `pip show PyPDF2`, comparing it to the required version specified in `requirements.txt`, and upgrading if necessary.

## 20) Bootstrap artifacts list

> **3.1.20 · Jules Reed · Implementation handoff**
>
> List which files are created/updated in bootstrap and their ownership.
>
> **human review** · Reproduce setup from the recorded baseline and inspect the environment receipt.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Create a new private GitHub issue titled "Bootstrap Artifacts List - [Project Name]". This issue will document the required files and their ownership during the bootstrap process.

The bootstrap process establishes a runnable, verifiable development environment before feature implementation begins. A clear definition of bootstrap artifacts ensures consistency and reproducibility across developer setups. This list details each file created or updated during bootstrap, its intended purpose, and the responsible party for its creation.

Before creating the Bootstrap Artifacts List, ensure you have access to the project's GitHub repository and understand the basic structure of the project directory. Familiarize yourself with the existing codebase and identify any pre-existing files that need to be modified or created during bootstrap. The list should be comprehensive and include all essential files required for a functional development environment.

Each entry in the Bootstrap Artifacts List should clearly state the file name, its intended purpose, the responsible party (engineer or independent code reviewer), and the expected ownership (e.g., Jules, engineer). For example — "config/database.yml - Defines database connection parameters - Jules - Engineer". This ensures clarity and accountability throughout the process.

Consider a hypothetical scenario where a field worker records a measurement when the device loses connectivity. The bootstrap process might require creating new files for logging, data storage, or handling network disconnections. For instance, a "logs/device_connection.log" file could be created by Jules, the engineer, to record connection events. This file would be owned by the engineering team and used for debugging and monitoring purposes.

If evidence is missing for a specific file entry, such as the ownership or purpose, consult with the responsible party (Jules in this case) or initiate a discussion within the private GitHub issue. If consensus cannot be reached, escalate the issue to the CTO for formal decision-making. The CTO's decision should be documented within the GitHub issue for transparency and future reference.

Imagine a scenario where the "tests/unit/connection_manager.rb" file is missing from the Bootstrap Artifacts List. This file contains unit tests for the connection manager module, crucial for verifying the functionality of handling network disconnections. During development, Iris, the independent code reviewer, notices that tests are failing due to an unhandled exception in the connection manager. Upon investigation, she discovers the missing "tests/unit/connection_manager.rb" file and realizes that without these tests, developers cannot confidently implement features related to device connectivity.

Before recovery, Iris would observe failed unit tests for the connection manager module, indicating a lack of test coverage for this critical functionality. The evidence before recovery would be the absence of "tests/unit/connection_manager.rb" in the project's directory structure and failing unit test reports. Iris could raise this issue in the private GitHub issue dedicated to the Bootstrap Artifacts List, clearly stating the missing file, its purpose (testing the connection manager module), and the potential impact on development. She would also suggest adding this file to the list, assigning ownership to Jules, the engineer responsible for the connection manager module.

After recovery, the "tests/unit/connection_manager.rb" file would be added to the Bootstrap Artifacts List with appropriate details regarding its purpose, ownership, and expected content. The unit tests would then pass successfully, ensuring that developers can confidently implement features related to device connectivity. A boundary case the reviewer might miss is a scenario where "tests/unit/connection_manager.rb" exists but contains incomplete or outdated test cases. This could lead to false confidence in the functionality of the connection manager module and result in undetected issues during development.

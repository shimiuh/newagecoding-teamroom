# Phase 2.2 — Stack & Toolchain

Teamroom working edition · Draft for independent review

Select the implementation stack and define the deterministic commands used to build/test/run.

Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.

Responsible agent · Theo Park · Systems architect

## 1) Platform selection rules

> **2.2.1 · Theo Park · Architecture proposal**
>
> Define how the target platform is selected when unspecified (web/api/cli/desktop/mobile).
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When starting a new project, determine the target platform. This step is crucial as it dictates the technology stack and development tools used. If no platform is specified in the initial project brief, follow these rules to select the appropriate one.

The first rule prioritizes user experience. Consider where users will interact with the software. Is it a web application accessed through a browser? An API providing data to other applications? A command-line interface for developers or system administrators? Or perhaps a desktop application installed on individual computers?

Next, evaluate the project's technical requirements. Does the project need access to specific hardware resources like sensors or GPUs? Does it require real-time performance or low latency? These factors can influence the choice of platform and programming languages. For example, a mobile application might necessitate native development using platform-specific frameworks.

Once you have considered user experience and technical requirements, consult with the architect (Theo) to discuss your findings and reach a consensus on the target platform. Document your reasoning in a private GitHub issue, clearly stating the chosen platform and justification for the selection. This ensures transparency and allows for review by other team members.

Let's consider a hypothetical example. Imagine a project aiming to create a tool that analyzes large datasets. User experience suggests a web-based interface for accessibility. Technical requirements indicate a need for efficient data processing and potential integration with existing cloud services. Based on these factors, the chosen platform would likely be a web application built using frameworks like React or Vue.js.

However, if evidence is missing or conflicting, proceed cautiously. For instance, if user feedback suggests both web and mobile access are desired but technical resources are limited, propose alternative solutions in your GitHub issue. This could involve prioritizing one platform initially and exploring the feasibility of adding support for the other later.

The architect (Theo) will review your proposed platform selection and documentation. They may provide further guidance or request additional information to ensure the chosen platform aligns with the project's overall goals and constraints. All decisions regarding platform selection are ultimately subject to approval by the CTO.

Consider a project aiming to develop an internal tool for managing employee leave requests. Initially, the brief mentions only the need for a system accessible within the company's intranet. However, during platform selection, a developer proposes a mobile application alongside the web interface based on user feedback suggesting convenience for checking and submitting requests on-the-go. This proposal raises concerns about development resources and potential security vulnerabilities associated with accessing sensitive employee data via mobile devices.

The developer documents their reasoning in a GitHub issue, outlining the benefits of a mobile app for user experience and referencing internal surveys indicating strong interest from employees. They also propose implementing robust security measures like multi-factor authentication and data encryption to mitigate potential risks. The architect (Theo) reviews this proposal and requests additional evidence regarding the feasibility of developing and maintaining a secure mobile application within the existing project budget and timeline. The developer provides a detailed cost analysis comparing web and mobile development, highlighting potential savings through utilizing cross-platform frameworks and leveraging existing backend infrastructure. They also outline a comprehensive security plan addressing vulnerability assessments, penetration testing, and ongoing monitoring.

After reviewing this evidence, Theo approves the platform selection, including both a web interface and a mobile application. This decision reflects a balance between user experience, technical feasibility, and security considerations. However, a reviewer might miss the boundary case where employee data privacy regulations require stricter controls for mobile access, necessitating further investigation and potentially altering the scope of the project.

## 2) Language selection rules

> **2.2.2 · Theo Park · Architecture proposal**
>
> Define how the language is chosen based on platform and repo constraints.
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Choose the programming language based on platform requirements and repository constraints. This decision directly impacts development speed, maintainability, and resource utilization. The chosen language must be compatible with the target operating system(s) and supported by readily available libraries relevant to the project's functionality.

Consider existing codebases within the repository. If a project heavily relies on a specific language for its core functionalities, new additions should ideally adhere to that language for seamless integration and reduced complexity. This promotes code reusability and minimizes potential conflicts during development and maintenance.

If no clear preference exists, prioritize languages known for their performance, scalability, and suitability for the project's intended purpose. For instance, a high-performance application might benefit from languages like C++ or Go, while a web application could leverage Python or JavaScript. Thoroughly research language features, community support, and existing frameworks to make an informed decision.

Let's say our event planner needs to handle user scheduling across different time zones. The platform is a web application accessible globally. A good choice would be Python due to its extensive libraries for date/time manipulation (like `datetime`) and web development (like Django or Flask). Python's readability and large community also contribute to faster development and easier troubleshooting.

A potential failure scenario arises if the chosen language lacks essential libraries for time zone calculations or web API interactions. In this case, evaluate alternative languages that offer better support in these areas. Conduct thorough research on available libraries and frameworks before making a final decision.

Document the rationale behind the language selection in a private GitHub issue linked to the initial project brief. Clearly state the platform requirements, repository constraints, and technical considerations influencing the choice. This documentation serves as evidence for future developers and stakeholders, ensuring transparency and maintainability throughout the project lifecycle.

Imagine a new feature request for our event planner — real-time chat between attendees during meetings. The platform remains web-based, but now requires low latency communication for seamless interaction. Initially, Python was chosen due to its existing libraries for handling user sessions and basic messaging. However, upon investigating real-time chat solutions, we discover that Python's performance falls short compared to languages like Go or Node.js, which are specifically designed for high-concurrency applications.

The symptoms of this defect manifest as laggy chat responses, delayed message delivery, and overall sluggishness during group interactions. Evidence before the recovery includes performance benchmarks comparing Python with Go in a simulated chat environment, clearly demonstrating Go's superior handling of concurrent connections. After switching to Go, we observe significantly improved response times, smoother messaging flow, and reduced latency across all platforms.

A reviewer might miss the boundary case where the real-time chat feature is only used by a small number of attendees. In this scenario, Python's performance limitations might not be as noticeable, leading to an oversight in recognizing the need for a language change. It's crucial to consider worst-case scenarios and future scalability needs when making language selection decisions, even if initial requirements appear less demanding.

## 3) Framework selection rules

> **2.2.3 · Theo Park · Architecture proposal**
>
> Define how frameworks/libraries are selected (stability, ecosystem, simplicity).
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Select a framework based on the project's needs. Consider stability, ecosystem size, and simplicity of use. Stability means the framework is unlikely to change drastically, breaking existing code. A large ecosystem indicates many libraries and tools are available, simplifying development. Simplicity refers to ease of learning and using the framework.

Before choosing a framework, gather information about the project's requirements. Define the core functionalities needed, such as data processing, user interface design, or network communication. Analyze potential frameworks based on their strengths and weaknesses in fulfilling these requirements. For example, if the project heavily relies on machine learning algorithms, a framework with strong support for deep learning libraries would be preferable.

To evaluate stability, check the framework's release history and community activity. Frequent releases with bug fixes and improvements indicate active development and maintenance. A vibrant online community with forums, documentation, and tutorials suggests a healthy ecosystem. For simplicity, review the framework's documentation and tutorials. Clear and concise explanations, along with readily available examples, suggest ease of use.

Assume a project needs to build a mobile application for data collection. The app requires features like GPS tracking, real-time data synchronization, and offline storage. A suitable framework could be Flutter, known for its cross-platform compatibility, active community, and comprehensive documentation. Its widget-based architecture simplifies UI development, while the Dart programming language offers good performance and scalability.

If evidence about a framework's stability or ecosystem is missing, consult with experienced developers or explore alternative options. If no suitable alternatives exist, consider conducting a proof-of-concept using the chosen framework to assess its viability. This involves building a small prototype to test its functionality and gather feedback before committing to full-scale development.

Document your framework selection rationale in a private GitHub issue. Clearly state the project requirements, evaluated frameworks, and the chosen framework with justification. Include links to relevant documentation, community forums, and any other supporting evidence. This allows for transparency and facilitates peer review by other team members.

Consider a project building a web application for managing customer orders. The application needs to handle user authentication, process payments securely, and generate invoices. Initially, the team explored using Django, a popular Python framework known for its robust features and large community. However, upon further investigation, they discovered that Django's extensive features might lead to unnecessary complexity for this specific project, potentially slowing down development and increasing maintenance overhead.

The team then investigated Flask, a lightweight Python framework focused on simplicity and flexibility. They found Flask's documentation clear and concise, its tutorials easy to follow, and its community active enough to provide support when needed. Flask's modular design allows for incorporating only the required functionalities, minimizing bloat and simplifying development. This aligns well with the project's need for a streamlined solution focused on core order management features.

After reviewing Flask's capabilities and comparing them against Django's, the team decided to proceed with Flask. They documented their decision in a GitHub issue, outlining the project requirements, the rationale behind choosing Flask over Django, and links to relevant documentation and community resources. A reviewer might miss the potential for Flask's simplicity to lead to an overly customized solution if the team doesn't clearly articulate how they will manage dependencies and maintain code consistency across modules. This could result in increased development time and complexity later on.

## 4) Package manager selection

> **2.2.4 · Theo Park · Architecture proposal**
>
> Define the canonical package manager and lockfile policy.
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Select the package manager for this project. The chosen tool manages dependencies and ensures consistent builds across developers' machines. Define a clear policy for managing lockfiles to prevent version conflicts.

This decision impacts how developers install, update, and manage software components used in the project. A well-defined package manager and lockfile policy streamline development workflows and guarantee reproducible builds. The architect proposes a specific tool based on project requirements, team experience, and community support. The CTO makes the final decision after reviewing the proposal and considering relevant factors.

Before proposing a package manager, analyze the project's technology stack, dependencies, and platform requirements. Consider factors like language support, dependency resolution algorithms, security features, and community maturity. Gather information about popular package managers relevant to the project's technologies and assess their suitability based on the defined criteria.

The architect drafts a proposal outlining the recommended package manager, its advantages, and how it aligns with the project's needs. This proposal includes details about the chosen lockfile policy, version control practices, and any specific configuration requirements. The proposal is then submitted as a new issue in the private GitHub repository, initiating a review process among team members.

For example, if the project uses Python and requires a robust dependency management system with a large community and comprehensive package library, the architect might propose `pip` along with a strict lockfile policy enforced using tools like `poetry`. This ensures consistent dependency versions across all developers' environments. The CTO reviews the proposal, considering factors like team familiarity with `pip`, its compatibility with existing workflows, and the strength of its security features.

A potential failure scenario occurs when insufficient evidence exists to support the proposed package manager. If information about community support, security vulnerabilities, or performance benchmarks is lacking, the architect must conduct further research and gather relevant data to strengthen the proposal. This might involve analyzing online forums, reviewing security reports, and benchmarking different package managers against each other. The updated proposal reflecting the new findings is then resubmitted for review.

A colleague can verify the chosen package manager by examining the approved GitHub issue containing the architect's proposal and the CTO's final decision. They can also inspect any relevant documentation or configuration files that specify the package manager and its associated lockfile policy. This transparency ensures accountability and allows team members to understand the rationale behind technical decisions.

During development of a new feature relying on a JavaScript library, developers encounter intermittent build failures due to conflicting dependency versions. The issue manifests as cryptic error messages during the build process, indicating incompatible versions of certain packages. Initial investigations reveal inconsistencies in `package-lock.json` files across different developers' machines, suggesting that the chosen package manager (npm) was not effectively managing dependencies.

Before recovery, the evidence points towards a lack of strictness in the lockfile policy. The `package-lock.json` files were manually edited by developers, leading to inconsistent versions and conflicts during builds. This practice violated the established guidelines for using npm with a strict lockfile policy. Examining the commit history reveals multiple instances where developers directly modified `package-lock.json`, bypassing the automated dependency resolution mechanism provided by npm.

After recovery, the team implements a stricter lockfile policy enforced through a tool like `yarn`. This ensures that all dependencies are resolved and locked down based on the project's `package.json` file. The updated `package-lock.json` files across developers' machines now reflect consistent versions, eliminating the build failures. A reviewer might miss the boundary case where developers attempt to override specific dependency versions in their local environments despite the enforced lockfile policy. This scenario could lead to subtle inconsistencies and unexpected behavior if not addressed proactively through clear communication and guidelines.

## 5) Repo layout conventions

> **2.2.5 · Theo Park · Architecture proposal**
>
> Define directory structure conventions and where docs live.
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Every software project needs a clear directory structure to organize code, documentation, and other files. This ensures maintainability and collaboration. The chosen layout must be consistent across all repositories within the project.

The `main` branch always holds the production-ready codebase. Other branches are used for development, testing, and bug fixes. Each new feature or bug fix should be implemented in a separate branch.

All code changes require a pull request (PR). A PR allows for code review by peers before merging into the `main` branch. This helps ensure code quality and adherence to project standards. The PR description should clearly explain the purpose of the change, the affected files, and any relevant test results.

The root directory of each repository contains a `docs` folder holding all documentation related to that repository. This includes design documents, API specifications, user manuals, and release notes.

Assume a catalog editor imports a list containing duplicate product codes. The developer needs to fix this issue by updating the code handling duplicate entries. They create a new branch named "fix-duplicate-products" and implement the necessary changes in the relevant file.

Once the changes are complete, they push the branch to the remote repository and open a PR titled "Fix — Handle Duplicate Product Codes". In the PR description, they explain the issue, the implemented solution, and provide links to relevant test cases demonstrating the fix. A reviewer will then assess the code, provide feedback, and either approve or request changes. Upon approval, the code is merged into the `main` branch.

Evidence of this process can be found in the repository's commit history, PR logs, and the `docs` folder. The commit history shows the individual changes made to the codebase, while the PR logs document the review and discussion surrounding each change. The `docs` folder contains any relevant documentation that explains the implemented fix.

If evidence is missing, it indicates a potential issue with the workflow. For instance, if there are no commits related to the fix or the PR description lacks sufficient detail, it suggests a need for process improvement or further investigation.

A developer notices that new API documentation isn't appearing on the public website even though they've updated the relevant files in the `docs` folder of the repository. They check the deployment pipeline logs and find errors indicating that the build process is failing to include the updated documentation files. After investigating further, they discover that a script responsible for generating the API documentation from code comments was not being executed correctly due to a missing dependency.

The developer fixes the issue by updating the script's requirements file to include the missing dependency and then pushes their changes to a new branch named "fix-api-docs-build". They open a PR titled "Fix — Resolve API Documentation Build Error" and provide a detailed description outlining the problem, the solution implemented, and links to relevant logs and test cases demonstrating the fix. A reviewer approves the PR after verifying that the script now successfully generates the documentation and that the updated files are being included in the build process. The evidence of this issue and its resolution can be found in the repository's commit history, PR logs, and the `docs` folder.

The commit history shows the changes made to the script and its dependencies, while the PR logs document the discussion surrounding the fix. Before the fix, the commit history might show a series of failed builds due to the missing dependency. After the fix, these failures disappear, replaced by successful builds that include the updated documentation. The reviewer could miss the boundary case where the API documentation is generated correctly but not deployed to the website due to an unrelated issue in the deployment pipeline. This highlights the importance of comprehensive testing and verification throughout the entire development and deployment process.

## 6) Tool discovery procedure

> **2.2.6 · Theo Park · Architecture proposal**
>
> Define how to scan the repo for build systems and language indicators.
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Scan the repository for build systems and language indicators to determine the required toolchain. This step is crucial as it lays the foundation for building, testing, and running your software. A misidentified toolchain can lead to compilation errors, test failures, or even incorrect execution of your code.

The input for this procedure is a source code repository containing the project files. Prerequisites include access to the repository, basic understanding of common build systems (e.g., Make, Gradle, Maven), and familiarity with programming language syntax (e.g., Python, Java, C++).

Begin by examining the root directory of the repository for files commonly associated with build systems. Look for files like `Makefile`, `build.gradle`, `pom.xml`, or `.project`. These files often contain instructions for compiling, linking, and packaging your software. If you find a file that resembles a known build system configuration, consult its documentation to understand its syntax and functionality.

Next, analyze the source code files themselves. Pay attention to language-specific keywords, libraries used, and comments that might indicate the programming language(s) employed. For instance, Python code will contain keywords like `def`, `for`, and `if`, while Java code will use keywords like `public`, `class`, and `static`. Identifying the language(s) used helps narrow down the appropriate toolchain components.

Consider a repository containing a file named `Makefile` alongside several `.py` files. This suggests a Python project using a Make-based build system. The `Makefile` would likely contain rules for compiling Python code, running tests, and packaging the final executable.

If you encounter difficulties identifying the toolchain, review the project's documentation or reach out to the development team for guidance. For instance, if you find a file named `build.xml`, it might indicate an Ant-based build system, which requires knowledge of Ant's syntax and conventions.

A colleague can verify your findings by inspecting the repository files directly. They can examine the build system configuration files, analyze the source code for language indicators, and cross-reference them with known toolchain configurations. If evidence is missing or unclear, they can collaborate with you to further investigate and gather additional information.

Imagine a repository containing a file named `Cargo.toml` alongside several `.rs` files. This strongly suggests a Rust project using Cargo as its build system. The `Cargo.toml` file defines dependencies, build targets, and other project-specific configurations. The `.rs` files represent the actual source code written in the Rust programming language.

However, during the tool discovery process, you notice that the repository also contains a file named `pom.xml`. This might lead to confusion as it resembles a configuration file for Maven, a build system commonly used with Java projects. The presence of this file could mislead someone into believing the project uses both Rust and Java, potentially causing them to select an incorrect toolchain.

To recover from this potential defect, carefully examine the `pom.xml` file's content. You might discover that it's not actually a build system configuration but rather a dependency declaration file for a separate Java library used by the Rust project. This scenario highlights the importance of thoroughly analyzing all files within the repository and considering their context. A reviewer might miss this boundary case if they solely focus on identifying build system files without delving deeper into their content and purpose.

## 7) Dependency installation procedure

> **2.2.7 · Theo Park · Architecture proposal**
>
> Define deterministic install steps and what to do on failure.
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Install project dependencies using the defined commands. This step ensures all required software components are available for building and running the project. The installation process relies on a pre-defined list of dependencies, specified in a dedicated file like `requirements.txt` or `package.json`.

Before starting, verify that you have access to the project's repository and the necessary permissions to modify files. Ensure your local environment meets the minimum system requirements outlined in the project documentation. The chosen operating system and version should align with those specified for development. Confirm that the required build tools are installed and configured correctly.

To install dependencies, open a terminal within the project directory and execute the command listed in the project's `README` file. This command typically utilizes a package manager like pip or npm to download and install the specified dependencies from their respective repositories. For example, if the command is `pip install -r requirements.txt`, it will install all Python packages listed in the `requirements.txt` file.

Consider a hypothetical scenario where the project requires the `requests` library for making HTTP requests. The `requirements.txt` file would contain a line — `requests`. Executing `pip install -r requirements.txt` would download and install the `requests` library, along with any of its dependencies. After successful installation, you can verify by importing `requests` in a Python script and checking if it executes without errors.

A potential failure scenario is an incomplete or corrupted dependency list. This could result in missing libraries during the build process, leading to compilation or runtime errors. If this occurs, review the dependency list file for any inconsistencies or typos. Ensure that all required packages are listed and their versions are compatible with each other. You can also try reinstalling dependencies using `pip install --upgrade -r requirements.txt` to update existing packages and resolve potential conflicts.

A colleague reviewing your work can inspect the project's repository, specifically the `requirements.txt` file and the terminal logs from the dependency installation process. They can verify that the correct commands were executed and that all listed dependencies are present in the local environment. Additionally, they can examine any error messages or warnings generated during the installation process to identify potential issues.

Imagine a project using Node.js and Express for its backend. The `package.json` file lists dependencies like `express`, `body-parser`, and `mongoose`. During development, you execute `npm install` to download and install these packages. However, upon running the application, you encounter an error — "Cannot find module 'body-parser'". This indicates that despite executing `npm install`, the `body-parser` package is not accessible during runtime.

Inspecting the project directory reveals a hidden folder named `.npm`. Inside this folder, you'll find subfolders representing each installed package. However, the `body-parser` subfolder is missing. Examining the terminal logs from the `npm install` command shows no error messages related to `body-parser`. This suggests that while `npm` successfully downloaded other packages, it failed to properly install `body-parser`, leading to the runtime error.

To recover, you can try running `npm install body-parser` specifically, which should download and install only this package. After executing this command, the `.npm` folder now contains a `body-parser` subfolder, confirming successful installation. A reviewer might miss the fact that some package managers, like npm, sometimes cache outdated versions of packages. While this example focuses on a missing dependency, it highlights the importance of verifying both the presence and correctness of installed packages.

## 8) Formatting rules

> **2.2.8 · Theo Park · Architecture proposal**
>
> Define formatting tools/config and when they must run.
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the formatting rules used for source code and configuration files. These rules ensure consistency and readability across the project. Theo, the architect, defines these rules in a private GitHub issue. The CTO makes the final decision on the chosen rules.

The input is a set of proposed formatting rules, including specific guidelines for indentation, spacing, naming conventions, and comments. Prerequisites include an understanding of the programming languages used in the project and familiarity with common formatting tools. Theo should propose rules that align with established best practices and industry standards.

To define the formatting rules, create a new private GitHub issue titled "Formatting Rules Proposal." Describe the proposed rules clearly and concisely, providing specific examples for each guideline. Reference relevant style guides or conventions as justification for the chosen rules.

For example, if the project uses Python, propose a rule for consistent indentation using four spaces and a convention for naming variables with lowercase letters and underscores. Include an example code snippet demonstrating the application of these rules. Once the proposed rules are documented, Theo should initiate a review by tagging the CTO in the issue. The CTO will then provide feedback and approve or reject the proposed rules.

A plausible failure occurs when the proposed formatting rules are ambiguous or inconsistent. This can lead to confusion among developers and inconsistencies in the codebase. To recover from this, Theo should revise the rules based on the feedback received from the CTO and other stakeholders. Ensure that the revised rules are clear, concise, and easy to understand.

The evidence a colleague can inspect includes the private GitHub issue containing the proposed formatting rules. This issue will include the description of the rules, examples, references to style guides, and any comments or feedback from the CTO. By reviewing this issue, colleagues can gain an understanding of the agreed-upon formatting standards for the project.

Consider a scenario where the project uses JavaScript and the defined rule for variable naming is "camelCase." A developer, while implementing a new feature, introduces a variable named "myVariable" instead of "myvariable." This seemingly minor inconsistency disrupts the overall code readability and can lead to confusion during debugging or maintenance. The symptom is a non-compliant variable name that deviates from the established convention.

Before recovery, evidence would include the JavaScript file containing the incorrect variable name. A colleague reviewing this file would immediately notice the discrepancy between "myVariable" and the expected "myvariable." To recover, Theo would suggest a code change to correct the variable name, ensuring consistency with the defined rule. The revised code snippet would demonstrate the corrected variable name, adhering to the camelCase convention.

A boundary case the reviewer might miss is the use of acronyms within variable names. While the general rule is "camelCase," there might be exceptions for established acronyms commonly used in the project context. For instance, a variable named "APIResponse" could be acceptable even though it deviates slightly from the standard camelCase pattern. The reviewer should consider these nuances and ensure that any exceptions to the formatting rules are clearly documented and justified within the private GitHub issue.

## 9) Lint/typecheck rules

> **2.2.9 · Theo Park · Architecture proposal**
>
> Define lint/typecheck commands and their role in verification.
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define lint/typecheck rules for the project's chosen implementation stack. These rules act as a quality gate, catching potential errors before they become problems during development and deployment. Lint tools analyze source code for style inconsistencies, potential bugs, and adherence to coding conventions. Typecheckers verify that data types are used correctly, preventing runtime surprises.

Before defining lint/typecheck rules, you need the project's chosen implementation stack. This includes the programming language, framework, libraries, and build system. Once identified, research the recommended linting and typechecking tools for that stack. For example, if using Python, consider tools like PyLint and MyPy.

Next, create a configuration file for each tool, specifying the desired rules and severity levels. These rules should cover aspects like variable naming conventions, code formatting, function length, and potential type errors. Define clear guidelines for acceptable coding practices within the project. Document these rules in the handbook for future reference.

Here's an example — Suppose you're using a Python framework with a linting tool named "PyLint". You want to enforce consistent indentation (4 spaces), disallow unused variables, and require docstrings for all functions. In your PyLint configuration file, you would define rules that trigger warnings or errors for these violations. Running `pylint <your_python_file>` will then analyze the code and report any issues based on these defined rules.

A plausible failure scenario is a new developer joining the project and unknowingly introducing code violations due to unfamiliarity with the defined rules. This can lead to build failures or runtime errors. To recover, the developer should review the handbook's lint/typecheck section, consult the configuration files, and run the linting tools on their code to identify and fix any issues.

Evidence of successful implementation includes the lint/typecheck configuration files, the handbook documentation outlining the rules, and logs from running these tools on project code. These artifacts demonstrate that the defined rules are in place and actively used during development. Missing evidence might indicate a lack of adherence to established procedures, requiring further investigation and corrective action.

Imagine a research team archiving a collection of digital artifacts. They later need to restore one item, a text document containing experimental data. The document was written in Python using a custom library for handling scientific measurements. During restoration, the system throws an error — "TypeError — unsupported operand type(s) for + — 'str' and 'int'". This indicates that the code attempted to add a string (likely a textual description of a measurement) to an integer (presumably a numerical value).

Before recovery, the evidence points to a potential violation of type rules. The error message itself suggests a mismatch between expected data types. Examining the relevant lines of code reveals a function calling `total = description + value`, where 'description' is likely a string and 'value' an integer. This directly violates the type system, as strings and integers are incompatible for direct addition. The team would need to review the handbook's lint/typecheck rules and ensure they cover such type mismatches.

After recovery, the code is corrected by converting the string 'description' into a numerical value before performing the addition. This ensures both operands are of compatible types, resolving the error. A reviewer might miss a boundary case where the 'description' string contains a valid integer representation. In this scenario, the type conversion could be unnecessary. To address this, the lint/typecheck rules should consider potential cases where strings might represent numerical values and provide guidance on appropriate handling.

## 10) Test runner selection

> **2.2.10 · Theo Park · Architecture proposal**
>
> Define how unit/integration/e2e tests are executed.
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Execute the following steps to select a test runner for the conference schedule project. The chosen runner will execute unit, integration, and end-to-end tests. The architect (Theo) makes recommendations, but the CTO has final approval. All decisions are documented in private GitHub issues and reviewed pull requests.

This process assumes you have a basic understanding of software testing methodologies and familiarity with common test runners. The inputs for this process include the programming language used for the conference schedule project and the desired features of the test runner (e.g., reporting, parallel execution, code coverage). Prerequisites include access to the private GitHub repository and approval from the CTO to proceed.

First, research potential test runners that are compatible with the chosen programming language. Analyze their features, documentation, community support, and ease of integration with existing development workflows. Consider factors like reporting capabilities, parallel test execution, code coverage analysis, and support for different testing levels (unit, integration, end-to-end).

For example, if the project uses Python, you might consider runners like pytest or unittest. pytest is known for its simplicity and extensibility, while unittest offers a more traditional structure. Evaluate each runner based on your specific needs and preferences.

A failure could occur if the chosen test runner encounters compatibility issues with the project's dependencies or framework. If this happens, investigate potential conflicts by reviewing the test runner's documentation, forums, and issue trackers. Try adjusting configuration settings or exploring alternative runners that are better suited to the project's environment. If a suitable solution cannot be found, escalate the issue to Theo for further guidance.

Colleagues can verify your selection by inspecting the private GitHub issue where you documented your rationale for choosing the test runner. The evidence should include — a list of evaluated test runners, their key features and limitations, and a clear explanation of why the chosen runner best meets the project's requirements.

Consider a scenario where the conference schedule project uses JavaScript and React for its frontend development. Initially, the team selects Jest as the test runner based on its popularity within the React ecosystem and robust features like mocking, code coverage reporting, and snapshot testing. After integrating Jest and running initial unit tests, developers notice that some tests fail intermittently with cryptic error messages related to asynchronous operations. The logs show inconsistencies in the order of events during test execution, suggesting potential race conditions.

Inspecting the test code reveals that certain assertions rely on the successful completion of asynchronous tasks before making comparisons. This highlights a common pitfall when working with asynchronous code – failing to account for potential timing issues during testing. The evidence before recovery includes the intermittent test failures, cryptic error messages in the console logs, and inconsistent results across multiple test runs.

To address this issue, the team introduces `async/await` syntax within their tests and utilizes Jest's built-in `setTimeout` function to introduce controlled delays between asynchronous operations. This allows for more predictable test execution and resolves the race condition issues. The evidence after recovery includes consistent test results across multiple runs, clear error messages pinpointing specific failures, and improved code coverage metrics reflecting a more robust testing suite. A boundary case the reviewer might miss is the potential impact of different browser environments on asynchronous behavior.

## 11) VERIFICATION_COMMAND persistence

> **2.2.11 · Theo Park · Architecture proposal**
>
> Define how and where `VERIFICATION_COMMAND` is recorded and kept up-to-date.
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Verify the `VERIFICATION_COMMAND` is recorded in the project's private GitHub repository. This command string defines the exact steps needed to run automated tests for a specific software component. The `VERIFICATION_COMMAND` must be stored alongside other configuration details for each component, ensuring consistency and reproducibility across development cycles.

The input for this process is the finalized `VERIFICATION_COMMAND` string, approved by the architect (Theo) and ratified by the CTO. This command string should include all necessary dependencies and flags to execute the tests successfully. The prerequisite for this task is a properly configured private GitHub repository for the project, with appropriate access permissions granted to relevant team members.

Create a new issue in the private GitHub repository dedicated to documenting the `VERIFICATION_COMMAND` for a specific software component. Clearly label the issue with keywords like "VERIFICATION_COMMAND" and the component's name. Within the issue description, provide a concise explanation of the purpose of the command, followed by the complete `VERIFICATION_COMMAND` string itself. Ensure the command string is well-formatted and easy to read.

For example, if the software component is "User Authentication," the issue title could be "VERIFICATION_COMMAND — User Authentication." The description would then explain that this command string runs automated tests for the user authentication module and provide the actual `VERIFICATION_COMMAND` string, which might look like — `./test_runner.sh -c auth -v debug`.

If the `VERIFICATION_COMMAND` is missing or outdated in the repository, initiate a new GitHub pull request to update it. Clearly state the purpose of the change in the pull request title and description. Request a code review from Theo, the architect, to ensure the accuracy and completeness of the updated command string.

If a third verification fails on a step involving `VERIFICATION_COMMAND` updates, halt further work and escalate the issue to Theo for human intervention. This might indicate a deeper problem with the testing infrastructure or configuration that requires manual investigation and resolution.

The evidence a colleague can inspect is the private GitHub repository containing the project documentation. They can verify the existence of the issue dedicated to the `VERIFICATION_COMMAND` and review its contents, including the command string itself. They can also examine any related pull requests for changes to the `VERIFICATION_COMMAND` and their associated discussions and reviews.

Imagine a developer named Sarah is tasked with updating the `VERIFICATION_COMMAND` for the "Payment Gateway" component. She successfully tests her changes locally and creates a pull request to update the `VERIFICATION_COMMAND` in the repository. However, during automated testing on the build server, the tests fail unexpectedly. The error message indicates that the `VERIFICATION_COMMAND` is missing crucial dependencies required for running the Payment Gateway tests. Investigating further, Sarah discovers that her pull request was accidentally merged into a branch unrelated to the "Payment Gateway" component. This resulted in the incorrect `VERIFICATION_COMMAND` being applied to a different part of the system, causing the build failure.

Before recovery, the evidence pointed to a broken `VERIFICATION_COMMAND`. The automated test logs showed clear errors related to missing dependencies, while the repository's "Payment Gateway" branch displayed an outdated `VERIFICATION_COMMAND` string. Sarah reviewed the recent pull requests and identified her mistakenly merged request. She then created a new pull request specifically targeting the "Payment Gateway" branch, correcting the `VERIFICATION_COMMAND` by adding the necessary dependencies. After merging this corrected pull request, the automated tests successfully passed, confirming the issue was resolved.

A reviewer might miss a boundary case where multiple developers simultaneously update the same `VERIFICATION_COMMAND` for different components. This can lead to conflicting changes and unexpected test failures if not properly managed through version control and communication. In such scenarios, a clear branching strategy and collaborative review process are crucial to ensure that each change is correctly applied and tested without introducing unintended consequences.

## 12) RUN_COMMAND persistence

> **2.2.12 · Theo Park · Architecture proposal**
>
> Define how and where `RUN_COMMAND` is recorded and kept up-to-date.
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Engineers must record the `RUN_COMMAND` for each application component in our system. This command specifies how to execute the software. A consistent and reliable method for storing and updating `RUN_COMMAND` is crucial for project reproducibility and maintainability.

The input for this process is a working `RUN_COMMAND` string, validated by Theo, the architect. Prerequisites include access to the private GitHub repository and write permissions for the designated issue. A pull request will be created in the repository's "Stack & Toolchain" branch. This branch holds all documentation related to our chosen technologies and build processes.

First, create a new issue titled "[Component Name] - RUN_COMMAND Update". Next, paste the validated `RUN_COMMAND` string into the issue description. Clearly state the purpose of the update and any relevant context. For example, if the command is updated due to a dependency change, mention the specific dependency and its new version. Finally, add a comment requesting review from Theo.

Assume we are updating the `RUN_COMMAND` for the "User Authentication" component. The current command is "node index.js". Theo approves the update to "node --experimental-modules index.js" due to a recent dependency requiring Node.js's experimental modules feature. In the GitHub issue, you would write — "[User Authentication] - RUN_COMMAND Update". Then paste "node --experimental-modules index.js" in the description and add a comment requesting Theo's review.

A potential failure occurs if the `RUN_COMMAND` string is invalid or if there are conflicts with existing commands. If this happens, revert to the previous `RUN_COMMAND` and consult with Theo to identify and resolve the issue. Thoroughly document any changes made during the recovery process in the GitHub issue.

To verify the success of this procedure, a colleague can inspect the "Stack & Toolchain" branch on GitHub. They should find the updated `RUN_COMMAND` string within the corresponding issue. The issue's comment history should also demonstrate Theo's review and approval of the change. If any evidence is missing, it indicates a procedural error that requires immediate attention and resolution.

During a deployment, engineers noticed that the "Database Connection" component was failing to start. The logs showed an error message indicating an incorrect `RUN_COMMAND` was being used. Further investigation revealed that the issue stemmed from a recent update to the `RUN_COMMAND` for this component, which had been recorded incorrectly in the GitHub issue. The original `RUN_COMMAND`, "python manage.py runserver", was mistakenly replaced with "python manage.py start".

Before recovery, the GitHub issue for "[Database Connection] - RUN_COMMAND Update" displayed the incorrect `RUN_COMMAND` — "python manage.py start". The comment history showed Theo's approval of this update, but no evidence of further discussion or review after the initial approval. The logs from the failed deployment clearly indicated the use of the incorrect command. After recovery, the issue was updated to reflect the correct `RUN_COMMAND` — "python manage.py runserver". Theo added a comment explaining the error and highlighting the importance of double-checking commands before approval.

A reviewer might miss a boundary case where the original `RUN_COMMAND` string is lost due to a corrupted file or accidental deletion. In such scenarios, the issue description would lack the original command, making it difficult to determine the correct version. This highlights the need for additional safeguards, such as maintaining a backup of all `RUN_COMMAND` strings in a separate location or implementing a system for tracking changes to these commands over time.

## 13) CI expectations

> **2.2.13 · Theo Park · Architecture proposal**
>
> Define minimum CI checks (build, lint, tests) and required pass conditions.
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the minimum set of checks your Continuous Integration (CI) system must run for every code change. These checks ensure code quality and prevent regressions. The CI pipeline should include at least three core stages — build, lint, and test.

The build stage verifies that your project can be successfully compiled or assembled into an executable form. This stage ensures the code is syntactically correct and free of compilation errors. A failed build indicates a problem with the source code itself. To verify this, examine the CI logs for specific error messages related to compilation failures. If no errors are reported, the build stage passes.

The lint stage analyzes your code for potential style violations, best practice deviations, and common coding errors. It helps maintain consistency and readability across the project. For example, a linter might flag unused variables or inconsistent indentation. To verify successful linting, review the CI logs for any warnings or errors generated by the linting tool. If no issues are found, the lint stage passes.

The test stage executes automated tests to ensure your code functions as expected and meets defined requirements. These tests can range from unit tests that focus on individual functions to integration tests that verify interactions between different parts of the system. A failed test indicates a bug or issue with the implemented functionality. To verify test results, examine the CI logs for passing or failing test cases. If all tests pass, the test stage is successful.

Consider a hypothetical scenario where an event planner application needs to change a meeting time across different time zones. The developer writes code to update the meeting start and end times based on the user's selected time zone. This change requires updates to both the front-end and back-end components of the application.

The CI pipeline will automatically build, lint, and test these changes. If the build stage fails due to syntax errors in the code, the developer must fix the errors before the build can succeed. If the linting stage flags style inconsistencies or potential bugs, the developer should address those issues to ensure clean and maintainable code. Finally, if any of the automated tests fail, indicating a bug in the time zone update logic, the developer must debug and fix the issue before the change can be merged into the main codebase.

The CI pipeline provides valuable feedback throughout the development process. By automating these checks, developers can quickly identify and address issues early on, reducing the risk of deploying faulty code.

## 14) Local dev ergonomics

> **2.2.14 · Theo Park · Architecture proposal**
>
> Define expected local workflows (watch mode, hot reload, test filtering).
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

When developing locally, always use the `dev` environment specified in your private GitHub issue. This ensures consistent setup and dependencies across all developers' machines. The `dev` environment includes a pre-configured toolchain tailored for efficient development workflows.

To start a local development session, execute the command `./local_start`. This command orchestrates several actions — it initializes the necessary build tools, sets up a watch mode to automatically recompile code on changes, and launches a test runner in a separate terminal window. The output of this command will indicate the active port for your application and any relevant logs or messages.

For example, if you modify `src/app/main.js`, the watch mode will detect the change and automatically rebuild the application. This eliminates the need to manually restart the server after every code update, streamlining the development process. The test runner will also automatically re-run tests whenever changes are detected within the tested codebase.

A potential failure scenario involves a corrupted build cache or an incompatible dependency version. If you encounter errors during the `./local_start` command execution, attempt to clear the build cache using `./clean_build`. Then, try restarting the development session. If the issue persists, consult the private GitHub issue for troubleshooting steps and relevant logs.

To verify successful local development setup, check the application logs for messages indicating a successful startup. Additionally, access your application through the specified port in your browser. You should see the expected output based on your code changes. A colleague reviewing your work can inspect the `./local_start` command output and the application logs to validate the setup and functionality.

Imagine you're working on a feature that displays real-time sensor data from a connected device. You add new code to handle incoming data updates and trigger visual refresh based on these changes. After making the modifications, you run `./local_start` and notice that your application doesn't respond to new sensor readings. The UI remains static despite simulated data being sent to the application.

Inspecting the logs reveals a series of "Data received" messages indicating that the application is indeed receiving the incoming sensor data. However, there are no corresponding log entries for code execution triggered by these data updates. This suggests that the watch mode might not be properly detecting changes within the specific file handling the data update logic.

To troubleshoot this, you manually restart the development server using `./local_restart` instead of relying solely on the automatic watch mode. After restarting, the application now correctly reflects the incoming sensor data updates in the UI. This indicates that a restart was necessary to fully refresh the code execution environment and activate the changes. A reviewer might miss the subtle difference between the "Data received" logs consistently appearing without corresponding update triggers versus a complete absence of those logs altogether.

## 15) Environment variables policy

> **2.2.15 · Theo Park · Architecture proposal**
>
> Define how env vars are documented, loaded, and protected.
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define how environment variables are documented, loaded, and protected within the project's stack. This ensures consistency and security across development, testing, and production environments.

Every environment variable used in the project must have a dedicated entry in the `env_vars.yaml` file. This file is versioned and stored in the `docs` directory of the main repository. Each entry should include the variable name, a concise description, its expected data type (e.g., string, integer, boolean), and the environment where it's used (development, testing, production).

Before any code change that uses or modifies an environment variable, update the `env_vars.yaml` file accordingly. This ensures all stakeholders have access to the most current information about the project's environment variables.

Environment variables are loaded using a dedicated script, `load_env.sh`, located in the root directory of the project. This script reads the `env_vars.yaml` file and sets the corresponding environment variables for the current shell session. Developers should always source this script before running any build, test, or run commands.

For example, if a new variable called `API_KEY` is needed for the production environment, add it to the `env_vars.yaml` file with its description, data type (string), and environment tag (production). Then, update the `load_env.sh` script to include this variable and ensure it's set only when running in the production environment.

A potential failure scenario occurs if the `load_env.sh` script fails to load or set an environment variable correctly. This can lead to build errors, test failures, or unexpected application behavior. To recover from this, check the script's logs for any error messages and verify that the `env_vars.yaml` file is up-to-date and accessible. If the issue persists, raise a GitHub issue for further investigation.

A colleague can verify these claims by inspecting the `env_vars.yaml` file in the `docs` directory, reviewing the `load_env.sh` script in the root directory, and examining any relevant logs generated during build, test, or run processes. They can also check the GitHub issue tracker for any reported issues related to environment variable loading or usage.

A developer implements a new feature that requires an environment variable named `DEBUG_MODE` to control logging behavior. They add this variable to the `env_vars.yaml` file, specifying its type as boolean and setting it for both development and testing environments. However, they forget to update the `load_env.sh` script to include this new variable. When running tests in the development environment, the application fails to log debug messages as expected.

The developer investigates and discovers that the `DEBUG_MODE` environment variable is not being set correctly. They check the `load_env.sh` script and find that it's missing the definition for `DEBUG_MODE`. After adding the necessary line to the script, they re-run the tests, and this time, the debug messages are logged as intended. The developer then updates the `env_vars.yaml` file with the new variable name and its description, ensuring consistency across all environments.

A reviewer might miss a boundary case where the `DEBUG_MODE` environment variable is set to true in the production environment but not in development or testing. This could lead to unexpected behavior during deployment if the application relies on different logging configurations for different environments. To prevent such issues, the reviewer should verify that the `env_vars.yaml` file clearly defines the expected values for each environment and that the `load_env.sh` script correctly sets the variables based on the current environment.

## 16) Secrets policy

> **2.2.16 · Theo Park · Architecture proposal**
>
> Define how secrets are handled and what must never be committed.
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Never commit secrets to version control. This includes API keys, database credentials, and any other sensitive information. Secrets should always be stored securely outside of the codebase.

A secret is any piece of information that must be kept confidential. Examples include API keys used to interact with external services, database connection strings, and encryption keys. Compromising these secrets can lead to severe consequences, such as unauthorized access to sensitive data or disruption of critical services.

To manage secrets effectively, use a dedicated secrets management system. This system should store secrets securely and provide mechanisms for controlled access and rotation. Popular options include HashiCorp Vault, AWS Secrets Manager, and Azure Key Vault.

When developing code that requires access to a secret, retrieve it from the secrets management system at runtime. Avoid hardcoding secrets directly into the code. For example, instead of embedding an API key in your source code, use environment variables or configuration files to store the key securely and retrieve it when needed.

Consider this scenario — A catalog editor imports a list containing a duplicate product code. The editor needs to access a database to verify the uniqueness of the product code. The database connection string is a secret that should never be committed to version control. Instead, retrieve the connection string from the secrets management system at runtime and use it to connect to the database.

If evidence is missing, such as a commit history lacking sensitive information or documentation outlining the secrets management process, immediately escalate the issue to the architect. They will investigate the situation and take appropriate corrective actions. This may involve reviewing past code changes, interviewing team members, or consulting with security experts.

A developer working on an authentication feature accidentally commits their personal API key to the code repository. This key grants access to a third-party service used for user verification. The defect symptoms include unauthorized access attempts to the third-party service, potentially leading to data breaches or service disruptions.

Upon reviewing the commit history, the security team identifies the presence of the API key within the code. They immediately quarantine the affected branch and notify the developer responsible for the mistake. The developer retracts the commit and removes the sensitive information from their local repository. A new commit is then created to reflect the corrected code, ensuring that no traces of the API key remain in the version control system.

A boundary case a reviewer might miss is the use of environment variables containing secrets within build scripts or deployment configurations. While these files are not directly committed to the repository, they can be accidentally exposed through public channels like cloud storage buckets or shared network drives. The reviewer should verify that all sensitive information used in build and deployment processes is properly managed through a dedicated secrets management system and never hardcoded into configuration files.

## 17) Dependency risk management

> **2.2.17 · Theo Park · Architecture proposal**
>
> Define how to handle vulnerable deps, breaking updates, and lockfile drift.
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Operational Instruction — Before implementing any new dependency, assess its security posture and potential impact on the project.

Dependency risk management is crucial for software projects. Dependencies introduce vulnerabilities that can be exploited by attackers. They also introduce complexity and potential compatibility issues. Breaking updates or lockfile drift can cause unexpected behavior and regressions. This procedure outlines how to manage these risks effectively.

The input for this process is a list of dependencies required for the project, along with their versions. Prerequisites include access to a vulnerability database (e.g., National Vulnerability Database) and a dependency management tool (e.g., npm, pip). The process begins by checking each dependency against the vulnerability database. If a dependency has known vulnerabilities, further investigation is required.

The next step involves analyzing the severity of the vulnerabilities. High-severity vulnerabilities require immediate action, such as finding alternative dependencies or patching the existing ones. Moderate-severity vulnerabilities can be addressed with future updates. Low-severity vulnerabilities may not require immediate action, but should still be monitored for potential escalation. Once vulnerabilities are assessed, the focus shifts to managing breaking updates and lockfile drift.

A hypothetical example — Consider a project that relies on a library called "AuthLib" version 1.2.3. A vulnerability scan reveals that AuthLib 1.2.3 has a critical vulnerability related to password hashing. The action taken would be to find an alternative authentication library or upgrade AuthLib to a patched version (e.g., 1.3.0). This ensures the project's security by mitigating the identified vulnerability.

A plausible failure scenario — During development, a developer updates a dependency without updating the lockfile. This can lead to "lockfile drift," where different developers have different versions of dependencies on their machines. The outcome is inconsistent behavior across environments and potential build failures. Recovery involves identifying the drifted dependencies, updating the lockfile with the correct versions, and verifying that all builds are consistent.

Evidence of successful dependency risk management can be found in GitHub issues and pull requests. These records include vulnerability scans, dependency upgrade proposals, lockfile updates, and test results demonstrating the mitigation of identified risks. This transparent process allows for peer review and ensures accountability throughout the development lifecycle.

Consider a project using the "DatabaseConnector" library version 2.1.4 to interact with a PostgreSQL database. During testing, developers encounter intermittent errors where queries fail with "Connection refused" messages despite the database being online and accessible. Examining logs reveals that these errors occur when specific complex queries are executed, particularly those involving large datasets.

Further investigation uncovers a vulnerability report for DatabaseConnector 2.1.4, indicating an issue in its query handling logic that can lead to connection timeouts under heavy load. This explains the intermittent nature of the errors and their correlation with complex queries. Reviewing the project's lockfile confirms that "DatabaseConnector" is indeed locked at version 2.1.4.

To recover, a pull request is created proposing an upgrade to DatabaseConnector version 3.0.2, which addresses the reported vulnerability. This upgrade includes improved query handling and performance optimizations. The pull request also includes updated unit tests demonstrating successful execution of complex queries without encountering connection timeouts. After merging the pull request and verifying the changes, subsequent test runs show no further "Connection refused" errors, confirming the successful resolution of the issue. A boundary case a reviewer might miss is testing for potential conflicts with other dependencies that might rely on specific DatabaseConnector functionalities.

## 18) Toolchain compatibility

> **2.2.18 · Theo Park · Architecture proposal**
>
> Define minimum versions and how they are detected/documented.
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Determine the minimum versions of each tool required to build, test, and run your software. This list includes compilers, interpreters, build systems, testing frameworks, and any other essential dependencies. Document these minimum versions in a central location, accessible to all team members.

List the tools needed for each stage of the development lifecycle — build, test, and run. For example, you might need a C++ compiler for building, a unit testing framework like JUnit for testing, and a debugger like GDB for debugging. Define the minimum versions required for each tool based on compatibility with your chosen programming languages, libraries, and operating systems.

To verify the toolchain version, execute the command `version` or `--version` specific to each tool. For instance, `gcc --version` displays the GCC compiler version. Document these versions in your central location. If a tool's version cannot be determined through a standard command, consult its official documentation for verification methods.

Assume a hypothetical scenario where you need to build a C++ application using the GCC compiler and run it on Linux. The minimum required GCC version is 7.3. The command `gcc --version` output should display "gcc (Ubuntu 7.3.0-1ubuntu1~18.04) 7.3.0". If the output shows a different version, you might need to update your system's package manager or install a specific GCC version.

A plausible failure scenario involves using an outdated version of a build tool that introduces compatibility issues with newer libraries. For instance, using an older CMake version might lead to errors when building projects relying on recent C++ standards. To recover, update the build tool to a compatible version. Refer to your chosen tool's documentation for upgrade instructions and ensure all dependencies are also updated accordingly.

A colleague reviewing this process can inspect the `version` command outputs documented in your central location. They can verify that the listed versions meet the minimum requirements defined for each stage of the development lifecycle. This provides concrete evidence of toolchain compatibility and ensures consistency across the team.

Consider a scenario where you're developing an application using Python 3.8 and its standard library. The build process relies on running `pip install -r requirements.txt` to install dependencies listed in the file. During testing, developers encounter errors like "ModuleNotFoundError — No module named 'requests'" despite having 'requests' listed in `requirements.txt`. The error suggests that Python is not recognizing the installed requests library.

Inspecting the environment reveals that the system uses Python 3.7, while your project requires Python 3.8 for compatibility with certain libraries and features. The `python --version` command output confirms this discrepancy. Before recovery, the evidence points to an outdated Python version causing conflicts during dependency installation. To rectify this, update the system's Python installation to 3.8 using a package manager or by downloading the latest version from the official website. After updating and running `python --version` again, the output should now display "Python 3.8.x".

Re-running `pip install -r requirements.txt` successfully installs all dependencies, resolving the initial error. A boundary case a reviewer might miss is checking for potential compatibility issues within specific libraries or modules used in your project. While ensuring the core Python version aligns with project requirements, it's crucial to verify if any individual library versions have specific dependencies on particular Python features or functionalities.

## 19) Reproducibility requirements

> **2.2.19 · Theo Park · Architecture proposal**
>
> Define what makes a build reproducible and how to ensure it.
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

Define the exact set of commands needed to build, test, and run your software project. This ensures consistency across all development environments. Each command must be explicitly documented in a version-controlled file alongside its expected output.

To achieve reproducibility, every build process must rely on deterministic inputs. This means using fixed versions of all dependencies, libraries, and tools. Record the exact versions used for each component. Any system-specific configurations or environment variables should be captured and made consistent across builds.

Start by listing all software components required for your project. Include their names, versions, and sources. For example, if your project uses a database library, list its name (e.g., "MySQL Connector/J"), version (e.g., "8.0.31"), and source (e.g., official website download).

Assume a trail guide drafts a route using open-source mapping software. A colleague requests a preview. The guide needs to document the exact steps taken to create the route, including the software version, map tiles used, and any custom settings applied. This ensures the colleague can reproduce the same route on their own system.

If a build fails due to missing dependencies or conflicting versions, carefully review the error messages. They often pinpoint the source of the issue. Update your dependency list with the correct versions and ensure all tools are compatible. Verify that environment variables are set correctly and consistently across all builds.

A colleague can inspect the version control repository for evidence of reproducibility requirements. Look for files documenting dependencies, build scripts, and configuration settings. The presence of these files and their content demonstrate a commitment to reproducible builds. The exact command list and expected outputs should be verifiable by running them in a controlled environment.

A developer builds the project on their machine and runs the unit tests, which pass successfully. However, when another developer attempts to build and test the same code, some unit tests fail unexpectedly. The error messages indicate that certain dependencies are missing or have incompatible versions. Examining the commit history reveals that the first developer added a new dependency without updating the documentation or specifying its version in the build script.

Before recovery, the evidence shows inconsistent dependency management — no explicit version for the new dependency listed in the project's dependency file. the build script lacked instructions to install this dependency. and the commit message did not mention the addition of this dependency. This inconsistency caused the second developer's build to fail because their environment lacked the necessary dependency.

After recovery, the developer added a clear entry for the new dependency with its specific version number in the project's dependency file. They also updated the build script to include instructions for installing this dependency. The commit message now explicitly mentions the addition of this dependency and its version. A reviewer might miss the boundary case where a system-specific configuration, like a network setting, affects the build process. While not directly related to dependencies, inconsistent configurations can lead to reproducibility issues.

## 20) Stack/toolchain exit checklist

> **2.2.20 · Theo Park · Architecture proposal**
>
> Define what must be finalized before implementation begins.
>
> **human review** · Match language, dependency and runtime choices to reproducible build steps.
>
> Return blocking issues. Record a reason for any exclusion with the human decision.

<!-- draft procedure -->

A research team archives a collection of digital artifacts. Months later, they need to restore a specific document from the archive. The restoration process depends on the chosen technology stack and the defined toolchain for building, testing, and running the software used to manage the archive.

Before implementation begins, the architect (Theo) must finalize the stack and toolchain exit checklist. This checklist ensures that all necessary decisions are made and documented before development starts. It acts as a gatekeeper, preventing scope creep and ensuring a clear path forward. The CTO makes formal decisions on the final technology choices.

The checklist includes defining the programming languages, frameworks, libraries, databases, and operating systems required for the project. Each choice must be justified based on factors like performance, security, maintainability, and team expertise. Tools for building, testing, and running the software are also specified, along with their versions and configurations.

For example, if the research team chooses Python as the primary language, Theo would document this decision in a private GitHub issue. The issue should include a rationale for selecting Python, outlining its suitability for data processing and analysis tasks. The issue would also specify the version of Python to be used (e.g., 3.9) and any relevant libraries like Pandas or NumPy.

Verification involves reviewing the documentation in the GitHub issue. If evidence is missing, Theo must gather it and update the issue accordingly. For instance, if the rationale for choosing Python is unclear, he would need to provide a more detailed explanation. This ensures transparency and accountability throughout the process.

A potential failure scenario occurs when the chosen database system proves incompatible with the project's requirements during development. To recover, Theo would propose alternative databases in a new GitHub issue, outlining their strengths and weaknesses compared to the original choice. The CTO would then review the proposal and make a final decision. This iterative process allows for course correction based on real-world constraints.

Let's say the research team decides on a Docker-based deployment for their archive software. Theo documents this choice in a GitHub issue, specifying the base image (e.g., Ubuntu 20.04) and any necessary dependencies to be installed within the container. He also defines the build process using Dockerfile instructions and specifies the port mapping for accessing the application.

During development, the team encounters an unexpected error — their Python code fails to execute within the Docker container, throwing a "ModuleNotFoundError" indicating missing libraries. Examining the Dockerfile reveals that Theo had inadvertently omitted installing the required Python packages during the build process. The evidence before recovery is a failed build log showing the "ModuleNotFoundError" and a partially built Docker image lacking the necessary dependencies. After fixing the Dockerfile to include the missing `pip install` commands, the build succeeds, and the application runs correctly within the container.

A reviewer might miss the boundary case where Theo specifies a custom Python interpreter version within the Dockerfile but forgets to link it properly in the system's PATH environment variable. This would lead to another type of error during runtime, as the application wouldn't be able to find the intended Python interpreter. The evidence for this issue would be a "command not found" error message and an incomplete `PATH` variable configuration within the container.

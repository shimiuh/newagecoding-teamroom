# protocol/definitions.md (Glossary)

- STATUS: DRAFT
- PURPOSE: Provide shared vocabulary so agents and humans interpret the protocol consistently.
- TARGET: ≥ 100 definitions (see `protocol/readiness.md`)

| # | Term | Definition |
|---:|---|---|
| 1 | Agent | The autonomous LLM-based worker invoked to read this repo and produce outputs (docs, code, plans) under the protocol’s constraints. |
| 2 | Invocation | A single run/call where the agent wakes up, reads the driver, performs one micro-task, updates state, and stops. |
| 3 | Driver File | `protocol/_driver.md`; the micro-instruction entrypoint read on every invocation. It defines minimal context and next action. |
| 4 | Kernel | `protocol/core.md`; the constitution-like ruleset that defines invariants, allowed states, and global constraints. |
| 5 | Protocol Library | The set of Phase documents under `protocol/phase_*/*.md` that contain deep, numbered procedures. |
| 6 | Seed | The user’s original product idea and constraints, stored in `protocol/ORIGINAL_DESCRIPTION.md`. |
| 7 | ORIGINAL_DESCRIPTION | The immutable seed text block that describes what to build, who it’s for, success criteria, and constraints. |
| 8 | Seed Immutability | The rule that the seed is not rewritten by the agent; corrections happen via explicit user instruction or feedback overrides. |
| 9 | Automation Gate | The boolean `START_AUTOMATION` which must be set to `YES` for the agent to write files or execute automation steps. |
| 10 | START_AUTOMATION | A user-controlled switch in the Driver that enables/disables automation. Default `NO`. |
| 11 | Stage | A major lifecycle division (Analysis, Architecture, Implementation, Verification, Release) controlling what work is allowed. |
| 12 | Phase | A grouping of procedures/docs that define how to complete a Stage. In this repo, phases are folders. |
| 13 | Stage 2 Gate | Mandatory human approval checkpoint before any implementation work begins. |
| 14 | STAGE_2_APPROVED | A user-controlled switch in the Driver that must be `YES` before implementation work may proceed. Default `NO`. |
| 15 | Human-in-the-Loop | Any required user action (approval, answering questions) that the agent must wait for before continuing. |
| 16 | Elaboration | The process of expanding the seed into detailed requirements and specs through questions, assumptions, and structured docs. |
| 17 | Planning | The process of converting specs into a deterministic list of executable micro-steps. |
| 18 | Review | The phase where specs are presented for approval; implementation is blocked until approval is granted. |
| 19 | Building | The phase where code is written in micro-steps guided by specs and verified continuously. |
| 20 | Done State | The terminal state where there is no remaining planned work; automation is stopped and the system waits. |
| 21 | Micro-Task | The smallest useful unit of work that can be completed in one invocation with minimal context (often 1 file). |
| 22 | Touch File | The single file explicitly allowed to be edited in a given micro-task/plan step. |
| 23 | Max Code Lines | A constraint limiting the amount of code changed in one step (≤ 50) to reduce risk and context thrash. |
| 24 | Attempts | The number of times a step/micro-task has been tried and failed verification or completion. |
| 25 | 3-Strike Failsafe | The rule that after 3 serious attempts, the agent stops thrashing and requests human intervention. |
| 26 | Blocked | A step status indicating work cannot proceed due to missing info, failing verification, or an external dependency. |
| 27 | P0 Question | A highest-priority blocking question that must be answered before proceeding safely. |
| 28 | P1 Question | A non-blocking question; the agent may proceed with explicit temporary assumptions. |
| 29 | P2 Question | A low-priority question; useful for polish or later refinement, not for correctness. |
| 30 | Execution Plan | A structured list of micro-steps used to deterministically complete work without re-planning every invocation. |
| 31 | Continuation Log | A chronological record of what was done and what to do next, enabling handoff across invocations/agents. |
| 32 | Archive Log | A storage file for older continuation entries to keep active context small. |
| 33 | Log Truncation | The strategy for rotating logs when they exceed a configured size/entry count. |
| 34 | Commit Log | An append-only record of commits and what verification was run, for auditability. |
| 35 | Commit Message Format | A standardized string format that ties commits to step IDs/gates and PASS/FAIL status. |
| 36 | Verification Command | The canonical command used to validate changes (tests/build). Must be persisted so future agents run the same checks. |
| 37 | Run Command | The canonical command used to run the project locally for manual verification. |
| 38 | Tool Discovery | The bootstrap action of scanning the repo to detect languages, package managers, build tools, and versions. |
| 39 | Stack Selection | Choosing the language/framework/toolchain used to implement the product, based on the seed and constraints. |
| 40 | Target Platform | The intended environment (web, api, cli, desktop, mobile) which influences architecture and tools. |
| 41 | MVP | “Minimum Viable Product”: the smallest end-to-end version that delivers core value with correct behavior. |
| 42 | Scope | The explicit boundary of what will and will not be built in the current run. |
| 43 | Acceptance Criteria | Testable statements describing what must be true for a feature to be considered correct. |
| 44 | Non-Functional Requirement | Constraints on performance, security, reliability, accessibility, etc. |
| 45 | User Story | A short narrative describing user intent and expected value (“As a … I want … so that …”). |
| 46 | Persona | A representative user archetype with goals, context, and pain points used to guide product decisions. |
| 47 | Use Case | A concrete scenario describing how a feature is used, including inputs and outputs. |
| 48 | Data Model | The structured representation of entities, fields, and relationships the system stores/manipulates. |
| 49 | Entity | A primary object in the data model (User, Project, Task) with defined fields and identity. |
| 50 | Relationship | A connection between entities (one-to-many, many-to-many) with constraints and meaning. |
| 51 | Constraint | A rule that limits valid states (unique keys, required fields, allowed values). |
| 52 | Index | A data structure enabling fast lookups; a tradeoff between write cost and query performance. |
| 53 | Migration | A controlled change to persistent storage schema/data with a reversible or safe forward-only path. |
| 54 | Architecture Diagram | A model showing components and how data/control flows between them. |
| 55 | C4 Model | A layered architecture diagram approach (Context, Container, Component, Code). |
| 56 | API Contract | A formal definition of endpoints, request/response shapes, errors, and auth behavior. |
| 57 | OpenAPI | A standard format to describe HTTP APIs; used to generate clients, docs, and tests. |
| 58 | Error Budget | An allowed amount of failure/unavailability used to balance velocity vs reliability. |
| 59 | Observability | Instrumentation enabling understanding of system state via logs, metrics, traces, and dashboards. |
| 60 | Logging (Software) | Structured records of events/errors for debugging and audit. Not to be confused with protocol logs. |
| 61 | Metrics | Numeric measurements (latency, throughput, error rate) used to monitor health and performance. |
| 62 | Tracing | Correlated event data across services/components to track end-to-end request flows. |
| 63 | Security Boundary | A defined separation where trust changes (client ↔ server, public ↔ private network). |
| 64 | Secrets Handling | Policies preventing API keys/tokens/passwords from being committed or logged. |
| 65 | Drift | Divergence between implementation and written specs/design (or between modules over time). |
| 66 | Drift Protection | Verification steps that ensure changes remain aligned with specs and do not silently change behavior. |
| 67 | Spec | A written definition of desired behavior; the source of truth for correctness. |
| 68 | Design Doc | A written plan for how to build something, including tradeoffs and alternatives. |
| 69 | Engineering Design | The technical blueprint: architecture, stack, repo structure, testing commands, and rationale. |
| 70 | Product Spec | The behavioral requirements: features, rules, edge cases, errors, acceptance criteria, test cases. |
| 71 | Product Flow | End-to-end user journey definitions showing state transitions and major screens/actions. |
| 72 | Wireframe | A low-fidelity visual/structural representation of a UI layout and flow. |
| 73 | Refactor | Internal code changes that preserve external behavior while improving structure or maintainability. |
| 74 | Regression | A bug where previously working behavior breaks due to a change elsewhere. |
| 75 | Unit Test | A test of a small component/function in isolation, typically fast and deterministic. |
| 76 | Integration Test | A test covering interactions between components (e.g., API + DB), usually slower than unit tests. |
| 77 | End-to-End Test | A full-system test simulating user behavior across UI/API/storage. |
| 78 | UAT | User Acceptance Testing: validation by a human that behavior matches expectations and UX makes sense. |
| 79 | Release Artifact | The built output delivered to users (binary, docker image, web build, package). |
| 80 | Deployment | The act of making the artifact available in the target environment (production/staging). |
| 81 | Rollback | Returning to a previous known-good version after a failed deployment or critical bug. |
| 82 | Feature Flag | A mechanism to enable/disable features at runtime without redeploying. |
| 83 | Backward Compatibility | The property that new versions continue to work with existing data/clients/contracts. |
| 84 | Technical Debt | Known suboptimal choices made for speed that require future work to reduce risk or cost. |
| 85 | Threat Model | A structured analysis of potential attackers, assets, and attack paths. |
| 86 | Risk Register | A list of known risks, their likelihood/impact, and mitigations. |
| 87 | Feasibility Analysis | Evaluation of whether the idea can be built with available tools/time/constraints. |
| 88 | Cost/Benefit Analysis | Estimation comparing effort/cost to value/impact to decide priorities. |
| 89 | Performance Budget | A fixed limit for latency, memory, bundle size, etc used to prevent slow creep. |
| 90 | Accessibility | Designing and building so users with disabilities can use the product effectively (a11y). |
| 91 | Internationalization | Structuring software to support multiple locales/languages (i18n). |
| 92 | CI/CD | Automated pipelines for building, testing, and deploying changes. |
| 93 | Linter | A tool that enforces style rules and catches potential bugs statically. |
| 94 | Formatter | A tool that rewrites code to a consistent style, reducing diff noise. |
| 95 | Static Analysis | Automated reasoning about code (types, security scanning, complexity) without running it. |
| 96 | Code Review | Human (or agent) review of changes to catch issues before merging. |
| 97 | Changelog | A human-readable list of notable changes between releases. |
| 98 | Semantic Versioning | A versioning scheme (MAJOR.MINOR.PATCH) communicating breaking vs additive changes. |
| 99 | Incident | An unplanned outage or major degradation requiring coordinated response. |
| 100 | Postmortem | A structured write-up after an incident describing impact, cause, and prevention. |


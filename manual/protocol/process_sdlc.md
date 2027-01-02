# protocol/process_sdlc.md (Idea → Production SDLC)

- STATUS: DRAFT
- PURPOSE: Define the rigorous “Idea to Production” lifecycle for software, mapping industry standards to autonomous agent actions.

## 1) Conception & Planning
Goal: define what to build and why, ensuring feasibility before writing code.

| Standard Industry Step | Deliverables | Agentic Equivalent (Driver-first) |
|---|---|---|
| Idea generation | Product vision, target audience, use cases | User seed (`protocol/ORIGINAL_DESCRIPTION.md`) is treated as immutable truth; agent refines via derived docs, not by rewriting the seed. |
| Feasibility analysis | Feasibility report, cost/benefit, risk register | Tool discovery + capability check; log risks/unknowns; request clarifications early. |
| Requirements gathering | BRD, user stories, non-functional requirements | Phase 1 Analysis library docs; produce structured spec artifacts. |

## 2) System Analysis & Design
Goal: blueprint the solution; deeply understand behavior before implementation.

| Standard Industry Step | Deliverables | Agentic Equivalent (Driver-first) |
|---|---|---|
| UX/UI design | Wireframes, user flows, mockups | Text-based UI spec and flows (docs), diagrams when useful. |
| System architecture | Architecture diagrams, stack selection, API definitions | Phase 2 Architecture docs; record decisions, tradeoffs, and constraints. |
| Data modeling | ERD, schema | Data model doc before schema/ORM code. |
| Test planning | Test strategy, traceability | Persist `VERIFICATION_COMMAND` and per-feature acceptance criteria/test cases. |

## 3) Implementation (Coding)
Goal: translate designs into executable code, incrementally and safely.

| Standard Industry Step | Deliverables | Agentic Equivalent (Driver-first) |
|---|---|---|
| Environment setup | IDE config, lint/format, CI config | Discover toolchain, install deps, run baseline build/test. |
| Development | Source code + unit tests | Micro-steps: touch one file; ≤50 code lines; verify; commit. |
| Code review | PR review, static analysis | Self-review + verification loop; stop on repeated failure (3-strike). |

## 4) Verification (Testing)
Goal: ensure the software works as intended and matches the spec.

| Standard Industry Step | Deliverables | Agentic Equivalent (Driver-first) |
|---|---|---|
| Unit testing | Coverage + pass/fail logs | Run the project’s `VERIFICATION_COMMAND` continuously. |
| Integration testing | API/E2E suites | Add targeted integration tests when risk is high. |
| UAT | Sign-off | Human gate: the user verifies behavior; approvals are logged. |

## 5) Deployment & Maintenance
Goal: deliver value and keep it running.

| Standard Industry Step | Deliverables | Agentic Equivalent (Driver-first) |
|---|---|---|
| Release | Artifacts, release notes | Produce reproducible build artifacts and a final handoff log. |
| Deployment | IaC, live URL | Often user-owned; protocol can prepare but may not execute. |
| Maintenance | Hotfixes, monitoring | New seeds can restart automation for changes/bugs. |


# ICPM AI — System Architecture

## 1. Architecture Overview

ICPM AI follows a modular monolith architecture.

The initial system consists of a React frontend, FastAPI backend, PostgreSQL database, Redis background-job infrastructure, AI orchestration modules, and isolated execution environments.

## 2. High-Level Components

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS

Responsibilities:
- User interface
- Authentication screens
- Workspace and project management
- Discovery conversations
- Document review and approval
- Generated application preview
- Execution and deployment status

### Backend API
- Python
- FastAPI
- SQLAlchemy
- Alembic

Responsibilities:
- Authentication and authorization
- Project and workspace management
- Workflow orchestration
- Approval management
- Integration management
- API validation
- Audit events

### Database
PostgreSQL stores:
- Users and organizations
- Workspaces and memberships
- Projects and ideas
- Discovery sessions
- Requirements and document versions
- Architecture designs
- Tasks and milestones
- Agent runs
- Approvals
- Integrations
- Repositories and environments
- Test runs and deployments
- Audit logs and usage records

### Background Processing
Redis and Celery handle:
- AI generation jobs
- Long-running workflows
- Code generation
- Automated testing
- Deployment tasks
- Retryable background operations

### AI Orchestration
The AI orchestration layer coordinates specialized responsibilities:
- Product discovery
- Requirements and PRD
- Architecture
- Planning
- UI/UX
- Frontend generation
- Quality assurance
- DevOps
- Operations

A central orchestrator controls execution and approval checkpoints.

### Execution Engine
Docker-based isolated environments execute generated frontend applications.

Execution must enforce:
- CPU limits
- Memory limits
- Time limits
- Network restrictions where appropriate
- Filesystem isolation
- Safe handling of secrets

### Provider Integrations
Provider adapters abstract external services.

Initial integration targets:
- AI model providers
- GitHub
- Vercel
- Railway
- AWS

## 3. Architecture Flow

1. User submits a software idea through the frontend.
2. FastAPI validates and stores the project.
3. Discovery workflow gathers missing requirements.
4. AI orchestration generates the PRD.
5. User reviews and approves the PRD.
6. Architecture and planning workflows generate technical documents.
7. User approves the architecture and plan.
8. Frontend generation produces application code.
9. Execution engine runs the generated application.
10. QA workflows perform automated checks.
11. User approves the code artifact.
12. GitHub integration manages source control.
13. Deployment workflow requests explicit approval.
14. Provider adapter performs the approved deployment.
15. The platform records deployment status and URL.

## 4. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS |
| API | FastAPI |
| Language | Python |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Migrations | Alembic |
| Queue | Redis |
| Worker | Celery |
| Execution | Docker |
| Source Control | Git, GitHub |
| CI/CD | GitHub Actions |
| Infrastructure | Terraform |
| Monitoring | Prometheus, Grafana |

## 5. Security Architecture

- JWT-based authentication.
- Role-based authorization.
- Encrypted provider credentials.
- Least-privilege provider permissions.
- Isolated execution containers.
- Resource and execution-time limits.
- Approval bound to an exact artifact version.
- Sensitive-action approval.
- Audit logging.
- Secret redaction in logs.
- Input validation and secure API design.

## 6. Deployment Architecture

Development:
- Frontend and backend run locally.
- PostgreSQL and Redis run through Docker.
- Generated applications execute in isolated containers.

Production:
- Frontend deployed through a supported frontend hosting provider.
- Backend deployed in a managed or containerized environment.
- PostgreSQL hosted through a managed database service.
- Redis used for background processing.
- Workers process asynchronous workflows.
- Prometheus and Grafana provide observability.

## 7. Architectural Decisions

- Start with a modular monolith.
- Keep AI and deployment providers interchangeable.
- Separate background processing from API request handling.
- Isolate untrusted generated code.
- Require human approval for sensitive actions.
- Design for future full-stack generation without implementing it in the initial MVP.
- Avoid premature microservices complexity.

## 8. Future Architecture Evolution

The platform may evolve toward independently scalable services when workload and operational requirements justify that complexity.

Potential future areas:
- Distributed agent orchestration
- Dedicated execution clusters
- Full-stack generation
- Advanced team collaboration
- Production infrastructure management

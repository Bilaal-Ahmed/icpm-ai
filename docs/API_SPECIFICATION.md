# ICPM AI — API Specification

## 1. API Conventions

- Base path: /api/v1
- Protocol: HTTPS in production
- Data format: JSON
- Authentication: Bearer JWT
- API documentation: OpenAPI / Swagger
- Versioning: URL-based

## 2. Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /auth/register | Register user |
| POST | /auth/login | Authenticate user |
| POST | /auth/refresh | Refresh access token |
| GET | /auth/me | Get current user |

## 3. Workspaces

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /workspaces | Create workspace |
| GET | /workspaces | List workspaces |
| GET | /workspaces/{id} | Get workspace |
| PATCH | /workspaces/{id} | Update workspace |
| DELETE | /workspaces/{id} | Archive workspace |

## 4. Projects

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /workspaces/{workspace_id}/projects | Create project |
| GET | /workspaces/{workspace_id}/projects | List projects |
| GET | /projects/{id} | Get project |
| PATCH | /projects/{id} | Update project |
| DELETE | /projects/{id} | Archive project |

## 5. Discovery

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /projects/{id}/discovery | Start discovery |
| GET | /projects/{id}/discovery | Get discovery session |
| POST | /projects/{id}/discovery/messages | Submit answer |

## 6. Requirements and Documents

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /projects/{id}/prd/generate | Generate PRD |
| GET | /projects/{id}/documents | List documents |
| GET | /documents/{id} | Get document |
| GET | /documents/{id}/versions | List versions |

## 7. Architecture and Planning

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /projects/{id}/architecture/generate | Generate architecture |
| GET | /projects/{id}/architecture | Get architecture |
| POST | /projects/{id}/plan/generate | Generate project plan |
| GET | /projects/{id}/plan | Get project plan |

## 8. Approvals

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /projects/{id}/approvals | List pending approvals |
| POST | /approvals/{id}/approve | Approve artifact |
| POST | /approvals/{id}/reject | Reject artifact |

## 9. Code Generation and Execution

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /projects/{id}/code/generate | Generate frontend |
| GET | /projects/{id}/code | Get generated artifact |
| POST | /projects/{id}/executions | Start execution |
| GET | /executions/{id} | Get execution status |
| POST | /executions/{id}/stop | Stop execution |

## 10. GitHub Integration

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /integrations/github/connect | Connect GitHub |
| GET | /integrations | List integrations |
| POST | /projects/{id}/repositories | Link repository |
| POST | /projects/{id}/repositories/push | Push approved code |

## 11. Quality Assurance

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /projects/{id}/tests | Start quality checks |
| GET | /tests/{id} | Get test results |

## 12. Deployment

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /projects/{id}/deployments | Request deployment |
| GET | /projects/{id}/deployments | List deployments |
| GET | /deployments/{id} | Get deployment status |
| POST | /deployments/{id}/rollback | Request rollback |

## 13. Audit Logs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /projects/{id}/audit-logs | Get project audit history |

## 14. Standard Error Response

Errors should use a consistent JSON structure:

    {
      "error": {
        "code": "VALIDATION_ERROR",
        "message": "Invalid request data",
        "details": []
      }
    }

## 15. API Security

- Validate all request inputs.
- Enforce authentication and authorization.
- Check workspace and project ownership.
- Apply rate limits to sensitive endpoints.
- Never expose provider credentials.
- Require explicit approval for sensitive actions.
- Associate approvals with exact artifact versions.
- Record important operations in audit logs.

## 16. Implementation Note

This document defines the planned API contract. Endpoints will be implemented incrementally as their corresponding features are developed.

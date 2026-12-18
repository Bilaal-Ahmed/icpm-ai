# ICPM AI — Database Schema

## 1. Database

- Primary database: PostgreSQL
- ORM: SQLAlchemy
- Migrations: Alembic
- Identifier strategy: UUID
- Timestamps: UTC

## 2. Core Entities

### users
- id: UUID, Primary Key
- full_name: VARCHAR(150)
- email: VARCHAR(255), Unique
- password_hash: TEXT
- is_active: BOOLEAN
- created_at: TIMESTAMP
- updated_at: TIMESTAMP

### organizations
- id: UUID, Primary Key
- name: VARCHAR(150)
- owner_id: UUID, Foreign Key → users.id
- created_at: TIMESTAMP

### memberships
- id: UUID, Primary Key
- organization_id: UUID, Foreign Key → organizations.id
- user_id: UUID, Foreign Key → users.id
- role: VARCHAR(30)
- created_at: TIMESTAMP
- Unique constraint: organization_id + user_id

### projects
- id: UUID, Primary Key
- organization_id: UUID, Foreign Key → organizations.id
- created_by: UUID, Foreign Key → users.id
- name: VARCHAR(150)
- description: TEXT
- status: VARCHAR(30)
- created_at: TIMESTAMP
- updated_at: TIMESTAMP

### ideas
- id: UUID, Primary Key
- project_id: UUID, Foreign Key → projects.id
- raw_idea: TEXT
- created_by: UUID, Foreign Key → users.id
- created_at: TIMESTAMP

### discovery_sessions
- id: UUID, Primary Key
- project_id: UUID, Foreign Key → projects.id
- status: VARCHAR(30)
- conversation_data: JSONB
- created_at: TIMESTAMP
- updated_at: TIMESTAMP

### requirements
- id: UUID, Primary Key
- project_id: UUID, Foreign Key → projects.id
- title: VARCHAR(255)
- description: TEXT
- requirement_type: VARCHAR(30)
- priority: VARCHAR(20)
- acceptance_criteria: JSONB
- created_at: TIMESTAMP

### documents
- id: UUID, Primary Key
- project_id: UUID, Foreign Key → projects.id
- document_type: VARCHAR(50)
- current_version_id: UUID, Nullable
- created_at: TIMESTAMP

### document_versions
- id: UUID, Primary Key
- document_id: UUID, Foreign Key → documents.id
- version_number: INTEGER
- content: JSONB
- status: VARCHAR(30)
- created_by: UUID, Foreign Key → users.id
- created_at: TIMESTAMP
- Unique constraint: document_id + version_number

### architecture_designs
- id: UUID, Primary Key
- project_id: UUID, Foreign Key → projects.id
- content: JSONB
- version_number: INTEGER
- created_at: TIMESTAMP

### milestones
- id: UUID, Primary Key
- project_id: UUID, Foreign Key → projects.id
- title: VARCHAR(255)
- description: TEXT
- sequence_number: INTEGER
- status: VARCHAR(30)

### tasks
- id: UUID, Primary Key
- milestone_id: UUID, Foreign Key → milestones.id
- title: VARCHAR(255)
- description: TEXT
- status: VARCHAR(30)
- priority: VARCHAR(20)
- assigned_agent: VARCHAR(50)
- created_at: TIMESTAMP

### agent_runs
- id: UUID, Primary Key
- project_id: UUID, Foreign Key → projects.id
- agent_type: VARCHAR(50)
- status: VARCHAR(30)
- input_data: JSONB
- output_data: JSONB, Nullable
- started_at: TIMESTAMP
- completed_at: TIMESTAMP, Nullable

### approvals
- id: UUID, Primary Key
- project_id: UUID, Foreign Key → projects.id
- requested_by: UUID, Foreign Key → users.id
- approved_by: UUID, Nullable, Foreign Key → users.id
- action_type: VARCHAR(50)
- artifact_type: VARCHAR(50)
- artifact_version: VARCHAR(100)
- status: VARCHAR(30)
- decision_note: TEXT, Nullable
- created_at: TIMESTAMP
- decided_at: TIMESTAMP, Nullable

### integrations
- id: UUID, Primary Key
- organization_id: UUID, Foreign Key → organizations.id
- provider: VARCHAR(50)
- external_account_id: VARCHAR(255)
- encrypted_credentials: TEXT
- status: VARCHAR(30)
- created_at: TIMESTAMP

### repositories
- id: UUID, Primary Key
- project_id: UUID, Foreign Key → projects.id
- provider: VARCHAR(50)
- external_repository_id: VARCHAR(255)
- repository_url: TEXT
- default_branch: VARCHAR(100)
- created_at: TIMESTAMP

### environments
- id: UUID, Primary Key
- project_id: UUID, Foreign Key → projects.id
- name: VARCHAR(100)
- environment_type: VARCHAR(30)
- configuration: JSONB
- created_at: TIMESTAMP

### test_runs
- id: UUID, Primary Key
- project_id: UUID, Foreign Key → projects.id
- environment_id: UUID, Nullable, Foreign Key → environments.id
- status: VARCHAR(30)
- results: JSONB
- started_at: TIMESTAMP
- completed_at: TIMESTAMP, Nullable

### deployments
- id: UUID, Primary Key
- project_id: UUID, Foreign Key → projects.id
- environment_id: UUID, Foreign Key → environments.id
- provider: VARCHAR(50)
- deployment_url: TEXT, Nullable
- status: VARCHAR(30)
- external_deployment_id: VARCHAR(255)
- created_at: TIMESTAMP

### audit_logs
- id: UUID, Primary Key
- organization_id: UUID, Foreign Key → organizations.id
- actor_id: UUID, Nullable, Foreign Key → users.id
- action: VARCHAR(100)
- resource_type: VARCHAR(50)
- resource_id: UUID
- metadata: JSONB
- created_at: TIMESTAMP

### usage_records
- id: UUID, Primary Key
- organization_id: UUID, Foreign Key → organizations.id
- user_id: UUID, Foreign Key → users.id
- project_id: UUID, Nullable, Foreign Key → projects.id
- usage_type: VARCHAR(50)
- quantity: NUMERIC
- unit: VARCHAR(30)
- recorded_at: TIMESTAMP

## 3. Relationship Overview

- One user can own multiple organizations.
- Organizations can have multiple members.
- Organizations can contain multiple projects.
- Projects can contain ideas, discovery sessions, requirements, documents, architecture designs, milestones, tasks, and agent runs.
- Documents can have multiple versions.
- Projects can have multiple approvals, repositories, environments, test runs, and deployments.
- Organizations can have multiple integrations and audit logs.
- Usage records track consumption by organization, user, and optionally project.

## 4. Data Integrity and Security

- Use foreign keys for relational integrity.
- Add indexes to frequently queried foreign keys and status fields.
- Enforce unique email addresses and membership pairs.
- Store passwords as secure hashes, never plaintext.
- Encrypt integration credentials at rest.
- Never store provider secrets in application logs.
- Use transactions for approval and deployment state changes.
- Apply organization-level access control to tenant-owned data.
- Use Alembic migrations for schema changes.

## 5. Implementation Notes

This is the initial logical schema for the MVP. Physical table creation will be introduced incrementally as features are implemented. Review nullable fields, deletion policies, indexes, and enum constraints before production deployment.

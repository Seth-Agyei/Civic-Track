
# CivicTrack DevOps and Container Deployment

## 1. Overview

This document describes the DevOps practices, container configuration, continuous integration and deployment workflow, and production hosting setup for CivicTrack.

CivicTrack is a Ghanaian public infrastructure reporting platform. Its deployment architecture separates the frontend, backend API and PostgreSQL database.

The project uses Docker for containerization, GitHub Actions for automated checks and container image publishing, GitHub Container Registry (GHCR) for image storage, and Render for production hosting.

## 2. System Architecture

The application consists of three main components:

| Component | Technology | Responsibility |
|---|---|---|
| Frontend | React 19, Vite, Nginx | User interface and client-side routing |
| Backend | Node.js 24, Express 5, Sequelize 6 | REST API, authentication and application logic |
| Database | PostgreSQL 16 | Persistent application data |

### 2.1 Frontend

The frontend is a React application built using Vite.

Responsibilities include:
- User registration and login.
- Role-based dashboards.
- Infrastructure report submission and tracking.
- Administrator management interfaces.
- Department Personnel interfaces.
- Communication with the backend REST API.

The production container uses Nginx to serve the built frontend application.

The frontend Docker image is published as:

`ghcr.io/seth-agyei/civic-track-frontend`

### 2.2 Backend

The backend is a Node.js application using Express 5 and Sequelize 6.

Responsibilities include:
- Authentication and authorization.
- User and role management.
- Department and category management.
- Infrastructure report management.
- Report assignment and status updates.
- Database communication.

The backend API uses port `7799` by default.

The backend Docker image is published as:

`ghcr.io/seth-agyei/civic-track-backend`

### 2.3 Database

CivicTrack uses PostgreSQL 16.

Sequelize manages database connectivity, models and migrations.

Database credentials are supplied through environment variables rather than hardcoded in application source files.

## 3. Docker Configuration

Docker is used to package the application components into containers.

The backend and frontend have separate Docker configurations.

The local Docker Compose configuration is located in:

`Backend/docker-compose.yml`

It manages the local PostgreSQL database and PgAdmin services.

The local database container is named:

`civictrack-db`

The local PostgreSQL container uses port `5432` internally and host port `5544`.

Docker Compose is primarily used for local development and database management. The production deployment uses separate Render services.

## 4. GitHub Container Registry

CivicTrack uses GitHub Container Registry (GHCR) to store Docker images.

Published images:

| Component | Image |
|---|---|
| Backend | `ghcr.io/seth-agyei/civic-track-backend` |
| Frontend | `ghcr.io/seth-agyei/civic-track-frontend` |

The images support deployment without requiring the production hosting environment to build directly from the source repository.

## 5. Continuous Integration and Deployment

GitHub Actions automates application validation and Docker image publishing.

The workflow is located at:

`.github/workflows/backend-ci.yml`

### 5.1 Pull Request Checks

When changes are submitted through a pull request, the workflow performs validation checks.

These include:
- Frontend dependency installation.
- Frontend ESLint checks.
- Frontend production build.
- Backend dependency installation.
- Backend JavaScript syntax checks.
- Backend Docker image build.
- Frontend Docker image build.

Pull request validation does not publish production container images.

### 5.2 Main Branch Image Publishing

When changes are pushed to the `main` branch, the workflow builds and publishes the backend and frontend images to GHCR.

The published tags include the commit SHA and `latest`.

### 5.3 Version Tags

When a version tag is pushed, the workflow publishes images using the commit SHA and version tag.

### 5.4 Manual Workflow Execution

Manual workflow execution through GitHub Actions performs the configured build operations without automatically publishing images.

### 5.5 Frontend Build Variable

The frontend API URL is configured using the GitHub repository variable:

`VITE_API_BASE_URL`

This is a Vite build-time variable. Changing it requires a new frontend build and deployment.

## 6. Environment Configuration

Sensitive configuration values must be provided through environment variables.

They must not be committed to GitHub.

### 6.1 Backend Environment Variables

The backend uses the following configuration variables:

| Variable | Purpose |
|---|---|
| `NODE_ENV` | Application environment |
| `API_PORT` | Backend API port |
| `DIALECT` | Database dialect |
| `DB_HOST` | Database hostname |
| `DB_PORT` | Database port |
| `DB_NAME` | Database name |
| `DB_USER` | Database username |
| `DB_PASSWORD` | Database password |
| `API_KEY` | Application API key |
| `AUTH_API_JWT_SECRET_KEY` | JWT authentication secret |
| `CORS_ORIGIN` | Permitted frontend origin |
| `TRUST_PROXY_HOPS` | Trusted proxy configuration |
| `DB_SSL` | Enables optional database SSL configuration |

The actual values must be configured securely in the relevant deployment environment.

### 6.2 Frontend Environment Variable

The frontend uses:

`VITE_API_BASE_URL`

This variable identifies the backend API base URL.

It is embedded during the Vite production build and must be configured before building the frontend image.

## 7. Database Migrations and Seeders

Sequelize migrations are used to create and update the database schema.

Seeders populate the initial reference data required by CivicTrack.

Database migrations are not automatically executed whenever the backend starts.

They must be applied deliberately as part of the deployment process.

Production migration command:

```bash
npx sequelize-cli db:migrate --env production
```

Production seeder command:

```bash
npx sequelize-cli db:seed:all --env production
```

### 7.1 Production Database Initialization

The Render PostgreSQL database was initialized using 13 successful migrations.

The initial seeders created the following reference data:

| Reference Data | Records |
|---|---:|
| Roles | 3 |
| Departments | 6 |
| Categories | 10 |
| Total | 19 |

The seeded roles are:
- Citizen
- Administrator
- Responsible Department Personnel

The seeded departments are:
- Roads and Bridges
- Street Lighting
- Water and Sewerage
- Waste Management
- Drainage
- Municipal Works

Categories are associated with their respective departments.

## 8. Administrator Account Initialization

The initial Administrator account is created using the backend script:

`Backend/src/scripts/createAdmin.js`

Run the script from the Backend directory:

```bash
node src/scripts/createAdmin.js
```

The script interactively collects the Administrator's account details, identifies the Administrator role and hashes the password before saving the account.

Administrator credentials must be supplied securely.

They must not be committed to the repository or included in project documentation.

Department Personnel accounts are created and managed by Administrators through the application. They are not created through public self-registration.

## 9. Render Production Deployment

CivicTrack is deployed to Render using separate frontend, backend and PostgreSQL services.

### 9.1 Production Services

| Component | Render Service | Production URL / Details |
|---|---|---|
| Frontend | `civictrack-frontend` | https://civictrack-frontend-095g.onrender.com |
| Backend | `civictrack-backend` | https://civictrack-backend-4lpq.onrender.com |
| Database | `civictrack-db` | Managed PostgreSQL |
| Database name | — | `civictrack_db_huu0` |
| Region | — | Frankfurt |

### 9.2 Frontend Production Configuration

The frontend is configured to communicate with the production backend using:

```env
VITE_API_BASE_URL=https://civictrack-backend-4lpq.onrender.com/api/v1
```

This variable is configured in the Render frontend service environment settings.

Because Vite variables are build-time values, a new frontend build and deployment are required when the API URL changes.

### 9.3 Backend Production Configuration

The backend runs as a separate Render service.

Its production configuration includes:

```env
NODE_ENV=production
API_PORT=7799
DIALECT=postgres
DB_PORT=5432
DB_SSL=true
CORS_ORIGIN=https://civictrack-frontend-095g.onrender.com
```

The actual database hostname, database username, password and authentication secrets are configured securely in Render.

The backend connects to the PostgreSQL service through Render's private database connection.

The Sequelize connection configuration supports optional SSL when `DB_SSL=true`.

### 9.4 Production Database Setup

The production PostgreSQL database was initialized by applying the Sequelize migrations and seeders.

The 13 migrations and three seeders completed successfully.

The production database was verified to contain:
- 3 roles.
- 6 departments.
- 10 categories.

Database migrations and seeders are controlled deployment operations and should not be run automatically on every application startup.

### 9.5 Production Administrator Setup

The initial production Administrator account was created using:

```bash
node src/scripts/createAdmin.js
```

The script was executed with the production database environment configured securely.

The Administrator account was subsequently used to verify production authentication and management functionality.

### 9.6 Production Verification

Production testing confirmed successful operation of the following:

- Administrator login and dashboard.
- Department management.
- Category management.
- Citizen registration and login.
- Citizen dashboard.
- Report submission.
- Report tracking.
- Citizen profile.
- Department Personnel login and dashboard.
- Assigned report management.
- Report status updates.
- Cross-role report workflow.

The complete report lifecycle was tested:

1. A Citizen submits an infrastructure report.
2. An Administrator views the submitted report.
3. The Administrator assigns the report to a department.
4. Responsible Department Personnel views the assigned report.
5. Department Personnel updates the report status.
6. The Citizen tracks the updated report status.

### 9.7 Outstanding Production Features

The following features remain outstanding in the production deployment:

| Feature | Production Status |
|---|---|
| Report photo upload | Not available |
| Notifications | Not available |

These features require further implementation and production verification.

Detailed results are recorded in:

`Docs/testing/system-test-results.md`

## 10. Deployment Security and Maintenance

The following practices must be maintained:

- Keep database credentials and application secrets out of source control.
- Store production environment variables securely in Render.
- Never commit `.env` files or temporary credential files.
- Use HTTPS for production frontend and backend communication.
- Keep the backend CORS configuration aligned with the deployed frontend origin.
- Apply database migrations deliberately.
- Verify database connectivity after deployment changes.
- Rebuild the frontend when Vite build-time environment variables change.
- Verify application functionality after production deployments.
- Keep dependencies and Docker base images updated.
- Complete and test outstanding features before declaring full feature completion.

## 11. Local Verification

Before submitting frontend changes, run the required checks from the `Frontend` directory:

```bash
npm run lint
npm run build
```

Backend changes should also be validated using the project's available dependency installation and syntax-checking procedures.

Docker images should be built and tested before being considered ready for deployment.

## 12. Deployment Summary

CivicTrack uses Docker and GitHub Actions to support containerized application builds and automated validation.

GitHub Container Registry stores the published frontend and backend images.

Render hosts the production frontend, backend and PostgreSQL database.

Production deployment has been completed, and the core application workflow has been verified across the Administrator, Citizen and Responsible Department Personnel roles.

Report photo upload and notifications remain outstanding and must be completed before the platform can be considered fully feature-complete.

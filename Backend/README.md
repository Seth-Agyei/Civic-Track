# CivicTrack GH – Backend

## Overview

CivicTrack GH is a web-based civic reporting platform that allows
residents in Ghana to report public infrastructure problems and track
their resolution.

The backend provides a REST API responsible for authentication, user
management, report submission, report tracking, department management
and category management.

## Technology Stack

- Node.js
- Express.js
- PostgreSQL 16
- Sequelize ORM
- Sequelize CLI
- JSON Web Tokens (JWT)
- bcrypt
- Joi
- Docker and Docker Compose

## Project Structure

```text
Backend/
├── env/
│   └── .env.example
├── src/
│   ├── config/
│   ├── controllers/
│   ├── db/
│   │   ├── migrations/
│   │   ├── models/
│   │   └── seeders/
│   ├── libraries/
│   ├── middlewares/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── api.js
│   └── server.js
├── .dockerignore
├── .sequelizerc.cjs
├── docker-compose.yml
├── Dockerfile
├── package-lock.json
├── package.json
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Docker and Docker Compose
- PostgreSQL, if not using Docker

### 1. Navigate to the backend directory

```bash
cd Backend
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure environment variables

Create a local `.env` file using the supplied environment template.

```bash
cp env/.env.example .env
```

Update the environment variables to match your local or production
environment.

## Environment Variables

| Variable | Description |
|---|---|
| `NODE_ENV` | Application environment |
| `API_PORT` | Backend API port |
| `DIALECT` | Database dialect |
| `DB_USER` | Database username |
| `DB_PASSWORD` | Database password |
| `DB_NAME` | Database name |
| `DB_HOST` | Database host |
| `DB_PORT` | Database connection port |
| `DB_CONTAINER_PORT` | PostgreSQL container port |
| `PGADMIN_EMAIL` | pgAdmin login email |
| `PGADMIN_PASSWORD` | pgAdmin login password |
| `PGADMIN_PORT` | pgAdmin host port |
| `PGADMIN_CONTAINER_PORT` | pgAdmin container port |
| `API_KEY` | API security key |
| `AUTH_API_JWT_SECRET_KEY` | JWT authentication secret |
| `CORS_ORIGIN` | Allowed frontend origin |
| `TRUST_PROXY_HOPS` | Number of trusted proxy hops |

Real passwords, API keys and JWT secrets must never be committed to
GitHub or published in documentation.

## Database Setup

### 1. Start the PostgreSQL container

From the `Backend` directory, run:

```bash
docker compose up -d civictrack-db
```

The supplied Docker Compose configuration uses PostgreSQL 16.

Default local database settings:

| Setting | Value |
|---|---|
| Database | `civictrack_db` |
| Host | `127.0.0.1` |
| Port | `5544` |
| Container port | `5432` |

The database values must match the configuration in your `.env` file.

### 2. Run database migrations

```bash
npm run migrations:run
```

Migrations create the database tables and define their relationships.

### 3. Run database seeders

```bash
npm run seed:run
```

Seeders initialize the application data, including roles, departments
and report categories.

Migrations must run successfully before executing the seeders.

## Running the Application

### Development mode

```bash
npm run dev
```

### Production mode

```bash
npm start
```

The default local backend address is:

```text
http://localhost:7799
```

The server registers model associations and verifies the database
connection before starting.

## API Endpoints

All API endpoints use the `/api/v1` prefix.

| Resource | Base Endpoint |
|---|---|
| Authentication | `/api/v1/auth` |
| Users | `/api/v1/users` |
| Reports | `/api/v1/reports` |
| Categories | `/api/v1/categories` |
| Departments | `/api/v1/departments` |

## User Roles

The backend supports three main user roles:

### Citizen

- Register and log in.
- Submit public infrastructure reports.
- View submitted reports.
- Track report status.
- Manage personal profile information.

### Administrator

- Manage user accounts.
- Manage departments.
- Manage report categories.
- View submitted reports.
- Assign reports to responsible departments.

### Responsible Department Personnel

- View assigned reports.
- Update report progress.
- Record resolution information.
- View completed reports.

Department personnel accounts are created by an administrator and linked
to the appropriate department.

## Security

The backend implements the following security mechanisms:

- Password hashing.
- JWT-based authentication.
- Role-based authorization.
- Cross-Origin Resource Sharing (CORS).
- Request validation.
- Rate limiting.
- Environment-based credential management.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm start` | Starts the backend server |
| `npm run migrations:run` | Applies database migrations |
| `npm run migrations:revert` | Reverts the latest migration |
| `npm run migrations:delete` | Reverts all migrations |
| `npm run seed:run` | Executes database seeders |
| `npm run seed:revert` | Reverts the latest seeder |
| `npm run seed:delete` | Reverts all seeders |
| `npm run migrations:generate` | Generates a migration file |
| `npm run seed:generate` | Generates a seeder file |

Migration and seeder deletion commands must be used carefully,
especially in production environments.

## Testing

The backend currently does not have an implemented automated test
suite. The existing `npm test` script is a placeholder.

## Deployment

The backend includes a Dockerfile for containerized deployment.

Production deployment requires:

- A hosted PostgreSQL database.
- Production environment variables.
- Database migrations and seeders.
- A secure JWT secret.
- The production frontend URL configured as `CORS_ORIGIN`.

For Docker image publishing, GitHub Actions and GHCR configuration,
see the [DevOps documentation](../Docs/DEVOPS.md).

For database connectivity, see the
[Database connection guide](../Docs/backend/database-connect.md).

## Project Repository

[GitHub – CivicTrack](https://github.com/Seth-Agyei/Civic-Track)
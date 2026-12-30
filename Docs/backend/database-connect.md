
# CivicTrack Database Connection and Configuration

## 1. Overview

CivicTrack uses PostgreSQL as its relational database management system and Sequelize as its Object-Relational Mapping (ORM) library.

The database stores application information, including:

- User accounts and roles.
- Departments and department personnel.
- Infrastructure issue categories.
- Citizen reports.
- Report assignments.
- Report status history.
- Report images.
- Comments.
- Notifications.

The project uses PostgreSQL 16 and Sequelize 6.

This document explains the local database configuration, Sequelize connection setup, production database configuration and database initialization process.

## 2. Local Development Database

### 2.1 Database Technology

| Component | Configuration |
|---|---|
| Database | PostgreSQL |
| Version | 16 |
| ORM | Sequelize 6 |
| Local database name | civictrack_db |
| Host | 127.0.0.1 |
| Host port | 5544 |
| Container port | 5432 |
| Database container | civictrack-db |

The local PostgreSQL database runs in a Docker container.

Docker Compose is used to manage the PostgreSQL and PgAdmin services.

### 2.2 Starting the Database

From the Backend directory, use Docker Compose to start the database services:

```bash
docker compose up -d
```

To check the running containers:

```bash
docker compose ps
```

To stop the services:

```bash
docker compose down
```

The database data is maintained through the configured Docker volume.

### 2.3 Local Environment Variables

The backend uses environment variables to configure database connectivity.

A local `.env` file contains the required configuration.

Example:

```env
NODE_ENV=development
DIALECT=postgres

DB_HOST=127.0.0.1
DB_PORT=5544
DB_NAME=civictrack_db
DB_USER=your_local_database_user
DB_PASSWORD=your_local_database_password
```

Replace the example credentials with the actual local database credentials.

The `.env` file must not be committed to GitHub.

## 3. Sequelize Database Connection

The central Sequelize connection is implemented in:

`Backend/src/libraries/DBConnections.js`

The connection imports the database configuration from:

`Backend/src/config/config.js`

The connection is responsible for:

- Establishing communication with PostgreSQL.
- Loading database connection settings from environment variables.
- Configuring the PostgreSQL dialect.
- Supporting optional SSL connections.
- Providing a database authentication test.

### 3.1 Database Configuration

The database configuration is centralized so that the application does not need hardcoded database credentials.

The application reads the database name, username, password, host, port and dialect from its environment configuration.

### 3.2 Connection Testing

The database connection module exports a `testConnection()` function.

This function calls Sequelize's `authenticate()` method to verify that the application can connect to the configured database.

A successful connection produces:

```text
Connection has been established successfully.
```

If the connection fails, the error is reported so that the database configuration can be investigated.

### 3.3 Optional SSL Support

The Sequelize connection supports optional SSL configuration.

The environment variable is:

```env
DB_SSL=true
```

When enabled, Sequelize uses SSL for the PostgreSQL connection.

When SSL is not enabled, the optional SSL settings are not applied.

This allows the same connection module to support local development and production database connections.

## 4. Database Models and Migrations

Sequelize models represent the application's database entities.

Database migrations define the creation and modification of database tables and constraints.

The migration files are located in:

`Backend/src/database/migrations/`

The migration process creates the database schema in a controlled and versioned manner.

The database includes tables for:

- Roles
- Users
- Departments
- Department Personnel
- Categories
- Reports
- Report Assignments
- Report Status History
- Report Images
- Comments
- Notifications

Additional migrations establish foreign-key and check constraints.

### 4.1 Running Local Migrations

From the Backend directory, run:

```bash
npx sequelize-cli db:migrate
```

To undo the most recently applied migration:

```bash
npx sequelize-cli db:migrate:undo
```

Migration rollback should be performed carefully, especially where existing application data may be affected.

## 5. Database Seeders

Seeders populate the database with initial reference data required by CivicTrack.

The seeder files are located in:

`Backend/src/database/seeders/`

The initial seed data includes:

- Application roles.
- Departments.
- Issue categories.

### 5.1 Running Local Seeders

From the Backend directory:

```bash
npx sequelize-cli db:seed:all
```

Seeders should be executed after the required database migrations have completed.

The initial reference data supports role-based access and the relationship between infrastructure categories and responsible departments.

## 6. Production Database Configuration

CivicTrack's production database is hosted on Render.

The production PostgreSQL service is separate from the local Docker database.

### 6.1 Production Database Details

| Item | Production Configuration |
|---|---|
| Hosting provider | Render |
| Database service | civictrack-db |
| Database engine | PostgreSQL |
| Database name | civictrack_db_huu0 |
| Region | Frankfurt |
| Database port | 5432 |

The production database is accessed by the deployed backend service through Render's private database connection.

Production database credentials are maintained securely in Render environment settings.

They must not be included in source code or project documentation.

### 6.2 Production Backend Environment

The backend production environment uses the following database-related variables:

```env
NODE_ENV=production
DIALECT=postgres
DB_HOST=your_render_database_host
DB_PORT=5432
DB_NAME=your_render_database_name
DB_USER=your_render_database_user
DB_PASSWORD=your_render_database_password
DB_SSL=true
```

The values shown above are placeholders.

Actual production credentials and connection details must be obtained from the Render service configuration.

The backend application uses the Render private database connection.

### 6.3 Production SSL Configuration

The database connection module supports optional SSL through:

```env
DB_SSL=true
```

This setting enables SSL configuration for PostgreSQL connections when required by the connection environment.

The production database connection must be tested after configuration changes.

## 7. Production Database Initialization

The Render production database was initialized using Sequelize migrations and seeders.

### 7.1 Production Migrations

A total of 13 migrations were successfully applied to the production database.

These migrations created the required database tables and constraints.

The production migration command was:

```bash
npx sequelize-cli db:migrate --env production
```

### 7.2 Production Seeders

The production seeders were executed using:

```bash
npx sequelize-cli db:seed:all --env production
```

Three seeders successfully populated the initial reference data.

### 7.3 Verified Production Reference Data

The production database was checked after initialization.

| Reference Data | Verified Records |
|---|---:|
| Roles | 3 |
| Departments | 6 |
| Categories | 10 |
| **Total** | **19** |

The three roles are:

1. Citizen
2. Administrator
3. Responsible Department Personnel

The six departments are:

1. Roads and Bridges
2. Street Lighting
3. Water and Sewerage
4. Waste Management
5. Drainage
6. Municipal Works

The ten categories are associated with their responsible departments.

The category `Other Public Infrastructure Issue` is assigned to Municipal Works.

## 8. Administrator Account Initialization

The initial production Administrator account was created using the existing backend script:

`Backend/src/scripts/createAdmin.js`

From the Backend directory, execute:

```bash
node src/scripts/createAdmin.js
```

The script:

1. Requests the Administrator's first name.
2. Requests the Administrator's last name.
3. Requests the email address.
4. Requests the phone number.
5. Requests the password.
6. Locates the Administrator role.
7. Hashes the password.
8. Creates the Administrator account.

The script must be executed with the correct production database environment configured.

Credentials must be supplied securely and must never be committed to source control.

Department Personnel accounts are created and managed by Administrators through the application.

They are not created through public self-registration.

## 9. Production Database Verification

The production database connection and initial reference data were verified successfully.

Verification confirmed:

- Successful PostgreSQL authentication.
- Successful Sequelize database connection.
- Successful identification of the production database.
- Successful retrieval of the Administrator role.
- Three application roles.
- Six departments.
- Ten categories.

The deployed application was also tested using the production database.

Administrator, Citizen and Responsible Department Personnel workflows were successfully verified.

## 10. Database Security and Maintenance

The following practices apply to both local development and production:

- Never commit database credentials to GitHub.
- Store sensitive configuration in environment variables.
- Keep local `.env` files excluded from version control.
- Do not expose production database passwords or connection strings.
- Apply migrations deliberately.
- Verify database connectivity after configuration changes.
- Back up important production database information.
- Review database constraints before modifying schema relationships.
- Avoid destructive migration operations without appropriate backups.
- Keep production and development database configurations separate.

## 11. Conclusion

CivicTrack uses PostgreSQL 16 and Sequelize 6 for relational data management.

The local development database runs through Docker Compose, while the production database is hosted on Render.

Sequelize migrations and seeders provide controlled database initialization.

The production database was successfully initialized, populated with the required reference data and connected to the deployed backend application.

The database infrastructure supports the core CivicTrack reporting workflow across Citizens, Administrators and Responsible Department Personnel.

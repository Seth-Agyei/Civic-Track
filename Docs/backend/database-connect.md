# CivicTrack – PostgreSQL Database Connection

## 1. Overview
CivicTrack uses PostgreSQL 16 as its relational database and Sequelize 6 as its ORM.

## 2. Database Configuration
The database connection is configured using environment variables stored in the Backend `.env` file.

The configuration is loaded through `src/config/config.js`.

## 3. Database Environment
- Database: PostgreSQL
- Database name: civictrack_db
- Host: 127.0.0.1
- Host port: 5544
- Container port: 5432
- ORM: Sequelize 6
- Database driver: pg

## 4. Docker Configuration
Docker Compose manages the PostgreSQL database container and PgAdmin.

The PostgreSQL container is named `civictrack-db`.

Port mapping:

`5544:5432`

## 5. Sequelize Connection
The database connection is implemented in:

`src/libraries/DBConnections.js`

The Sequelize instance uses the database credentials and settings from the central configuration file.

## 6. Connection Testing
A `testConnection()` function was implemented using Sequelize's `authenticate()` method.

The connection was tested successfully using:

`npm start`

Successful terminal output:

```text
Executing (default): SELECT 1+1 AS result
Connection has been established successfully.
```

## 7. Security
- Database credentials are stored in `.env`.
- The `.env` file is excluded from Git using `.gitignore`.
- An example environment file is provided without actual credentials.

## 8. Conclusion
The CivicTrack backend successfully connects to the PostgreSQL database through Sequelize. The database connection is ready for the implementation of the database schema and relationships.
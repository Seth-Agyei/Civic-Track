# SPRINT REVIEW – SPRINT 3

**Project:** CivicTrack – Ghana Civic Infrastructure Reporting Platform  
**Organization:** PrimeTek Africa – Codecamp Academy  
**Sprint:** Sprint 3 – Backend Foundation  
**Sprint Period:** 8 December – 15 December 2026  
**Product Owner:** Seth Agyei  
**Scrum Master:** Cristian Camilo  
**Developer:** Seth Agyei  

## 1. Sprint Goal

The goal of Sprint 3 was to establish the backend foundation of CivicTrack by implementing the database structure, configuring PostgreSQL connectivity, developing the REST API structure, and implementing essential backend functionality for user management, authentication, authorization, and infrastructure report management.

## 2. Work Completed

The following major deliverables were implemented:

1. **Backend Project Setup:** Established the Node.js and Express.js backend project structure and configured the required dependencies.
2. **Database Configuration:** Configured PostgreSQL using Docker Compose and established database connectivity through Sequelize.
3. **Database Schema:** Created and executed migrations for the 11 core database tables, including users, roles, departments, categories, reports, report assignments, report status histories, report images, comments, and notifications.
4. **Database Relationships:** Implemented Sequelize associations, foreign-key relationships, and database constraints.
5. **Database Seeders:** Created initial records for the three user roles, six responsible departments, and ten infrastructure report categories.
6. **API Structure:** Established the Express application, middleware, centralized error handling, route organization, and health-check endpoint.
7. **User Management:** Implemented user registration, retrieval, updates, account activation and deactivation, and password hashing.
8. **Authentication and Authorization:** Implemented JWT-based authentication, login functionality, and role-based access control for Administrators, Citizens, and Responsible Department Personnel.
9. **Report Management:** Implemented report creation, retrieval, updating, assignment, and status management.
10. **Category and Department Endpoints:** Implemented endpoints for retrieving available report categories and departments for frontend integration.
11. **Continuous Integration:** Configured GitHub Actions to install dependencies and perform backend JavaScript syntax checks.

## 3. Demonstration of Deliverables

The following functionalities were verified during development:

- Successful connection between the backend application and PostgreSQL.
- Successful execution of database migrations and seeders.
- Successful user registration and login.
- JWT token generation and validation.
- Rejection of unauthorized requests.
- Enforcement of role-based access restrictions.
- Successful retrieval of categories and departments.
- Successful loading and execution of backend routes.
- Successful GitHub Actions CI checks.

## 4. Challenges Encountered

Some challenges experienced during the sprint included:

- Configuring PostgreSQL and Docker connectivity.
- Managing Sequelize migrations, models, associations, and database constraints.
- Understanding and implementing JWT authentication and role-based authorization.
- Organizing controllers, services, routes, and middleware correctly.
- Resolving implementation issues identified during testing and code reviews.
- Managing the workload as a solo developer while following the Scrum workflow.

These challenges were addressed through debugging, reviewing implementation examples, testing individual components, and making corrections before merging changes.

## 5. Outstanding Work

Although the backend foundation has been established, the following work remains:

- Frontend development and integration.
- End-to-end testing of the complete application.
- Image upload and storage integration.
- Additional testing and validation of report management functionality.
- Final documentation and deployment preparation.

## 6. Overall Sprint Outcome

Sprint 3 established the essential backend foundation for CivicTrack. The database, API structure, user management, authentication, authorization, report management, and category and department retrieval functionalities have been implemented.

The completed backend provides the foundation for frontend integration and further development of the CivicTrack platform.
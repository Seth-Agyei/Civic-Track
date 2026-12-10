# CIVICTRACK – SPRINT 3 PLANNING DOCUMENT

## 1. Sprint Information

| Item | Details |
|---|---|
| Project | CivicTrack |
| Sprint | Sprint 3 |
| Sprint Name | Backend Foundation |
| Start Date | 08 December 2026 |
| End Date | 15 December 2026 |
| Duration | 1 Week |
| Product Owner | Seth Agyei |
| Scrum Master | Cristian Camilo |
| Development Team | Seth Agyei (Solo Developer) |
| Total Estimated Effort | 450 Points |
| GitHub Repository | https://github.com/Seth-Agyei/Civic-Track |

## 2. Sprint Goal

The goal of Sprint 3 is to establish the backend foundation of the CivicTrack application by selecting and documenting the backend technologies, setting up the backend project structure, configuring environment variables, establishing PostgreSQL database connectivity, implementing the database schema and relationships, creating the initial API structure, and testing the backend setup.

## 3. Sprint Background

CivicTrack is a civic reporting platform designed to help residents report community problems such as potholes, broken streetlights, water leaks and illegal dumping.

The platform will enable residents to submit reports, track report progress and receive updates. Responsible department personnel will manage assigned reports, while administrators will oversee the platform.

The previous sprint focused on system analysis, requirements documentation, diagrams and database design.

Sprint 3 will move the project towards backend implementation.

## 4. Selected Technology Stack

The following technologies have been selected for the CivicTrack backend:

| Component | Technology |
|---|---|
| Frontend | React.js + TypeScript |
| Backend Runtime | Node.js |
| Backend Framework | Express.js |
| Backend Language | TypeScript |
| Database | PostgreSQL |
| Geographic Extension | PostGIS |
| Image Storage | Cloudinary |
| Email Service | Resend |
| Development Environment | Docker |

### Reasons for Technology Selection

**Node.js:** Provides the runtime environment for executing the backend application.

**Express.js:** Provides a lightweight framework for building REST APIs and handling HTTP requests.

**TypeScript:** Provides static typing and helps improve code organization and error detection.

**PostgreSQL:** Provides a reliable relational database for managing CivicTrack's structured data.

**PostGIS:** Extends PostgreSQL with geographic capabilities for location-based reporting and searches.

Cloudinary and Resend will be introduced when their respective features are implemented.

## 5. Sprint Backlog

The following issues have been created and assigned to Sprint 3.

| No. | Issue | Estimated Effort | Status |
|---|---|---:|---|
| 1 | Select and Document Backend Technology | 30 | Completed |
| 2 | Set Up Backend Project Structure | 60 | Open |
| 3 | Configure Environment Variables | 30 | Open |
| 4 | Configure PostgreSQL Database Connection | 60 | Open |
| 5 | Implement Database Schema | 90 | Open |
| 6 | Implement Database Relationships and Constraints | 60 | Open |
| 7 | Establish Initial API Structure | 60 | Open |
| 8 | Test Backend and Database Connectivity | 60 | Open |
| | **Total** | **450** | |

## 6. Sprint Tasks and Deliverables

### Issue 1: Select and Document Backend Technology
- Select Node.js as the backend runtime.
- Select Express.js as the backend framework.
- Select TypeScript as the backend programming language.
- Confirm PostgreSQL as the database.
- Document the reasons for the selection.

**Deliverable:** Backend technology selection document.

### Issue 2: Set Up Backend Project Structure
- Create a dedicated backend directory.
- Initialize the Node.js project.
- Configure TypeScript.
- Install Express.js.
- Create the application entry point.
- Organize the backend folders.

**Deliverable:** Initialized and organized backend project.

### Issue 3: Configure Environment Variables
- Install and configure dotenv.
- Create a `.env` file.
- Define application configuration variables.
- Prepare database connection variables.
- Create a `.env.example` file.
- Add `.env` to `.gitignore`.

**Deliverable:** Secure environment configuration.

### Issue 4: Configure PostgreSQL Database Connection
- Set up the CivicTrack PostgreSQL database.
- Install a suitable PostgreSQL client library.
- Configure database connection variables.
- Create a database configuration module.
- Establish the database connection.
- Test database connectivity.

**Deliverable:** Working backend-to-database connection.

### Issue 5: Implement Database Schema
- Review the approved Entity Relationship Diagram.
- Create the required database tables.
- Define primary keys.
- Define appropriate data types.
- Configure required and optional fields.
- Set appropriate default values.

**Deliverable:** CivicTrack database tables implemented in PostgreSQL.

### Issue 6: Implement Database Relationships and Constraints
- Define foreign keys.
- Establish the required table relationships.
- Configure NOT NULL constraints.
- Configure UNIQUE constraints.
- Configure CHECK constraints where necessary.
- Define appropriate ON DELETE and ON UPDATE behaviours.
- Verify database integrity.

**Deliverable:** Properly connected database tables with appropriate constraints.

### Issue 7: Establish Initial API Structure
- Configure the Express application.
- Set up the API route structure.
- Create separate route files.
- Configure JSON middleware.
- Implement a health-check endpoint.
- Configure centralized error handling.

**Deliverable:** Initial functional REST API structure.

### Issue 8: Test Backend and Database Connectivity
- Start the backend application.
- Verify the Express server.
- Test the health-check endpoint.
- Verify PostgreSQL connectivity.
- Test database query execution.
- Check error handling.
- Document and resolve discovered issues.

**Deliverable:** Tested backend foundation and database connection.

## 7. Definition of Done

A Sprint 3 task will be considered complete when:

- Its requirements have been implemented.
- The implementation has been tested.
- The expected outcome has been achieved.
- Relevant documentation has been updated.
- Changes have been committed and pushed to GitHub.
- The corresponding GitHub issue has been closed.

## 8. Risks and Mitigation

| Potential Risk | Mitigation |
|---|---|
| Difficulty configuring the backend environment | Follow the setup process step by step and test each configuration. |
| PostgreSQL connection problems | Verify database credentials and connection settings. |
| Database design errors | Follow the approved ER diagram and validate relationships. |
| Limited development time | Prioritize the sprint goal and complete issues in dependency order. |
| Learning difficulties | Use documentation, practical exercises and incremental implementation. |

## 9. Sprint Success Criteria

Sprint 3 will be considered successful when:

1. The backend project is properly initialized.
2. Environment variables are configured securely.
3. The backend connects successfully to PostgreSQL.
4. The CivicTrack database schema is implemented.
5. Database relationships and constraints are established.
6. The initial REST API structure is functional.
7. Backend and database connectivity tests pass.
8. Relevant code and documentation are pushed to GitHub.

## 10. Sprint Commitment

The development team commits to completing the eight Sprint 3 backlog issues within the planned sprint period.

The focus is to establish a reliable backend foundation for future CivicTrack features, including user authentication, report submission, report assignment, status tracking, comments and notifications.

---

**Document:** Sprint 3 Planning  
**Project:** CivicTrack  
**Sprint Period:** 08–15 December 2026  
**Prepared by:** Product Owner and Development Team
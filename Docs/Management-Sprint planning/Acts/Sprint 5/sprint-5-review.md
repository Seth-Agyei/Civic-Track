# Sprint 5 Review – System Testing, Deployment and Finalization

## 1. Sprint Information

| Item | Details |
|---|---|
| Sprint | Sprint 5 – System Testing, Deployment and Finalization |
| Start Date | 28 December 2026 |
| End Date | 30 December 2026 |
| Product Owner | Seth Agyei |
| Scrum Master | Cristian Camilo |
| Developer | Seth Agyei |
| Repository | https://github.com/Seth-Agyei/Civic-Track |

## 2. Sprint Goal

The goal of Sprint 5 was to complete the final system testing, resolve critical defects, configure the production environment, deploy the CivicTrack application, verify its live functionality, and prepare the final technical documentation and handover.

The sprint focused on making CivicTrack accessible in a production environment and confirming that its major user workflows operated correctly.

## 3. Work Completed

### 3.1 System Testing and Defect Resolution

- Conducted functional and end-to-end testing of the application.
- Tested the Citizen, Administrator, and Responsible Department Personnel workflows.
- Identified and addressed issues affecting application functionality and deployment readiness.
- Verified frontend linting and production build checks.
- Reviewed backend installation and syntax checks through GitHub Actions.

### 3.2 Production Environment Configuration

- Configured the production frontend and backend environment variables.
- Configured the backend to communicate with the production PostgreSQL database.
- Configured Cross-Origin Resource Sharing (CORS) for the deployed frontend.
- Implemented optional database SSL configuration for production connectivity.
- Disabled unnecessary SQL logging in production.

### 3.3 Backend and Database Deployment

- Deployed the CivicTrack backend API to Render.
- Provisioned a production PostgreSQL database on Render.
- Connected the backend application to the production database.
- Executed 13 database migrations successfully.
- Executed 3 seeders to initialize the reference data.
- Verified the initialization of 3 roles, 6 departments, and 10 categories.
- Created the production Administrator account using the existing administrator creation script.

### 3.4 Frontend Deployment

- Deployed the React frontend application to Render.
- Configured the frontend to communicate with the production backend API.
- Verified communication between the frontend, backend, and production database.

### 3.5 Docker Containerization and Automated Publishing

- Completed Docker containerization and automated Docker image publishing to GitHub Container Registry (GHCR).
- Configured and verified the relevant GitHub Actions workflow.
- Confirmed successful automated publishing through the GitHub Actions pipeline.

### 3.6 Live System Verification

The deployed application was tested using all three user roles.

**Citizen**
- Verified Citizen login.
- Submitted an infrastructure report.
- Viewed and tracked submitted reports.
- Verified that report status changes were reflected in the Citizen interface.
- Verified the Citizen profile functionality.

**Administrator**
- Verified Administrator login and dashboard access.
- Viewed submitted reports.
- Assigned reports to responsible department personnel.
- Verified department and category management.

**Responsible Department Personnel**
- Verified personnel login and dashboard access.
- Viewed reports assigned to the personnel account.
- Updated report statuses.
- Verified that status changes were reflected in the other relevant user interfaces.

**Cross-role workflow verification**

The complete report lifecycle was successfully tested:

1. A Citizen submitted an infrastructure report.
2. The Administrator viewed and assigned the report.
3. Responsible Department Personnel accessed the assigned report.
4. Department Personnel updated the report status.
5. The Citizen tracked the report and viewed the updated status.

The workflow was successfully verified in the production environment.

## 4. Production Deployment Information

| Component | Production Platform | Status |
|---|---|---|
| Frontend | Render | Deployed |
| Backend API | Render | Deployed |
| PostgreSQL Database | Render | Connected |
| Docker Image Registry | GitHub Container Registry | Publishing verified |

**Live Application URLs**

- Frontend: https://civictrack-frontend-095g.onrender.com
- Backend API: https://civictrack-backend-4lpq.onrender.com

## 5. Testing and Verification Results

| Test Area | Result |
|---|---|
| Citizen authentication | PASS |
| Administrator authentication | PASS |
| Department Personnel authentication | PASS |
| Citizen report submission | PASS |
| Administrator report management | PASS |
| Report assignment | PASS |
| Department Personnel assigned-report access | PASS |
| Report status updates | PASS |
| Citizen report tracking | PASS |
| Department management | PASS |
| Category management | PASS |
| Cross-role report lifecycle | PASS |
| Production database connectivity | PASS |
| Frontend lint and build checks | PASS |
| Backend installation and syntax checks | PASS |
| Automated GHCR publishing | PASS |
| Report photo upload in production | NOT IMPLEMENTED |
| Notifications in production | NOT IMPLEMENTED |

## 6. Outstanding Items and Limitations

Although the major CivicTrack workflows were successfully deployed and verified, two features remain unavailable in the production application:

- **Report Photo Upload:** Photo upload functionality was not implemented and verified in the live production environment.
- **Notifications:** The notification functionality was not implemented and verified in the live production environment.

These limitations are documented to ensure that the final project handover accurately reflects the capabilities of the deployed application.

## 7. Sprint Outcome

The primary objective of Sprint 5 was achieved.

CivicTrack was successfully deployed to a live production environment, with the frontend, backend API, and PostgreSQL database communicating correctly.

The major workflows for Citizens, Administrators, and Responsible Department Personnel were verified. The complete report lifecycle, from submission through assignment and status updates to Citizen tracking, worked successfully in production.

Docker image publishing was also completed and verified through GitHub Actions.

The final technical documentation was updated to reflect the deployment configuration, database setup, testing results, and known production limitations.

## 8. Conclusion

Sprint 5 successfully brought CivicTrack to a deployed and tested production state. The application supports its three main user roles and the essential public infrastructure reporting workflow.

Although report photo upload and notifications remain outstanding, the core application functionality was successfully deployed and verified.

The sprint concludes the planned system testing, deployment, and finalization phase of CivicTrack, leaving the project ready for final academic demonstration and evaluation.
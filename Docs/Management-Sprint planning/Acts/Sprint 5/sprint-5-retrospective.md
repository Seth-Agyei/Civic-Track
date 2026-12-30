# Sprint 5 Retrospective

## Sprint Information

| Item | Details |
|---|---|
| Sprint | Sprint 5 |
| Sprint Name | System Testing, Deployment and Finalization |
| Duration | 28–30 December 2026 |
| Product Owner | Seth Agyei |
| Scrum Master | Cristian Camilo |
| Developer | Seth Agyei |

## 1. What Went Well

- Successfully deployed the CivicTrack backend and frontend to Render.
- Configured the production PostgreSQL database and initialized it using the required migrations and seeders.
- Successfully created and verified the production Administrator account.
- Tested the application using all three roles: Citizen, Administrator, and Responsible Department Personnel.
- Verified the complete report lifecycle: submission by a Citizen, review and assignment by an Administrator, status updates by Department Personnel, and tracking by the Citizen.
- Confirmed that the production environment, role-based access, and core management functions were working.
- Completed Docker image publishing to GitHub Container Registry (GHCR) through GitHub Actions.
- Updated deployment, database, and testing documentation to reflect the production environment.

## 2. Challenges and Difficulties

- Production deployment required careful configuration of environment variables, database connectivity, CORS, and database SSL.
- Initializing the production database required attention to migration and seeding order.
- Verifying the complete workflow across three different user roles required testing each role and checking how their actions affected the others.
- The available time was limited because deployment, testing, issue closure, and final documentation had to be completed within a short sprint.
- Some planned functionality could not be completed before finalization, particularly production photo uploads and notifications.

## 3. What Could Be Improved

- Begin deployment preparation earlier to allow more time for resolving hosting and configuration issues.
- Test production configuration incrementally rather than leaving several deployment checks until the final stage.
- Maintain a deployment checklist covering environment variables, database setup, migrations, seeders, CORS, and role-based testing.
- Allocate dedicated time for final documentation throughout the development process.
- Plan additional time for features that remain incomplete, especially photo uploads and notifications.
- Keep sprint scope realistic in relation to the available development time.

## 4. Action Items and Lessons Learned

| Area | Improvement / Action |
|---|---|
| Deployment | Prepare and validate hosting configuration earlier. |
| Database | Maintain a clear and documented production database setup procedure. |
| Testing | Continue testing complete workflows across all user roles. |
| Documentation | Update technical and project documentation as implementation progresses. |
| Outstanding features | Schedule photo uploads and notifications for future development if the project continues. |
| Time management | Allow sufficient time for deployment verification and final documentation. |

## 5. Overall Reflection

Sprint 5 successfully brought CivicTrack through production deployment and final system verification. The backend, frontend, and production database were deployed and configured, and the core functionality was tested using all three application roles.

The end-to-end report lifecycle was successfully verified, demonstrating that Citizens can submit and track reports, Administrators can manage and assign reports, and Responsible Department Personnel can process assigned reports and update their statuses.

Although photo uploads and notifications remain unavailable in the production environment, the main reporting and management workflow is operational.

As a solo developer, this sprint provided valuable experience in production deployment, database administration, environment configuration, CI/CD, system testing, and project documentation.

**Sprint Outcome:** The core CivicTrack application was successfully deployed and verified in production, with photo uploads and notifications recorded as outstanding limitations.
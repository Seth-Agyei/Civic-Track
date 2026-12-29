# Sprint 5 – System Testing, Deployment and Finalization

## 1. Sprint Information

| Item | Details |
|---|---|
| Sprint Name | Sprint 5 – System Testing, Deployment and Finalization |
| Sprint Number | 5 |
| Start Date | 28 December 2026 |
| End Date | 30 December 2026 |
| Product Owner | Seth Agyei |
| Scrum Master | Cristian Camilo |
| Developer | Seth Agyei |
| Repository | https://github.com/Seth-Agyei/Civic-Track |
| Sprint Milestone | Sprint 5 |

## 2. Sprint Goal

The goal of Sprint 5 is to complete the final system testing, resolve critical defects, prepare the production environment, deploy the CivicTrack application, verify its live functionality, and finalize the technical documentation.

This sprint focuses on preparing CivicTrack for final academic evaluation and demonstration.

## 3. Sprint Objectives

- Conduct complete end-to-end testing of the application.
- Identify and resolve critical system defects.
- Configure production environment variables and application settings.
- Deploy the backend API and PostgreSQL database.
- Deploy the React frontend.
- Verify the deployed system and its major workflows.
- Complete final system documentation and handover preparation.

## 4. Sprint Backlog

The following issues have been selected for Sprint 5.

| Issue | Title |
|---|---|
| #76 | CT-S5-TDF-01: Conduct Complete End-to-End System Testing |
| #77 | CT-S5-TDF-02: Identify and Resolve System Defects |
| #78 | CT-S5-TDF-03: Configure Production Environment Variables |
| #79 | CT-S5-TDF-04: Deploy Backend API and Production Database |
| #80 | CT-S5-TDF-05: Deploy Frontend Application |
| #81 | CT-S5-TDF-06: Verify Live System and Production Workflows |
| #82 | CT-S5-TDF-07: Prepare Final System Documentation and Handover |

**Total selected issues:** 7

## 5. Expected Deliverables

At the end of Sprint 5, the expected deliverables are:

1. A tested CivicTrack application covering Citizen, Administrator, and Responsible Department Personnel workflows.
2. Resolved critical defects identified during testing.
3. Properly configured production environment variables.
4. A deployed backend API connected to a production PostgreSQL database.
5. A deployed React frontend connected to the production backend.
6. A verified live application with working core functionality.
7. Separate frontend and backend README files containing installation,
environment configuration, execution, and deployment instructions.

## 6. Definition of Done

A Sprint 5 task will be considered complete when:

- Its implementation or required activity has been completed.
- Its acceptance criteria have been satisfied.
- Relevant functionality has been tested.
- Identified critical defects have been resolved.
- Required changes have been committed and pushed to the appropriate GitHub branch.
- A pull request has been reviewed and merged into the main branch.
- Relevant documentation has been updated where necessary.

The sprint will be considered complete when all selected sprint issues have been addressed and the final system has been verified.

## 7. Sprint Execution Approach

Sprint 5 will follow the established CivicTrack development workflow:

1. Each sub-issue will be handled on a dedicated Git branch.
2. Changes will be implemented and tested locally.
3. Required frontend checks will include `npm run lint` and `npm run build`.
4. Backend functionality and deployment configuration will be verified.
5. Changes will be submitted through GitHub Pull Requests.
6. Pull Requests will be reviewed and merged into the main branch.
7. Completed issues will be closed after their acceptance criteria are satisfied.

## 8. Risks and Mitigation

| Risk | Mitigation |
|---|---|
| Deployment configuration problems | Verify environment variables and hosting configuration before deployment. |
| Production database connection failures | Test database connectivity and migrations before connecting the frontend. |
| API integration errors | Verify production API endpoints and CORS configuration. |
| Time constraints | Prioritize critical functionality and deployment requirements. |
| Defects discovered during final testing | Resolve critical defects and retest affected workflows. |

## 9. Sprint Schedule

| Date | Planned Activities |
|---|---|
| 28 December 2026 | Final system testing, defect identification, and production configuration. |
| 29 December 2026 | Backend and database deployment, followed by frontend deployment. |
| 30 December 2026 | Live system verification, final documentation, and sprint review. |

The schedule is a working plan and may be adjusted according to testing and deployment results.

## 10. Sprint Success Criteria

Sprint 5 will be considered successful when:

- The major CivicTrack workflows have been tested.
- Critical defects have been resolved.
- Production environment configuration is complete.
- The backend and frontend have been deployed successfully.
- The deployed application communicates with the production database.
- Live system functionality has been verified.
- Frontend and backend README files are completed and ready for academic evaluation.

## 11. Conclusion

Sprint 5 represents the final planned development phase of CivicTrack. Its focus is to validate the completed application, prepare and verify its production deployment, and finalize the documentation required for project demonstration and academic evaluation.
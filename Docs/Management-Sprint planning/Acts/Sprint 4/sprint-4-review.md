# Sprint 4 Review – Frontend Development

## 1. Sprint Information

| Item | Details |
|---|---|
| Sprint | Sprint 4 – Frontend Development |
| Start Date | 18 December 2026 |
| End Date | 25 December 2026 |
| Product Owner | Seth Agyei |
| Scrum Master | Cristian Camilo |
| Developer | Seth Agyei |

## 2. Sprint Goal

The goal of Sprint 4 was to develop the CivicTrack frontend using React, establish the application structure, and integrate the frontend with the existing backend API.

The sprint focused on authentication, citizen reporting, report tracking, administrator management, and the department personnel workflow.

## 3. Work Completed

The following features were implemented during the sprint:

### Frontend Foundation
- Set up the React frontend project structure.
- Configured application routing and layouts.
- Implemented registration and login pages.
- Implemented authentication state and protected routes.

### Citizen Features
- Implemented the citizen dashboard and report listing.
- Developed the infrastructure report submission form.
- Implemented report details and status tracking.

### Administrator Features
- Developed the administrator report management interface.
- Implemented category management.
- Implemented department management.
- Supported the assignment of reports to responsible department personnel.

### Department Personnel Features
- Implemented the department personnel dashboard.
- Enabled personnel to view reports assigned to them.
- Implemented report status updates, including In Progress and Resolved.
- Added a completed reports view.
- Enforced assignment-based access to reports.

### API Integration and Testing
- Integrated the frontend with the backend API using Axios.
- Tested authentication and role-based navigation.
- Tested the report submission and assignment workflow.
- Verified report status updates across the citizen, administrator, and department personnel portals.
- Ran frontend linting and production build checks successfully.

## 4. Sprint Deliverables

The sprint produced the following deliverables:

1. A structured React frontend application.
2. Registration and login interfaces.
3. Protected routes and role-based dashboards.
4. Citizen report submission and tracking functionality.
5. Administrator report, category, and department management interfaces.
6. Department personnel report management workflow.
7. Axios-based backend API integration.
8. Tested frontend functionality and responsiveness.

## 5. Testing and Verification

The following checks and functional tests were completed:

- `npm run lint` – Passed.
- `npm run build` – Passed.
- Citizen registration and login were tested.
- Administrator access and management workflows were tested.
- Department personnel account creation and department assignment were tested.
- Department personnel login and assigned report retrieval were tested.
- Report assignment and status updates were tested.
- Completed reports were verified.
- Updated report statuses were checked from the relevant user portals.
- Assignment-based report access restrictions were verified.

## 6. Sprint Outcome

The sprint goal was substantially achieved. CivicTrack now has frontend interfaces for citizens, administrators, and responsible department personnel, with the main reporting and report-management workflows connected to the backend API.

The implementation was completed through dedicated feature branches and pull requests merged into the main branch.

## 7. Deviations and Observations

- Additional work was included during the sprint to support category management, department management, and the department personnel workflow.
- The scope expanded beyond the original ten frontend backlog items.
- Time constraints limited the opportunity for further visual refinement.
- The priority remained completing and verifying the essential application workflows.

## 8. Conclusion

Sprint 4 delivered the main frontend functionality required for CivicTrack. Citizens can submit and track infrastructure reports, administrators can manage reports and supporting records, and responsible department personnel can process reports assigned to their departments.

The sprint provides a functional frontend foundation for the continued development and improvement of CivicTrack.
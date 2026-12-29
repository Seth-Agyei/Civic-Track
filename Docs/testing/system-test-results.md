# CivicTrack – System Testing Results

## 1. Testing Information

| Item | Details |
|---|---|
| Project | CivicTrack |
| Sprint | Sprint 5 |
| Issue | CT-S5-TDF-01 |
| Testing Type | End-to-End System Testing |
| Testing Environment | Local Development |
| Frontend URL | http://localhost:3355 |
| Testing Date | 29 December 2026 |
| Tester | Seth Agyei |

## 2. Citizen Module Testing

| Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|
| Citizen registration | Account is created successfully | Registration successful | PASS |
| Citizen login | Citizen accesses dashboard | Login successful | PASS |
| Dashboard loading | Dashboard displays reports | Worked after re-login | PASS |
| Report submission | Report is submitted successfully | Submission successful | PASS |
| My Reports | Submitted reports are displayed | Reports displayed | PASS |
| Report details | Selected report details are displayed | Details displayed | PASS |
| Photo upload | Citizen can attach a report photo | Not implemented | NOT IMPLEMENTED |
| Track Reports | Citizen can track report progress | Under development | NOT IMPLEMENTED |
| Notifications | Citizen receives notifications | Under development | NOT IMPLEMENTED |
| Citizen Profile | Citizen can view and manage profile | Under development | NOT IMPLEMENTED |

## 3. Administrator Module Testing

| Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|
| Administrator dashboard | Dashboard loads successfully | Working | PASS |
| Manage Users | Registered users are displayed | Working | PASS |
| Manage Departments | Departments are displayed | Working | PASS |
| Manage Categories | Categories are displayed | Working | PASS |
| Manage Reports | Reports can be managed | Working | PASS |
| Report Assignment | Reports can be assigned to departments | Working | PASS |

## 4. Department Personnel Module Testing

| Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|
| Department Personnel login | Personnel accesses department dashboard | Working | PASS |
| Assigned Reports | Assigned reports are displayed | Working | PASS |
| Update Report Status | Personnel can update report status | Working | PASS |

## 5. Cross-Role Workflow Testing

| Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|
| Citizen submits report | Report is saved and available to Administrator | Working | PASS |
| Administrator assigns report | Report is assigned to a department | Working | PASS |
| Personnel updates report | Updated status is saved | Working | PASS |
| Citizen views updated status | Citizen sees the latest status | Working | PASS |

## 6. Authentication and Authorization Testing

| Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|
| Invalid login credentials | Login is rejected with an error | Working | PASS |
| Citizen accesses Admin dashboard | Access is restricted | Redirected to Citizen area | PASS |
| Citizen accesses Department dashboard | Access is restricted | Redirected to Citizen area | PASS |
| Personnel accesses Admin dashboard | Access is restricted | Redirected to Department area | PASS |
| Administrator accesses Department dashboard | Access is restricted | Redirected to Admin area | PASS |
| Logout | User is logged out and redirected to login | Working | PASS |
| Protected page after logout | Unauthenticated access is denied | Redirected to login | PASS |

## 7. Outstanding Items

The following requirements remain incomplete and must be addressed before final system acceptance:

1. Implement report photo upload.
2. Complete the Citizen Track Reports functionality.
3. Complete the notification functionality.
4. Complete the Citizen Profile functionality.
5. Investigate session expiration handling so expired sessions provide a clear login experience.

## 8. Testing Conclusion

The end-to-end testing exercise confirmed that the core CivicTrack reporting workflow is operational across Citizen, Administrator, and Responsible Department Personnel roles.

Report submission, administrative management, department assignment, report status updates, authentication, and role-based access restrictions were successfully tested.

However, photo upload, report tracking, notifications, and Citizen Profile functionality remain incomplete. These requirements must be addressed and retested before CivicTrack can be considered ready for final production deployment.
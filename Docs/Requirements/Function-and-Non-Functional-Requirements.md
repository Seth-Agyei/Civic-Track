----------Functional Modules-----

--- User Authentication and Account Management Module
Manages registration, login, authentication, profile, and access permissions

--- Civic Issue Reporting Module
Manages users submit reports, provide categories for different issues, descriptions of issues, generate references number and location of issues.   

--- Report Management and Verification Module
Administrators Manages viewing of submitted reports, verifies complaint, categorize and prioritize issues, mange duplicate reports, reject submitted reports with reasons, records of administrative actions.

--- Department Assignment Module
•	Allow administrators to assign verified reports to the appropriate responsible departments.

•	Enable administrators to view and manage department assignments.

•	Allow responsible department personnel to access reports assigned to their departments.

•	Maintain records of report assignments and reassignment history.

•	Ensure that departments only access reports relevant to their responsibilities.

--- Report Tracking and Status Management Module
•	Allow users to track their submitted reports using unique reference numbers.

•	Allow administrators and responsible department personnel to update report statuses according to their permissions.

•	Enable responsible department personnel to provide progress updates.

•	Display the current status of each report.

•	Maintain a history of status changes and report activities.


--- Notification Module
•	Notify users when their reports are successfully submitted.

•	Notify administrators when new reports are received.

•	Notify responsible department personnel when reports are assigned to their departments.

•	Notify users when their report statuses change.

•	Provide notifications when reports are resolved or rejected.


--- Dashboard and Statistics Module
•	Provide administrators with an overview of reported civic issues.

•	Display the total number of submitted, pending, assigned, ongoing, resolved and rejected reports.

•	Present statistics based on issue categories and responsible departments.

•	Allow responsible department personnel to view summaries of reports assigned to their departments.

•	Help administrators monitor departmental performance and reporting trends.


--- Search and Filtering Module
•	Implements text search, combinable filters, sorting criteria, and pagination. Queries must be validated in the backend and must not depend exclusively on the interface.

•	Provide efficient access to specific reports using their reference numbers.


--- Feedback and Resolution Module
•	Allow responsible department personnel to submit resolution details when an issue has been addressed.

•	Support uploading photographs or other evidence of completed work.

•	Allow administrators to review submitted resolution information.

•	Allow users to provide feedback on the handling and resolution of their reports.

•	Record feedback to support service evaluation and accountability.



-------------Non-Functional Requirements-----

- Maintainability: Organise the system into modules with clearly defined responsibilities, reusable components and minimal coupling to simplify maintenance and future modifications.

- Security: Store user passwords using secure hashing algorithms, protect application routes and enforce role-based access control on the backend for Users, Administrators and Responsible Department Personnel.

- Data Integrity: Implement appropriate primary keys, foreign keys, database constraints and validation rules to maintain accurate and consistent records of users, reports, departments, assignments and status updates.

- Input Validation: Validate user inputs on both the frontend and backend to prevent invalid, incomplete or inappropriate data from being submitted or stored.

- Error Consistency: Use appropriate HTTP status codes and a consistent error response structure to communicate validation errors, authentication failures, authorization errors and server-side failures.

- Usability: Provide a simple, intuitive and responsive interface that allows citizens to submit and track reports easily while enabling administrators and department personnel to manage reports efficiently.

- Testing: Test the system's functional requirements, business rules, authentication, role-based permissions, report submission, department assignments, status updates and feedback processes.

- Documentation: Provide clear documentation covering system installation, configuration, database structure, API endpoints, user roles, system architecture and important design decisions.

- Reproducibility: Ensure that the development environment is properly documented so that team members and evaluators can install, configure and run the application consistently.

- Traceability: Maintain a clear relationship between system requirements, use cases, design models, implementation components and test cases to support verification and evaluation.

- Reliability: Ensure that report submissions, status updates and departmental assignments are processed consistently, with appropriate handling of failures to minimise data loss or inconsistent records.

- Privacy: Protect citizens' personal information and restrict access to report details according to user roles and authorised responsibilities.

Performance and Availability: No quantitative performance or availability targets typical of a production-grade system are specified at this preliminary stage. These may be considered and refined as the project develops.

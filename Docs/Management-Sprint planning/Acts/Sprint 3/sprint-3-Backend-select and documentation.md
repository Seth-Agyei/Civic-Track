# CivicTrack – Backend Technology Selection

## 1. Introduction
This document describes the selected backend technologies for the CivicTrack application, a civic reporting platform that enables residents to report community problems and track their resolution.

## 2. Selected Backend Technologies

| Component | Selected Technology |
|---|---|
| Runtime Environment | Node.js |
| Backend Framework | Express.js |
| Programming Language | JavaScript |
| Database | PostgreSQL |
| Geographic Extension | PostGIS |

## 3. Reasons for Selection

### Node.js
Node.js provides a JavaScript runtime environment for developing the CivicTrack backend. It allows the application to use JavaScript-based technologies across the frontend and backend.

### Express.js
Express.js is a lightweight backend framework for building REST APIs. It will handle incoming requests, application routes, middleware and communication between the frontend and database.

### JavaScript
JavaScript is a programming language used to build dynamic and interactive applications. It enables the development of the CivicTrack backend using Node.js and Express.js, allowing the server to handle requests, process data, and communicate with the database.


### PostgreSQL
PostgreSQL will store and manage CivicTrack data, including users, departments, categories, reports, assignments, comments and notifications.

### PostGIS
PostGIS will extend PostgreSQL with geographic data capabilities to support location-based reporting and searches.

## 4. Compatibility
The selected technologies are compatible with the proposed React and TypeScript frontend and support the application's relational database requirements.

## 5. Conclusion
Node.js, Express.js, JavaScript and PostgreSQL have been selected as the foundation of the CivicTrack backend. PostGIS will provide additional geographic capabilities as location-based features are implemented.

This selection provides a suitable foundation for developing, testing and maintaining the CivicTrack backend.
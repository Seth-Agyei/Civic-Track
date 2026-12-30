# CivicTrack GH – Frontend

## Overview

CivicTrack GH is a web-based civic reporting platform designed to help
residents in Ghana report public infrastructure problems and track
their resolution.

The frontend provides role-based interfaces for citizens, administrators
and responsible department personnel.

## Technology Stack

- React
- Vite
- Tailwind CSS v4
- Custom CSS
- React Router DOM
- Axios
- ESLint

## Project Structure

```text
Frontend/
├── public/
├── src/
│   ├── app/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── modal/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── Dockerfile
├── index.html
├── nginx.conf
├── package.json
├── vite.config.js
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- A running CivicTrack backend API

### 1. Navigate to the frontend directory

```bash
cd Frontend
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure environment variables

Create a local `.env` file using the supplied template.

```bash
cp .env.example .env
```

The frontend uses the following environment variable:

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Base URL of the CivicTrack backend API |

Default local configuration:

```env
VITE_API_BASE_URL=http://localhost:7799/api/v1
```

For production, replace the local address with the public backend
API URL, including the `/api/v1` prefix.

Vite environment variables are embedded into the frontend build.
Never place passwords, API secrets or private tokens in them.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Application Features

### Authentication

- User registration.
- User login.
- Protected routes.
- Role-based dashboard redirection.

### Citizen Dashboard

- View submitted reports.
- Submit infrastructure reports.
- Track report progress.
- View notifications.
- Manage personal profile information.

### Administrator Dashboard

- View system reports.
- Manage users.
- Manage departments.
- Manage report categories.
- Assign reports to responsible departments.

### Responsible Department Personnel Dashboard

- View assigned reports.
- Update report progress.
- Record report resolution.
- View completed reports.

Department personnel accounts are created by an administrator and
linked to the appropriate department.

## Styling

The frontend uses Tailwind CSS v4 together with application-specific
CSS files located in `src/styles/`.

The design uses a consistent visual identity across authentication
pages, dashboards, forms and report management interfaces.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the application for production |
| `npm run lint` | Runs ESLint checks |
| `npm run preview` | Previews the production build |

The production build is generated in the `dist/` directory.

## Testing and Quality Checks

Before submitting frontend changes, run:

```bash
npm run lint
npm run build
```

Both checks should complete successfully before merging a pull
request.

## Deployment

The frontend includes a Dockerfile and Nginx configuration for
containerized production deployment.

Production deployment requires:

- A publicly accessible frontend hosting environment.
- The production backend API URL.
- `VITE_API_BASE_URL` configured before building the application.
- Client-side routing support, including page refresh handling.
- The deployed frontend origin configured in the backend's
  `CORS_ORIGIN`.

For Docker image publishing, GitHub Actions and GHCR configuration,
see the [DevOps documentation](../Docs/DEVOPS.md).

## Related Documentation

- [Main project README](../README.md)
- [Backend README](../Backend/README.md)
- [DevOps documentation](../Docs/DEVOPS.md)

## Project Repository

[GitHub – CivicTrack](https://github.com/Seth-Agyei/Civic-Track)
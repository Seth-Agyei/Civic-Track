# CivicTrack GH – Frontend

## Overview

CivicTrack GH is a web-based civic reporting platform designed to help residents report public infrastructure problems in Ghana and track their resolution.

The frontend provides interfaces for citizens, administrators and responsible department personnel to interact with the platform.

## Technology Stack

- **React** – User interface development
- **Vite** – Frontend development and build tool
- **Tailwind CSS v4** – Utility-first CSS framework
- **Custom CSS** – Application-specific styling
- **React Router DOM** – Frontend routing
- **Axios** – HTTP requests and backend API communication

## Project Structure

```text
Frontend/
├── public/
├── src/
│   ├── app/
│   ├── assets/
│   │   └── icons/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── modal/
│   ├── pages/
│   ├── styles/
│   │   ├── App.css
│   │   ├── auth.css
│   │   ├── components.css
│   │   ├── dashboard.css
│   │   ├── forms.css
│   │   ├── index.css
│   │   └── responsive.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm

### 1. Navigate to the Frontend directory

```bash
cd Frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the application for production |
| `npm run lint` | Runs ESLint checks |
| `npm run preview` | Previews the production build |

## User Roles

CivicTrack GH supports three main user roles:

1. **Citizen** – Reports infrastructure issues and tracks submitted reports.
2. **Administrator** – Manages users, categories, departments and report assignments.
3. **Responsible Department Personnel** – Views assigned reports and updates their progress.

## Development Status

The frontend is being developed incrementally as part of Sprint 4.

The initial setup includes the React application structure, Tailwind CSS configuration and custom stylesheet organisation.

Further implementation will cover routing, authentication, dashboards, report submission and API integration.

## Project Repository

[GitHub – CivicTrack](https://github.com/Seth-Agyei/Civic-Track)
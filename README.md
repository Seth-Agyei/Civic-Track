# CivicTrack GH

CivicTrack GH is a web-based civic reporting platform designed to help residents report public infrastructure problems, track the progress of submitted reports, and communicate with the responsible municipal departments.

The platform provides administrators with tools to manage reports, users, departments, and issue categories, while responsible department personnel can manage reports assigned to their departments.

## Project Objectives

- Make reporting public infrastructure problems easier for residents.
- Allow citizens to track the status of submitted reports.
- Help municipal administrators manage reports and coordinate responses.
- Connect infrastructure reports to the appropriate responsible departments.
- Improve transparency and accountability in public service delivery.

## User Roles

CivicTrack supports three main user roles:

| Role | Responsibilities |
|---|---|
| Citizen | Register, submit infrastructure reports, view submitted reports, and track report progress. |
| Administrator | Manage users, reports, departments, and issue categories. |
| Responsible Department Personnel | Access and manage reports assigned to their department. |

Responsible Department Personnel accounts are created and managed by an Administrator.

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- Tailwind CSS
- Axios
- React Router

### Backend
- Node.js
- Express.js
- Sequelize ORM
- PostgreSQL

### DevOps
- Docker
- Docker Compose
- GitHub Actions
- GitHub Container Registry (GHCR)

## Project Structure

```text
Civic-Track/
│
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── migrations/
│   ├── seeders/
│   └── README.md
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── modal/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   └── README.md
│
├── Docs/
│   ├── Diagrams/
│   ├── Management-Sprint planning/
│   ├── Requirements/
│   ├── backend/
│   ├── testing/
│   ├── DEVOPS.md
│   └── CivicTrack.pdf
│
├── LICENSE
└── README.md
```

## Getting Started

Follow these instructions to run CivicTrack locally.

### Prerequisites

Install the following:

- Node.js and npm
- Docker Desktop
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Seth-Agyei/Civic-Track.git
cd Civic-Track
```

### 2. Set Up the Backend

Navigate into the backend directory:

```bash
cd Backend
npm ci
```

Create a `.env` file in the `Backend` directory using the environment variables documented in `Backend/README.md`.

Start the PostgreSQL database using the project's Docker Compose configuration:

```bash
docker compose up -d civictrack-db
```

Run database migrations and seeders as documented in the backend README.

Start the backend development server:

```bash
npm run dev
```

The backend API is configured to run at:

```text
http://localhost:7799
```

API base path:

```text
http://localhost:7799/api/v1
```

### 3. Set Up the Frontend

Open another terminal at the repository root:

```bash
cd Frontend
npm ci
```

Create a `.env` file in the `Frontend` directory.

Configure the backend API URL:

```env
VITE_API_BASE_URL=http://localhost:7799/api/v1
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

### 4. Frontend Quality Checks

Run these commands from the `Frontend` directory:

```bash
npm run lint
npm run build
```

Both checks should pass before submitting frontend changes.

## Documentation

Additional project documentation is available in the `Docs/` directory.

| Document | Description |
|---|---|
| [Backend README](Backend/README.md) | Backend installation, configuration, database, and API information. |
| [Frontend README](Frontend/README.md) | Frontend installation, configuration, and development instructions. |
| [DevOps Documentation](Docs/DEVOPS.md) | Docker and CI/CD implementation documentation. |
| [System Requirements](Docs/Requirements/) | Project requirements and system actors. |
| [System Diagrams](Docs/Diagrams/) | System design diagrams. |
| [Testing Documentation](Docs/testing/) | System testing documentation. |
| [Sprint Documentation](Docs/Management-Sprint%20planning/) | Sprint plans and project management records. |

## Deployment

Production deployment and live-system verification are separate project activities.

Production frontend and backend URLs will be added here after deployment and verification.

Do not place passwords, database credentials, API secrets, or other sensitive configuration values in this repository.

## Repository

GitHub: https://github.com/Seth-Agyei/Civic-Track

## License

See the [LICENSE](LICENSE) file for licensing information.
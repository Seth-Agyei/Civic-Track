# CivicTrack DevOps and Container Deployment

## 1. Architecture

CivicTrack is split into independently deployable frontend and backend containers:

| Component | Technology | Container port | Build context |
|---|---|---:|---|
| Frontend | React 19, Vite, Nginx | 80 | `./Frontend` |
| Backend | Node.js 24, Express 5, Sequelize | 7799 | `./Backend` |
| Database | PostgreSQL 16 | 5432 (database service) | Managed or separately operated |

The frontend is built into static assets and served by Nginx. Nginx provides the `/health` endpoint and a React Router fallback. The backend starts with `npm start`, connects to PostgreSQL before listening, and reads its runtime configuration from environment variables.

There is no root Docker Compose configuration in this repository. The CI/CD workflow builds the existing Dockerfiles independently; it does not add a second local development orchestration setup.

## 2. Published GHCR images

The workflow derives the lowercased owner/repository path from `GITHUB_REPOSITORY` and publishes:

- Backend: `ghcr.io/seth-agyei/civic-track-backend`
- Frontend: `ghcr.io/seth-agyei/civic-track-frontend`

Each published image receives a full commit SHA tag in the form `sha-<40-character-commit-sha>`. A push to `main` also receives the mutable `latest` tag. A pushed Git tag such as `v1.0.0` publishes the matching version tag. Release-tag builds do not create or move `latest`.

Use the SHA or release-version tag when you need a reproducible deployment. Treat `latest` as a convenience pointer, not as an immutable deployment reference.

## 3. GitHub Actions behavior

Workflow: `.github/workflows/backend-ci.yml`

### Pull requests targeting main

- Installs backend dependencies and checks JavaScript syntax.
- Installs frontend dependencies, runs ESLint, and runs the Vite production build.
- Builds both Docker images with Buildx.
- Does not log in to GHCR and does not push images or change production tags.

### Pushes to main

After backend and frontend checks pass, the workflow logs in using the automatically provided `GITHUB_TOKEN`, builds both images, and publishes SHA and `latest` tags. BuildKit GitHub Actions cache is configured separately for each image.

### Version tags

Pushing a tag matching `v*` runs the same checks and publishes SHA and version tags for both images. The release event does not publish `latest`.

### Manual workflow dispatch

Manual runs perform checks and Docker builds but do not publish images. Publishing is deliberately limited to Git push events for `main` and version tags.

## 4. Repository configuration

Add this GitHub Actions repository variable before publishing a frontend image intended for deployment:

- Name: `VITE_API_BASE_URL`
- Value: the complete public backend API base URL, including the API prefix, for example `https://<your-backend-host>/api/v1`

This is a Vite build-time variable. It is embedded into the static frontend during the Docker build; changing a Render environment variable on the Nginx service after the image has been built will not rewrite it. Rebuild and republish the frontend image when the API URL changes.

The workflow uses the repository's `GITHUB_REPOSITORY` context to derive lowercase image names. No personal access token is required. The workflow requests `contents: read` and grants `packages: write` only to the image publishing job.

## 5. Pulling images locally

For public packages, Docker can pull without authentication:

```bash
docker pull ghcr.io/seth-agyei/civic-track-backend:latest
docker pull ghcr.io/seth-agyei/civic-track-frontend:latest
```

For a reproducible build, replace `latest` with a published `sha-<commit-sha>` or release tag such as `v1.0.0`.

If a package is private, authenticate with a GitHub token that has package read access:

```bash
echo YOUR_GITHUB_TOKEN | docker login ghcr.io -u YOUR_GITHUB_USERNAME --password-stdin
```

Do not commit the token or put it in shell history. Use an appropriately scoped token and keep it in a secure secret manager.

## 6. Production runtime configuration

Deploy the frontend and backend as separate container services when using a platform such as Render.

### Backend service

- Image: `ghcr.io/seth-agyei/civic-track-backend:<sha-or-release-tag>`
- Container port: `7799`
- Runtime environment variables:
  - `NODE_ENV=production`
  - `API_PORT=7799`
  - `DIALECT=postgres`
  - `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`
  - `API_KEY`
  - `AUTH_API_JWT_SECRET_KEY`
  - `CORS_ORIGIN=<frontend-public-origin>`
  - `TRUST_PROXY_HOPS` set to the number of trusted reverse-proxy hops only when required by the hosting platform.

Provide the database connection details using the hosting provider's private networking address where available. Do not expose PostgreSQL publicly just to connect the backend. The backend currently tests its database connection before it starts listening, so it will exit if the database is unreachable or the credentials are invalid.

The backend Dockerfile does not run database migrations automatically. Apply the project's Sequelize migrations as a controlled deployment step before relying on schema changes. Do not assume that creating a managed PostgreSQL instance also creates the CivicTrack schema or seed data.

### Frontend service

- Image: `ghcr.io/seth-agyei/civic-track-frontend:<same-sha-or-release-tag>`
- Container port: `80`
- Configure the GitHub repository variable `VITE_API_BASE_URL` to the backend's public API base URL before the image is built.
- Configure backend `CORS_ORIGIN` to the frontend's public origin.

The frontend image is static Nginx content. Its API URL is compiled into the Vite build, not read dynamically by Nginx at container startup.

### Render considerations

Create separate Render services for the backend and frontend using their respective Docker images. Configure the backend service's port and secret runtime environment variables in Render. Configure the frontend build URL in the GitHub repository variable, then rebuild/publish the frontend image. Ensure the frontend's public origin is allowed by backend CORS.

Render does not automatically deploy a GHCR image merely because it was published. Configure the service to use the image registry and image reference supported by the selected Render plan and workflow. If the GHCR package is private, configure registry credentials in the hosting platform. Verify current Render support for private GHCR image credentials and deployment hooks in the Render dashboard/docs before enabling automatic deployment.

A managed PostgreSQL database must be provisioned separately. Use its private connection details in the backend service. Persistent database storage is managed by the database provider; the frontend container itself serves immutable static files and does not require a persistent volume.

## 7. Production Compose

This repository currently has no Compose application definition. A production Compose file is therefore not added: a partial file containing only frontend and backend would require inventing database service, secrets, migration, networking, and health-check policy. On a hosting platform with separate services, configure the two published images independently as described above. If Compose orchestration is introduced later, it should reference immutable SHA or release tags and consume secrets from the deployment environment rather than committing credentials.

## 8. Local verification

From the repository root:

```bash
docker build -t civictrack-backend:local ./Backend
docker build --build-arg VITE_API_BASE_URL=http://localhost:7799/api/v1 -t civictrack-frontend:local ./Frontend
```

Frontend quality checks:

```bash
cd Frontend
npm ci
npm run lint
npm run build
```

Backend dependency and syntax checks:

```bash
cd Backend
npm ci
find src -type f -name "*.js" -print0 | xargs -0 -r -n1 node --check
```

To publish a release, create and push a version tag after the corresponding commit has passed validation:

```bash
git tag v1.0.0
git push origin v1.0.0
```

Check the GitHub Actions run and confirm both backend and frontend package tags in GHCR before using the release images.

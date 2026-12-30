# Stage 1: Build the React application
FROM node:24-alpine AS builder

WORKDIR /app

# Copy dependency manifests
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy frontend source code
COPY . .

# Set API URL at build time
ARG VITE_API_BASE_URL
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}

# Build production application
RUN npm run build


# Stage 2: Serve application with Nginx
FROM nginx:alpine

# Copy built React application
COPY --from=builder /app/dist /usr/share/nginx/html

# Configure Nginx for React Router
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

# Check whether Nginx is healthy
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget -q -O /dev/null http://127.0.0.1/health || exit 1

CMD ["nginx", "-g", "daemon off;"]
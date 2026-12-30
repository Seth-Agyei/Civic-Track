
# Use the official Node.js 24 lightweight image
FROM node:24-alpine

# Set the application working directory
WORKDIR /app

# Copy dependency manifests first for better layer caching
COPY package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev

# Copy the backend application source
COPY src/ ./src/

# Run the application as a non-root user
USER node

# Expose the API port
EXPOSE 7799

# Start the CivicTrack API
CMD ["npm", "start"]

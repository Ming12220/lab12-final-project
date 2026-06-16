FROM node:18-alpine

WORKDIR /app

# Copy package files and install dependencies
COPY package.json ./
RUN npm install

# Copy application code
COPY server.js ./
COPY public/ ./public/

# Create data directory for SQLite database
RUN mkdir -p /data

# Expose port
EXPOSE 3000

# Start the application
CMD ["node", "server.js"]

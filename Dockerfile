# Base image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json ./

# Install dependencies
RUN npm install

# Copy project files
COPY . .

# Expose ports
# Frontend (Vite)
EXPOSE 5175
# Backend (Express)
EXPOSE 3302

# Default command to run both development servers
CMD ["npm", "run", "dev"]

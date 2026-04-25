# FROM node:20-alpine

# # Working directory set karo
# WORKDIR /app

# # Copy package files first (best practice for caching)
# COPY ./Backend/package*.json ./

# # Install dependencies
# RUN npm install

# # Baaki code copy karo
# COPY ./Backend .

# # App run karo
# CMD ["node", "server.js"]


# staging

FROM node:20-alpine AS frontend-builder

# Working directory set karo
WORKDIR /app

# Copy package.json first
COPY ./Frontend/package*.json ./
# Install dependencies
RUN npm install

# Baaki code copy karo
COPY ./Frontend .
# Build
RUN npm run build



FROM node:20-alpine 

# Working directory set karo
WORKDIR /app

# Copy package.json
COPY ./Backend/package*.json ./
# Install dependencies
RUN npm install

# Baaki code copy karo
COPY ./Backend .


COPY --from=frontend-builder /app/dist ./public

# App run karo
CMD ["node", "server.js"]
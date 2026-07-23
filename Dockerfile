# Multi-environment Dockerfile for account-service (ECS)
# Build targets: development | staging | production
# Example:
#   docker build --target production --build-arg NODE_ENV=production -t account-service:prd .
#   docker build --target development --build-arg NODE_ENV=development -t account-service:dev .

ARG NODE_VERSION=20-slim

# -----------------------------------------------------------------------------
# Shared dependency layer
# -----------------------------------------------------------------------------
FROM node:${NODE_VERSION} AS deps
WORKDIR /app

COPY package*.json ./
RUN npm ci

# -----------------------------------------------------------------------------
# Build
# -----------------------------------------------------------------------------
FROM deps AS builder
WORKDIR /app

ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

COPY . .
RUN npm run build \
  && npm prune --omit=dev

# -----------------------------------------------------------------------------
# Development image (hot-reload friendly; use for local / non-prod experiments)
# -----------------------------------------------------------------------------
FROM node:${NODE_VERSION} AS development
WORKDIR /app

ARG NODE_ENV=development
ARG APP_ENV=dev
ENV NODE_ENV=${NODE_ENV} \
    APP_ENV=${APP_ENV} \
    PORT=8000

COPY package*.json ./
RUN npm ci
COPY . .

EXPOSE 8000
CMD ["npm", "run", "start:dev"]

# -----------------------------------------------------------------------------
# Staging image
# -----------------------------------------------------------------------------
FROM node:${NODE_VERSION} AS staging
WORKDIR /app

ARG NODE_ENV=production
ARG APP_ENV=tst
ENV NODE_ENV=${NODE_ENV} \
    APP_ENV=${APP_ENV} \
    PORT=8000

COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist

EXPOSE 8000
USER node
CMD ["node", "dist/main.js"]

# -----------------------------------------------------------------------------
# Production image (default for ECS deploy)
# -----------------------------------------------------------------------------
FROM node:${NODE_VERSION} AS production
WORKDIR /app

ARG NODE_ENV=production
ARG APP_ENV=prd
ENV NODE_ENV=${NODE_ENV} \
    APP_ENV=${APP_ENV} \
    PORT=8000

COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist

EXPOSE 8000
USER node
CMD ["node", "dist/main.js"]

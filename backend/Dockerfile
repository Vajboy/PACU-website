FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies needed for build
COPY package*.json ./
COPY prisma ./prisma/
RUN npm ci

# Copy source code and build
COPY . .
RUN npm run build
RUN npx prisma generate

# Production image
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma/

# Install only production dependencies
RUN npm ci --only=production
RUN npx prisma generate

# Copy compiled code from builder
COPY --from=builder /app/dist ./dist

# Avoid running as root
USER node

EXPOSE 5000

CMD ["npm", "start"]

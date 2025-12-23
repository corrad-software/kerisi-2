# Use node 20 alpine as the base image for all stages
ARG NODE_VERSION=20.10.0
FROM node:${NODE_VERSION}-alpine as base

# Set working directory
WORKDIR /app

# Install dependencies needed for some node modules (like python for node-gyp if needed, or openssl for prisma)
# Alpine handles this, but sometimes libc6-compat is needed
RUN apk add --no-cache libc6-compat openssl

# --- Build Stage ---
FROM base as builder

# Copy package.json and yarn.lock
COPY package.json yarn.lock ./

# Install all dependencies (including devDependencies for building)
RUN yarn install --frozen-lockfile

# Copy the rest of the application code
COPY . .

# Generate Prisma Client (do NOT pull db, schema is local)
# This ensures we have the client types for the build
RUN npx prisma generate

# Build the Nuxt application
RUN yarn build

# --- Production Stage ---
FROM base as runner

ENV NODE_ENV=production

# Copy only the necessary files from the build stage
# Nuxt 3 output is in .output/ directory
COPY --from=builder /app/.output ./.output
# We might need package.json if the start script relies on it, but .output/server/index.mjs is usually self-contained.
# However, for prisma updates or migrations at runtime, we might want the schema.
COPY --from=builder /app/prisma ./prisma

# Expose the port Nuxt runs on (default 3000)
EXPOSE 3000

# Set host to 0.0.0.0 to allow external access
ENV HOST=0.0.0.0
ENV PORT=3000

# Start the application
CMD ["node", ".output/server/index.mjs"]

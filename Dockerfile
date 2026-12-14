FROM node:24-bookworm-slim AS build
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app

COPY package*.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# Building the server bundle requires a valid config. Real credentials are
# supplied when the container starts, and no database connection is needed here.
RUN PAYLOAD_SECRET="$(node -p "require('crypto').randomBytes(32).toString('hex')")" \
    DATABASE_URL=postgresql://build:build@localhost/build \
    npm run build -- --webpack && rm -rf .next/cache

FROM node:24-bookworm-slim AS runtime
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000
WORKDIR /app
COPY --from=build /app /app
RUN chmod -R a+rX /app/migrations /app/public && mkdir -p /app/.next/cache /app/media \
    && chown -R node:node /app/.next/cache /app/media
USER node
EXPOSE 3000
CMD ["sh", "-ec", "./node_modules/.bin/payload migrate && exec ./node_modules/.bin/next start -H 0.0.0.0"]

# syntax=docker/dockerfile:1

FROM node:24-slim AS pruner

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

RUN corepack enable && corepack prepare pnpm@12.26.0 --activate && \
    npm install -g turbo@2.11.13

WORKDIR /app
COPY . .
RUN turbo prune elysia --docker

# -----------------------------------------------------------------------------

FROM node:24-slim AS installer

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

RUN corepack enable && corepack prepare pnpm@12.26.0 --activate

WORKDIR /app

COPY --from=pruner /app/out/json/ .
RUN pnpm install --frozen-lockfile --prod

COPY --from=pruner /app/out/full/ .
COPY --from=pruner /app/tsconfig.base.json ./tsconfig.base.json

# prisma.config.ts validates DATABASE_URL when loading schema/datasource config
RUN DATABASE_URL="postgresql://postgres:postgres@localhost:5432/postgres" \
    pnpm --filter elysia generate

# -----------------------------------------------------------------------------

FROM oven/bun:slim AS runner

WORKDIR /app

# openssl & ca-certificates are required by Prisma schema-engine and TLS connections;
# Debian glibc runtime already satisfies sharp's prebuilt native binaries.
RUN apt-get update && \
    apt-get install -y --no-install-recommends openssl ca-certificates && \
    rm -rf /var/lib/apt/lists/*

ENV NODE_ENV=production
ENV ELYSIA_PORT=1337

COPY --from=installer --chown=bun:bun /app/package.json ./package.json
COPY --from=installer --chown=bun:bun /app/pnpm-workspace.yaml ./pnpm-workspace.yaml
COPY --from=installer --chown=bun:bun /app/tsconfig.base.json ./tsconfig.base.json
COPY --from=installer --chown=bun:bun /app/node_modules ./node_modules
COPY --from=installer --chown=bun:bun /app/packages ./packages
COPY --from=installer --chown=bun:bun /app/apps/elysia ./apps/elysia

RUN mkdir -p /app/apps/elysia/uploads && \
    chown bun:bun /app/apps/elysia/uploads

USER bun
WORKDIR /app/apps/elysia

EXPOSE 1337

CMD ["sh", "-c", "bun run ./node_modules/prisma/build/index.js migrate deploy && exec bun run src/index.ts"]

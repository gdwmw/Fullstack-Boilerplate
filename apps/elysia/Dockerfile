# syntax=docker/dockerfile:1

ARG BUN_VERSION=1.5.0-slim
ARG TURBO_VERSION=2.11.17

# ------------------------------------------------------------------
# Base: shared Bun runtime for every stage (pulled once, layers shared)
# ------------------------------------------------------------------
FROM oven/bun:${BUN_VERSION} AS bun-runtime

ENV BUN_INSTALL=/usr/local
WORKDIR /app

# ------------------------------------------------------------------
# Stage 1: Prune the monorepo down to elysia + its workspace deps
# ------------------------------------------------------------------
FROM bun-runtime AS pruner
ARG TURBO_VERSION

RUN --mount=type=cache,target=/root/.bun/install/cache \
    bun add -g "turbo@${TURBO_VERSION}"

COPY . .
RUN bun --bun /usr/local/bin/turbo prune elysia --docker

# ------------------------------------------------------------------
# Stage 2: Install production dependencies and generate Prisma client
# ------------------------------------------------------------------
FROM bun-runtime AS builder

# Root package.json has a "prepare": "husky" script that would fail in a
# production install; stub it out for this build stage only.
RUN printf '#!/bin/sh\nexit 0\n' > /usr/local/bin/husky && \
    chmod +x /usr/local/bin/husky

COPY --from=pruner /app/out/json/ .
RUN --mount=type=cache,target=/root/.bun/install/cache \
    bun install --frozen-lockfile --production

COPY --from=pruner /app/out/full/ .
COPY --from=pruner /app/packages/tsconfig.base.json ./packages/tsconfig.base.json

# prisma.config.ts validates DATABASE_URL at load time; a syntactically valid
# placeholder is enough because `generate` never connects to the database.
RUN DATABASE_URL="postgresql://postgres:postgres@localhost:5432/postgres" \
    bun --bun --filter elysia generate

# ------------------------------------------------------------------
# Stage 3: Minimal runtime — Bun only, no Node.js
# ------------------------------------------------------------------
FROM bun-runtime AS runner

# openssl & ca-certificates are required by the Prisma query engine and TLS.
RUN apt-get update && \
    apt-get install -y --no-install-recommends openssl ca-certificates && \
    rm -rf /var/lib/apt/lists/*

ENV NODE_ENV=production
ENV ELYSIA_PORT=1337

COPY --from=builder --chown=bun:bun /app/package.json ./package.json
COPY --from=builder --chown=bun:bun /app/node_modules ./node_modules
COPY --from=builder --chown=bun:bun /app/packages ./packages
COPY --from=builder --chown=bun:bun /app/apps/elysia/package.json ./apps/elysia/package.json
COPY --from=builder --chown=bun:bun /app/apps/elysia/tsconfig.json ./apps/elysia/tsconfig.json
COPY --from=builder --chown=bun:bun /app/apps/elysia/prisma.config.ts ./apps/elysia/prisma.config.ts
COPY --from=builder --chown=bun:bun /app/apps/elysia/prisma ./apps/elysia/prisma
COPY --from=builder --chown=bun:bun /app/apps/elysia/src ./apps/elysia/src
COPY --from=builder --chown=bun:bun /app/apps/elysia/node_modules ./apps/elysia/node_modules

RUN mkdir -p /app/apps/elysia/uploads && \
    chown bun:bun /app/apps/elysia/uploads

USER bun
WORKDIR /app/apps/elysia

EXPOSE 1337

HEALTHCHECK --interval=15s --timeout=5s --retries=3 --start-period=20s \
    CMD bun -e "fetch('http://127.0.0.1:' + (process.env.ELYSIA_PORT || 1337), { signal: AbortSignal.timeout(4000) }).then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

# Apply pending Prisma migrations, then start the API under Bun.
CMD ["sh", "-c", "bun run ./node_modules/prisma/build/index.js migrate deploy && exec bun run src/index.ts"]

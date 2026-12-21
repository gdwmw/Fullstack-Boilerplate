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
# Stage 1: Prune the monorepo down to next + its workspace deps
# ------------------------------------------------------------------
FROM bun-runtime AS pruner
ARG TURBO_VERSION

RUN --mount=type=cache,target=/root/.bun/install/cache \
    bun add -g "turbo@${TURBO_VERSION}"

COPY . .
RUN bun --bun /usr/local/bin/turbo prune next --docker

# ------------------------------------------------------------------
# Stage 2: Install dependencies and build the standalone Next.js output
# ------------------------------------------------------------------
FROM bun-runtime AS builder

ENV NEXT_TELEMETRY_DISABLED=1

COPY --from=pruner /app/out/json/ .
RUN --mount=type=cache,target=/root/.bun/install/cache \
    bun install --frozen-lockfile

COPY --from=pruner /app/out/full/ .
COPY --from=pruner /app/packages/tsconfig.base.json ./packages/tsconfig.base.json

ARG NEXT_PUBLIC_BASE_API_URL
ARG NEXT_PUBLIC_ACCESS_TOKEN_EXPIRES_IN=15m
ARG NEXT_PUBLIC_REFRESH_BUFFER_MS=15s
ARG NEXT_PUBLIC_DEBUG_MODE=false

ENV NEXT_PUBLIC_BASE_API_URL=$NEXT_PUBLIC_BASE_API_URL
ENV NEXT_PUBLIC_ACCESS_TOKEN_EXPIRES_IN=$NEXT_PUBLIC_ACCESS_TOKEN_EXPIRES_IN
ENV NEXT_PUBLIC_REFRESH_BUFFER_MS=$NEXT_PUBLIC_REFRESH_BUFFER_MS
ENV NEXT_PUBLIC_DEBUG_MODE=$NEXT_PUBLIC_DEBUG_MODE

# NEXT_PUBLIC_* values are inlined into the client bundle at build time, so
# each environment needs its own image build. Runtime secrets are NOT baked
# in — inline placeholders only satisfy env validation during `next build`.
RUN --mount=type=cache,target=/app/apps/next/.next/cache \
    if [ -z "$NEXT_PUBLIC_BASE_API_URL" ]; then echo "ERROR: NEXT_PUBLIC_BASE_API_URL build arg is required" >&2; exit 1; fi && \
    NEXTAUTH_URL="http://localhost:3000" \
    NEXTAUTH_SECRET="build-time-placeholder-secret-min-32-chars" \
    REFRESH_TOKEN_SECRET="build-time-placeholder-secret-min-32-chars" \
    NEXTAUTH_SESSION_EXPIRES_IN="7d" \
    bun --bun --filter next build

# ------------------------------------------------------------------
# Stage 3: Standalone production runtime — Bun only, no Node.js
# ------------------------------------------------------------------
FROM bun-runtime AS runner

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME="0.0.0.0"
ENV PORT=3000

COPY --from=builder --chown=bun:bun /app/apps/next/.next/standalone ./
COPY --from=builder --chown=bun:bun /app/apps/next/.next/static ./apps/next/.next/static
COPY --from=builder --chown=bun:bun /app/apps/next/public ./apps/next/public

USER bun

EXPOSE 3000

HEALTHCHECK --interval=15s --timeout=5s --retries=3 --start-period=15s \
    CMD bun -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3000), { signal: AbortSignal.timeout(4000) }).then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["bun", "apps/next/server.js"]

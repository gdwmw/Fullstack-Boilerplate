# syntax=docker/dockerfile:1

FROM node:24-slim AS base

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
ENV NEXT_TELEMETRY_DISABLED=1

RUN corepack enable && corepack prepare pnpm@12.26.0 --activate

# -----------------------------------------------------------------------------

FROM base AS pruner

RUN npm install -g turbo@2.11.13

WORKDIR /app
COPY . .
RUN turbo prune next --docker

# -----------------------------------------------------------------------------

FROM base AS builder

WORKDIR /app

COPY --from=pruner /app/out/json/ .
RUN pnpm install --frozen-lockfile

COPY --from=pruner /app/out/full/ .
COPY --from=pruner /app/tsconfig.base.json ./tsconfig.base.json

ARG NEXT_PUBLIC_BASE_API_URL
ARG NEXT_PUBLIC_ACCESS_TOKEN_EXPIRES_IN=15m
ARG NEXT_PUBLIC_REFRESH_BUFFER_MS=15s
ARG NEXT_PUBLIC_DEBUG_MODE=false

ENV NEXT_PUBLIC_BASE_API_URL=$NEXT_PUBLIC_BASE_API_URL
ENV NEXT_PUBLIC_ACCESS_TOKEN_EXPIRES_IN=$NEXT_PUBLIC_ACCESS_TOKEN_EXPIRES_IN
ENV NEXT_PUBLIC_REFRESH_BUFFER_MS=$NEXT_PUBLIC_REFRESH_BUFFER_MS
ENV NEXT_PUBLIC_DEBUG_MODE=$NEXT_PUBLIC_DEBUG_MODE

# Inline build-time placeholders satisfy env.server.ts (imported in layout.tsx)
# during `next build` without baking runtime secrets into the final image.
RUN NEXTAUTH_URL="http://localhost:3000" \
    NEXTAUTH_SECRET="build-time-placeholder-secret-min-32-chars" \
    REFRESH_TOKEN_SECRET="build-time-placeholder-secret-min-32-chars" \
    NEXTAUTH_SESSION_EXPIRES_IN="7d" \
    pnpm --filter next build

# -----------------------------------------------------------------------------

FROM node:24-slim AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME="0.0.0.0"
ENV PORT=3000

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/apps/next/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/next/.next/static ./apps/next/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/apps/next/public ./apps/next/public

USER nextjs

EXPOSE 3000

CMD ["node", "apps/next/server.js"]

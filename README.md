![Next.js - Home](public/project/1.png)
![Next.js - Account Profile](public/project/2.png)
![Next.js - Update Password](public/project/3.png)
![Next.js - User Session](public/project/4.png)
![Elysia.js - Introduction](public/project/5.png)
![Elysia.js - Register](public/project/6.png)

# 🚀 Fullstack Boilerplate (Turborepo + Next.js + Elysia.js)

Boilerplate by [Gede Dewo Wahyu M.W](https://github.com/gdwmw)

![Turborepo](https://img.shields.io/badge/Monorepo-Turborepo-blue)
![Next.js](https://img.shields.io/badge/Frontend-Next.js-black)
![Elysia.js](https://img.shields.io/badge/Backend-Elysia.js-purple)
![Prisma](https://img.shields.io/badge/ORM-Prisma-2D3748)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-blue)
![Redis](https://img.shields.io/badge/Cache-Redis-red)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📖 Description

This monorepo is a fullstack starter kit based on Turborepo, consisting of:

- 🖥️ `apps/next`: frontend application using Next.js
- ⚙️ `apps/elysia`: REST API using Elysia.js + Prisma

---

## ⚙️ Prerequisites

Make sure the following are installed:

- 🟢 Node.js
- ⚡ Bun
- 🐘 PostgreSQL
- 🔴 Redis
- 🐳 Docker (optional, for container deployment)

---

## 🚀 Quick Start

1. **Clone repository**

```bash
git clone https://github.com/gdwmw/Fullstack-Boilerplate.git
cd Fullstack-Boilerplate
```

2. **Install dependencies**

```bash
bun install
```

3. **Prepare environment files & generate Prisma client**

```bash
bun run ready
```

> `bun run ready` runs `cpenv` (copies `.env.example` → `.env` in every app) then `generate` (Prisma client). **Careful:** `cpenv` overwrites existing `.env` files.

4. **Configure `.env`**

Update at least:

- `apps/elysia/.env`
- `apps/next/.env`

💡 Generate random secrets for JWT/tokens:

```bash
bun run base64
```

5. **Ensure services are running**

- 🐘 PostgreSQL must be active (`DATABASE_URL`)
- 🔴 Redis must be active (`REDIS_URL`)

6. **Run database migrations**

```bash
bun run migrate
```

> For production/deploy use `bun --filter elysia migrate:deploy` (non-interactive).

7. **Run development mode**

```bash
bun run dev
```

8. **Access the application**

- 🌐 Frontend: [http://localhost:3000](http://localhost:3000)
- 🔗 API: [http://localhost:1337](http://localhost:1337)
- 📄 Swagger: [http://localhost:1337/swagger](http://localhost:1337/swagger)

---

## 📁 Folder Structure

```text
.
├── apps
│   ├── next              # Next.js frontend (standalone build)
│   └── elysia            # Elysia.js backend + Prisma
├── packages              # Shared packages/config across apps
├── docker-compose.yml    # Production compose stack (Dokploy)
└── .env.example          # Root environment template for Docker Compose
```

---

### 🚀 Setup & Development

- ⚙️ `bun run ready` - first-time setup: create `.env` files + generate Prisma client
- ▶️ `bun run dev` - run all apps in development mode
- 🏗️ `bun run build` - build all apps/packages
- 🌐 `bun run start:next` - run Next.js production server directly
- ⚙️ `bun run start:elysia` - run Elysia.js production server directly
- 📖 `bun run storybook` - run Storybook dev server
- 📦 `bun run storybook:build` - build Storybook static site
- 🌍 `bun run storybook:start` - serve built Storybook static site

### 🗄️ Database (Prisma)

- ⚙️ `bun run generate` - generate Prisma client
- 🗄️ `bun run migrate` - run Prisma migrations (development)
- 🚀 `bun run migrate:deploy` - run Prisma migrations (production)
- 🧽 `bun run format` - format Prisma schema
- ♻️ `bun run reset` - reset database & re-run migrations

### 🧪 Testing

- 🧪 `bun run playwright` - run E2E tests (Playwright)
- 🧪 `bun run playwright:ui` - run E2E tests (Playwright) with UI
- 🧪 `bun run vitest:run` - run unit tests (Vitest)

### 🔍 Quality Checks

- 🔍 `bun run check-types` - TypeScript type-check
- 🧹 `bun run lint` - lint the entire workspace
- 🧹 `bun run lint:fix` - lint & auto-fix the entire workspace
- 🎨 `bun run prettier` - format codebase

### 🔑 Utilities

- 🔑 `bun run base64` - generate a random secret string
- 💬 `bun run commit` - commit with Commitizen (cz-git)

---

## 🚢 Production Run Recommendation

For production, use Turborepo for build orchestration, then run each app directly (not through Turborepo runtime task).

1. **Build all apps/packages**

```bash
bun run build
```

2. **Run each app process directly**

```bash
bun run start:next
bun run start:elysia
```

---

## 🐳 Docker (Dokploy)

Each app has its own `Dockerfile`, and the root `docker-compose.yml` is ready for **Dokploy** deployment via GitHub (connects to external PostgreSQL & Redis via `dokploy-network`).

1. **Create a Compose service in Dokploy**
   - Connect your GitHub repository and use `./docker-compose.yml` as the Compose path.
2. **Set Environment Variables**
   - Add the variables from root `.env.example` in Dokploy's **Environment Variables** tab.
3. **Configure Domains**
   - Map your frontend domain to `next` (port `3000`) and API domain to `elysia` (port `1337`), then click **Deploy**.

> `elysia` automatically runs database migrations on startup. For `next`, only `NEXT_PUBLIC_*` variables are baked at build time (trigger a **Rebuild** if you change them).

<details>
<summary>Run individual Docker images locally (optional)</summary>

```bash
# Backend (port 1337)
docker build -f apps/elysia/Dockerfile -t boilerplate-elysia .
docker run -p 1337:1337 --env-file apps/elysia/.env boilerplate-elysia

# Frontend (port 3000)
docker build -f apps/next/Dockerfile -t boilerplate-next \
  --build-arg NEXT_PUBLIC_BASE_API_URL=http://localhost:1337 \
  .
docker run -p 3000:3000 --env-file apps/next/.env boilerplate-next
```

</details>

---

## 🧾 Commit Guideline

This project uses Commitizen (`bun run commit`).

---

## 🤝 Contribution

1. Fork repository
2. Create branch (`feat/your-feature`)
3. Run checks
4. Commit & PR

---

## ❓ Q&A / Help

Include:

- Context
- Error message
- Reproduction steps

---

## ⚖️ License

MIT License © [Gede Dewo Wahyu M.W](https://github.com/gdwmw)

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
![RustFS](<https://img.shields.io/badge/Storage-RustFS%20(S3)-orange>)
![License](https://img.shields.io/badge/License-MIT-green)

A fullstack starter kit: Next.js frontend, Elysia.js REST API with Prisma, PostgreSQL, Redis, S3-compatible object storage (RustFS), and Docker-based deployment.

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
- 🪣 RustFS or any S3-compatible object storage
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

The API requires the `S3_*` variables in `apps/elysia/.env` (`S3_ENDPOINT`, `S3_ACCESS_KEY`, `S3_SECRET_KEY`, `S3_BUCKET`, `S3_REGION`). They can point to a local RustFS instance or a remote S3-compatible service.

💡 Generate random secrets for JWT/tokens:

```bash
bun run base64
```

5. **Ensure services are running**

- 🐘 PostgreSQL must be active (`DATABASE_URL`)
- 🔴 Redis must be active (`REDIS_URL`)
- 🪣 Object storage must be reachable (`S3_ENDPOINT`) with the target bucket created

6. **Run database migrations**

```bash
bun run migrate
```

> For production/deploy use `bun run migrate:deploy` (non-interactive).

7. **Run development mode**

```bash
bun run dev
```

8. **Access the application** at:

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
├── compose.yaml           # Production compose stack (Dokploy)
└── .env.example          # Root environment template for Docker Compose
```

### 🪣 Object Storage

Uploaded files are stored in an S3-compatible bucket (RustFS by default) instead of the local filesystem. Object keys are organized by date and format:

```text
uploads/yyyy/MM/dd/<uuid>.<ext>              # original file
uploads/yyyy/MM/dd/thumbnail/<uuid>.webp    # generated variants
uploads/yyyy/MM/dd/small/<uuid>.webp
uploads/yyyy/MM/dd/medium/<uuid>.webp
uploads/yyyy/MM/dd/large/<uuid>.webp
```

Files are served through the API at `GET /uploads/*`, which streams objects from the bucket — the frontend keeps using the `url`/`path` fields returned by the upload endpoints.

---

### 🚀 Setup & Development

- **`bun run ready`**: first-time setup, creates `.env` files and generates the Prisma client
- **`bun run dev`**: run all apps in development mode
- **`bun run build`**: build all apps and packages
- **`bun run start:next`**: run the Next.js production server directly
- **`bun run start:elysia`**: run the Elysia.js production server directly
- **`bun run storybook`**: run the Storybook dev server
- **`bun run storybook:build`**: build the Storybook static site
- **`bun run storybook:start`**: serve the built Storybook static site

### 🗄️ Database (Prisma)

- **`bun run generate`**: generate the Prisma client
- **`bun run migrate`**: run Prisma migrations in development
- **`bun run migrate:deploy`**: run Prisma migrations in production
- **`bun run format`**: format the Prisma schema
- **`bun run reset`**: reset the database and re-run migrations

### 🧪 Testing

- **`bun run playwright`**: run E2E tests with Playwright
- **`bun run playwright:ui`**: run Playwright E2E tests with the UI
- **`bun run test`**: run unit tests with Bun

### 🔍 Quality Checks

- **`bun run check-types`**: TypeScript type-check
- **`bun run lint`**: lint the entire workspace
- **`bun run lint:fix`**: lint and auto-fix the entire workspace
- **`bun run prettier`**: format the codebase

### 🔑 Utilities

- **`bun run base64`**: generate a random secret string
- **`bun run commit`**: commit with Commitizen (cz-git)

---

## 🚢 Production Run Recommendation

For production, build with Turborepo, then start each app with its own script instead of `turbo run`.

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

Each app has its own `Dockerfile`, and the root `compose.yaml` targets **Dokploy** deployment via GitHub. It connects to external PostgreSQL, Redis, and S3-compatible object storage (e.g. a separate RustFS Dokploy service) over `dokploy-network`.

1. **Create a Compose service in Dokploy**
   - Connect your GitHub repository and use `./compose.yaml` as the Compose path.
2. **Set Environment Variables**
   - Add the variables from root `.env.example` in Dokploy's **Environment Variables** tab, including the `S3_*` variables pointing to your object storage service.
3. **Configure Domains**
   - Map your frontend domain to `next` (port `3000`) and API domain to `elysia` (port `1337`), then click **Deploy**.
4. **Prepare the bucket**
   - Create the bucket named in `S3_BUCKET` (e.g. `boilerplate`) in your object storage service console before uploading files.

> `elysia` runs database migrations automatically on startup. For `next`, `NEXT_PUBLIC_*` variables are inlined at build time, so trigger a **Rebuild** after changing them.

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

To contribute:

1. Fork the repository
2. Create a branch (`feat/your-feature`)
3. Run the checks
4. Commit and open a PR

---

## ❓ Q&A / Help

Open a [GitHub issue](https://github.com/gdwmw/Fullstack-Boilerplate/issues) and include:

- Context
- Error message
- Reproduction steps

---

## ⚖️ License

MIT License © [Gede Dewo Wahyu M.W](https://github.com/gdwmw)

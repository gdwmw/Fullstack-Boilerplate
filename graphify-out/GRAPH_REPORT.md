# Graph Report - Fullstack-Boilerplate (2026-12-12)

## Corpus Check

- Corpus is ~19,951 words - fits in a single context window. You may not need a graph.

## Summary

- 578 nodes · 1470 edges · 19 communities (17 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)

- Auth Pages
- Auth Config & Layout
- API Routes & Services
- Auth API Clients
- Example Components
- API Server Core
- Profile Page
- Auth Service & Types
- Users API
- Upload Service & Prisma
- Frontend State Hooks
- Upload API Route
- Shared Schemas & Pagination
- Route Module Templates
- Home Page
- File Format Constants
- Logging Utility
- Global Context Types
- useToggle Hook

## God Nodes (most connected - your core abstractions)

1. `twm()` - 36 edges
2. `Container()` - 21 edges
3. `Header()` - 20 edges
4. `ExampleATWM()` - 17 edges
5. `Main()` - 16 edges
6. `ExampleA()` - 16 edges
7. `ExampleInput` - 15 edges
8. `postApi()` - 14 edges
9. `ExampleLabel()` - 13 edges
10. `getApi()` - 13 edges

## Surprising Connections (you probably didn't know these)

- `IData` --inherits--> `IFilesModel` [EXTRACTED]
  apps/elysia/src/api/upload/service.ts → packages/types/src/files.ts
- `authRoutes` --calls--> `loginSchema()` [EXTRACTED]
  apps/elysia/src/api/auth/route.ts → packages/schemas/src/auth.ts
- `parseDurationToSeconds()` --calls--> `parseDurationToMs()` [EXTRACTED]
  apps/next/configs/authentication.ts → packages/utils/src/parseDurationToMs.ts
- `isAccessTokenFresh()` --calls--> `parseDurationToMs()` [EXTRACTED]
  apps/next/src/utils/isAccessTokenFresh.ts → packages/utils/src/parseDurationToMs.ts
- `generateAccessAndRefreshTokens()` --calls--> `ironEncrypt()` [EXTRACTED]
  apps/elysia/src/utils/auth.ts → packages/utils/src/iron.ts

## Import Cycles

- 2-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 2-file cycle: `apps/elysia/src/index.ts -> apps/elysia/src/utils/plugins/requestLoggerPlugin.ts -> apps/elysia/src/index.ts`
- 2-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 2-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 2-file cycle: `apps/elysia/src/api/websocket/publisher.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/websocket/publisher.ts`
- 2-file cycle: `apps/elysia/src/api/websocket/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/websocket/route.ts`
- 3-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/api/auth/swagger.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 3-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 3-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 3-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 3-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 3-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/api/users/swagger.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 3-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 3-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/api/upload/swagger.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 3-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 4-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 4-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 4-file cycle: `apps/next/configs/authentication.ts -> apps/next/src/utils/api/authentication/login.ts -> apps/next/src/utils/api/base.ts -> apps/next/src/utils/server/session.ts -> apps/next/configs/authentication.ts`

## Communities (19 total, 2 thin omitted)

### Community 0 - "Auth Pages"

Cohesion: 0.06
Nodes (60): ChangePasswordModules(), FORM_FIELDS_DATA, ChangePasswordPage(), metadata, LoginPage(), metadata, LoginModules(), Main() (+52 more)

### Community 1 - "Auth Config & Layout"

Cohesion: 0.05
Nodes (43): options, parseDurationToSeconds(), POST(), handler, geistMono, geistSans, inter, roboto (+35 more)

### Community 2 - "API Routes & Services"

Cohesion: 0.07
Nodes (42): authRoutes, error, ERROR_MAP, service, TError, docs(), error, ERROR_MAP (+34 more)

### Community 3 - "Auth API Clients"

Cohesion: 0.08
Nodes (41): next-auth, next-auth/jwt, JWT, Session, User, IPasswordPayload, POSTChangePassword(), IRegisterPayload (+33 more)

### Community 4 - "Example Components"

Cohesion: 0.11
Nodes (30): ExampleBContainer(), ExampleBIcon(), ExampleBText(), IExampleBContainer, IExampleBIcon, IExampleBText, ExampleErrorMessage(), I (+22 more)

### Community 5 - "API Server Core"

Cohesion: 0.07
Nodes (25): setWebsocketContext(), websocketPublisher, websocketRoutes, env, envSchema, parsed, parseOriginList(), TEnv (+17 more)

### Community 6 - "Profile Page"

Cohesion: 0.09
Nodes (24): metadata, ProfilePage(), ProfileModules(), FORM_FIELDS_DATA, IFormField, Main(), profileSchema, TProfileSchema (+16 more)

### Community 7 - "Auth Service & Types"

Cohesion: 0.07
Nodes (26): AUTH_USER_QUERY, TResult, TUser, TUserWithoutImage, USER_QUERY, TChangePasswordSchema, TLoginSchema, TRegisterSchema (+18 more)

### Community 8 - "Users API"

Cohesion: 0.16
Nodes (16): error, ERROR_MAP, usersRoutes, commonSchema, paramSchema, querySchema, updatePayloadSchema, service (+8 more)

### Community 9 - "Upload Service & Prisma"

Cohesion: 0.12
Nodes (5): IData, TResult, UPLOAD_DIR, adapter, prisma

### Community 10 - "Frontend State Hooks"

Cohesion: 0.12
Nodes (7): exampleAtom, ILocalActions, ILocalState, itemsAtom, useLocalContext(), openAAtom, openBAtom

### Community 11 - "Upload API Route"

Cohesion: 0.20
Nodes (12): ERROR_MAP, commonSchema, paramSchema, querySchema, uploadSchema, service, TError, docs() (+4 more)

### Community 12 - "Shared Schemas & Pagination"

Cohesion: 0.17
Nodes (9): createPaginationMeta(), paginateArray(), commonSchema, commonExampleSchema, createExamplePayloadSchema, TCreateExamplePayloadSchema, TUpdateExamplePayloadSchema, updateExamplePayloadSchema (+1 more)

### Community 13 - "Route Module Templates"

Cohesion: 0.25
Nodes (8): Aside(), Footer(), Header(), T, ExampleModules(), Main(), T, Nav()

### Community 14 - "Home Page"

Cohesion: 0.33
Nodes (8): HomePage(), metadata, DEFAULT_ROBOTS, SITE_CREATOR, SITE_DESCRIPTION, SITE_IMAGE, SITE_NAME, SITE_URL

### Community 15 - "File Format Constants"

Cohesion: 0.22
Nodes (7): ALLOWED_TYPES, IMAGE_FORMATS, MAX_FILE_SIZE, FORMAT_OPTIONS, IFormats, TFormatKey, TFormats

### Community 16 - "Logging Utility"

Cohesion: 0.32
Nodes (7): BROWSER_COLORS, COLORS, emitLog(), formatLog(), formatPlainLog(), LEVEL_TO_COLOR, TLogLevel

## Knowledge Gaps

- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions

_Questions this graph is uniquely positioned to answer:_

- **Why does `twm()` connect `Example Components` to `Auth Pages`, `Auth Config & Layout`, `Profile Page`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `Auth Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.05996212918156953 - nodes in this community are weakly interconnected._
- **Why does `IErrorResponse` connect `Auth API Clients` to `Auth Pages`, `Auth Config & Layout`, `API Routes & Services`, `Profile Page`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `Auth Config & Layout` be split into smaller, more focused modules?**
  _Cohesion score 0.05174825174825175 - nodes in this community are weakly interconnected._
- **Should `API Routes & Services` be split into smaller, more focused modules?**
  _Cohesion score 0.06821787414066631 - nodes in this community are weakly interconnected._
- **Should `Auth API Clients` be split into smaller, more focused modules?**
  _Cohesion score 0.08395989974937343 - nodes in this community are weakly interconnected._
- **Should `Example Components` be split into smaller, more focused modules?**
  _Cohesion score 0.11414141414141414 - nodes in this community are weakly interconnected._

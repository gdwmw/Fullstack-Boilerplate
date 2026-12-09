# Graph Report - Fullstack-Boilerplate (2026-12-09)

## Corpus Check

- 140 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary

- 595 nodes · 1487 edges · 25 communities (23 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)

- Change Password Page
- User Profile Page
- Next.js Auth Config & NextAuth
- ExampleB Components
- Upload Service (Elysia)
- Example API (Elysia)
- Next.js Home & Decrypt API
- ESLint Config Source
- Env Config (Elysia)
- Elysia Route Handlers
- Auth Service (Elysia)
- Jotai State Example
- Users Schema
- JWT Auth Utils (Elysia)
- Elysia App Entry
- Route Schemas
- Example Layout Modules
- Auth Schemas
- Auth Routes (Elysia)
- WebSocket Publisher
- Upload Schema
- Pagination Utils
- Log Template Utils
- Global Context Types
- useToggle Hook

## God Nodes (most connected - your core abstractions)

1. `twm()` - 34 edges
2. `Container()` - 21 edges
3. `Header()` - 20 edges
4. `ExampleATWM()` - 17 edges
5. `ExampleInput` - 17 edges
6. `Main()` - 16 edges
7. `ExampleA()` - 14 edges
8. `postApi()` - 14 edges
9. `getApi()` - 13 edges
10. `parseDurationToMs()` - 13 edges

## Surprising Connections (you probably didn't know these)

- `parseDurationToSeconds()` --calls--> `parseDurationToMs()` [EXTRACTED]
  apps/next/configs/authentication.ts → packages/utils/src/parseDurationToMs.ts
- `authRoutes` --calls--> `loginSchema()` [EXTRACTED]
  apps/elysia/src/api/auth/route.ts → packages/schemas/src/auth.ts
- `IData` --inherits--> `IFilesModel` [EXTRACTED]
  apps/elysia/src/api/upload/service.ts → packages/types/src/files.ts
- `generateAccessAndRefreshTokens()` --calls--> `ironEncrypt()` [EXTRACTED]
  apps/elysia/src/utils/auth.ts → packages/utils/src/iron.ts
- `Main()` --calls--> `loginFormSchema()` [EXTRACTED]
  apps/next/src/app/authentication/login/_src/modules/main/index.tsx → packages/schemas/src/auth.ts

## Import Cycles

- 2-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 2-file cycle: `apps/elysia/src/index.ts -> apps/elysia/src/utils/plugins/requestLoggerPlugin.ts -> apps/elysia/src/index.ts`
- 2-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 2-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 2-file cycle: `apps/elysia/src/api/websocket/publisher.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/websocket/publisher.ts`
- 2-file cycle: `apps/elysia/src/api/websocket/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/websocket/route.ts`
- 3-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/api/upload/swagger.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 3-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 3-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 3-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/api/auth/swagger.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 3-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 3-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 3-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 3-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/api/users/swagger.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 3-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 4-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 4-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 4-file cycle: `apps/next/configs/authentication.ts -> apps/next/src/utils/api/authentication/login.ts -> apps/next/src/utils/api/base.ts -> apps/next/src/utils/server/session.ts -> apps/next/configs/authentication.ts`

## Communities (25 total, 2 thin omitted)

### Community 0 - "Change Password Page"

Cohesion: 0.06
Nodes (57): ChangePasswordModules(), FORM_FIELDS_DATA, IFormField, ChangePasswordPage(), metadata, LoginPage(), metadata, LoginModules() (+49 more)

### Community 1 - "User Profile Page"

Cohesion: 0.05
Nodes (49): metadata, ProfilePage(), ProfileModules(), FORM_FIELDS_DATA, IFormField, Main(), TProfileSchema, geistMono (+41 more)

### Community 2 - "Next.js Auth Config & NextAuth"

Cohesion: 0.07
Nodes (49): IData, options, parseDurationToSeconds(), handler, handleLogout(), next-auth, next-auth/jwt, JWT (+41 more)

### Community 3 - "ExampleB Components"

Cohesion: 0.10
Nodes (36): ExampleBContainer(), ExampleBIcon(), ExampleBText(), IExampleBContainer, IExampleBIcon, IExampleBText, I, StoriesLayout() (+28 more)

### Community 4 - "Upload Service (Elysia)"

Cohesion: 0.09
Nodes (11): service, TError, TResult, UPLOAD_DIR, ALLOWED_TYPES, IMAGE_FORMATS, MAX_FILE_SIZE, FORMAT_OPTIONS (+3 more)

### Community 5 - "Example API (Elysia)"

Cohesion: 0.17
Nodes (16): ERROR_MAP, commonSchema, createPayloadSchema, paramSchema, querySchema, updatePayloadSchema, IData, service (+8 more)

### Community 6 - "Next.js Home & Decrypt API"

Cohesion: 0.13
Nodes (15): POST(), HomePage(), metadata, DEFAULT_ROBOTS, SITE_CREATOR, SITE_DESCRIPTION, SITE_IMAGE, SITE_NAME (+7 more)

### Community 7 - "ESLint Config Source"

Cohesion: 0.11
Nodes (4): baseConfig, elysiaConfig, nextConfig, utilsConfig

### Community 8 - "Env Config (Elysia)"

Cohesion: 0.12
Nodes (10): env, envSchema, parsed, parseOriginList(), TEnv, adapter, prisma, ALLOWED_ORIGINS (+2 more)

### Community 9 - "Elysia Route Handlers"

Cohesion: 0.18
Nodes (13): error, exampleRoutes, error, ERROR_MAP, uploadRoutes, docs(), error, ERROR_MAP (+5 more)

### Community 10 - "Auth Service (Elysia)"

Cohesion: 0.15
Nodes (13): AUTH_USER_QUERY, service, TError, TResult, TUser, TUserWithoutImage, USER_QUERY, TChangePasswordSchema (+5 more)

### Community 11 - "Jotai State Example"

Cohesion: 0.12
Nodes (7): exampleAtom, ILocalActions, ILocalState, itemsAtom, useLocalContext(), openAAtom, openBAtom

### Community 12 - "Users Schema"

Cohesion: 0.17
Nodes (11): commonSchema, paramSchema, querySchema, updatePayloadSchema, service, TResult, TUser, USER_QUERY (+3 more)

### Community 13 - "JWT Auth Utils (Elysia)"

Cohesion: 0.23
Nodes (11): errorResponseMessage, getAuthenticatedJWT(), IAuthenticatedJWT, IGenerateAccessAndRefreshTokens, IGetAuthenticatedJWT, IJWTPayload, parseBearerToken(), TGetAuthenticatedJWTResponse (+3 more)

### Community 14 - "Elysia App Entry"

Cohesion: 0.25
Nodes (9): websocketRoutes, app, resolveUploadPath(), UPLOAD_DIR, logger, LOGGER_OPTIONS, getStatusCode(), logRequest() (+1 more)

### Community 15 - "Route Schemas"

Cohesion: 0.18
Nodes (8): commonSchema, profileSchema, commonExampleSchema, createExamplePayloadSchema, TCreateExamplePayloadSchema, TUpdateExamplePayloadSchema, updateExamplePayloadSchema, schemaMessage

### Community 16 - "Example Layout Modules"

Cohesion: 0.25
Nodes (8): Aside(), Footer(), Header(), T, ExampleModules(), Main(), T, Nav()

### Community 17 - "Auth Schemas"

Cohesion: 0.16
Nodes (11): changePasswordFormSchema, confirmPasswordSchema, loginFormSchema(), loginIdentifierSchema(), loginPasswordSchema, loginSchema(), registerFormSchema, TChangePasswordSchema (+3 more)

### Community 18 - "Auth Routes (Elysia)"

Cohesion: 0.27
Nodes (7): authRoutes, error, ERROR_MAP, docs(), ERROR_RESPONSE(), generateAccessAndRefreshTokens(), errorHandler()

### Community 19 - "WebSocket Publisher"

Cohesion: 0.18
Nodes (8): setWebsocketContext(), websocketPublisher, EXAMPLE_WEBSOCKET_CHANNELS, IWebsocketMessage, IWebsocketMessageMeta, TExampleWebsocketResource, TExampleWebsocketType, exampleWebsocketMessage()

### Community 20 - "Upload Schema"

Cohesion: 0.31
Nodes (7): commonSchema, paramSchema, querySchema, uploadSchema, TParamSchema, TQuerySchema, TUploadPayloadSchema

### Community 21 - "Pagination Utils"

Cohesion: 0.31
Nodes (5): createPaginationMeta(), paginateArray(), IQueryParams, IErrorResponse, IMeta

### Community 22 - "Log Template Utils"

Cohesion: 0.32
Nodes (7): BROWSER_COLORS, COLORS, emitLog(), formatLog(), formatPlainLog(), LEVEL_TO_COLOR, TLogLevel

## Knowledge Gaps

- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions

_Questions this graph is uniquely positioned to answer:_

- **Why does `twm()` connect `ExampleB Components` to `Change Password Page`, `User Profile Page`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `Change Password Page` be split into smaller, more focused modules?**
  _Cohesion score 0.05971173644474949 - nodes in this community are weakly interconnected._
- **Why does `IErrorResponse` connect `Pagination Utils` to `Change Password Page`, `User Profile Page`, `Next.js Auth Config & NextAuth`, `JWT Auth Utils (Elysia)`, `Auth Routes (Elysia)`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `User Profile Page` be split into smaller, more focused modules?**
  _Cohesion score 0.05052631578947368 - nodes in this community are weakly interconnected._
- **Why does `ExampleInput` connect `ExampleB Components` to `Change Password Page`, `User Profile Page`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `Next.js Auth Config & NextAuth` be split into smaller, more focused modules?**
  _Cohesion score 0.06557377049180328 - nodes in this community are weakly interconnected._
- **Should `ExampleB Components` be split into smaller, more focused modules?**
  _Cohesion score 0.10377358490566038 - nodes in this community are weakly interconnected._

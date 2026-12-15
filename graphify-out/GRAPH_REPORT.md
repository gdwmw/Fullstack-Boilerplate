# Graph Report - Fullstack-Boilerplate  (2026-12-15)

## Corpus Check
- Corpus is ~20,097 words - fits in a single context window. You may not need a graph.

## Summary
- 579 nodes · 1473 edges · 26 communities (23 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Auth Pages
- Elysia Auth API
- NextAuth Config
- WebSocket and Env
- Auth Schemas
- Upload Service
- Home Page and Metadata
- Example Home Page
- Profile Page
- Local Context Hooks
- Example Service Types
- Upload API
- Root Layout and Fonts
- Auth Providers and Refresh
- Form Schemas
- Example Route Modules
- Example API
- API Health and Modal
- Log Template
- WebSocket Client
- Avatar Component
- Pagination Utils
- Client Env
- Input Validations
- Global Context Types
- Toggle Hook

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
- `IData` --inherits--> `IFilesModel`  [EXTRACTED]
  apps/elysia/src/api/upload/service.ts → packages/types/src/files.ts
- `authRoutes` --calls--> `loginSchema()`  [EXTRACTED]
  apps/elysia/src/api/auth/route.ts → packages/schemas/src/auth.ts
- `parseDurationToSeconds()` --calls--> `parseDurationToMs()`  [EXTRACTED]
  apps/next/configs/auth.ts → packages/utils/src/parseDurationToMs.ts
- `Main()` --calls--> `loginFormSchema()`  [EXTRACTED]
  apps/next/src/app/auth/login/_src/modules/main/index.tsx → packages/schemas/src/auth.ts
- `APIHealth()` --calls--> `parseDurationToMs()`  [EXTRACTED]
  apps/next/src/components/templates/APIHealth.tsx → packages/utils/src/parseDurationToMs.ts

## Import Cycles
- 2-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 2-file cycle: `apps/elysia/src/index.ts -> apps/elysia/src/utils/plugins/requestLoggerPlugin.ts -> apps/elysia/src/index.ts`
- 2-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 2-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 2-file cycle: `apps/elysia/src/api/websocket/publisher.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/websocket/publisher.ts`
- 2-file cycle: `apps/elysia/src/api/websocket/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/websocket/route.ts`
- 3-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/api/upload/swagger.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 3-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 3-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 3-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/api/users/swagger.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 3-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 3-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 3-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/api/auth/swagger.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 3-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 3-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 4-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 4-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 4-file cycle: `apps/next/configs/auth.ts -> apps/next/src/utils/api/auth/login.ts -> apps/next/src/utils/api/base.ts -> apps/next/src/utils/server/session.ts -> apps/next/configs/auth.ts`

## Communities (26 total, 3 thin omitted)

### Community 0 - "Auth Pages"
Cohesion: 0.05
Nodes (69): LoginPage(), metadata, LoginModules(), Main(), metadata, RegisterPage(), RegisterModules(), FORM_FIELDS_DATA (+61 more)

### Community 1 - "Elysia Auth API"
Cohesion: 0.06
Nodes (44): authRoutes, error, ERROR_MAP, service, TError, docs(), error, exampleRoutes (+36 more)

### Community 2 - "NextAuth Config"
Cohesion: 0.08
Nodes (44): options, handler, config, next-auth, next-auth/jwt, JWT, Session, User (+36 more)

### Community 3 - "WebSocket and Env"
Cohesion: 0.07
Nodes (25): setWebsocketContext(), websocketPublisher, websocketRoutes, env, envSchema, parsed, parseOriginList(), TEnv (+17 more)

### Community 4 - "Auth Schemas"
Cohesion: 0.07
Nodes (30): AUTH_USER_QUERY, TResult, TUser, TUserWithoutImage, USER_QUERY, TChangePasswordSchema, TLoginSchema, TRegisterSchema (+22 more)

### Community 5 - "Upload Service"
Cohesion: 0.10
Nodes (10): IData, TResult, UPLOAD_DIR, ALLOWED_TYPES, IMAGE_FORMATS, MAX_FILE_SIZE, FORMAT_OPTIONS, IFormats (+2 more)

### Community 6 - "Home Page and Metadata"
Cohesion: 0.14
Nodes (14): POST(), HomePage(), metadata, DEFAULT_ROBOTS, SITE_CREATOR, SITE_DESCRIPTION, SITE_IMAGE, SITE_NAME (+6 more)

### Community 7 - "Example Home Page"
Cohesion: 0.18
Nodes (14): HomeModules(), HomePage(), metadata, ExampleA(), IExampleA, ChangeThemeButton(), handleTheme(), I (+6 more)

### Community 8 - "Profile Page"
Cohesion: 0.20
Nodes (13): metadata, ProfilePage(), ProfileModules(), FORM_FIELDS_DATA, IFormField, Main(), TProfileSchema, Avatar() (+5 more)

### Community 9 - "Local Context Hooks"
Cohesion: 0.12
Nodes (7): exampleAtom, ILocalActions, ILocalState, itemsAtom, useLocalContext(), openAAtom, openBAtom

### Community 10 - "Example Service Types"
Cohesion: 0.17
Nodes (8): IData, TResult, TCreatePayloadSchema, TParamSchema, TQuerySchema, TUpdatePayloadSchema, adapter, prisma

### Community 11 - "Upload API"
Cohesion: 0.20
Nodes (12): ERROR_MAP, commonSchema, paramSchema, querySchema, uploadSchema, service, TError, docs() (+4 more)

### Community 12 - "Root Layout and Fonts"
Cohesion: 0.18
Nodes (11): geistMono, geistSans, inter, roboto, HomeLayout(), metadata, T, viewport (+3 more)

### Community 13 - "Auth Providers and Refresh"
Cohesion: 0.22
Nodes (9): parseDurationToSeconds(), AccessTokenRefreshGuard(), NextAuthProvider(), RefreshSessionGuard(), T, T, POSTRefresh(), isAccessTokenFresh() (+1 more)

### Community 14 - "Form Schemas"
Cohesion: 0.18
Nodes (8): commonSchema, profileSchema, commonExampleSchema, createExamplePayloadSchema, TCreateExamplePayloadSchema, TUpdateExamplePayloadSchema, updateExamplePayloadSchema, schemaMessage

### Community 15 - "Example Route Modules"
Cohesion: 0.25
Nodes (8): Aside(), Footer(), Header(), T, ExampleModules(), Main(), T, Nav()

### Community 16 - "Example API"
Cohesion: 0.24
Nodes (9): ERROR_MAP, commonSchema, createPayloadSchema, paramSchema, querySchema, updatePayloadSchema, service, TError (+1 more)

### Community 17 - "API Health and Modal"
Cohesion: 0.28
Nodes (6): APIHealth(), ENVIRONMENT_DATA_VALUES, ENVIRONMENT_DATA_VARIABLES, clientEnv, IUseModalReturn, useModal()

### Community 18 - "Log Template"
Cohesion: 0.28
Nodes (8): BROWSER_COLORS, COLORS, emitLog(), formatLog(), formatPlainLog(), LEVEL_TO_COLOR, logTemplate, TLogLevel

### Community 19 - "WebSocket Client"
Cohesion: 0.32
Nodes (5): IWebsocketContext, T, WebsocketContext, WebsocketProvider(), websocket()

### Community 20 - "Avatar Component"
Cohesion: 0.29
Nodes (5): AVATAR_SIZE_OPTIONS, AvatarPreview(), IAvatar, IAvatarPreview, TAvatarSize

### Community 21 - "Pagination Utils"
Cohesion: 0.40
Nodes (4): createPaginationMeta(), paginateArray(), IQueryParams, IMeta

### Community 22 - "Client Env"
Cohesion: 0.33
Nodes (5): booleanFromString, clientEnvSchema, parsed, rawClientEnv, TClientEnv

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `twm()` connect `Auth Pages` to `Profile Page`, `API Health and Modal`, `Root Layout and Fonts`, `Avatar Component`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `Auth Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.05225225225225225 - nodes in this community are weakly interconnected._
- **Why does `IErrorResponse` connect `NextAuth Config` to `Auth Pages`, `Elysia Auth API`, `Auth Schemas`, `Profile Page`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `Elysia Auth API` be split into smaller, more focused modules?**
  _Cohesion score 0.06398809523809523 - nodes in this community are weakly interconnected._
- **Should `NextAuth Config` be split into smaller, more focused modules?**
  _Cohesion score 0.07629288274449565 - nodes in this community are weakly interconnected._
- **Should `WebSocket and Env` be split into smaller, more focused modules?**
  _Cohesion score 0.07293868921775898 - nodes in this community are weakly interconnected._
- **Should `Auth Schemas` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._
# Graph Report - Fullstack-Boilerplate  (2026-12-17)

## Corpus Check
- Corpus is ~20,659 words - fits in a single context window. You may not need a graph.

## Summary
- 589 nodes · 1500 edges · 24 communities (22 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Login Page
- Auth API Routes
- Auth Types & Session
- Example Components
- Auth Route & Home
- User Service
- File Upload Service
- Upload API
- CRUD API Schemas
- Profile Page
- UI Components
- Local State Atoms
- App Layout & Fonts
- Pagination Utils
- Layout Modules
- Websocket Publisher
- Shared Schemas
- Auth Providers
- File Constants
- Websocket Context
- Token Utilities
- Client Env
- Global State Types
- useToggle Hook

## God Nodes (most connected - your core abstractions)
1. `twm()` - 36 edges
2. `Container()` - 21 edges
3. `Header()` - 20 edges
4. `ExampleATWM()` - 17 edges
5. `ExampleA()` - 16 edges
6. `Main()` - 15 edges
7. `ExampleInput()` - 15 edges
8. `postApi()` - 14 edges
9. `ExampleLabel()` - 13 edges
10. `getApi()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `authRoutes` --calls--> `loginSchema()`  [EXTRACTED]
  apps/elysia/src/api/auth/route.ts → packages/schemas/src/auth.ts
- `IData` --inherits--> `IFilesModel`  [EXTRACTED]
  apps/elysia/src/api/upload/service.ts → packages/types/src/files.ts
- `parseDurationToSeconds()` --calls--> `parseDurationToMs()`  [EXTRACTED]
  apps/next/configs/auth.ts → packages/utils/src/parseDurationToMs.ts
- `APIHealth()` --calls--> `parseDurationToMs()`  [EXTRACTED]
  apps/next/src/components/templates/APIHealth.tsx → packages/utils/src/parseDurationToMs.ts
- `AccessTokenRefreshGuard()` --calls--> `parseDurationToMs()`  [EXTRACTED]
  apps/next/src/libs/providers/NextAuthProvider.tsx → packages/utils/src/parseDurationToMs.ts

## Import Cycles
- 2-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 2-file cycle: `apps/elysia/src/index.ts -> apps/elysia/src/utils/plugins/requestLoggerPlugin.ts -> apps/elysia/src/index.ts`
- 2-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 2-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 2-file cycle: `apps/elysia/src/api/websocket/publisher.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/websocket/publisher.ts`
- 2-file cycle: `apps/elysia/src/api/websocket/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/websocket/route.ts`
- 3-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/api/auth/swagger.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 3-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 3-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 3-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/api/upload/swagger.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 3-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 3-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 3-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/api/users/swagger.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 3-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 3-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 4-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 4-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 4-file cycle: `apps/next/configs/auth.ts -> apps/next/src/utils/api/auth/login.ts -> apps/next/src/utils/api/base.ts -> apps/next/src/utils/server/session.ts -> apps/next/configs/auth.ts`

## Communities (24 total, 2 thin omitted)

### Community 0 - "Login Page"
Cohesion: 0.06
Nodes (62): LoginPage(), metadata, LoginModules(), Main(), metadata, RegisterPage(), RegisterModules(), FORM_FIELDS_DATA (+54 more)

### Community 1 - "Auth API Routes"
Cohesion: 0.06
Nodes (48): authRoutes, error, ERROR_MAP, service, TError, docs(), error, exampleRoutes (+40 more)

### Community 2 - "Auth Types & Session"
Cohesion: 0.08
Nodes (45): IData, next-auth, next-auth/jwt, JWT, Session, User, IPasswordPayload, POSTChangePassword() (+37 more)

### Community 3 - "Example Components"
Cohesion: 0.11
Nodes (30): ExampleBContainer(), ExampleBIcon(), ExampleBText(), IExampleBContainer, IExampleBIcon, IExampleBText, ExampleErrorMessage(), I (+22 more)

### Community 4 - "Auth Route & Home"
Cohesion: 0.07
Nodes (27): options, POST(), handler, HomePage(), metadata, DEFAULT_ROBOTS, SITE_CREATOR, SITE_DESCRIPTION (+19 more)

### Community 5 - "User Service"
Cohesion: 0.08
Nodes (22): AUTH_USER_QUERY, TResult, TUser, TUserWithoutImage, USER_QUERY, TChangePasswordSchema, TLoginSchema, TRegisterSchema (+14 more)

### Community 6 - "File Upload Service"
Cohesion: 0.11
Nodes (15): createFileRecord(), deleteFileRecord(), deleteFiles(), deleteUploadedFile(), getFilenames(), IPreparedUpload, prepareUploadFiles(), processImage() (+7 more)

### Community 7 - "Upload API"
Cohesion: 0.14
Nodes (18): TUploadPayloadSchema, error, ERROR_MAP, usersRoutes, commonSchema, paramSchema, querySchema, updatePayloadSchema (+10 more)

### Community 8 - "CRUD API Schemas"
Cohesion: 0.17
Nodes (15): ERROR_MAP, commonSchema, createPayloadSchema, paramSchema, querySchema, updatePayloadSchema, IData, service (+7 more)

### Community 9 - "Profile Page"
Cohesion: 0.17
Nodes (13): metadata, ProfilePage(), ProfileModules(), FORM_FIELDS_DATA, IFormField, Main(), profileSchema, TProfileSchema (+5 more)

### Community 10 - "UI Components"
Cohesion: 0.14
Nodes (12): APIHealth(), ENVIRONMENT_DATA_VALUES, ENVIRONMENT_DATA_VARIABLES, Avatar(), AVATAR_SIZE_OPTIONS, AvatarPreview(), IAvatar, IAvatarPreview (+4 more)

### Community 11 - "Local State Atoms"
Cohesion: 0.12
Nodes (7): exampleAtom, ILocalActions, ILocalState, itemsAtom, useLocalContext(), openAAtom, openBAtom

### Community 12 - "App Layout & Fonts"
Cohesion: 0.18
Nodes (11): geistMono, geistSans, inter, roboto, HomeLayout(), metadata, T, viewport (+3 more)

### Community 13 - "Pagination Utils"
Cohesion: 0.17
Nodes (9): createPaginationMeta(), paginateArray(), commonSchema, commonExampleSchema, createExamplePayloadSchema, TCreateExamplePayloadSchema, TUpdateExamplePayloadSchema, updateExamplePayloadSchema (+1 more)

### Community 14 - "Layout Modules"
Cohesion: 0.25
Nodes (8): Aside(), T, Footer(), Header(), T, ExampleModules(), Main(), Nav()

### Community 15 - "Websocket Publisher"
Cohesion: 0.18
Nodes (8): setWebsocketContext(), websocketPublisher, EXAMPLE_WEBSOCKET_CHANNELS, IWebsocketMessage, IWebsocketMessageMeta, TExampleWebsocketResource, TExampleWebsocketType, exampleWebsocketMessage()

### Community 16 - "Shared Schemas"
Cohesion: 0.33
Nodes (6): commonSchema, paramSchema, querySchema, uploadSchema, TParamSchema, TQuerySchema

### Community 17 - "Auth Providers"
Cohesion: 0.31
Nodes (6): AccessTokenRefreshGuard(), NextAuthProvider(), RefreshSessionGuard(), T, T, POSTRefresh()

### Community 18 - "File Constants"
Cohesion: 0.22
Nodes (7): ALLOWED_TYPES, IMAGE_FORMATS, MAX_FILE_SIZE, FORMAT_OPTIONS, IFormats, TFormatKey, TFormats

### Community 19 - "Websocket Context"
Cohesion: 0.32
Nodes (5): IWebsocketContext, T, WebsocketContext, WebsocketProvider(), websocket()

### Community 20 - "Token Utilities"
Cohesion: 0.40
Nodes (4): parseDurationToSeconds(), isAccessTokenFresh(), DURATION_MULTIPLIER_DATA, parseDurationToMs()

### Community 21 - "Client Env"
Cohesion: 0.33
Nodes (5): booleanFromString, clientEnvSchema, parsed, rawClientEnv, TClientEnv

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `twm()` connect `Example Components` to `Login Page`, `Profile Page`, `UI Components`, `App Layout & Fonts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `Login Page` be split into smaller, more focused modules?**
  _Cohesion score 0.05792620078334364 - nodes in this community are weakly interconnected._
- **Why does `IErrorResponse` connect `Auth Types & Session` to `Login Page`, `Auth API Routes`, `Auth Route & Home`, `Profile Page`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `Auth API Routes` be split into smaller, more focused modules?**
  _Cohesion score 0.05527805527805528 - nodes in this community are weakly interconnected._
- **Should `Auth Types & Session` be split into smaller, more focused modules?**
  _Cohesion score 0.07704918032786885 - nodes in this community are weakly interconnected._
- **Should `Example Components` be split into smaller, more focused modules?**
  _Cohesion score 0.11414141414141414 - nodes in this community are weakly interconnected._
- **Should `Auth Route & Home` be split into smaller, more focused modules?**
  _Cohesion score 0.07439024390243902 - nodes in this community are weakly interconnected._
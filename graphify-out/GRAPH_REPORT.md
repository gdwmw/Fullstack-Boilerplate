# Graph Report - Fullstack-Boilerplate  (2026-12-27)

## Corpus Check
- Corpus is ~20,736 words - fits in a single context window. You may not need a graph.

## Summary
- 590 nodes · 1511 edges · 36 communities (34 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- NextAuth Frontend Auth
- Example UI Elements
- API Auth & JWT
- Upload & Storage
- Example API Feature
- Auth Forms
- App Config & Env
- Example Home Page
- Auth Service
- API Schemas & Pagination
- User Profile Page
- Example Pages & Session
- Root Layout & Providers
- Route Template Modules
- API Entry & Plugins
- State Management
- API Response Constants
- Users Service
- API Env & S3
- Shared Auth Schemas
- WebSocket Messaging
- Misc Pages & Templates
- Register Page
- Shared Schemas
- ExampleA Component
- Health Check & Modal
- Avatar Component
- File Upload Constants
- WebSocket Provider
- Logging Utilities
- Token Expiry Utils
- Client Environment
- NextAuth Provider
- Swagger Documentation
- Password Update Page
- Global Context Types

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
- 3-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 3-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/api/auth/swagger.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 3-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 3-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 3-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 3-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/api/users/swagger.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 3-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/api/upload/swagger.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 3-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 3-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 4-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 4-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 4-file cycle: `apps/next/configs/auth.ts -> apps/next/src/utils/api/auth/login.ts -> apps/next/src/utils/api/base.ts -> apps/next/src/utils/server/session.ts -> apps/next/configs/auth.ts`

## Communities (36 total, 2 thin omitted)

### Community 0 - "NextAuth Frontend Auth"
Cohesion: 0.07
Nodes (47): options, handler, next-auth, next-auth/jwt, JWT, Session, User, ILoginPayload (+39 more)

### Community 1 - "Example UI Elements"
Cohesion: 0.12
Nodes (32): ExampleBContainer(), ExampleBIcon(), ExampleBText(), IExampleBContainer, IExampleBIcon, IExampleBText, ExampleErrorMessage(), I (+24 more)

### Community 2 - "API Auth & JWT"
Cohesion: 0.16
Nodes (18): authRoutes, error, ERROR_MAP, ERROR_RESPONSE(), errorResponseMessage, generateAccessAndRefreshTokens(), getAuthenticatedJWT(), IAuthenticatedJWT (+10 more)

### Community 3 - "Upload & Storage"
Cohesion: 0.12
Nodes (16): createFileRecord(), deleteFileRecord(), deleteFiles(), deleteObject(), getKeys(), IData, IPreparedUpload, prepareUploadFiles() (+8 more)

### Community 4 - "Example API Feature"
Cohesion: 0.16
Nodes (15): ERROR_MAP, commonSchema, createPayloadSchema, paramSchema, querySchema, updatePayloadSchema, IData, service (+7 more)

### Community 5 - "Auth Forms"
Cohesion: 0.19
Nodes (10): FORM_FIELDS_DATA, IFormField, FORM_FIELDS_DATA, IFormField, I, I, SubmitButton(), TChangePasswordFormSchema (+2 more)

### Community 6 - "App Config & Env"
Cohesion: 0.14
Nodes (14): POST(), HomePage(), metadata, DEFAULT_ROBOTS, SITE_CREATOR, SITE_DESCRIPTION, SITE_IMAGE, SITE_NAME (+6 more)

### Community 7 - "Example Home Page"
Cohesion: 0.19
Nodes (13): HomePage(), metadata, HomeModules(), ExampleA(), IExampleA, ChangeThemeButton(), handleTheme(), I (+5 more)

### Community 8 - "Auth Service"
Cohesion: 0.13
Nodes (14): AUTH_USER_QUERY, service, TError, TResult, TUser, TUserWithoutImage, USER_QUERY, TChangePasswordSchema (+6 more)

### Community 9 - "API Schemas & Pagination"
Cohesion: 0.20
Nodes (13): commonSchema, paramSchema, querySchema, uploadSchema, TParamSchema, TQuerySchema, TUploadPayloadSchema, ERROR_MAP (+5 more)

### Community 10 - "User Profile Page"
Cohesion: 0.17
Nodes (13): metadata, ProfilePage(), ProfileModules(), FORM_FIELDS_DATA, IFormField, Main(), profileSchema, TProfileSchema (+5 more)

### Community 11 - "Example Pages & Session"
Cohesion: 0.20
Nodes (11): LoginPage(), metadata, LoginModules(), AdminPage(), metadata, metadata, UserPage(), I (+3 more)

### Community 12 - "Root Layout & Providers"
Cohesion: 0.16
Nodes (12): geistMono, geistSans, inter, roboto, HomeLayout(), metadata, T, viewport (+4 more)

### Community 13 - "Route Template Modules"
Cohesion: 0.21
Nodes (9): Aside(), T, Footer(), Header(), T, ExampleModules(), Main(), Nav() (+1 more)

### Community 14 - "API Entry & Plugins"
Cohesion: 0.21
Nodes (9): websocketRoutes, app, hasInvalidObjectKey(), logger, LOGGER_OPTIONS, getStatusCode(), logRequest(), requestLoggerPlugin (+1 more)

### Community 15 - "State Management"
Cohesion: 0.12
Nodes (7): exampleAtom, ILocalActions, ILocalState, itemsAtom, useLocalContext(), openAAtom, openBAtom

### Community 16 - "API Response Constants"
Cohesion: 0.18
Nodes (12): error, exampleRoutes, error, ERROR_MAP, uploadRoutes, service, TError, docs() (+4 more)

### Community 17 - "Users Service"
Cohesion: 0.18
Nodes (11): service, TError, TResult, TUser, USER_QUERY, TParamSchema, TQuerySchema, TUpdatePayloadSchema (+3 more)

### Community 18 - "API Env & S3"
Cohesion: 0.18
Nodes (9): env, envSchema, parsed, parseOriginList(), TEnv, s3, S3_KEY_PREFIX, ALLOWED_ORIGINS (+1 more)

### Community 19 - "Shared Auth Schemas"
Cohesion: 0.16
Nodes (11): changePasswordFormSchema, confirmPasswordSchema, loginFormSchema(), loginIdentifierSchema(), loginPasswordSchema, loginSchema(), registerFormSchema, TChangePasswordSchema (+3 more)

### Community 20 - "WebSocket Messaging"
Cohesion: 0.18
Nodes (8): setWebsocketContext(), websocketPublisher, EXAMPLE_WEBSOCKET_CHANNELS, IWebsocketMessage, IWebsocketMessageMeta, TExampleWebsocketResource, TExampleWebsocketType, exampleWebsocketMessage()

### Community 21 - "Misc Pages & Templates"
Cohesion: 0.33
Nodes (9): Main(), DeniedPage(), metadata, metadata, NotFoundPage(), ExampleATWM(), Container(), I (+1 more)

### Community 22 - "Register Page"
Cohesion: 0.21
Nodes (6): metadata, RegisterPage(), RegisterModules(), Main(), config, POSTRegister()

### Community 23 - "Shared Schemas"
Cohesion: 0.20
Nodes (7): commonSchema, commonExampleSchema, createExamplePayloadSchema, TCreateExamplePayloadSchema, TUpdateExamplePayloadSchema, updateExamplePayloadSchema, schemaMessage

### Community 24 - "ExampleA Component"
Cohesion: 0.20
Nodes (9): COLOR_MAP_CLASSNAME, DISABLED_MAP_CLASSNAME, EXAMPLEA_COLOR_OPTIONS, EXAMPLEA_SIZE_OPTIONS, EXAMPLEA_VARIANT_OPTIONS, SIZE_MAP_CLASSNAME, TExampleAColor, TExampleASize (+1 more)

### Community 25 - "Health Check & Modal"
Cohesion: 0.28
Nodes (6): APIHealth(), ENVIRONMENT_DATA_VALUES, ENVIRONMENT_DATA_VARIABLES, clientEnv, IUseModalReturn, useModal()

### Community 26 - "Avatar Component"
Cohesion: 0.25
Nodes (6): Avatar(), AVATAR_SIZE_OPTIONS, AvatarPreview(), IAvatar, IAvatarPreview, TAvatarSize

### Community 27 - "File Upload Constants"
Cohesion: 0.22
Nodes (7): ALLOWED_TYPES, IMAGE_FORMATS, MAX_FILE_SIZE, FORMAT_OPTIONS, IFormats, TFormatKey, TFormats

### Community 28 - "WebSocket Provider"
Cohesion: 0.32
Nodes (5): IWebsocketContext, T, WebsocketContext, WebsocketProvider(), websocket()

### Community 29 - "Logging Utilities"
Cohesion: 0.32
Nodes (7): BROWSER_COLORS, COLORS, emitLog(), formatLog(), formatPlainLog(), LEVEL_TO_COLOR, TLogLevel

### Community 30 - "Token Expiry Utils"
Cohesion: 0.40
Nodes (4): parseDurationToSeconds(), isAccessTokenFresh(), DURATION_MULTIPLIER_DATA, parseDurationToMs()

### Community 31 - "Client Environment"
Cohesion: 0.33
Nodes (5): booleanFromString, clientEnvSchema, parsed, rawClientEnv, TClientEnv

### Community 32 - "NextAuth Provider"
Cohesion: 0.53
Nodes (5): AccessTokenRefreshGuard(), NextAuthProvider(), RefreshSessionGuard(), T, POSTRefresh()

### Community 34 - "Password Update Page"
Cohesion: 0.50
Nodes (3): metadata, UpdatePasswordPage(), UpdatePasswordModules()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `twm()` connect `Example UI Elements` to `Auth Forms`, `User Profile Page`, `Root Layout & Providers`, `Misc Pages & Templates`, `ExampleA Component`, `Health Check & Modal`, `Avatar Component`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `NextAuth Frontend Auth` be split into smaller, more focused modules?**
  _Cohesion score 0.07272727272727272 - nodes in this community are weakly interconnected._
- **Why does `IErrorResponse` connect `NextAuth Frontend Auth` to `API Auth & JWT`, `Auth Forms`, `User Profile Page`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Example UI Elements` be split into smaller, more focused modules?**
  _Cohesion score 0.11613475177304965 - nodes in this community are weakly interconnected._
- **Should `Upload & Storage` be split into smaller, more focused modules?**
  _Cohesion score 0.12307692307692308 - nodes in this community are weakly interconnected._
- **Should `App Config & Env` be split into smaller, more focused modules?**
  _Cohesion score 0.1380952380952381 - nodes in this community are weakly interconnected._
- **Should `Auth Service` be split into smaller, more focused modules?**
  _Cohesion score 0.1286549707602339 - nodes in this community are weakly interconnected._
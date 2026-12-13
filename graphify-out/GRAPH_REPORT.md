# Graph Report - Fullstack-Boilerplate (2026-12-13)

## Corpus Check

- 4 files · ~19,951 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary

- 578 nodes · 1462 edges · 28 communities (25 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)

- Change Password Page
- NextAuth Types
- Example B Component
- Profile Page
- Example API Route
- Upload Service
- Websocket Route
- Users API
- Auth Service
- Websocket Publisher
- Auth Utils
- NextAuth Route
- Example Local Context
- Auth Schemas
- Auth API Route
- Pagination Utils
- Upload API Route
- Home Layout
- Fonts & Layout
- Page Sections
- Home Page
- Environment Config
- Websocket Provider
- Client Env
- Auth Providers
- Global Context Types
- useToggle Hook

## God Nodes (most connected - your core abstractions)

1. `twm()` - 36 edges
2. `Container()` - 21 edges
3. `Header()` - 20 edges
4. `ExampleATWM()` - 17 edges
5. `ExampleA()` - 16 edges
6. `Main()` - 16 edges
7. `ExampleInput` - 15 edges
8. `postApi()` - 14 edges
9. `getApi()` - 13 edges
10. `parseDurationToMs()` - 13 edges

## Surprising Connections (you probably didn't know these)

- `IData` --inherits--> `IFilesModel` [EXTRACTED]
  apps/elysia/src/api/upload/service.ts → packages/types/src/files.ts
- `parseDurationToSeconds()` --calls--> `parseDurationToMs()` [EXTRACTED]
  apps/next/configs/authentication.ts → packages/utils/src/parseDurationToMs.ts
- `AccessTokenRefreshGuard()` --calls--> `parseDurationToMs()` [EXTRACTED]
  apps/next/src/libs/providers/NextAuthProvider.tsx → packages/utils/src/parseDurationToMs.ts
- `WebsocketProvider()` --calls--> `parseDurationToMs()` [EXTRACTED]
  apps/next/src/libs/providers/WebsocketProvider.tsx → packages/utils/src/parseDurationToMs.ts
- `isAccessTokenFresh()` --calls--> `parseDurationToMs()` [EXTRACTED]
  apps/next/src/utils/isAccessTokenFresh.ts → packages/utils/src/parseDurationToMs.ts

## Import Cycles

- 2-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 2-file cycle: `apps/elysia/src/api/websocket/publisher.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/websocket/publisher.ts`
- 2-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 2-file cycle: `apps/elysia/src/index.ts -> apps/elysia/src/utils/plugins/requestLoggerPlugin.ts -> apps/elysia/src/index.ts`
- 2-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 2-file cycle: `apps/elysia/src/api/websocket/route.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/websocket/route.ts`
- 3-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 3-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 3-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 3-file cycle: `apps/elysia/src/api/auth/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/auth/route.ts`
- 3-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 3-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/errorHandler.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`
- 4-file cycle: `apps/next/configs/authentication.ts -> apps/next/src/utils/api/authentication/login.ts -> apps/next/src/utils/api/base.ts -> apps/next/src/utils/server/session.ts -> apps/next/configs/authentication.ts`
- 4-file cycle: `apps/elysia/src/api/upload/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/upload/route.ts`
- 4-file cycle: `apps/elysia/src/api/users/route.ts -> apps/elysia/src/utils/plugins/protectedRoutePlugin.ts -> apps/elysia/src/utils/auth.ts -> apps/elysia/src/index.ts -> apps/elysia/src/api/users/route.ts`

## Communities (28 total, 3 thin omitted)

### Community 0 - "Change Password Page"

Cohesion: 0.06
Nodes (59): ChangePasswordModules(), FORM_FIELDS_DATA, ChangePasswordPage(), metadata, LoginPage(), metadata, LoginModules(), Main() (+51 more)

### Community 1 - "NextAuth Types"

Cohesion: 0.08
Nodes (41): next-auth, next-auth/jwt, JWT, Session, User, IPasswordPayload, POSTChangePassword(), IRegisterPayload (+33 more)

### Community 2 - "Example B Component"

Cohesion: 0.12
Nodes (31): ExampleBContainer(), ExampleBIcon(), ExampleBText(), IExampleBContainer, IExampleBIcon, IExampleBText, ExampleErrorMessage(), I (+23 more)

### Community 3 - "Profile Page"

Cohesion: 0.09
Nodes (25): metadata, ProfilePage(), ProfileModules(), FORM_FIELDS_DATA, IFormField, Main(), commonSchema, profileSchema (+17 more)

### Community 4 - "Example API Route"

Cohesion: 0.15
Nodes (18): error, ERROR_MAP, exampleRoutes, commonSchema, createPayloadSchema, paramSchema, querySchema, updatePayloadSchema (+10 more)

### Community 5 - "Upload Service"

Cohesion: 0.09
Nodes (12): IData, TResult, UPLOAD_DIR, TParamSchema, TUploadPayloadSchema, ALLOWED_TYPES, IMAGE_FORMATS, MAX_FILE_SIZE (+4 more)

### Community 6 - "Websocket Route"

Cohesion: 0.15
Nodes (13): websocketRoutes, env, app, resolveUploadPath(), UPLOAD_DIR, logger, LOGGER_OPTIONS, ALLOWED_ORIGINS (+5 more)

### Community 7 - "Users API"

Cohesion: 0.15
Nodes (16): error, ERROR_MAP, usersRoutes, commonSchema, paramSchema, querySchema, updatePayloadSchema, service (+8 more)

### Community 8 - "Auth Service"

Cohesion: 0.13
Nodes (13): AUTH_USER_QUERY, service, TError, TResult, TUser, TUserWithoutImage, USER_QUERY, TChangePasswordSchema (+5 more)

### Community 9 - "Websocket Publisher"

Cohesion: 0.12
Nodes (14): setWebsocketContext(), websocketPublisher, IWebsocketMessage, IWebsocketMessageMeta, TExampleWebsocketResource, TExampleWebsocketType, BROWSER_COLORS, COLORS (+6 more)

### Community 10 - "Auth Utils"

Cohesion: 0.18
Nodes (12): errorResponseMessage, generateAccessAndRefreshTokens(), IAuthenticatedJWT, IGenerateAccessAndRefreshTokens, IGetAuthenticatedJWT, IJWTPayload, parseBearerToken(), TGetAuthenticatedJWTResponse (+4 more)

### Community 11 - "NextAuth Route"

Cohesion: 0.16
Nodes (11): options, POST(), handler, parsed, serverEnv, serverEnvSchema, TServerEnv, config (+3 more)

### Community 12 - "Example Local Context"

Cohesion: 0.12
Nodes (7): exampleAtom, ILocalActions, ILocalState, itemsAtom, useLocalContext(), openAAtom, openBAtom

### Community 13 - "Auth Schemas"

Cohesion: 0.12
Nodes (13): IFormField, IFormField, changePasswordFormSchema, changePasswordSchema, confirmPasswordSchema, loginPasswordSchema, registerFormSchema, TChangePasswordFormSchema (+5 more)

### Community 14 - "Auth API Route"

Cohesion: 0.26
Nodes (9): authRoutes, error, ERROR_MAP, responseMessage(), ERROR_RESPONSE(), getAuthenticatedJWT(), errorHandler(), loginIdentifierSchema() (+1 more)

### Community 15 - "Pagination Utils"

Cohesion: 0.16
Nodes (9): createPaginationMeta(), paginateArray(), commonExampleSchema, createExamplePayloadSchema, TCreateExamplePayloadSchema, TUpdateExamplePayloadSchema, updateExamplePayloadSchema, schemaMessage (+1 more)

### Community 16 - "Upload API Route"

Cohesion: 0.23
Nodes (10): error, ERROR_MAP, uploadRoutes, commonSchema, paramSchema, querySchema, uploadSchema, service (+2 more)

### Community 17 - "Home Layout"

Cohesion: 0.20
Nodes (8): parseDurationToSeconds(), HomeLayout(), APIHealth(), ENVIRONMENT_DATA_VALUES, ENVIRONMENT_DATA_VARIABLES, ReactQueryProvider(), T, parseDurationToMs()

### Community 18 - "Fonts & Layout"

Cohesion: 0.20
Nodes (9): geistMono, geistSans, inter, roboto, metadata, T, viewport, NextThemesProvider() (+1 more)

### Community 19 - "Page Sections"

Cohesion: 0.25
Nodes (8): Aside(), Footer(), Header(), T, ExampleModules(), Main(), T, Nav()

### Community 20 - "Home Page"

Cohesion: 0.33
Nodes (8): HomePage(), metadata, DEFAULT_ROBOTS, SITE_CREATOR, SITE_DESCRIPTION, SITE_IMAGE, SITE_NAME, SITE_URL

### Community 22 - "Environment Config"

Cohesion: 0.25
Nodes (5): envSchema, parsed, parseOriginList(), TEnv, redis

### Community 23 - "Websocket Provider"

Cohesion: 0.32
Nodes (5): IWebsocketContext, T, WebsocketContext, WebsocketProvider(), websocket()

### Community 24 - "Client Env"

Cohesion: 0.33
Nodes (5): booleanFromString, clientEnvSchema, parsed, rawClientEnv, TClientEnv

### Community 25 - "Auth Providers"

Cohesion: 0.53
Nodes (5): AccessTokenRefreshGuard(), NextAuthProvider(), RefreshSessionGuard(), T, POSTRefresh()

## Knowledge Gaps

- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions

_Questions this graph is uniquely positioned to answer:_

- **Why does `twm()` connect `Example B Component` to `Change Password Page`, `Home Layout`, `Fonts & Layout`, `Profile Page`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `Change Password Page` be split into smaller, more focused modules?**
  _Cohesion score 0.060526315789473685 - nodes in this community are weakly interconnected._
- **Why does `IErrorResponse` connect `NextAuth Types` to `Change Password Page`, `Profile Page`, `Auth Utils`, `NextAuth Route`, `Auth API Route`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `NextAuth Types` be split into smaller, more focused modules?**
  _Cohesion score 0.08395989974937343 - nodes in this community are weakly interconnected._
- **Should `Example B Component` be split into smaller, more focused modules?**
  _Cohesion score 0.11563367252543941 - nodes in this community are weakly interconnected._
- **Should `Profile Page` be split into smaller, more focused modules?**
  _Cohesion score 0.08961593172119488 - nodes in this community are weakly interconnected._
- **Should `Upload Service` be split into smaller, more focused modules?**
  _Cohesion score 0.09057971014492754 - nodes in this community are weakly interconnected._

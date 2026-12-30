import { Elysia } from "elysia";

import { authRoutes } from "./api/auth/route";
import { uploadRoutes } from "./api/upload/route";
import { usersRoutes } from "./api/users/route";
import { setWebsocketContext } from "./api/websocket/publisher";
import { websocketRoutes } from "./api/websocket/route";
import { env } from "./environment";
import { logger } from "./libs/pino";
import { s3, S3_KEY_PREFIX } from "./libs/s3";
import { corsPlugin } from "./utils/plugins/corsPlugin";
import { requestLoggerPlugin } from "./utils/plugins/requestLoggerPlugin";
import { swaggerPlugin } from "./utils/plugins/swaggerPlugin";

const hasInvalidObjectKey = (wildcard: string) => wildcard.includes("\0") || wildcard.split("/").includes("..");

const app = new Elysia()
  .use(corsPlugin)
  .use(requestLoggerPlugin)
  .use(swaggerPlugin)

  .get("/", () => "Hello Elysia")

  .get("/uploads/*", async ({ params, set }) => {
    const wildcard = params["*"] ?? "";

    if (!wildcard || hasInvalidObjectKey(wildcard)) {
      set.status = 400;
      return "invalid upload path";
    }

    const object = s3.file(`${S3_KEY_PREFIX}/${wildcard}`);
    const stats = await object.stat().catch(() => null);

    if (!stats) {
      set.status = 404;
      return "file not found";
    }

    set.headers["content-type"] = stats.type || "application/octet-stream";
    set.headers["content-disposition"] = "inline";
    return new Response(object.stream());
  })

  .use(websocketRoutes)
  .use(authRoutes)
  .use(uploadRoutes)
  .use(usersRoutes)

  .listen(env.ELYSIA_PORT);

setWebsocketContext(app.server);

logger.info(
  {
    serverUrl: `http://${app.server?.hostname}:${app.server?.port}`,
    swaggerUrl: `http://${app.server?.hostname}:${app.server?.port}/swagger`,
  },
  "elysia server started",
);

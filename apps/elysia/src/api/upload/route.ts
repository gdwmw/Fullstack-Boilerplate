import Elysia from "elysia";

import { responseMessage } from "@/src/constants/responseMessage";
import { SUCCESS_RESPONSE } from "@/src/constants/responseTemplate";
import { errorHandler } from "@/src/utils/errorHandler";
import { protectedRoutePlugin } from "@/src/utils/plugins/protectedRoutePlugin";

import { paramSchema, querySchema, uploadSchema } from "./schema";
import { service, TError } from "./service";
import { docs } from "./swagger";

const LABEL = "upload";

const ERROR_MAP: Record<TError, { message: string; status: number }> = {
  fileNotFound: { message: responseMessage("files").notFound, status: 404 },
};

const error = errorHandler(ERROR_MAP);

export const uploadRoutes = new Elysia({ prefix: "/upload" })
  .use(protectedRoutePlugin)

  .get(
    "/",
    async ({ query: rawQuery, set }) => {
      const query = querySchema.parse(rawQuery);
      const res = await service.getAll({ query });

      if ("error" in res) {
        return error(res.error, set);
      }

      return SUCCESS_RESPONSE({ data: res.data.data, message: responseMessage(LABEL).retrieved, meta: res.data.meta });
    },
    { detail: docs(LABEL).getAll },
  )

  .get(
    "/:id",
    async ({ params, set }) => {
      const param = paramSchema.parse(params);
      const res = await service.getById({ param });

      if ("error" in res) {
        return error(res.error, set);
      }

      return SUCCESS_RESPONSE({ data: res.data, message: responseMessage(LABEL).retrieved });
    },
    { detail: docs(LABEL).getById },
  )

  .post(
    "/",
    async ({ body, set }) => {
      const payload = uploadSchema.parse(body);
      const res = await service.upload({ payload });

      if ("error" in res) {
        return error(res.error, set);
      }

      return SUCCESS_RESPONSE({ data: res.data, message: responseMessage(LABEL).created });
    },
    { detail: docs(LABEL).upload },
  )

  .delete(
    "/:id",
    async ({ params, set }) => {
      const param = paramSchema.parse(params);
      const res = await service.delete({ param });

      if ("error" in res) {
        return error(res.error, set);
      }

      return SUCCESS_RESPONSE({ data: res.data, message: responseMessage(LABEL).deleted });
    },
    { detail: docs(LABEL).delete },
  );

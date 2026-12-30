import Elysia from "elysia";

import { uploadSchema } from "@/src/api/upload/schema";
import { responseMessage } from "@/src/constants/responseMessage";
import { SUCCESS_RESPONSE } from "@/src/constants/responseTemplate";
import { errorHandler } from "@/src/utils/errorHandler";
import { protectedRoutePlugin } from "@/src/utils/plugins/protectedRoutePlugin";

import { paramSchema, querySchema, updatePayloadSchema } from "./schema";
import { service, TError } from "./service";
import { docs } from "./swagger";

const LABEL = "users";

const ERROR_MAP: Record<TError, { message: string; status: number }> = {
  userNotFound: { message: responseMessage(LABEL).notFound, status: 404 },
};

const error = errorHandler(ERROR_MAP);

export const usersRoutes = new Elysia({ prefix: "/users" })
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

  .put(
    "/:id/image",
    async ({ body, params, set }) => {
      const param = paramSchema.parse(params);
      const payload = uploadSchema.parse(body);
      const res = await service.updateImage({ param, payload });

      if ("error" in res) {
        return error(res.error, set);
      }

      return SUCCESS_RESPONSE({ data: res.data, message: responseMessage(LABEL).updated });
    },
    { detail: docs(LABEL).updateImage },
  )

  .put(
    "/:id",
    async ({ body, params, set }) => {
      const param = paramSchema.parse(params);
      const payload = updatePayloadSchema.parse(body);
      const res = await service.update({ param, payload });

      if ("error" in res) {
        return error(res.error, set);
      }

      return SUCCESS_RESPONSE({ data: res.data, message: responseMessage(LABEL).updated });
    },
    { detail: docs(LABEL).update },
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

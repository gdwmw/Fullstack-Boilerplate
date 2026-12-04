import { ISuccessResponse } from "@repo/types";

import { getApi } from "../base";
import { IUsersModel } from "./types";

const label = "me";

export const GETMe = async (): Promise<ISuccessResponse<IUsersModel>> =>
  getApi<IUsersModel>({
    endpoint: "/auth/me",
    label,
  });

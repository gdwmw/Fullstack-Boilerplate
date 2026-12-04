import { ISuccessResponse } from "@repo/types";

import { postApi } from "../base";
import { IUsersModel } from "./types";

export interface IPasswordPayload {
  newPassword: string;
  oldPassword: string;
}

const label = "password";

export const POSTChangePassword = async ({ payload }: { payload: IPasswordPayload }): Promise<ISuccessResponse<IUsersModel>> =>
  postApi<IUsersModel>({
    endpoint: "/auth/change-password",
    label,
    payload,
  });

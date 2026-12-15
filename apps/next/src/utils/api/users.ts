import { ISuccessResponse } from "@repo/types";

import { IUsersModel } from "./authentication/types";
import { deleteApi, getApi, putApi, TQueryParams } from "./base";

export interface IUserUpdatePayload extends Omit<IUsersModel, "createdAt" | "id" | "image" | "imageId" | "role" | "updatedAt"> {
  imageId?: IUsersModel["imageId"];
  role?: IUsersModel["role"];
}

const label = "users";

export const GETUsers = ({ query }: { query?: TQueryParams }): Promise<ISuccessResponse<IUsersModel[]>> =>
  getApi<IUsersModel[]>({
    endpoint: "/users",
    label,
    query,
  });

export const GETUsersById = ({ param }: { param: { id: string } }): Promise<ISuccessResponse<IUsersModel>> =>
  getApi<IUsersModel>({
    endpoint: `/users/${param.id}`,
    label,
  });

export const PUTUsers = ({ param, payload }: { param: { id: string }; payload: IUserUpdatePayload }): Promise<ISuccessResponse<IUsersModel>> =>
  putApi<IUsersModel>({
    endpoint: `/users/${param.id}`,
    label,
    payload,
  });

export const DELETEUsers = ({ param }: { param: { id: string } }): Promise<ISuccessResponse<IUsersModel>> =>
  deleteApi<IUsersModel>({
    endpoint: `/users/${param.id}`,
    label,
  });

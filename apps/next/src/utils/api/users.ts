import { ISuccessResponse } from "@repo/types";

import { IUsersModel } from "./auth/types";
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

export const PUTUsersImage = ({ param, payload }: { param: { id: string }; payload: { file: File } }): Promise<ISuccessResponse<IUsersModel>> => {
  const formData = new FormData();
  formData.append("file", payload.file);

  return putApi<IUsersModel>({
    endpoint: `/users/${param.id}/image`,
    label,
    payload: formData,
  });
};

export const DELETEUsers = ({ param }: { param: { id: string } }): Promise<ISuccessResponse<IUsersModel>> =>
  deleteApi<IUsersModel>({
    endpoint: `/users/${param.id}`,
    label,
  });

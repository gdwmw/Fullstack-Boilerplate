import { ISuccessResponse } from "@repo/types";

import { deleteApi, getApi, patchApi, postApi, putApi, TQueryParams } from "./base";

export interface IExampleCreatePayload {
  email: string;
  name: string;
  phoneNumber: string;
  username: string;
}

export interface IExampleUpdatePayload {
  name: string;
  username: string;
}

export interface IExamplePatchPayload extends Partial<IExampleCreatePayload> {}

export interface IExampleResponse extends IExampleCreatePayload {}

const label = "example";

export const GETExample = ({ query }: { query?: TQueryParams }): Promise<ISuccessResponse<IExampleResponse[]>> =>
  getApi<IExampleResponse[]>({
    endpoint: "/examples",
    label,
    query,
  });

export const GETExampleById = ({ param }: { param: { id: string } }): Promise<ISuccessResponse<IExampleResponse>> =>
  getApi<IExampleResponse>({
    endpoint: `/examples/${param.id}`,
    label,
  });

export const POSTExample = ({ payload }: { payload: IExampleCreatePayload }): Promise<ISuccessResponse<IExampleResponse>> =>
  postApi<IExampleResponse>({
    endpoint: "/examples",
    label,
    payload,
  });

export const PUTExample = ({
  param,
  payload,
}: {
  param: { id: string };
  payload: IExampleUpdatePayload;
}): Promise<ISuccessResponse<IExampleResponse>> =>
  putApi<IExampleResponse>({
    endpoint: `/examples/${param.id}`,
    label,
    payload,
  });

export const PATCHExample = ({
  param,
  payload,
}: {
  param: { id: string };
  payload: IExamplePatchPayload;
}): Promise<ISuccessResponse<IExampleResponse>> =>
  patchApi<IExampleResponse>({
    endpoint: `/examples/${param.id}`,
    label,
    payload,
  });

export const DELETEExample = ({ param }: { param: { id: string } }): Promise<ISuccessResponse<IExampleResponse>> =>
  deleteApi<IExampleResponse>({
    endpoint: `/examples/${param.id}`,
    label,
  });

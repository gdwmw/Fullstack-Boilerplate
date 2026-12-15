import { IFilesModel } from "@repo/types";

export interface IUsersModel {
  createdAt: Date;
  email: string;
  id: string;
  image: IFilesModel | null;
  imageId: null | string;
  name: string;
  phone: string;
  role: "admin" | "user";
  updatedAt: Date;
  username: string;
}

export interface IAuthResponse extends IUsersModel {
  accessToken: string;
  refreshToken: string;
  status: string;
}

export interface INextAuthResponse extends Partial<Omit<IUsersModel, "email" | "image" | "name">> {
  accessToken?: string;
  accessTokenExpiresAt?: number;
  email?: null | string;
  exp?: number;
  iat?: number;
  image?: IFilesModel | null;
  name?: null | string;
  refreshToken?: string;
  sessionExpiresAt?: number;
  sessionStartedAt?: number;
  status?: string;
}

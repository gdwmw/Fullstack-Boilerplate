import { IFilesModel, USER_OMIT_FIELDS } from "@repo/types";

interface UsersModel {
  createdAt: Date;
  email: string;
  id: string;
  imageId: null | string;
  name: string;
  password: null | string;
  phone: string;
  role: "admin" | "user";
  updatedAt: Date;
  username: string;
}

export interface IUsersModel extends Omit<UsersModel, keyof typeof USER_OMIT_FIELDS> {
  image: IFilesModel | null;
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

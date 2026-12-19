import { USER_OMIT_FIELDS } from "@repo/types";
import { differenceInSeconds } from "date-fns";

import { UsersGetPayload } from "@/src/generated/prisma/models";
import { prisma } from "@/src/libs/prisma";
import { redis } from "@/src/libs/redis";

import { TChangePasswordSchema, TLoginSchema, TRegisterSchema } from "./type";

export type TError = "invalidCredentials" | "invalidCurrentPassword" | "userNotFound";

type TResult<T> = { data: T } | { error: TError };

const USER_QUERY = { include: { image: true }, omit: USER_OMIT_FIELDS } as const;
const AUTH_USER_QUERY = { omit: { ...USER_OMIT_FIELDS, imageId: true } } as const;

type TUser = UsersGetPayload<typeof USER_QUERY>;
type TUserWithoutImage = UsersGetPayload<typeof AUTH_USER_QUERY>;

export const service = {
  async addToBlocklist(jti: string, expiresAt: Date) {
    const remainingTtlSeconds = differenceInSeconds(expiresAt, Date.now());

    if (remainingTtlSeconds <= 0) {
      return;
    }

    await redis.set(`blocklist:${jti}`, "1", "EX", remainingTtlSeconds);
  },

  async changePassword({ payload, userId }: { payload: TChangePasswordSchema; userId: string }): Promise<TResult<TUserWithoutImage>> {
    const user = await prisma.users.findUnique({
      where: { id: userId },
    });

    if (!user?.password) {
      return { error: "invalidCurrentPassword" };
    }

    const isCurrentPasswordValid = await Bun.password.verify(payload.oldPassword, user.password);

    if (!isCurrentPasswordValid) {
      return { error: "invalidCurrentPassword" };
    }

    const hashedNewPassword = await Bun.password.hash(payload.newPassword);

    return {
      data: await prisma.users.update({
        ...AUTH_USER_QUERY,
        data: {
          password: hashedNewPassword,
        },
        where: { id: userId },
      }),
    };
  },

  async getUserById({ userId }: { userId: string }): Promise<TResult<TUser>> {
    const user = await prisma.users.findUnique({
      ...USER_QUERY,
      where: { id: userId },
    });

    if (!user) {
      return { error: "userNotFound" };
    }

    return { data: user };
  },

  async isRefreshTokenBlocked(jti: string) {
    return (await redis.exists(`blocklist:${jti}`)) === 1;
  },

  async login({ payload }: { payload: TLoginSchema }): Promise<TResult<TUser>> {
    const user = await prisma.users.findUnique({
      include: { image: true },
      where: payload.method === "email" ? { email: payload.identifier } : { username: payload.identifier },
    });

    if (!user?.password) {
      return { error: "invalidCredentials" };
    }

    const isPasswordValid = await Bun.password.verify(payload.password, user.password);

    if (!isPasswordValid) {
      return { error: "invalidCredentials" };
    }

    const { password: _password, ...userWithoutPassword } = user;

    return { data: userWithoutPassword };
  },

  async register({ payload }: { payload: TRegisterSchema }): Promise<TResult<TUserWithoutImage>> {
    const hashedPassword = await Bun.password.hash(payload.password);

    return {
      data: await prisma.users.create({
        ...AUTH_USER_QUERY,
        data: {
          email: payload.email,
          name: payload.name,
          password: hashedPassword,
          phone: payload.phone,
          role: "user",
          username: payload.username,
        },
      }),
    };
  },
};

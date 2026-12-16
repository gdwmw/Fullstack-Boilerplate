import { IMeta, USER_OMIT_FIELDS } from "@repo/types";

import { createFileRecord, deleteFileRecord, prepareUploadFiles, removeUploadFiles } from "@/src/api/upload/service";
import { TUploadPayloadSchema } from "@/src/api/upload/type";
import { UsersGetPayload } from "@/src/generated/prisma/models";
import { prisma } from "@/src/libs/prisma";
import { createPaginationMeta } from "@/src/utils/pagination";

import { TParamSchema, TQuerySchema, TUpdatePayloadSchema } from "./type";

export type TError = "userNotFound";

type TResult<T> = { data: T } | { error: TError };

const USER_QUERY = { include: { image: true }, omit: USER_OMIT_FIELDS } as const;

type TUser = UsersGetPayload<typeof USER_QUERY>;

export const service = {
  async delete({ param }: { param: TParamSchema }): Promise<TResult<TUser>> {
    const existing = await prisma.users.findUnique({ select: { id: true }, where: { id: param.id } });

    if (!existing) {
      return { error: "userNotFound" };
    }

    return { data: await prisma.users.delete({ ...USER_QUERY, where: { id: param.id } }) };
  },

  async getAll({ query }: { query: TQuerySchema }): Promise<TResult<{ data: TUser[]; meta: IMeta }>> {
    const recordsToSkip = (query.page - 1) * query.pageSize;

    const [users, totalUsers] = await prisma.$transaction([
      prisma.users.findMany({
        ...USER_QUERY,
        orderBy: { id: "asc" },
        skip: recordsToSkip,
        take: query.pageSize,
      }),
      prisma.users.count(),
    ]);

    return {
      data: {
        data: users,
        meta: createPaginationMeta({ page: query.page, pageSize: query.pageSize, totalData: totalUsers }),
      },
    };
  },

  async getById({ param }: { param: TParamSchema }): Promise<TResult<TUser>> {
    const user = await prisma.users.findUnique({ ...USER_QUERY, where: { id: param.id } });

    if (!user) {
      return { error: "userNotFound" };
    }

    return { data: user };
  },

  async update({ param, payload }: { param: TParamSchema; payload: TUpdatePayloadSchema }): Promise<TResult<TUser>> {
    const existing = await prisma.users.findUnique({ select: { id: true }, where: { id: param.id } });

    if (!existing) {
      return { error: "userNotFound" };
    }

    return {
      data: await prisma.users.update({
        ...USER_QUERY,
        data: {
          ...payload,
          imageId: payload.imageId ?? null,
        },
        where: { id: param.id },
      }),
    };
  },

  async updateImage({ param, payload }: { param: TParamSchema; payload: TUploadPayloadSchema }): Promise<TResult<TUser>> {
    const existing = await prisma.users.findUnique({
      select: { id: true, imageId: true },
      where: { id: param.id },
    });

    if (!existing) {
      return { error: "userNotFound" };
    }

    const prepared = await prepareUploadFiles({ file: payload.file });

    const transactionResult = await prisma
      .$transaction(async (tx) => {
        const newFile = await createFileRecord({ data: prepared.data, tx });
        const updatedUser = await tx.users.update({
          ...USER_QUERY,
          data: { imageId: newFile.id },
          where: { id: param.id },
        });
        const oldFile = existing.imageId ? await deleteFileRecord({ id: existing.imageId, tx }) : null;

        return { oldFile, updatedUser };
      })
      .catch(async (error) => {
        await removeUploadFiles({ filenames: prepared.filenames });
        throw error;
      });

    if (transactionResult.oldFile) {
      await removeUploadFiles({ file: transactionResult.oldFile });
    }

    return { data: transactionResult.updatedUser };
  },
};

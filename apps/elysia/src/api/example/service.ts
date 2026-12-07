import { IMeta } from "@repo/types";

import { ExamplesModel } from "@/src/generated/prisma/models";
import { prisma } from "@/src/libs/prisma";
import { createPaginationMeta } from "@/src/utils/pagination";

import { TCreatePayloadSchema, TParamSchema, TQuerySchema, TUpdatePayloadSchema } from "./type";

export type TError = "exampleNotFound";

type TResult<T> = { data: T } | { error: TError };

interface IData extends ExamplesModel {}

export const service = {
  async create({ payload }: { payload: TCreatePayloadSchema }): Promise<TResult<IData>> {
    return { data: await prisma.examples.create({ data: payload }) };
  },

  async delete({ param }: { param: TParamSchema }): Promise<TResult<IData>> {
    const existing = await prisma.examples.findUnique({ select: { id: true }, where: { id: param.id } });

    if (!existing) {
      return { error: "exampleNotFound" };
    }

    return { data: await prisma.examples.delete({ where: { id: param.id } }) };
  },

  async getAll({ query }: { query: TQuerySchema }): Promise<TResult<{ data: IData[]; meta: IMeta }>> {
    const recordsToSkip = (query.page - 1) * query.pageSize;

    const [examples, totalExamples] = await prisma.$transaction([
      prisma.examples.findMany({
        orderBy: { id: "asc" },
        skip: recordsToSkip,
        take: query.pageSize,
      }),
      prisma.examples.count(),
    ]);

    return {
      data: {
        data: examples,
        meta: createPaginationMeta({ page: query.page, pageSize: query.pageSize, totalData: totalExamples }),
      },
    };
  },

  async getById({ param }: { param: TParamSchema }): Promise<TResult<IData>> {
    const example = await prisma.examples.findUnique({ where: { id: param.id } });

    if (!example) {
      return { error: "exampleNotFound" };
    }

    return { data: example };
  },

  async update({ param, payload }: { param: TParamSchema; payload: TUpdatePayloadSchema }): Promise<TResult<IData>> {
    const existing = await prisma.examples.findUnique({ select: { id: true }, where: { id: param.id } });

    if (!existing) {
      return { error: "exampleNotFound" };
    }

    return { data: await prisma.examples.update({ data: payload, where: { id: param.id } }) };
  },
};

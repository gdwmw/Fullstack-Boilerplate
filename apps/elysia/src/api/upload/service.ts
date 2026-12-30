import { ALLOWED_TYPES, IMAGE_FORMATS } from "@repo/constants";
import { IFilesModel, IMeta, TFormats } from "@repo/types";
import { randomUUID } from "crypto";
import { format } from "date-fns";
import { fileTypeFromBuffer } from "file-type";
import { extname } from "path";
import { getPlaiceholder } from "plaiceholder";
import sharp from "sharp";

import { Prisma } from "@/src/generated/prisma/client";
import { FilesModel } from "@/src/generated/prisma/models";
import { logger } from "@/src/libs/pino";
import { prisma } from "@/src/libs/prisma";
import { s3, S3_KEY_PREFIX } from "@/src/libs/s3";
import { createPaginationMeta } from "@/src/utils/pagination";

import { TParamSchema, TQuerySchema, TUploadPayloadSchema } from "./type";

export type TError = "fileNotFound";

type TResult<T> = { data: T } | { error: TError };

interface IData extends IFilesModel {}

export interface IPreparedUpload {
  data: Prisma.FilesCreateInput;
  keys: string[];
}

export const toIData = (record: FilesModel): IData => ({
  ...record,
  formats: (record.formats as null | TFormats) ?? null,
});

const toObjectUrl = (key: string) => `/${key}`;

const processImage = async (buffer: Buffer, originalWidth: number, id: string, datePrefix: string): Promise<TFormats> => {
  const formatsToGenerate = IMAGE_FORMATS.filter((dt) => originalWidth > dt.width);

  const processedFormats = await Promise.all(
    formatsToGenerate.map(async (dt) => {
      const { data, info } = await sharp(buffer)
        .resize({ width: dt.width, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toBuffer({ resolveWithObject: true });

      const filename = `${id}.webp`;
      const key = `${S3_KEY_PREFIX}/${datePrefix}/${dt.name}/${filename}`;

      await s3.write(key, data, { type: "image/webp" });

      return [
        dt.name,
        {
          filename,
          height: info.height,
          mimetype: "image/webp",
          path: key,
          size: info.size,
          url: toObjectUrl(key),
          width: info.width,
        },
      ] as const;
    }),
  );

  return Object.fromEntries(processedFormats) as TFormats;
};

const deleteObject = async (key: string): Promise<null | string> => {
  try {
    await s3.delete(key);
    return null;
  } catch (error) {
    logger.warn(
      {
        error,
        key,
        scope: "upload",
      },
      "failed to delete uploaded file from object storage",
    );

    return key;
  }
};

export const getKeys = (file: Pick<IFilesModel, "formats" | "path">): string[] => [
  file.path,
  ...Object.values(file.formats ?? {}).map((dt) => dt.path),
];

export const prepareUploadFiles = async ({ file }: { file: File }): Promise<IPreparedUpload> => {
  const id = randomUUID();
  const originalName = file.name.trim();
  const extension = extname(originalName);
  const datePrefix = format(new Date(), "yyyy/MM/dd");
  const filename = `${id}${extension}`;
  const originalKey = `${S3_KEY_PREFIX}/${datePrefix}/${filename}`;
  const fileBuffer = Buffer.from(await file.arrayBuffer());
  const detected = await fileTypeFromBuffer(fileBuffer);
  const mimeType = detected?.mime ?? (file.type && file.type !== "application/octet-stream" ? file.type : Bun.file(originalName).type);
  const writtenKeys = [originalKey];

  try {
    await s3.write(originalKey, fileBuffer, { type: mimeType });

    let width: null | number = null;
    let height: null | number = null;
    let dominantColor: null | string = null;
    let placeholder: null | string = null;
    let formats: null | TFormats = null;

    const isAllowedImageType = ALLOWED_TYPES.includes(mimeType as (typeof ALLOWED_TYPES)[number]);

    if (isAllowedImageType) {
      const imageMetadata = await sharp(fileBuffer).metadata();
      width = imageMetadata.width ?? null;
      height = imageMetadata.height ?? null;

      if (width && height) {
        const [placeholderData, generatedFormats] = await Promise.all([
          getPlaiceholder(fileBuffer, { size: 32 }),
          processImage(fileBuffer, width, id, datePrefix),
        ]);

        placeholder = placeholderData.base64;
        dominantColor = placeholderData.color.hex;
        formats = generatedFormats;
        writtenKeys.push(...Object.values(formats).map((dt) => dt.path));
      }
    }

    return {
      data: {
        dominantColor,
        filename,
        formats: formats ? (structuredClone(formats) as unknown as Prisma.InputJsonValue) : undefined,
        height,
        mimetype: mimeType,
        originalFilename: originalName,
        path: originalKey,
        placeholder,
        size: file.size,
        url: toObjectUrl(originalKey),
        width,
      },
      keys: writtenKeys,
    };
  } catch (error) {
    await removeUploadFiles({ keys: writtenKeys });
    throw error;
  }
};

export const createFileRecord = async ({ data, tx = prisma }: { data: Prisma.FilesCreateInput; tx?: Prisma.TransactionClient }): Promise<IData> => {
  const fileRecord = await tx.files.create({ data });

  return toIData(fileRecord);
};

export const deleteFileRecord = async ({ id, tx = prisma }: { id: string; tx?: Prisma.TransactionClient }): Promise<IData | null> => {
  const existing = await tx.files.findUnique({ select: { id: true }, where: { id } });

  if (!existing) {
    return null;
  }

  const fileRecord = await tx.files.delete({ where: { id } });

  return toIData(fileRecord);
};

export const removeUploadFiles = async (props: { file: Pick<IFilesModel, "formats" | "path"> } | { keys: string[] }): Promise<string[]> => {
  const keys = "keys" in props ? props.keys : getKeys(props.file);
  const results = await Promise.all(keys.map((dt) => deleteObject(dt)));

  return results.filter((dt): dt is string => dt !== null);
};

export const uploadFiles = async ({ file }: { file: File }): Promise<IData> => {
  const prepared = await prepareUploadFiles({ file });

  try {
    return await createFileRecord({ data: prepared.data });
  } catch (error) {
    await removeUploadFiles({ keys: prepared.keys });
    throw error;
  }
};

export const deleteFiles = async ({ id }: { id: string }): Promise<IData | null> => {
  const fileRecord = await deleteFileRecord({ id });

  if (!fileRecord) {
    return null;
  }

  await removeUploadFiles({ file: fileRecord });

  return fileRecord;
};

export const service = {
  async delete({ param }: { param: TParamSchema }): Promise<TResult<IData>> {
    const fileRecord = await deleteFiles({ id: param.id });

    if (!fileRecord) {
      return { error: "fileNotFound" };
    }

    return { data: fileRecord };
  },

  async getAll({ query }: { query: TQuerySchema }): Promise<TResult<{ data: IData[]; meta: IMeta }>> {
    const recordsToSkip = (query.page - 1) * query.pageSize;

    const [files, totalFiles] = await prisma.$transaction([
      prisma.files.findMany({
        orderBy: { createdAt: "desc" },
        skip: recordsToSkip,
        take: query.pageSize,
      }),
      prisma.files.count(),
    ]);

    return {
      data: {
        data: files.map(toIData),
        meta: createPaginationMeta({ page: query.page, pageSize: query.pageSize, totalData: totalFiles }),
      },
    };
  },

  async getById({ param }: { param: TParamSchema }): Promise<TResult<IData>> {
    const file = await prisma.files.findUnique({ where: { id: param.id } });

    if (!file) {
      return { error: "fileNotFound" };
    }

    return { data: toIData(file) };
  },

  async upload({ payload }: { payload: TUploadPayloadSchema }): Promise<TResult<IData>> {
    return { data: await uploadFiles({ file: payload.file }) };
  },
};

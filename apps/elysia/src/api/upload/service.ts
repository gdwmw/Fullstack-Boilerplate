import { ALLOWED_TYPES, IMAGE_FORMATS } from "@repo/constants";
import { IFilesModel, IMeta, TFormats } from "@repo/types";
import { randomUUID } from "crypto";
import { mkdir, unlink, writeFile } from "fs/promises";
import { extname, join } from "path";
import { getPlaiceholder } from "plaiceholder";
import sharp from "sharp";

import { Prisma } from "@/src/generated/prisma/client";
import { FilesModel } from "@/src/generated/prisma/models";
import { logger } from "@/src/libs/pino";
import { prisma } from "@/src/libs/prisma";
import { createPaginationMeta } from "@/src/utils/pagination";

import { TParamSchema, TQuerySchema, TUploadPayloadSchema } from "./type";

export type TError = "fileNotFound";

type TResult<T> = { data: T } | { error: TError };

interface IData extends IFilesModel {}

export interface IPreparedUpload {
  data: Prisma.FilesCreateInput;
  filenames: string[];
}

const toIData = (record: FilesModel): IData => ({
  ...record,
  formats: (record.formats as null | TFormats) ?? null,
});

const UPLOAD_DIR = join(process.cwd(), "uploads");

const processImage = async (buffer: Buffer, originalWidth: number): Promise<TFormats> => {
  const formatsToGenerate = IMAGE_FORMATS.filter((dt) => originalWidth > dt.width);

  const processedFormats = await Promise.all(
    formatsToGenerate.map(async (dt) => {
      const filename = `${randomUUID()}.webp`;
      const relativePath = `uploads/${filename}`;
      const filePath = join(UPLOAD_DIR, filename);
      const { data, info } = await sharp(buffer)
        .resize({ width: dt.width, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toBuffer({ resolveWithObject: true });

      await writeFile(filePath, data);

      return [
        dt.name,
        {
          filename,
          height: info.height,
          mimetype: "image/webp",
          path: relativePath,
          size: info.size,
          url: `/${relativePath}`,
          width: info.width,
        },
      ] as const;
    }),
  );

  return Object.fromEntries(processedFormats) as TFormats;
};

const deleteUploadedFile = async (filename: string): Promise<null | string> => {
  const filePath = join(UPLOAD_DIR, filename);

  try {
    await unlink(filePath);
    return null;
  } catch (error) {
    logger.warn(
      {
        error,
        filename,
        filePath,
        scope: "upload",
      },
      "failed to delete uploaded file from disk",
    );

    return filename;
  }
};

const getFilenames = (file: Pick<IFilesModel, "filename" | "formats">): string[] => [
  file.filename,
  ...Object.values(file.formats ?? {}).map((dt) => dt.filename),
];

export const prepareUploadFiles = async ({ file }: { file: File }): Promise<IPreparedUpload> => {
  await mkdir(UPLOAD_DIR, { recursive: true });

  const originalFilename = file.name;
  const extension = extname(originalFilename);
  const filename = `${randomUUID()}${extension}`;
  const relativePath = `uploads/${filename}`;
  const absolutePath = join(UPLOAD_DIR, filename);
  const fileBuffer = Buffer.from(await file.arrayBuffer());

  await writeFile(absolutePath, fileBuffer);

  let width: null | number = null;
  let height: null | number = null;
  let dominantColor: null | string = null;
  let placeholder: null | string = null;
  let formats: null | TFormats = null;
  const isAllowedImageType = ALLOWED_TYPES.includes(file.type as (typeof ALLOWED_TYPES)[number]);

  if (isAllowedImageType) {
    const imageMetadata = await sharp(fileBuffer).metadata();
    width = imageMetadata.width ?? null;
    height = imageMetadata.height ?? null;

    if (width && height) {
      const [placeholderData, generatedFormats] = await Promise.all([getPlaiceholder(fileBuffer, { size: 32 }), processImage(fileBuffer, width)]);

      placeholder = placeholderData.base64;
      dominantColor = placeholderData.color.hex;
      formats = generatedFormats;
    }
  }

  return {
    data: {
      dominantColor,
      filename,
      formats: formats ? (structuredClone(formats) as unknown as Prisma.InputJsonValue) : undefined,
      height,
      mimetype: file.type || "application/octet-stream",
      originalFilename,
      path: relativePath,
      placeholder,
      size: file.size,
      url: `/${relativePath}`,
      width,
    },
    filenames: [filename, ...Object.values(formats ?? {}).map((dt) => dt.filename)],
  };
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

export const removeUploadFiles = async (props: { file: Pick<IFilesModel, "filename" | "formats"> } | { filenames: string[] }): Promise<string[]> => {
  const filenames = "filenames" in props ? props.filenames : getFilenames(props.file);
  const results = await Promise.all(filenames.map((dt) => deleteUploadedFile(dt)));

  return results.filter((dt): dt is string => dt !== null);
};

export const uploadFiles = async ({ file }: { file: File }): Promise<IData> => {
  const prepared = await prepareUploadFiles({ file });

  try {
    return await createFileRecord({ data: prepared.data });
  } catch (error) {
    await removeUploadFiles({ filenames: prepared.filenames });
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

import { env } from "@/src/environment";

export const S3_KEY_PREFIX = "uploads";

export const s3 = new Bun.S3Client({
  accessKeyId: env.S3_ACCESS_KEY,
  bucket: env.S3_BUCKET,
  endpoint: env.S3_ENDPOINT,
  region: env.S3_REGION,
  secretAccessKey: env.S3_SECRET_KEY,
});

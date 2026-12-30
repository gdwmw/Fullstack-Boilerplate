import { MAX_FILE_SIZE, schemaMessage } from "@repo/constants";
import { z } from "zod";

const commonSchema = z.object({
  email: z.email({ message: schemaMessage.string.email("email") }),
  image: z
    .any()
    .refine((files) => files instanceof FileList, "invalid file list")
    .refine((files) => files.length <= 1, "maximum 1 files")
    .refine(
      (files) => Array.from(files).every((dt) => (dt as File).size <= MAX_FILE_SIZE),
      schemaMessage.file.maxSize("file", `"${(MAX_FILE_SIZE / (1024 * 1024)).toFixed(0)} MB"`),
    )
    .optional(),
  name: z
    .string()
    .trim()
    .min(3, { message: schemaMessage.string.min("name", 3) })
    .regex(/^[a-zA-Z ]+$/, { message: schemaMessage.string.format("name", "letters and spaces") }),
  phone: z.string().min(10, { message: schemaMessage.string.min("phone", 10) }),
  username: z.string().min(4, { message: schemaMessage.string.min("username", 4) }),
});

export const profileSchema = commonSchema;

export type TProfileSchema = z.infer<typeof profileSchema>;

import { schemaMessage } from "@repo/constants";
import { z } from "zod";

const PASSWORD_MIN = 8;
const PASSWORD_MAX = 72;
const PASSWORD_SYMBOLS = "!@#$%^&*";

const passwordPolicySchema = (label: string) =>
  z
    .string()
    .min(PASSWORD_MIN, { message: schemaMessage.string.min(label, PASSWORD_MIN) })
    .max(PASSWORD_MAX, { message: schemaMessage.string.max(label, PASSWORD_MAX) })
    .regex(/(?=.*[A-Z])/, { message: schemaMessage.string.hasUppercase(label) })
    .regex(/(?=.*\d)/, { message: schemaMessage.string.hasNumber(label) })
    .regex(new RegExp(`(?=.*[${PASSWORD_SYMBOLS}])`), { message: schemaMessage.string.hasSymbol(label, PASSWORD_SYMBOLS) });

const confirmPasswordSchema = z.string().min(1, { message: schemaMessage.string.required("confirm password") });

const passwordMatchMessage = "confirm password does not match password";

const passwordMatchRefine = (dt: { confirmPassword: string; password: string }) => dt.password === dt.confirmPassword;

export const registerSchema = z.object({
  email: z.email({ message: schemaMessage.string.email("email") }),
  name: z
    .string()
    .trim()
    .min(3, { message: schemaMessage.string.min("name", 3) })
    .regex(/^[a-zA-Z ]+$/, { message: schemaMessage.string.format("name", "letters and spaces") }),
  password: passwordPolicySchema("password"),
  phone: z
    .string()
    .trim()
    .min(10, { message: schemaMessage.string.min("phone", 10) }),
  username: z
    .string()
    .trim()
    .min(4, { message: schemaMessage.string.min("username", 4) }),
});

export const registerFormSchema = registerSchema
  .extend({ confirmPassword: confirmPasswordSchema })
  .refine(passwordMatchRefine, { message: passwordMatchMessage, path: ["confirmPassword"] });

const loginIdentifierSchema = (method: "email" | "username") =>
  method === "email"
    ? z.email({ message: schemaMessage.string.email("email") })
    : z
        .string()
        .trim()
        .min(1, { message: schemaMessage.string.required("username") });

const loginPasswordSchema = z.string().min(1, { message: schemaMessage.string.required("password") });

export const loginSchema = (method: "email" | "username") =>
  z.object({
    identifier: loginIdentifierSchema(method),
    method: z.enum(["email", "username"], { message: schemaMessage.string.enum("method") }),
    password: loginPasswordSchema,
  });

export const loginFormSchema = (isEmail: boolean) =>
  z.object({
    identifier: loginIdentifierSchema(isEmail ? "email" : "username"),
    password: loginPasswordSchema,
  });

export const changePasswordSchema = z.object({
  newPassword: passwordPolicySchema("new password"),
  oldPassword: z.string().min(1, { message: schemaMessage.string.required("current password") }),
});

export const changePasswordFormSchema = changePasswordSchema
  .extend({ confirmPassword: confirmPasswordSchema })
  .refine((dt) => dt.newPassword === dt.confirmPassword, {
    message: "confirm password does not match new password",
    path: ["confirmPassword"],
  });

export type TRegisterSchema = z.infer<typeof registerSchema>;
export type TRegisterFormSchema = z.infer<typeof registerFormSchema>;
export type TLoginSchema = z.infer<ReturnType<typeof loginSchema>>;
export type TLoginFormSchema = z.infer<ReturnType<typeof loginFormSchema>>;
export type TChangePasswordSchema = z.infer<typeof changePasswordSchema>;
export type TChangePasswordFormSchema = z.infer<typeof changePasswordFormSchema>;

import { StatusMap } from "elysia";

import { ERROR_RESPONSE } from "@/src/constants/responseTemplate";

export const errorHandler =
  <TError extends string>(errorMap: Record<TError, { message: string; status: number }>) =>
  (error: TError, set: { status?: keyof StatusMap | number }) => {
    const res = errorMap[error];
    set.status = res.status;
    return ERROR_RESPONSE({ message: res.message });
  };

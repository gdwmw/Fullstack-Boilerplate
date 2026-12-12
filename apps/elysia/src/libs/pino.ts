import pino, { LoggerOptions } from "pino";

import { env } from "@/src/environment";

const LOGGER_OPTIONS: LoggerOptions = {
  level: env.LOG_LEVEL,
};

LOGGER_OPTIONS.transport = {
  options: {
    colorize: true,
    ignore: "pid,hostname",
    singleLine: true,
    translateTime: "dd-mm-yyyy HH:MM:ss",
  },
  target: "pino-pretty",
};

export const logger = pino(LOGGER_OPTIONS);

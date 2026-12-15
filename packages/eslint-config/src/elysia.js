import { globalIgnores } from "eslint/config";
import globals from "globals";

import { baseConfig } from "./base.js";

/**
 * A custom ESLint configuration for the Elysia.js API.
 *
 * @type {import("eslint").Linter.Config[]}
 * */
export const elysiaConfig = [
  ...baseConfig,
  globalIgnores(["prisma/**", "src/generated/**"]),
  {
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
];

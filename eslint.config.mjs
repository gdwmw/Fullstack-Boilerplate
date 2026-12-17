import { elysiaConfig } from "@repo/eslint-config/elysia";
import { nextConfig } from "@repo/eslint-config/next";
import { utilsConfig } from "@repo/eslint-config/utils";
import { globalIgnores } from "eslint/config";

const scope = (configs, files) => configs.map((config) => (config.files || config.ignores ? config : { files, ...config }));

export default [
  globalIgnores([
    ".agents/**",
    ".github/**",
    ".husky/**",
    "graphify-out/**",
    "**/.next/**",
    "**/.pnp.*",
    "**/.turbo/**",
    "**/.vercel/**",
    "**/.vitest/**",
    "**/.yarn/**",
    "**/blob-report/**",
    "**/build/**",
    "**/coverage/**",
    "**/dist/**",
    "**/out/**",
    "**/next-env.d.ts",
    "**/playwright-report/**",
    "**/playwright/.auth/**",
    "**/playwright/.cache/**",
    "**/storybook-static/**",
    "**/test-results/**",
    "apps/elysia/prisma/**",
    "apps/elysia/src/generated/**",
  ]),
  ...scope(nextConfig, ["apps/next/**/*.{js,jsx,ts,tsx,mjs,cjs}"]),
  ...scope(elysiaConfig, ["apps/elysia/**/*.{js,ts,mjs,cjs}"]),
  ...scope(utilsConfig, ["**/*.{js,jsx,ts,tsx,mjs,cjs}"]),
];

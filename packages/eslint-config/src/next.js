import pluginNext from "@next/eslint-plugin-next";
import pluginQuery from "@tanstack/eslint-plugin-query";
import eslintPluginBetterTailwindcss from "eslint-plugin-better-tailwindcss";
import reactPlugin from "eslint-plugin-react";
import pluginReactHooks from "eslint-plugin-react-hooks";
import storybook from "eslint-plugin-storybook";
import { globalIgnores } from "eslint/config";
import globals from "globals";

import { baseConfig } from "./base.js";

// ------------------------------------------------------------------

const CLASSNAME_PATTERN = "[cC][lL][aA][sS][sS][nN][aA][mM][eE]";

const CLASSNAME_TARGET = `:matches(JSXAttribute[name.name=/${CLASSNAME_PATTERN}/] > JSXExpressionContainer, Property[key.name=/${CLASSNAME_PATTERN}/], Property[key.value=/${CLASSNAME_PATTERN}/], JSXAttribute[name.name=/${CLASSNAME_PATTERN}/] Property)`;

const RESTRICTED_CLASSNAME = Object.entries({
  ".join()": 'CallExpression[callee.property.name="join"]',
  "conditional expression": "ConditionalExpression",
  "logical expression": "LogicalExpression",
  "string concatenation": 'BinaryExpression[operator="+"]',
  "template literal": "TemplateLiteral",
}).map(([name, node]) => ({
  message: `avoid ${name} in className; use twm(...)`,
  selector: `${CLASSNAME_TARGET} > ${node}`,
}));

// ------------------------------------------------------------------

/**
 * A custom ESLint configuration for libraries that use Next.js.
 *
 * @type {import("eslint").Linter.Config[]}
 * */
export const nextConfig = [
  ...baseConfig,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".turbo/**",
    ".storybook/**",
    "storybook-static/**",
    "playwright-report/**",
    "test-results/**",
  ]),
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.serviceworker,
      },
    },
  },
  {
    plugins: {
      "@next/next": pluginNext,
    },
    rules: {
      ...pluginNext.configs.recommended.rules,
      ...pluginNext.configs["core-web-vitals"].rules,
    },
  },
  pluginReactHooks.configs.flat.recommended,
  reactPlugin.configs.flat.recommended,
  reactPlugin.configs.flat["jsx-runtime"],
  eslintPluginBetterTailwindcss.configs.recommended,
  ...pluginQuery.configs["flat/recommended"],
  ...storybook.configs["flat/recommended"],
  {
    rules: {
      curly: ["warn"],
    },
  },
  {
    rules: {
      "react/jsx-fragments": "warn",
      "react/jsx-no-useless-fragment": "warn",
      "react/no-danger": "warn",
      "react/no-unstable-nested-components": "warn",
      "react/no-unused-prop-types": "warn",
      "react/prop-types": "off",
    },
  },
  {
    rules: {
      "better-tailwindcss/enforce-consistent-important-position": ["warn", { position: "recommended" }],
      "better-tailwindcss/enforce-consistent-line-wrapping": ["warn", { printWidth: 150 }],
      "better-tailwindcss/enforce-consistent-variable-syntax": ["warn", { syntax: "shorthand" }],
      "better-tailwindcss/enforce-shorthand-classes": ["warn"],
      "better-tailwindcss/no-unknown-classes": ["warn"],
      "no-restricted-syntax": ["warn", ...RESTRICTED_CLASSNAME],
    },
    settings: {
      "better-tailwindcss": {
        callees: ["twm"],
        entryPoint: "src/app/globals.css",
        variables: [
          [".*TWM", [{ match: "strings" }, { match: "objectValues" }]],
          [`.*${CLASSNAME_PATTERN}.*`, [{ match: "strings" }, { match: "objectValues" }]],
        ],
      },
      react: { version: "19" },
    },
  },
];

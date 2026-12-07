import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

// ESLint 9 flat config; FlatCompat loads Next's shared config, which is still in the old format.
const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

export default [
  // studio/ is its own package with its own dependencies.
  { ignores: [".next/**", "node_modules/**", "studio/**", "next-env.d.ts"] },
  ...compat.extends("next/core-web-vitals"),
];

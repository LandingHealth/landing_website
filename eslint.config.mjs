import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // DESIGN.md: never gray-* utilities; colors come from the theme tokens in app/globals.css.
    files: ["**/*.{ts,tsx}"],
    // The ported lock animation keeps its original colors; DESIGN.md says not to change it.
    ignores: ["components/EncryptionLock.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        { selector: "Literal[value=/(^|[\\s:-])gray-\\d/]", message: "Use a theme token, not a gray-* utility (DESIGN.md)." },
        { selector: "TemplateElement[value.raw=/(^|[\\s:-])gray-\\d/]", message: "Use a theme token, not a gray-* utility (DESIGN.md)." },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", ".heroui-docs/**"]),
]);

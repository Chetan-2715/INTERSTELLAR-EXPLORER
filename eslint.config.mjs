import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";

export default [
  {ignores: [".next/", "node_modules/", "out/", "build/", "public/"]},
  {files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"]},
  {languageOptions: { globals: globals.browser }},
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  {
      settings: {
        react: {
          version: "detect"
        }
      },
      rules: {
          "react/react-in-jsx-scope": "off",
          "react/no-unknown-property": "off",
          "@typescript-eslint/no-unused-vars": "warn",
          "@typescript-eslint/ban-ts-comment": "off",
          "@typescript-eslint/no-explicit-any": "warn"
      }
  }
];

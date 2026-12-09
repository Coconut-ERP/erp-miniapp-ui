import { defineConfig } from "tsdown"

export default defineConfig({
  entry: [
    "src/components/ui/*.tsx",
    "src/components/charts/*.tsx",
    "src/components/composed/*.tsx",
    "src/hooks/*.ts",
    "src/lib/*.{ts,tsx}",
    "!**/*.stories.*",
  ],
  unbundle: true,
  format: "esm",
  platform: "browser",
  fixedExtension: false,
  dts: true,
  tsconfig: "tsconfig.app.json",
})

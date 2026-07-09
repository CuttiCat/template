import { defineConfig } from "tsdown"

export default defineConfig([
  {
    entry: "./lib/index.ts",
    format: ["esm"],
    platform: "neutral",
    tsconfig: "./tsconfig.build.json",
    outDir: "./dist",
    clean: true,
    dts: true,
  },
])

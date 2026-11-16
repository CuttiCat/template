import { defineConfig } from "tsdown"

export default defineConfig({
  entry: "./lib/index.ts",
  platform: "neutral",
  tsconfig: "./tsconfig.build.json",
  dts: true,
})

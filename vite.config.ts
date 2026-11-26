import { recommended } from "@effect/tsgo/oxlint-presets";
import { defineConfig } from "vite-plus";

export default defineConfig({
  pack: {
    dts: {
      generator: "tsgo",
    },
    exports: true,
  },
  lint: {
    extends: [recommended],
    overrides: [
      {
        files: ["**/*.test.ts"],
        rules: { "effecttsgo/unstable-api-usage": "off" },
      },
    ],
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
  fmt: {},
});

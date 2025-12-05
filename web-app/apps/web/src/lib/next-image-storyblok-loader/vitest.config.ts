// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck

import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    coverage: {
      exclude: [
        "node_modules/",
        "dist/",
        "**/*.test.ts",
        "**/*.spec.ts",
        "**/*.config.{js,mjs}",
        "src/**/index.ts",
        "src/types/",
        "vitest.config.ts",
        "tsup.config.ts",
      ],
      provider: "v8",
      reporter: ["text", "json", "html"],
    },
    environment: "node",
    exclude: ["node_modules", "dist", "src/types"],
    globals: true,
    include: ["src/**/*.{test,spec}.{js,ts}"],
  },
});

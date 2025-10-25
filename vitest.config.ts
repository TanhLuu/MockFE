import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "happy-dom", // ✅ tránh lỗi jsdom/parse5 ESM
    globals: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
    },
  },
});

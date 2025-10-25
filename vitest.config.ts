import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "happy-dom", 
    globals: true,
    setupFiles: [
      "./src/tests/setup/testUtils.tsx",
      "./src/tests/setup/testSetup.ts",
    ],
    include: ["src/**/*.test.{ts,tsx}"], 
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
    },
  },
});

import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    setupFiles: ["tests/setup.js"],
    environment: "node",
    // Test files share one MongoDB database, so run them one at a time.
    fileParallelism: false,
  },
});

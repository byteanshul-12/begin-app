import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/auth-onboarding.test.ts", "shared/schemas.test.ts"],
  },
});

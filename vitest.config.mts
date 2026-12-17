// Vitest 설정 — 자동 검사는 tests 폴더에 둔다.
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
  },
});

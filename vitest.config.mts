import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "server-only": fileURLToPath(new URL("./tests/stubs/server-only.ts", import.meta.url)),
    },
  },
  test: {
    include: ["tests/**/*.test.ts"],
    // 로컬 Supabase 가 필요한 테스트는 `npm run test:db` 로 따로 돌린다
    exclude: ["tests/db/**"],
    // 셸에 짧은 단계 시간 값이 있어도 테스트는 원래 시간으로 돈다 (src/server/phase.ts)
    env: { VERCEL_ENV: "", PHASE_TIME: "" },
  },
});

import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
    // CI machines take five times as long as a laptop for the CAD kernels (WASM) and the big meshes.
    testTimeout: 30_000,
  },
});

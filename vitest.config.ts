import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    setupFiles: ["./tests/setup.ts"],
  },
  define: {
    "import.meta.env.BASE_URL": JSON.stringify("/martello-ai-research/"),
  },
  resolve: {
    alias: {
      "astro:content": fileURLToPath(
        new URL("./tests/mocks/astro-content.ts", import.meta.url),
      ),
    },
  },
});

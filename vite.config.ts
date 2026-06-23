import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";

export default defineConfig({
  plugins: [tsconfigPaths(), tanstackStart(), nitro(), tailwindcss()],
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});

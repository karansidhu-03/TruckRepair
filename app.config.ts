import { defineConfig } from "@tanstack/react-start/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  server: {
    preset: "vercel-server",
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      tsconfigPaths: true,
      alias: {
        "@": "/src",
      },
    },
    server: {
      host: true,
      strictPort: true,
    },
  },
});

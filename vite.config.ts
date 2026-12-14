import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";

const localServer = { host: "localhost", port: 5321, strictPort: true };

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  server: localServer,
  preview: localServer,
  build: isSsrBuild
    ? {
        copyPublicDir: false,
        outDir: "dist/server",
      }
    : {
        outDir: "dist",
        rollupOptions: {
          input: {
            main: fileURLToPath(new URL("./index.html", import.meta.url)),
            notFound: fileURLToPath(new URL("./404.html", import.meta.url)),
          },
        },
      },
}));

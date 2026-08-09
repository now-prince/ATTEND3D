import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// ATTEND3D
// - Dev:  `npm run dev` -> opens http://localhost:5173/dev.html (live source, hot reload).
//   Note: dev.html is the source entry; root index.html is the standalone build output.
// - Build: `npm run build` -> builds from dev.html and (via the postbuild script) copies
//   the resulting self-contained file to root `index.html`, so double-clicking
//   index.html works in any browser with no server.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  build: {
    rollupOptions: {
      input: fileURLToPath(new URL("dev.html", import.meta.url)),
    },
  },
});

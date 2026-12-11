import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Keep 3000 so the dev fallback fetch to localhost:3000/products still resolves
  server: {
    port: 3000,
  },
  build: {
    outDir: "dist",
  },
});

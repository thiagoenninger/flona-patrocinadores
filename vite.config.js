import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base relativo: funciona no GitHub Pages em qualquer subcaminho (usuario.github.io/repositorio/).
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: { assetsInlineLimit: 0 },
});

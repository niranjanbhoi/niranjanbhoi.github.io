import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" lets the built site work on GitHub Pages and from any sub-folder
export default defineConfig({ plugins: [react()], base: "./" });

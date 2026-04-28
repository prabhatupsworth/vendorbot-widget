// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
   define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
    global: "window"
  },
  build: {
    lib: {
      entry: "src/main.jsx",
      name: "MyWidget",
      fileName: "widget",
      formats: ["iife"] // for <script> usage
    }
  }
});
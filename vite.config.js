import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "about/index.html",
        "history/index.html",
        "mission/index.html",
        "committee/index.html",
        "festival/index.html",
        "join/index.html",
      ],
    },
  },
  plugins: [vue(), tailwindcss()],
});

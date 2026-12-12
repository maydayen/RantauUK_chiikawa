import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

import { descriptions } from "./src/descriptions.js";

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
  plugins: [
    vue(),
    tailwindcss(),
    {
      name: "rantau-page-descriptions",
      transformIndexHtml(_, context) {
        const segment = context.path.split("/")[1];
        const name = ["", "index.html", "about"].includes(segment)
          ? "home"
          : segment;
        return [
          {
            tag: "meta",
            attrs: { name: "description", content: descriptions[name] },
          },
        ];
      },
    },
    {
      name: "rantau-history-chunk-preload",
      // Replace the placeholder hints in history/index.html with the real
      // hashed chunk URLs once the bundle is written.
      enforce: "post",
      transformIndexHtml(html, context) {
        if (!html.includes("__HISTORY_CHUNK__")) return html;
        const bundle = context.bundle || {};
        const find = (prefix) =>
          Object.keys(bundle).find(
            (f) => f.startsWith(prefix) && f.endsWith(".js"),
          );
        const history = find("assets/History-");
        const contents = find("assets/contents-");
        if (!history || !contents) return html;
        return html
          .replaceAll("/__HISTORY_CHUNK__", "/" + history)
          .replaceAll("/__CONTENTS_CHUNK__", "/" + contents);
      },
    },
  ],
});

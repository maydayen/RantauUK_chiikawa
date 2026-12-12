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
      transformIndexHtml(html, context) {
        if (/<meta\s+name="description"/i.test(html)) return;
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
      name: "rantau-route-preload",
      apply: "build",
      transformIndexHtml(_, { path, bundle }) {
        // Fetch only this entry's route code and CSS alongside the app shell.
        const segment = path.split("/")[1];
        const page = ["index.html", "about", ""].includes(segment)
          ? "Home"
          : segment[0].toUpperCase() + segment.slice(1);
        const hints = [];
        for (const chunk of Object.values(bundle)) {
          if (chunk.type !== "chunk" || ![page, "contents"].includes(chunk.name)) continue;
          hints.push({
            tag: "link",
            attrs: { rel: "modulepreload", crossorigin: true, href: "/" + chunk.fileName },
          });
          for (const file of chunk.viteMetadata.importedCss) {
            hints.push({
              tag: "link",
              attrs: { rel: "stylesheet", crossorigin: true, href: "/" + file },
              injectTo: "head",
            });
          }
        }
        return hints;
      },
    },
  ],
});

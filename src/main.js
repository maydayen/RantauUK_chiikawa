import { createApp } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import App from "./App.vue";
import "./style.css";
import { descriptions } from "./descriptions-runtime.js";

const pages = import.meta.glob(["./pages/*.vue", "!./pages/About.vue"]);
const routes = Object.entries({
  home: "About",
  history: "History",
  mission: "Our mission",
  committee: "Committee",
  festival: "Festival 2027",
  join: "Join us",
}).map(([name, title]) => {
  const file = name[0].toUpperCase() + name.slice(1);
  const path = name === "home" ? "/" : "/" + name + "/";
  return {
    path,
    name,
    alias:
      name === "home"
        ? ["/index.html", "/about/", "/about/index.html"]
        : path + "index.html",
    component: pages["./pages/" + file + ".vue"],
    meta: { title },
  };
});
const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, saved) {
    return { ...(saved || { top: 0 }), behavior: "instant" };
  },
});
router.beforeEach((to) => {
  const legacy = to.hash === "#about" ? "home" : to.hash.slice(1);
  if (to.name === "home" && routes.some((r) => r.name === legacy))
    return { name: legacy, replace: true };
});
router.afterEach((to) => {
  document.querySelector('meta[name="description"]').content =
    descriptions[to.name] || descriptions.home;
  document.title = to.meta.title + " — Rantau UK";
});
const app = createApp(App).use(router);
router.isReady().then(() => app.mount("#app"));

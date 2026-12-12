// Apply before the stylesheet loads, including on direct page visits.
(() => {
  const key = "rantau-theme";
  const system = matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  let preference;
  function apply() {
    root.dataset.theme = preference || (system.matches ? "dark" : "light");
    root.style.colorScheme = root.dataset.theme;
    window.dispatchEvent(new Event("themechange"));
  }
  function read() {
    try {
      const saved = localStorage.getItem(key);
      preference = ["dark", "light"].includes(saved) ? saved : null;
    } catch {
      /* Storage is optional. */
    }
    apply();
  }
  window.addEventListener("toggletheme", () => {
    preference = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(key, preference);
    } catch {
      /* Session only. */
    }
    apply();
  });
  system.addEventListener("change", apply);
  window.addEventListener("pageshow", read);
  window.addEventListener("storage", read);
  read();
})();

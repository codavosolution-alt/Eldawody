(function () {
  const key = "eldawody-theme-v2";
  const initial = window.__ELDAWODY_INITIAL_THEME__ === "dark" ? "dark" : "light";

  function apply(theme, persist = true) {
    const value = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = value;
    document.documentElement.style.colorScheme = value;

    if (persist) {
      try {
        localStorage.setItem(key, value);
      } catch {
        // The selected theme still applies for the current document.
      }
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = value === "dark" ? "#0f0f0f" : "#f9f9f9";

    document.querySelectorAll("[data-theme-label]").forEach((node) => {
      node.textContent = value === "dark" ? "الوضع الفاتح" : "الوضع الداكن";
    });
    document.querySelectorAll("[data-theme-icon]").forEach((node) => {
      node.textContent = value === "dark" ? "light_mode" : "dark_mode";
    });
  }

  function toggle() {
    apply(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  }

  window.EldawodyTheme = { apply, toggle };
  apply(initial, false);
})();

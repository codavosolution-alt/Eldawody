(function () {
  const key = "eldawody-theme-v2";
  let theme = "light";

  try {
    if (localStorage.getItem(key) === "dark") theme = "dark";
  } catch {
    theme = "light";
  }

  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === "dark" ? "#0f0f0f" : "#f9f9f9";

  window.__ELDAWODY_INITIAL_THEME__ = theme;
})();

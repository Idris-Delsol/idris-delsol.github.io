(() => {
  const storageKey = "idris-delsol-theme";
  const root = document.documentElement;
  const url = new URL(location.href);
  let useLinkFallback = url.protocol === "file:" || url.searchParams.has("theme");

  function readTheme() {
    let savedTheme = url.searchParams.get("theme");
    if (!useLinkFallback) {
      try {
        savedTheme = localStorage.getItem(storageKey);
      } catch {
        useLinkFallback = true;
      }
    }
    return savedTheme === "light" || savedTheme === "dark" ? savedTheme : "system";
  }

  root.dataset.theme = readTheme();

  document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("theme");
    const pageLinks = document.querySelectorAll("header a[href$='.html']");

    function applyTheme(theme) {
      root.dataset.theme = select.value = theme;
      if (useLinkFallback) {
        for (const link of pageLinks) {
          const destination = new URL(link.href);
          destination.searchParams.set("theme", theme);
          link.href = destination.href;
        }
      }
    }

    applyTheme(root.dataset.theme);
    select.closest("label").hidden = false;

    select.addEventListener("change", () => {
      if (!useLinkFallback) {
        try {
          localStorage.setItem(storageKey, select.value);
        } catch {
          useLinkFallback = true;
        }
      }
      if (useLinkFallback) {
        url.searchParams.set("theme", select.value);
        history.replaceState(null, "", url);
      }
      applyTheme(select.value);
    });

    window.addEventListener("pageshow", () => applyTheme(readTheme()));
    window.addEventListener("storage", (event) => {
      if (event.key === storageKey || event.key === null) {
        applyTheme(readTheme());
      }
    });
  });
})();

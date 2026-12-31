(() => {
  "use strict";

  // Keep the root language selector and both documentation languages in sync.
  const themeKey = "solutionama-theme";

  function syncSharedTheme() {
    const desiredScheme = localStorage.getItem(themeKey) === "dark" ? "slate" : "default";
    const inputs = document.querySelectorAll('input[name="__palette"][data-md-color-scheme]');

    inputs.forEach(input => {
      if (input.dataset.sharedThemeBound === "1") return;
      input.dataset.sharedThemeBound = "1";
      input.addEventListener("change", () => {
        if (input.checked) {
          localStorage.setItem(themeKey, input.dataset.mdColorScheme === "slate" ? "dark" : "light");
        }
      });
    });

    const desiredInput = document.querySelector('input[name="__palette"][data-md-color-scheme="' + desiredScheme + '"]');
    if (desiredInput && !desiredInput.checked) desiredInput.click();
  }

  if (typeof document$ !== "undefined" && document$ && typeof document$.subscribe === "function") {
    document$.subscribe(syncSharedTheme);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncSharedTheme, { once: true });
  } else {
    syncSharedTheme();
  }
})();
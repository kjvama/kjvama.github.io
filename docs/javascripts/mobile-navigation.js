(() => {
  "use strict";

  const STORAGE_KEY = "kjvama-mobile-navigation-v1";

  function loadState() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null");
      if (saved && Array.isArray(saved.back) && Array.isArray(saved.forward)) {
        return { current: saved.current || window.location.href, back: saved.back, forward: saved.forward };
      }
    } catch (_) {}
    return { current: window.location.href, back: [], forward: [] };
  }

  const state = loadState();

  function saveState() {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function addMobileNavigation() {
    if (document.getElementById("kjv-mobile-navigation")) return;

    const navigation = document.createElement("nav");
    navigation.id = "kjv-mobile-navigation";
    navigation.className = "kjv-mobile-navigation";
    navigation.setAttribute("aria-label", "Mobile page navigation");

    const buttons = {};
    function updateButtons() {
      buttons.back.disabled = state.back.length === 0;
      buttons.forward.disabled = state.forward.length === 0;
    }

    function goHome() {
      const target = new URL("/", window.location.href).href;
      if (target === window.location.href) return;
      state.back.push(window.location.href);
      state.forward = [];
      state.current = target;
      saveState();
      updateButtons();
      window.location.assign(target);
    }

    function move(direction) {
      const source = direction === "back" ? state.back : state.forward;
      const destination = direction === "back" ? state.forward : state.back;
      if (!source.length) return;
      const target = source.pop();
      destination.push(window.location.href);
      state.current = target;
      saveState();
      window.location.assign(target);
    }

    const controls = [
      { key: "back", label: "Back", text: "←", action: () => move("back") },
      { key: "forward", label: "Forward", text: "→", action: () => move("forward") },
      { key: "refresh", label: "Refresh", text: "↻", action: () => window.location.reload() },
      { key: "home", label: "Home", text: "⌂", action: goHome }
    ];

    controls.forEach(({ key, label, text, action }) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "kjv-mobile-navigation-button";
      button.setAttribute("aria-label", label);
      button.title = label;
      button.textContent = text;
      button.addEventListener("click", action);
      buttons[key] = button;
      navigation.appendChild(button);
    });

    document.body.appendChild(navigation);
    updateButtons();

    // Track same-origin links before MkDocs Material instant navigation.
    document.addEventListener("click", (event) => {
      const anchor = event.target.closest && event.target.closest("a[href]");
      if (!anchor || event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
          anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      let target;
      try { target = new URL(anchor.href, window.location.href); } catch (_) { return; }
      if (target.origin !== window.location.origin) return;

      const current = new URL(window.location.href);
      if (target.href === current.href) return;

      state.back.push(window.location.href);
      state.forward = [];
      state.current = target.href;
      saveState();
      updateButtons();
    }, true);

    // Keep the custom history synchronized with browser back/forward.
    window.addEventListener("popstate", () => {
      const previous = state.current;
      const destination = window.location.href;
      if (state.back.length && state.back[state.back.length - 1] === destination) {
        state.back.pop();
        state.forward.push(previous);
      } else if (state.forward.length && state.forward[state.forward.length - 1] === destination) {
        state.forward.pop();
        state.back.push(previous);
      } else if (previous !== destination) {
        state.back.push(previous);
        state.forward = [];
      }
      state.current = destination;
      saveState();
      updateButtons();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addMobileNavigation, { once: true });
  } else {
    addMobileNavigation();
  }
})();
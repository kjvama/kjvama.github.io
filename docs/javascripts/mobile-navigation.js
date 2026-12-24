(() => {
  "use strict";

  function addMobileNavigation() {
    if (document.getElementById("site-mobile-navigation")) return;

    const navigation = document.createElement("nav");
    navigation.id = "site-mobile-navigation";
    navigation.className = "site-mobile-navigation";
    navigation.setAttribute("aria-label", "Mobile page navigation");

    const buttons = {};

    function findPageLink(direction) {
      return document.querySelector(direction === "back"
        ? ".md-footer__link--prev[href]"
        : ".md-footer__link--next[href]");
    }

    function updateButtons() {
      buttons.back.disabled = !findPageLink("back");
      buttons.forward.disabled = !findPageLink("forward");
    }

    function followPageLink(direction) {
      const link = findPageLink(direction);
      if (link) link.click();
    }

    function goHome() {
      const homeLink = document.querySelector('.md-nav--primary a.md-nav__link[href="/"], .md-nav--primary a.md-nav__link[href$="/index.html"]');
      if (homeLink) {
        homeLink.click();
      } else {
        window.location.assign("/");
      }
    }

    const controls = [
      { key: "back", label: "Previous page", text: "←", action: () => followPageLink("back") },
      { key: "forward", label: "Next page", text: "→", action: () => followPageLink("forward") },
      { key: "refresh", label: "Refresh", text: "↻", action: () => window.location.reload() },
      { key: "home", label: "Home", text: "⌂", action: goHome }
    ];

    controls.forEach(({ key, label, text, action }) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "site-mobile-navigation-button";
      button.setAttribute("aria-label", label);
      button.title = label;
      button.textContent = text;
      button.addEventListener("click", action);
      buttons[key] = button;
      navigation.appendChild(button);
    });

    document.body.appendChild(navigation);
    updateButtons();

    // MkDocs Material instant navigation replaces page content without a full reload.
    // Observe the footer so the controls always reflect the current document's nav links.
    const observer = new MutationObserver(updateButtons);
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addMobileNavigation, { once: true });
  } else {
    addMobileNavigation();
  }
})();
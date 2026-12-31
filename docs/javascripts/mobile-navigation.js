(() => {
  "use strict";


  // Header language links always return to the selected language home page.\n  function addLanguageSwitch() {
    const header = document.querySelector(".md-header__inner");
    if (!header || header.querySelector(".site-language-switch")) return;
    const current = window.location.pathname;
    const language = current.startsWith("/ko/") ? "ko" : "en";
    const path = current.replace(/^\/(en|ko)(?=\/)/, "") || "/";
    const nav = document.createElement("nav");
    nav.className = "site-language-switch";
    nav.setAttribute("aria-label", "Language");
    nav.style.cssText = "display:flex;align-items:center;gap:.55rem;margin-left:auto;padding:0 .75rem;font-size:.78rem;white-space:nowrap";
    const en = document.createElement("a");
    en.href = "/en/";
    en.lang = "en";
    en.textContent = "English";
    const separator = document.createElement("span");
    separator.textContent = "|";
    separator.setAttribute("aria-hidden", "true");
    const ko = document.createElement("a");
    ko.href = "/ko/";
    ko.lang = "ko";
    ko.textContent = "Korean";
    if (language === "en") en.setAttribute("aria-current", "page");
    else ko.setAttribute("aria-current", "page");
    nav.append(en, separator, ko);
    header.append(nav);
    updateDocumentLanguageSwitches();
  }

  function updateDocumentLanguageSwitches() {
    const currentPath = window.location.pathname;
    const relativePath = currentPath.replace(/^\\/(en|ko)(?=\\/)/, "") || "/";
    document.querySelectorAll('[aria-label="Language selection"]').forEach((group) => {
      group.querySelectorAll("a").forEach((link) => {
        const label = link.textContent.trim().toLowerCase();
        if (label === "english") link.href = "/en" + relativePath;
        if (label === "korean") link.href = "/ko" + relativePath;
      });
    });
  }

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
    addLanguageSwitch();

    // MkDocs Material instant navigation replaces page content without a full reload.
    // Observe the footer so the controls always reflect the current document's nav links.
    const observer = new MutationObserver(updateButtons);
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (typeof document$ !== "undefined" && document$ && typeof document$.subscribe === "function") {
    document$.subscribe(() => {
      addLanguageSwitch();
      updateDocumentLanguageSwitches();
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addMobileNavigation, { once: true });
  } else {
    addMobileNavigation();
  }
})();
(() => {
  "use strict";
  const themeKey = "solutionama-theme";

  function syncSharedTheme() {
    const desiredScheme = localStorage.getItem(themeKey) === "dark" ? "slate" : "default";
    const inputs = document.querySelectorAll('input[name="__palette"][data-md-color-scheme]');
    inputs.forEach(input => {
      if (input.dataset.sharedThemeBound === "1") return;
      input.dataset.sharedThemeBound = "1";
      input.addEventListener("change", () => {
        if (input.checked) localStorage.setItem(themeKey, input.dataset.mdColorScheme === "slate" ? "dark" : "light");
      });
    });
    const desiredInput = document.querySelector('input[name="__palette"][data-md-color-scheme="' + desiredScheme + '"]');
    if (desiredInput && !desiredInput.checked) desiredInput.click();
  }

  function addStyles() {
    if (document.getElementById("site-language-switch-styles")) return;
    const style = document.createElement("style");
    style.id = "site-language-switch-styles";
    style.textContent = `
      .site-language-switch{display:flex;align-items:center;gap:.45rem;margin-left:auto;padding:0 .7rem;font-size:.72rem;white-space:nowrap}
      .site-language-switch a{color:var(--md-primary-bg-color);text-decoration:none;opacity:.82}
      .site-language-switch a[aria-current="page"]{opacity:1;font-weight:700}
      .site-language-switch span{opacity:.65}
      .site-document-language-switch{display:flex;align-items:center;gap:.5rem;margin:.15rem 0 1.25rem}
      .site-document-language-switch a{display:inline-flex!important;align-items:center;justify-content:center;min-height:2rem;padding:.28rem .8rem;border:1px solid var(--md-default-fg-color--lightest);border-radius:.25rem;background:var(--md-default-bg-color);color:var(--md-default-fg-color);font-size:.75rem;font-weight:500;text-decoration:none;transition:background-color .15s ease,border-color .15s ease,color .15s ease}
      .site-document-language-switch a:hover{border-color:var(--md-primary-fg-color);color:var(--md-primary-fg-color)}
      .site-document-language-switch a[aria-current="page"]{border-color:var(--md-primary-fg-color);background:var(--md-primary-fg-color);color:var(--md-primary-bg-color)}
      @media(max-width:600px){.site-language-switch{padding:0 .35rem;gap:.3rem;font-size:.68rem}.site-document-language-switch{margin-bottom:1rem}}
    `;
    document.head.appendChild(style);
  }

  function currentDocumentPath() {
    let path = window.location.pathname;
    if (path === "/en" || path.startsWith("/en/")) path = path.slice(3) || "/";
    else if (path === "/ko" || path.startsWith("/ko/")) path = path.slice(3) || "/";
    if (path.endsWith("index.html")) path = path.slice(0, -"index.html".length);
    if (!path.startsWith("/")) path = "/" + path;
    if (!path.endsWith("/")) path += "/";
    return path;
  }

  function renderLanguageSwitches() {
    addStyles();
    const isKorean = window.location.pathname === "/ko" || window.location.pathname.startsWith("/ko/");
    document.documentElement.lang = isKorean ? "ko" : "en";
    const header = document.querySelector(".md-header__inner");
    if (header) {
      let nav = header.querySelector(".site-language-switch");
      if (!nav) {
        nav = document.createElement("nav");
        nav.className = "site-language-switch";
        nav.setAttribute("aria-label", "Language");
        header.appendChild(nav);
      }
      nav.innerHTML =
        '<a href="/en/" lang="en"' + (!isKorean ? ' aria-current="page"' : "") + '>English</a>' +
        '<span aria-hidden="true">|</span>' +
        '<a href="/ko/" lang="ko"' + (isKorean ? ' aria-current="page"' : "") + '>Korean</a>';
    }

    const content = document.querySelector(".md-content__inner") || document.querySelector(".md-content") || document.querySelector("main");
    if (!content) return;
    const heading = content.querySelector("h1");
    if (!heading) return;
    let nav = document.querySelector(".site-document-language-switch");
    document.querySelectorAll(".site-document-language-switch").forEach(existing => {
      if (existing !== nav) existing.remove();
    });
    if (!nav) {
      nav = document.createElement("nav");
      nav.className = "site-document-language-switch";
      nav.setAttribute("aria-label", "Language selection");
    }
    if (heading.nextElementSibling !== nav) heading.insertAdjacentElement("afterend", nav);
    const path = currentDocumentPath();
    nav.innerHTML =
      '<a href="/en' + path + '" lang="en"' + (!isKorean ? ' aria-current="page"' : "") + '>English</a>' +
      '<a href="/ko' + path + '" lang="ko"' + (isKorean ? ' aria-current="page"' : "") + '>Korean</a>';
  }

  function update() {
    syncSharedTheme();
    renderLanguageSwitches();
  }
  if (typeof document$ !== "undefined" && document$ && typeof document$.subscribe === "function") {
    document$.subscribe(update);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", update, { once: true });
  } else {
    update();
  }
})();
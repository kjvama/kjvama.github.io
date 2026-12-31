(() => {
  "use strict";

  function findPreviousCodeBlock(button) {
    let node = button;
    while (node && node !== document.body) {
      let sibling = node.previousElementSibling;
      while (sibling) {
        if (sibling.matches("pre, .highlight, .highlighttable")) {
          const code = sibling.matches("pre") ? sibling : sibling.querySelector("pre");
          if (code) return code;
        }
        const nested = sibling.querySelector && sibling.querySelector(".highlight pre, pre");
        if (nested) return nested;
        sibling = sibling.previousElementSibling;
      }
      node = node.parentElement;
    }
    return null;
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch (_) {}
    textarea.remove();
    return copied;
  }

  function initializeScriptureAudioLibrary() {
    document.querySelectorAll(".scripture-audio-copy:not([data-copy-ready])").forEach((button) => {
      button.dataset.copyReady = "true";
      button.addEventListener("click", async () => {
        const status = button.parentElement.querySelector(".scripture-audio-copy-status") ||
          document.querySelector(".scripture-audio-copy-status");
        const code = findPreviousCodeBlock(button);
        if (!code) {
          if (status) status.textContent = "The HTML code block above could not be found.";
          return;
        }
        const html = code.querySelector("code")?.textContent || code.textContent;
        const originalLabel = button.textContent.trim();
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(html);
          } else if (!fallbackCopy(html)) {
            throw new Error("Clipboard unavailable");
          }
          button.textContent = "Copied";
          if (status) status.textContent = "The complete Scripture Block HTML has been copied.";
          window.setTimeout(() => {
            button.textContent = originalLabel;
            if (status) status.textContent = "";
          }, 2200);
        } catch (_) {
          if (status) status.textContent = "Copy was blocked by the browser. Select the HTML code above and copy it manually.";
        }
      });
    });
  }

  if (typeof document$ !== "undefined" && document$ && typeof document$.subscribe === "function") {
    document$.subscribe(initializeScriptureAudioLibrary);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeScriptureAudioLibrary, { once: true });
  } else {
    initializeScriptureAudioLibrary();
  }
})();
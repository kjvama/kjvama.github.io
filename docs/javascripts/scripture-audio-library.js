(() => {
  "use strict";

  function initializeScriptureAudioLibrary() {
    document.querySelectorAll(".scripture-audio-copy:not([data-copy-ready])").forEach((button) => {
      button.dataset.copyReady = "true";
      button.addEventListener("click", async () => {
        const targetId = button.dataset.copyTarget;
        const code = targetId && document.querySelector("#" + CSS.escape(targetId));
        const status = button.parentElement.querySelector(".scripture-audio-copy-status");
        if (!code) {
          if (status) status.textContent = "The Scripture block could not be found.";
          return;
        }
        const originalLabel = button.textContent.trim();
        try {
          await navigator.clipboard.writeText(code.textContent);
          button.textContent = "Copied";
          if (status) status.textContent = "The complete Scripture Block HTML has been copied.";
          window.setTimeout(() => {
            button.textContent = originalLabel;
            if (status) status.textContent = "";
          }, 2200);
        } catch (error) {
          if (status) status.textContent = "Copy was blocked by the browser. Select and copy the HTML above instead.";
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
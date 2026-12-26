(() => {
  "use strict";

  // A pinned Scripture Block is always expanded. Capture the summary activation
  // before the browser's native <details> toggle behavior runs.
  document.addEventListener("click", (event) => {
    const summary = event.target.closest("summary");
    const details = summary && summary.parentElement;

    if (details instanceof HTMLDetailsElement &&
        details.matches("details.scripture-block[data-pinned='true']")) {
      event.preventDefault();
      event.stopImmediatePropagation();
      details.open = true;
    }
  }, true);

  // Also restore the expanded state if another script changes the property.
  document.addEventListener("toggle", (event) => {
    const details = event.target;
    if (details instanceof HTMLDetailsElement &&
        details.matches("details.scripture-block[data-pinned='true']") &&
        !details.open) {
      details.open = true;
    }
  }, true);
})();

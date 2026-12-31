(() => {
  "use strict";

  const BANNER_ID = "kjvama-deployment-status";
  const API_URL = "https://api.github.com/repos/kjvama/kjvama.github.io/actions/workflows/deploy.yml/runs?branch=main&per_page=1";
  const SUCCESS_DISPLAY_MS = 5 * 60 * 1000;
  const POLL_INTERVAL_MS = 60 * 1000;

  const style = document.createElement("style");
  style.textContent = `
    .kjvama-deployment-status {
      position: sticky;
      top: var(--md-header-height, 2.4rem);
      z-index: 3;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 2.45rem;
      padding: 0.55rem 1rem;
      text-align: center;
      font-size: 0.82rem;
      font-weight: 600;
      letter-spacing: 0.01em;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
    }
    .kjvama-deployment-status[hidden] {
      display: none;
    }
    .kjvama-deployment-status[data-state="deploying"] {
      color: #664600;
      background: #fff0c2;
    }
    .kjvama-deployment-status[data-state="success"] {
      color: #14532d;
      background: #dcfce7;
    }
    .kjvama-deployment-status[data-state="failure"] {
      color: #7f1d1d;
      background: #fee2e2;
    }
    [data-md-color-scheme="slate"] .kjvama-deployment-status[data-state="deploying"] {
      color: #ffe6a3;
      background: #594313;
    }
    [data-md-color-scheme="slate"] .kjvama-deployment-status[data-state="success"] {
      color: #bbf7d0;
      background: #123b27;
    }
    [data-md-color-scheme="slate"] .kjvama-deployment-status[data-state="failure"] {
      color: #fecaca;
      background: #4b1d1d;
    }
  `;
  document.head.appendChild(style);

  let banner;
  let requestInProgress = false;

  function ensureBanner() {
    if (banner?.isConnected) return banner;

    banner = document.getElementById(BANNER_ID);
    if (banner) return banner;

    banner = document.createElement("div");
    banner.id = BANNER_ID;
    banner.className = "kjvama-deployment-status";
    banner.hidden = true;
    banner.setAttribute("role", "status");
    banner.setAttribute("aria-live", "polite");

    const header = document.querySelector(".md-header");
    if (header?.parentNode) {
      header.insertAdjacentElement("afterend", banner);
    } else {
      document.body.prepend(banner);
    }

    return banner;
  }

  function render(state, message) {
    const element = ensureBanner();
    element.dataset.state = state;
    element.textContent = message;
    element.hidden = false;
  }

  function hide() {
    if (banner) banner.hidden = true;
  }

  async function refreshStatus() {
    if (requestInProgress) return;
    requestInProgress = true;

    try {
      const response = await fetch(API_URL, {
        method: "GET",
        headers: { Accept: "application/vnd.github+json" },
        cache: "no-store"
      });

      if (!response.ok) throw new Error("GitHub Actions status unavailable");

      const data = await response.json();
      const run = data.workflow_runs?.[0];

      if (!run) {
        hide();
        return;
      }

      if (run.status !== "completed") {
        render("deploying", "Website deployment in progress");
        return;
      }

      const completedAt = Date.parse(run.completed_at || "");
      const elapsed = Date.now() - completedAt;

      if (!Number.isFinite(completedAt) || elapsed < 0 || elapsed >= SUCCESS_DISPLAY_MS) {
        hide();
        return;
      }

      if (run.conclusion === "success") {
        render("success", "Website successfully deployed");
      } else if (["failure", "timed_out", "action_required"].includes(run.conclusion)) {
        render("failure", "Website deployment failed");
      } else {
        hide();
      }
    } catch (error) {
      // Keep the site usable if GitHub's public API is temporarily unavailable.
      hide();
    } finally {
      requestInProgress = false;
    }
  }

  function start() {
    ensureBanner();
    refreshStatus();
    window.setInterval(refreshStatus, POLL_INTERVAL_MS);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();

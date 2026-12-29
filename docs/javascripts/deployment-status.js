(() => {
  "use strict";

  const BANNER_ID = "kjvama-deployment-status";
  const API_URL = "https://api.github.com/repos/kjvama/kjvama.github.io/actions/workflows/deploy.yml/runs?branch=main&per_page=1";
  const SUCCESS_DISPLAY_MS = 5 * 60 * 1000;
  const POLL_INTERVAL_MS = 60 * 1000;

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

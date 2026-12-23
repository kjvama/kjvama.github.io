# Browser Regression Testing

## Purpose
This repository uses Playwright with Chromium to verify important user-facing behavior on the deployed KJVAMA website. Tests exercise the real deployed website, not a mock or test-only copy.

## Test Environment
- Browser automation: Playwright
- Browser: Chromium
- Runtime: Node.js 24
- Target: https://kjvama.com
- Tests: tests/e2e/
- Configuration: playwright.config.js
- Package scripts: package.json
- Workflow: .github/workflows/playwright.yml

The browser workflow runs after a successful `Deploy KJVAMA documentation` workflow on `main`. It checks out the exact source revision associated with that deployment. It can also be started manually with `workflow_dispatch`.

## Run Locally
From the repository root:

```bash
npm install
npx playwright install --with-deps chromium
KJVAMA_BASE_URL=https://kjvama.com npm run test:e2e
```

On Windows PowerShell:

```powershell
$env:KJVAMA_BASE_URL = "https://kjvama.com"
npm run test:e2e
```

If `KJVAMA_BASE_URL` is omitted, the Playwright configuration uses the production URL by default.

## Current Regression Coverage
1. A direct URL containing book, chapter, and verse loads the requested chapter and highlights the requested verse.
2. The cursor is a text cursor over verse glyphs and a pointer over clickable whitespace in an unselected verse.
3. Clicking number-column whitespace selects the verse and updates the URL without a full page navigation.
4. Changing the selected verse does not shift verse text or change row height, line height, or grid column dimensions.

This is an initial baseline, not complete coverage of every feature.

## Test Design Rules
- Test the real deployed environment using this repository's public URL.
- Test the exact source revision associated with the deployment.
- Do not weaken assertions, add conditional skips, or change expected behavior merely to get a passing result.
- Distinguish a test-code defect from a product defect before changing application code.
- Use actual rendered glyph and whitespace coordinates for pointer behavior.
- Scroll target elements into view before calculating screen coordinates.
- Verify URL changes, visible state, and navigation behavior where applicable.
- Keep tests independent and deterministic; do not rely on execution order or shared browser state.
- Capture screenshots, traces, and reports when tests fail.
- Fix the underlying cause, then rerun the affected test and the complete suite.
- Keep test-infrastructure changes separate from unrelated design or feature work.

## Failure Investigation
1. Identify the exact deployment SHA and browser-test workflow run.
2. Inspect the failed job step and complete error message.
3. Inspect the Playwright report, screenshots, and trace artifact.
4. Determine whether the cause is deployment availability, test setup, test logic, or actual site behavior.
5. Make the smallest justified correction.
6. Deploy and rerun against the new deployed revision.
7. Record any new regression coverage.

The workflow uploads the Playwright report and diagnostics as `kjvama-playwright-results`, retained for 14 days.

## Reuse in Other Site Repositories
Use this repository as a validated reference implementation, not as a one-size-fits-all test suite.

For each additional site:
1. Add Playwright and a Chromium workflow to that site's own repository.
2. Configure that site's real deployed base URL.
3. Trigger browser tests only after that site's deployment succeeds, testing the exact deployed revision.
4. Create tests for that site's own critical workflows and UI behavior.
5. Keep environment-specific configuration in that repository.
6. Verify deployment, browser installation, site availability, test execution, and diagnostic artifact upload.
7. Do not copy KJVAMA-specific selectors or assertions unless the behavior genuinely exists on the other site.

A site's browser test environment is established only after its deployed-site workflow succeeds and its initial meaningful regression tests pass.

## Validated Baseline
- Validation date: 2026-12-24 (Korea Standard Time)
- Tested source revision: `7bf5aa1cab1380d123e6a4285e373b61e4b357c9`
- Deployment workflow run: [51392537893](https://github.com/kjvama/kjvama.github.io/actions/runs/51392537893) — successful.
- Browser regression workflow run: [51392706235](https://github.com/kjvama/kjvama.github.io/actions/runs/51392706235) — successful.
- Browser: Chromium
- Deployment revision checkout, Node.js setup, Playwright installation, Chromium installation, deployed-site availability check, browser regression tests, and report upload all succeeded.
- Report artifact: `kjvama-playwright-results` — uploaded successfully; retained for 14 days.

This confirms the initial Bible Reader interaction regression suite on the deployed site. It is not complete coverage of every KJVAMA feature.

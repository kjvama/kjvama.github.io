const { test, expect } = require("@playwright/test");

const editions = [
  { path: "/en/", language: "English", code: "en" },
  { path: "/ko/", language: "Korean", code: "ko" }
];

test.describe("Document language switch controls", () => {
  for (const edition of editions) {
    test(`${edition.language} document shows two separate language buttons beneath its title`, async ({ page }) => {
      const pageErrors = [];
      page.on("pageerror", error => pageErrors.push(error.message));
      await page.setViewportSize({ width: 1440, height: 1000 });
      const response = await page.goto(edition.path);
      expect(response && response.ok()).toBeTruthy();

      const heading = page.locator("main h1, article h1, .md-content h1, h1").first();
      await expect(heading).toBeVisible();
      const nav = page.locator("nav.site-document-language-switch");
      await expect(nav).toBeVisible();
      await expect(nav.evaluate(element => element.previousElementSibling?.tagName)).resolves.toBe("H1");
      await expect(nav.locator("a")).toHaveCount(2);
      await expect(nav.getByRole("link", { name: "English", exact: true })).toHaveAttribute("href", "/en/");
      await expect(nav.getByRole("link", { name: "Korean", exact: true })).toHaveAttribute("href", "/ko/");
      await expect(nav.locator('a[aria-current="page"]')).toHaveCount(1);
      await expect(nav.locator(`a[lang="${edition.code}"]`)).toHaveAttribute("aria-current", "page");

      const layout = await nav.evaluate(element => ({
        top: element.getBoundingClientRect().top,
        headingBottom: element.previousElementSibling.getBoundingClientRect().bottom,
        buttons: [...element.querySelectorAll("a")].map(anchor => {
          const css = getComputedStyle(anchor);
          const rect = anchor.getBoundingClientRect();
          return { display: css.display, borderWidth: css.borderTopWidth, borderStyle: css.borderTopStyle, borderRadius: css.borderTopLeftRadius, height: rect.height, width: rect.width };
        })
      }));
      expect(layout.top).toBeGreaterThanOrEqual(layout.headingBottom);
      for (const button of layout.buttons) {
        expect(["flex", "inline-flex"]).toContain(button.display);
        expect(button.borderStyle).toBe("solid");
        expect(Number.parseFloat(button.borderWidth)).toBeGreaterThan(0);
        expect(Number.parseFloat(button.borderRadius)).toBeGreaterThan(0);
        expect(button.height).toBeGreaterThanOrEqual(30);
        expect(button.width).toBeGreaterThan(40);
      }
      expect(pageErrors).toEqual([]);
      await page.screenshot({ path: `test-results/desktop-${edition.code}-language-switch.png`, fullPage: false });
    });
  }

  test("switches editions while preserving the document route", async ({ page }) => {
    await page.goto("/en/");
    const englishNav = page.locator("nav.site-document-language-switch");
    await englishNav.getByRole("link", { name: "Korean", exact: true }).click();
    await expect(page).toHaveURL(/\/ko\/$/);
    const koreanNav = page.locator("nav.site-document-language-switch");
    await expect(koreanNav.locator("a")).toHaveCount(2);
    await expect(koreanNav.locator('a[lang="ko"]')).toHaveAttribute("aria-current", "page");
    await koreanNav.getByRole("link", { name: "English", exact: true }).click();
    await expect(page).toHaveURL(/\/en\/$/);
  });

  test("header selector remains a compact inline language pair", async ({ page }) => {
    await page.goto("/en/");
    const header = page.locator(".site-language-switch");
    await expect(header).toBeVisible();
    await expect(header.locator("a")).toHaveCount(2);
    await expect(header.getByRole("link", { name: "English", exact: true })).toHaveAttribute("href", "/en/");
    await expect(header.getByRole("link", { name: "Korean", exact: true })).toHaveAttribute("href", "/ko/");
    await expect(header.locator("span")).toHaveText("|");
    await expect(header.locator('a[aria-current="page"]')).toHaveCount(1);
  });

  test("document buttons fit on mobile without horizontal page overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const path of ["/en/", "/ko/"]) {
      await page.goto(path);
      const nav = page.locator("nav.site-document-language-switch");
      await expect(nav).toBeVisible();
      await expect(nav.locator("a")).toHaveCount(2);
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
        nav: document.querySelector(".site-document-language-switch").getBoundingClientRect().width,
        buttons: [...document.querySelectorAll(".site-document-language-switch a")].map(a => a.getBoundingClientRect().width)
      }));
      expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
      expect(dimensions.nav).toBeGreaterThan(0);
      expect(dimensions.buttons.every(width => width > 40)).toBeTruthy();
      await expect(page.locator(".site-language-switch")).toBeVisible();
      await expect(page.locator(".site-language-switch a")).toHaveCount(2);
      await page.screenshot({ path: `test-results/mobile-${path.slice(1, 3)}-language-switch.png`, fullPage: false });
    }
  });
});

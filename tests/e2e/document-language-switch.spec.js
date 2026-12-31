const { test, expect } = require("@playwright/test");

const editions = [
  { path: "/en/", opposite: "/ko/", language: "English", code: "en" },
  { path: "/ko/", opposite: "/en/", language: "Korean", code: "ko" }
];

test.describe("Document language switch controls", () => {
  for (const edition of editions) {
    test(`${edition.language} document shows exactly two language buttons beneath its title`, async ({ page }) => {
      const pageErrors = [];
      page.on("pageerror", error => pageErrors.push(error.message));
      const response = await page.goto(edition.path);
      expect(response && response.ok()).toBeTruthy();

      const heading = page.locator(".md-content__inner > h1").first();
      await expect(heading).toBeVisible();
      const nav = page.locator(".md-content__inner > h1 + nav.site-document-language-switch");
      await expect(nav).toBeVisible();
      await expect(nav.locator("a")).toHaveCount(2);
      await expect(nav.getByRole("link", { name: "English", exact: true })).toHaveAttribute("href", "/en/");
      await expect(nav.getByRole("link", { name: "Korean", exact: true })).toHaveAttribute("href", "/ko/");
      await expect(nav.locator('a[aria-current="page"]')).toHaveCount(1);
      await expect(nav.locator(`a[lang="${edition.code}"]`)).toHaveAttribute("aria-current", "page");

      const layout = await nav.evaluate(element => {
        const style = getComputedStyle(element);
        const buttons = [...element.querySelectorAll("a")].map(anchor => {
          const css = getComputedStyle(anchor);
          const rect = anchor.getBoundingClientRect();
          return {
            display: css.display,
            borderWidth: css.borderTopWidth,
            borderStyle: css.borderTopStyle,
            borderRadius: css.borderTopLeftRadius,
            minHeight: rect.height,
            width: rect.width
          };
        });
        return {
          display: style.display,
          top: element.getBoundingClientRect().top,
          headingBottom: element.previousElementSibling.getBoundingClientRect().bottom,
          buttons
        };
      });
      expect(layout.display).toBe("flex");
      expect(layout.top).toBeGreaterThanOrEqual(layout.headingBottom);
      for (const button of layout.buttons) {
        expect(button.display).toBe("inline-flex");
        expect(button.borderStyle).toBe("solid");
        expect(Number.parseFloat(button.borderWidth)).toBeGreaterThan(0);
        expect(Number.parseFloat(button.borderRadius)).toBeGreaterThan(0);
        expect(button.minHeight).toBeGreaterThanOrEqual(30);
        expect(button.width).toBeGreaterThan(40);
      }
      expect(pageErrors).toEqual([]);
    });
  }

  test("switches between editions while preserving the document route", async ({ page }) => {
    await page.goto("/en/");
    const englishNav = page.locator(".md-content__inner > h1 + nav.site-document-language-switch");
    await englishNav.getByRole("link", { name: "Korean", exact: true }).click();
    await expect(page).toHaveURL(/\/ko\/$/);
    const koreanNav = page.locator(".md-content__inner > h1 + nav.site-document-language-switch");
    await expect(koreanNav.locator("a")).toHaveCount(2);
    await expect(koreanNav.locator('a[lang="ko"]')).toHaveAttribute("aria-current", "page");
    await koreanNav.getByRole("link", { name: "English", exact: true }).click();
    await expect(page).toHaveURL(/\/en\/$/);
    await expect(page.locator(".md-content__inner > h1 + nav.site-document-language-switch a")).toHaveCount(2);
  });

  test("header selector remains a compact inline language pair", async ({ page }) => {
    await page.goto("/en/");
    const header = page.locator(".site-header-language-switch");
    await expect(header).toBeVisible();
    await expect(header.locator("a")).toHaveCount(2);
    await expect(header.getByRole("link", { name: "English", exact: true })).toHaveAttribute("href", "/en/");
    await expect(header.getByRole("link", { name: "Korean", exact: true })).toHaveAttribute("href", "/ko/");
    await expect(header.locator("span")).toHaveText("|");
    await expect(header.locator('a[aria-current="page"]')).toHaveCount(1);
    const display = await header.evaluate(element => getComputedStyle(element).display);
    expect(display).toBe("flex");
  });

  test("document buttons fit on mobile without horizontal page overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const path of ["/en/", "/ko/"]) {
      await page.goto(path);
      const nav = page.locator(".md-content__inner > h1 + nav.site-document-language-switch");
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
    }
  });
});

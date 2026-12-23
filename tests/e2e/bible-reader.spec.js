const { test, expect } = require("@playwright/test");

const readingPath = "/bible-reading/reading-the-kjv/";

test.describe("KJVAMA Bible Reader", () => {
  test("loads the requested chapter and highlights the requested verse", async ({ page }) => {
    await page.goto(`${readingPath}?book=matthew&chapter=8&verse=13`);
    await expect(page.locator("#kjv-passage-heading")).toHaveText("Matthew 8");
    await expect(page.locator("#kjv-passage .kjv-verse")).not.toHaveCount(0);

    const selectedVerse = page.locator("#kjv-passage .kjv-verse-highlight");
    await expect(selectedVerse).toHaveCount(1);
    await expect(selectedVerse.locator(".kjv-verse-number")).toHaveText("13");
    await expect(page).toHaveURL(/book=matthew.*chapter=8.*verse=13/);
  });

  test("keeps the verse text cursor and clickable whitespace behavior distinct", async ({ page }) => {
    await page.goto(`${readingPath}?book=matthew&chapter=8&verse=13`);
    await expect(page.locator("#kjv-passage .kjv-verse")).not.toHaveCount(0);

    const unselectedVerse = page.locator("#kjv-passage .kjv-verse").filter({
      has: page.locator(".kjv-verse-number", { hasText: /^14$/ })
    });
    await expect(unselectedVerse).toHaveCount(1);

    const verseText = unselectedVerse.locator(".kjv-verse-text");
    await verseText.hover();
    const textCursor = await verseText.evaluate((element) =>
      getComputedStyle(element).cursor
    );
    expect(["text", "auto"]).toContain(textCursor);

    const lineBox = await unselectedVerse.boundingBox();
    const textBox = await verseText.boundingBox();
    expect(lineBox).not.toBeNull();
    expect(textBox).not.toBeNull();

    // Move to the right-side whitespace within the verse row, when such
    // whitespace exists. The runtime pointer handler should expose a pointer.
    const whitespaceX = Math.min(
      lineBox.x + lineBox.width - 3,
      textBox.x + textBox.width + 12
    );
    const whitespaceY = lineBox.y + Math.min(lineBox.height / 2, 12);
    if (whitespaceX > textBox.x + textBox.width + 2) {
      await page.mouse.move(whitespaceX, whitespaceY);
      const cursor = await page.evaluate(({ x, y }) => {
        const target = document.elementFromPoint(x, y);
        return target ? getComputedStyle(target).cursor : null;
      }, { x: whitespaceX, y: whitespaceY });
      expect(cursor).toBe("pointer");
    }
  });

  test("selecting clickable verse whitespace updates the verse URL without reloading the page", async ({ page }) => {
    await page.goto(`${readingPath}?book=matthew&chapter=8&verse=13`);
    const targetVerse = page.locator("#kjv-passage .kjv-verse").filter({
      has: page.locator(".kjv-verse-number", { hasText: /^14$/ })
    });
    await expect(targetVerse).toHaveCount(1);

    const before = await page.evaluate(() => performance.getEntriesByType("navigation")[0]?.startTime);
    const numberBox = await targetVerse.locator(".kjv-verse-number").boundingBox();
    expect(numberBox).not.toBeNull();

    // The verse number is a non-body clickable area in the reader.
    await page.mouse.click(numberBox.x + numberBox.width / 2, numberBox.y + numberBox.height / 2);
    await expect(page).toHaveURL(/verse=14/);
    await expect(targetVerse).toHaveClass(/kjv-verse-highlight/);
    const after = await page.evaluate(() => performance.getEntriesByType("navigation")[0]?.startTime);
    expect(after).toBe(before);
  });

  test("keeps the reader's main verse layout metrics stable when selection changes", async ({ page }) => {
    await page.goto(`${readingPath}?book=matthew&chapter=8&verse=13`);
    const verse13 = page.locator("#kjv-passage .kjv-verse").filter({
      has: page.locator(".kjv-verse-number", { hasText: /^13$/ })
    });
    const verse14 = page.locator("#kjv-passage .kjv-verse").filter({
      has: page.locator(".kjv-verse-number", { hasText: /^14$/ })
    });
    await expect(verse13).toHaveClass(/kjv-verse-highlight/);

    const before = await verse14.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      const text = element.querySelector(".kjv-verse-text").getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        textLeft: text.left,
        rowHeight: rect.height,
        lineHeight: style.lineHeight,
        gridTemplateColumns: style.gridTemplateColumns
      };
    });

    await page.mouse.click(
      (await verse14.locator(".kjv-verse-number").boundingBox()).x + 2,
      (await verse14.locator(".kjv-verse-number").boundingBox()).y + 2
    );
    await expect(verse14).toHaveClass(/kjv-verse-highlight/);

    const after = await verse14.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      const text = element.querySelector(".kjv-verse-text").getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        textLeft: text.left,
        rowHeight: rect.height,
        lineHeight: style.lineHeight,
        gridTemplateColumns: style.gridTemplateColumns
      };
    });

    expect(after.textLeft).toBeCloseTo(before.textLeft, 0);
    expect(after.lineHeight).toBe(before.lineHeight);
    expect(after.gridTemplateColumns).toBe(before.gridTemplateColumns);
  });
});

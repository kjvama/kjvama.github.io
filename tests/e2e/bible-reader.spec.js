const { test, expect } = require("@playwright/test");
const fs = require("node:fs/promises");

const readingPath = "/en/bible-reading/reading-the-kjv/";

async function getVerseNumberGutterPoint(verse) {
  return verse.evaluate((element) => {
    const number = element.querySelector(".kjv-verse-number");
    const rect = number.getBoundingClientRect();
    return { x: rect.left + 1, y: rect.top + rect.height / 2 };
  });
}

async function getFirstVerseGlyphPoint(verseText) {
  return verseText.evaluate((element) => {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      for (let index = 0; index < node.nodeValue.length; index += 1) {
        if (/\s/.test(node.nodeValue[index])) continue;
        const range = document.createRange();
        range.setStart(node, index);
        range.setEnd(node, index + 1);
        const rect = range.getBoundingClientRect();
        if (rect.width && rect.height) {
          return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        }
      }
    }
    return null;
  });
}

async function cursorAt(page, point) {
  return page.evaluate(({ x, y }) => {
    const target = document.elementFromPoint(x, y);
    return target ? getComputedStyle(target).cursor : null;
  }, point);
}

test.describe("KJVAMA Bible Reader", () => {
  test("Bible search input accepts English letters and removes Korean characters", async ({ page }) => {
    await page.goto("/en/bible-reading/search-the-king-james-bible/");
    const input = page.locator("#kjv-search-input");
    await expect(input).toHaveAttribute("lang", "en");
    await expect(input).toHaveAttribute("inputmode", "latin");
    const hint = page.locator("#kjv-search-hint");
    await expect(hint).toBeHidden();

    await input.fill("John 요한 10 shepherd");
    await expect(input).toHaveValue("John shepherd");
    await expect(hint).toBeVisible();

    await input.fill("grace 은혜 and peace");
    await expect(input).toHaveValue("grace and peace");
    await expect(hint).toBeVisible();

    // A fresh English-only input hides the warning.
    await input.fill("Jesus");
    await expect(hint).toBeHidden();

    // Reject Korean input immediately, including after English text
    // has already been entered. The warning must still appear.
    await input.fill("Jesus");
    await input.evaluate((element) => {
      element.dispatchEvent(new CompositionEvent("compositionstart", { bubbles: true }));
      element.value = "Jesus요한복음";
      element.dispatchEvent(new InputEvent("input", {
        bubbles: true,
        inputType: "insertCompositionText",
        data: "요한복음",
        isComposing: true
      }));
    });
    await expect(input).toHaveValue("Jesus");
    await expect(hint).toBeVisible();

    // A subsequent valid English input hides the warning again.
    await input.fill("Jesus Christ");
    await expect(input).toHaveValue("Jesus Christ");
    await expect(hint).toBeHidden();
  });

  test("loads the requested chapter and highlights the requested verse", async ({ page }) => {
    await page.goto(`${readingPath}?book=matthew&chapter=8&verse=13`);
    await expect(page.locator("#kjv-passage-heading")).toHaveText("Matthew ch.8");
    await expect(page.locator("#kjv-passage .kjv-verse")).not.toHaveCount(0);

    const selectedVerse = page.locator("#kjv-passage .kjv-verse-highlight");
    await expect(selectedVerse).toHaveCount(1);
    await expect(selectedVerse.locator(".kjv-verse-number")).toHaveText("13");
    await expect(page).toHaveURL(/book=matthew.*chapter=8.*verse=13/);
  });

  test("uses a text cursor on verse glyphs and a pointer on clickable number-column whitespace", async ({ page }) => {
    await page.goto(`${readingPath}?book=matthew&chapter=8&verse=13`);
    const verse14 = page.locator("#kjv-passage .kjv-verse").filter({
      has: page.locator(".kjv-verse-number", { hasText: /^14$/ })
    });
    await expect(verse14).toHaveCount(1);
    await verse14.scrollIntoViewIfNeeded();

    const glyphPoint = await getFirstVerseGlyphPoint(verse14.locator(".kjv-verse-text"));
    expect(glyphPoint).not.toBeNull();
    await page.mouse.move(glyphPoint.x, glyphPoint.y);
    expect(await cursorAt(page, glyphPoint)).toBe("text");

    const whitespacePoint = await getVerseNumberGutterPoint(verse14);
    await page.mouse.move(whitespacePoint.x, whitespacePoint.y);
    expect(await cursorAt(page, whitespacePoint)).toBe("pointer");
  });

  test("restores the pointer cursor after a selected verse becomes unselected", async ({ page }) => {
    await page.goto(`${readingPath}?book=matthew&chapter=8&verse=13`);
    const verse13 = page.locator("#kjv-passage .kjv-verse").filter({
      has: page.locator(".kjv-verse-number", { hasText: /^13$/ })
    });
    const verse14 = page.locator("#kjv-passage .kjv-verse").filter({
      has: page.locator(".kjv-verse-number", { hasText: /^14$/ })
    });
    await expect(verse13).toHaveClass(/kjv-verse-highlight/);
    await verse13.scrollIntoViewIfNeeded();
    await verse14.scrollIntoViewIfNeeded();

    const oldSelectionPoint = await getVerseNumberGutterPoint(verse13);
    await page.mouse.move(oldSelectionPoint.x, oldSelectionPoint.y);
    expect(await cursorAt(page, oldSelectionPoint)).toBe("default");

    const newSelectionPoint = await getVerseNumberGutterPoint(verse14);
    await page.mouse.click(newSelectionPoint.x, newSelectionPoint.y);
    await expect(verse14).toHaveClass(/kjv-verse-highlight/);
    await expect(verse13).not.toHaveClass(/kjv-verse-highlight/);

    await page.mouse.move(oldSelectionPoint.x, oldSelectionPoint.y);
    expect(await cursorAt(page, oldSelectionPoint)).toBe("pointer");
  });

  test("selects a verse from number-column whitespace without reloading the page", async ({ page }) => {
    await page.goto(`${readingPath}?book=matthew&chapter=8&verse=13`);
    const verse14 = page.locator("#kjv-passage .kjv-verse").filter({
      has: page.locator(".kjv-verse-number", { hasText: /^14$/ })
    });
    await expect(verse14).toHaveCount(1);
    await verse14.scrollIntoViewIfNeeded();

    const navigationStart = await page.evaluate(
      () => performance.getEntriesByType("navigation")[0]?.startTime
    );
    const whitespacePoint = await getVerseNumberGutterPoint(verse14);
    await page.mouse.click(whitespacePoint.x, whitespacePoint.y);

    await expect(page).toHaveURL(/verse=14/);
    await expect(verse14).toHaveClass(/kjv-verse-highlight/);
    const navigationEnd = await page.evaluate(
      () => performance.getEntriesByType("navigation")[0]?.startTime
    );
    expect(navigationEnd).toBe(navigationStart);
  });

  test("keeps verse text position and line metrics stable when selection changes", async ({ page }) => {
    await page.goto(`${readingPath}?book=matthew&chapter=8&verse=13`);
    const verse13 = page.locator("#kjv-passage .kjv-verse").filter({
      has: page.locator(".kjv-verse-number", { hasText: /^13$/ })
    });
    const verse14 = page.locator("#kjv-passage .kjv-verse").filter({
      has: page.locator(".kjv-verse-number", { hasText: /^14$/ })
    });
    await expect(verse13).toHaveClass(/kjv-verse-highlight/);
    await verse14.scrollIntoViewIfNeeded();

    const measure = (element) => {
      const rect = element.getBoundingClientRect();
      const text = element.querySelector(".kjv-verse-text").getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        textLeft: text.left,
        rowHeight: rect.height,
        lineHeight: style.lineHeight,
        gridTemplateColumns: style.gridTemplateColumns
      };
    };
    const before = await verse14.evaluate(measure);

    const whitespacePoint = await getVerseNumberGutterPoint(verse14);
    await page.mouse.click(whitespacePoint.x, whitespacePoint.y);
    await expect(verse14).toHaveClass(/kjv-verse-highlight/);

    const after = await verse14.evaluate(measure);
    expect(after.textLeft).toBeCloseTo(before.textLeft, 0);
    expect(after.rowHeight).toBeCloseTo(before.rowHeight, 0);
    expect(after.lineHeight).toBe(before.lineHeight);
    expect(after.gridTemplateColumns).toBe(before.gridTemplateColumns);
  });
});


test.describe("KJVAMA Bible Reading History Builder", () => {
  const historyPath = "/en/bible-reading/bible-reading-history-builder/";

  test("populates all Bible books and filters them by testament", async ({ page }) => {
    await page.goto(historyPath);
    const testament = page.locator("#kjv-tool-search-testament");
    const book = page.locator("#kjv-tool-search-book");
    const search = page.locator("#kjv-tool-search-button");

    await expect(book.locator("option")).toHaveCount(67);
    await expect(book.locator("option").nth(1)).toHaveText("Genesis");

    await testament.selectOption("ot");
    await expect(book.locator("option")).toHaveCount(40);
    await expect(book.locator("option").nth(1)).toHaveText("Genesis");
    await expect(book.locator("option").last()).toHaveText("Malachi");

    await testament.selectOption("nt");
    await expect(book.locator("option")).toHaveCount(28);
    await expect(book.locator("option").nth(1)).toHaveText("Matthew");
    await expect(book.locator("option").last()).toHaveText("Revelation");

    await testament.selectOption("all");
    await expect(book.locator("option")).toHaveCount(67);
    await book.selectOption("40");
    await search.click();
    await expect(page.locator("#kjv-tool-chapter-heading")).toHaveText("Matthew ch.1");
  });

  test("History Builder Search button has a pointer cursor and responds to click", async ({ page }) => {
    await page.goto(historyPath);
    const button = page.locator("#kjv-tool-search-button");
    await expect(button).toBeVisible();
    await expect(button).toHaveCSS("cursor", "pointer");
    await page.locator("#kjv-tool-search-book").selectOption("1");
    await button.click();
    await expect(page.locator("#kjv-tool-chapter-heading")).toHaveText("Genesis ch.1");
  });

  test("Reader queues a chapter and opens that chapter in History Builder", async ({ page, context }) => {
    await page.goto(`${readingPath}?book=genesis&chapter=1&verse=1`);
    await expect(page.locator("#kjv-passage-heading")).toHaveText("Genesis ch.1");
    await page.locator("#kjv-history-builder-add").click();

    const queuedChapter = page.locator("#kjv-history-builder-list button");
    await expect(queuedChapter).toHaveCount(1);
    await expect(queuedChapter).toContainText("Genesis 1");

    const popupPromise = context.waitForEvent("page");
    await queuedChapter.click();
    const builder = await popupPromise;
    await builder.waitForLoadState("domcontentloaded");
    await expect(builder).toHaveURL(/bible-reading-history-builder\/\?book=genesis&chapter=1&verse=1/);
    await expect(builder.locator("#kjv-tool-chapter-heading")).toHaveText("Genesis ch.1");
  });


  test("Markdown Viewer aligns Closing notes marker and text with verse columns", async ({ page }) => {
    await page.goto("/en/bible-reading/markdown-viewer/");
    const markdown = [
      "# Malachi 4",
      "",
      "4. Remember ye the law of Moses my servant, which I commanded unto him in Horeb for all Israel, with the statutes and judgments.",
      "¶ 5. Behold, I will send you Elijah the prophet before the coming of the great and dreadful day of the LORD:",
      "6. And he shall turn the heart of the fathers to the children, and the heart of the children to their fathers, lest I come and smite the earth with a curse.",
      "",
      "¶ THE END OF THE PROPHETS."
    ].join("\n");
    await page.locator("#kjv-viewer-file").setInputFiles({
      name: "malachi_chapter4_added_20261224_2100.md",
      mimeType: "text/markdown",
      buffer: Buffer.from(markdown, "utf8")
    });

    const closing = page.locator("#kjv-viewer-content .kjv-closing-notes");
    await expect(closing).toHaveCount(1);
    await expect(closing.locator(":scope > .kjv-pilcrow")).toHaveText("¶");
    await expect(closing.locator(":scope > .kjv-closing-notes-text")).toHaveText("THE END OF THE PROPHETS.");

    const alignment = await page.locator("#kjv-viewer-content").evaluate((content) => {
      const verse = [...content.querySelectorAll(".kjv-verse")].find((item) =>
        item.querySelector(".kjv-verse-number")?.textContent === "6"
      );
      const closing = content.querySelector(".kjv-closing-notes");
      const number = verse.querySelector(".kjv-verse-number").getBoundingClientRect();
      const verseText = verse.querySelector(".kjv-verse-text").getBoundingClientRect();
      const markerElement = verse.querySelector(".kjv-pilcrow");
      const closingMarkerElement = closing.querySelector(".kjv-pilcrow");
      const closingText = closing.querySelector(".kjv-closing-notes-text");
      const marker = markerElement.getBoundingClientRect();
      const closingMarker = closingMarkerElement.getBoundingClientRect();
      const text = closingText.getBoundingClientRect();
      const verseMarkerStyle = getComputedStyle(markerElement);
      const closingMarkerStyle = getComputedStyle(closingMarkerElement);
      return {
        markerRightDelta: Math.abs(closingMarker.right - number.right),
        textLeftDelta: Math.abs(text.left - verseText.left),
        textWidth: text.width,
        markerFontFamilyMatches: closingMarkerStyle.fontFamily === verseMarkerStyle.fontFamily,
        markerFontSizeMatches: closingMarkerStyle.fontSize === verseMarkerStyle.fontSize,
        markerFontWeightMatches: closingMarkerStyle.fontWeight === verseMarkerStyle.fontWeight,
        markerLineHeightMatches: closingMarkerStyle.lineHeight === verseMarkerStyle.lineHeight
      };
    });
    expect(alignment.markerRightDelta).toBeLessThanOrEqual(1);
    expect(alignment.textLeftDelta).toBeLessThanOrEqual(1);
    expect(alignment.textWidth).toBeGreaterThan(300);
    expect(alignment.markerFontFamilyMatches).toBeTruthy();
    expect(alignment.markerFontSizeMatches).toBeTruthy();
    expect(alignment.markerFontWeightMatches).toBeTruthy();
    expect(alignment.markerLineHeightMatches).toBeTruthy();
  });

  test("History Builder downloads real Markdown that Markdown Viewer renders", async ({ page }) => {
    await page.goto(`${readingPath}?book=genesis&chapter=1&verse=1`);
    const readingMetrics = await page.locator("#kjv-passage .kjv-verse").first().evaluate((verse) => {
      const passage = document.querySelector("#kjv-passage");
      const paragraph = verse.closest(".kjv-paragraph");
      const text = verse.querySelector(".kjv-verse-text");
      const marker = verse.querySelector(".kjv-pilcrow");
      const passageStyle = getComputedStyle(passage);
      const verseStyle = getComputedStyle(verse);
      return {
        fontFamily: passageStyle.fontFamily,
        fontSize: passageStyle.fontSize,
        lineHeight: passageStyle.lineHeight,
        wordSpacing: passageStyle.wordSpacing,
        paragraphMarginBottom: getComputedStyle(paragraph).marginBottom,
        versePaddingTop: verseStyle.paddingTop,
        versePaddingBottom: verseStyle.paddingBottom,
        gridTemplateColumns: verseStyle.gridTemplateColumns,
        columnGap: verseStyle.columnGap,
        verseTextFontFamily: getComputedStyle(text).fontFamily,
        markerFontFamily: getComputedStyle(marker).fontFamily
      };
    });

    await page.goto("/en/bible-reading/bible-reading-history-builder/?book=genesis&chapter=1&verse=1");
    await expect(page.locator("#kjv-tool-chapter-heading")).toHaveText("Genesis ch.1");
    await page.locator("#kjv-tool-add-full").click();

    const downloadPromise = page.waitForEvent("download");
    await page.locator("#kjv-tool-download").click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/^genesis_chapter1_added_\d{8}_\d{4}\.md$/);
    const filePath = await download.path();
    const markdown = await fs.readFile(filePath, "utf8");

    expect(markdown.startsWith("# Genesis 1\n\n1. ")).toBeTruthy();
    expect(markdown.slice(0, 40)).not.toContain("\\n");
    expect(markdown.match(/^(?:¶ )?\d+\. /gm)).toHaveLength(31);

    await page.goto("/en/bible-reading/markdown-viewer/");
    await page.locator("#kjv-viewer-file").setInputFiles({
      name: download.suggestedFilename(),
      mimeType: "text/markdown",
      buffer: Buffer.from(markdown, "utf8")
    });
    await expect(page.locator("#kjv-viewer-content h1")).toHaveText("Genesis 1");
    await expect(page.locator("#kjv-viewer-content .kjv-verse")).toHaveCount(31);
    await expect(page.locator("#kjv-viewer-content .kjv-verse").first()).toContainText("In the beginning");
    const viewerDownloadPromise = page.waitForEvent("download");
    await page.locator("#kjv-viewer-download").click();
    const viewerDownload = await viewerDownloadPromise;
    expect(viewerDownload.suggestedFilename()).toMatch(/^genesis_chapter1_downloaded_\d{8}_\d{4}\.md$/);
    const viewerMetrics = await page.locator("#kjv-viewer-content .kjv-verse").first().evaluate((verse) => {
      const passage = document.querySelector("#kjv-viewer-content");
      const paragraph = verse.closest(".kjv-paragraph");
      const text = verse.querySelector(".kjv-verse-text");
      const marker = verse.querySelector(".kjv-pilcrow");
      const passageStyle = getComputedStyle(passage);
      const verseStyle = getComputedStyle(verse);
      return {
        fontFamily: passageStyle.fontFamily,
        fontSize: passageStyle.fontSize,
        lineHeight: passageStyle.lineHeight,
        wordSpacing: passageStyle.wordSpacing,
        paragraphMarginBottom: getComputedStyle(paragraph).marginBottom,
        versePaddingTop: verseStyle.paddingTop,
        versePaddingBottom: verseStyle.paddingBottom,
        gridTemplateColumns: verseStyle.gridTemplateColumns,
        columnGap: verseStyle.columnGap,
        verseTextFontFamily: getComputedStyle(text).fontFamily,
        markerFontFamily: getComputedStyle(marker).fontFamily
      };
    });
    expect(viewerMetrics).toMatchObject({
      fontFamily: readingMetrics.fontFamily,
      fontSize: readingMetrics.fontSize,
      lineHeight: readingMetrics.lineHeight,
      wordSpacing: readingMetrics.wordSpacing,
      paragraphMarginBottom: readingMetrics.paragraphMarginBottom,
      versePaddingTop: readingMetrics.versePaddingTop,
      versePaddingBottom: readingMetrics.versePaddingBottom,
      columnGap: readingMetrics.columnGap,
      verseTextFontFamily: readingMetrics.verseTextFontFamily,
      markerFontFamily: readingMetrics.markerFontFamily
    });
    const viewerGridColumns = viewerMetrics.gridTemplateColumns.split(" ").map(parseFloat);
    const readingGridColumns = readingMetrics.gridTemplateColumns.split(" ").map(parseFloat);
    expect(viewerGridColumns[0]).toBeCloseTo(readingGridColumns[0], 0);
    expect(viewerGridColumns[1]).toBeCloseTo(readingGridColumns[1], 0);
    const viewerSpacing = await page.locator("#kjv-markdown-viewer").evaluate((element) => {
      const style = getComputedStyle(element);
      const content = getComputedStyle(element.querySelector(".kjv-viewer-content"));
      return {
        top: parseFloat(style.paddingTop),
        left: parseFloat(style.paddingLeft),
        bottom: parseFloat(style.paddingBottom) + parseFloat(content.paddingBottom)
      };
    });
    expect(viewerSpacing.top).toBeGreaterThan(0);
    expect(viewerSpacing.left).toBeGreaterThan(0);
    expect(viewerSpacing.bottom).toBeGreaterThan(0);
    const paragraphStart = page.locator("#kjv-viewer-content .kjv-verse").filter({
      has: page.locator(".kjv-pilcrow", { hasText: "¶" })
    }).first();
    await expect(paragraphStart.locator(".kjv-verse-number")).toHaveText("6");
    await expect(paragraphStart.locator(".kjv-pilcrow")).toHaveText("¶");
    const markerLayout = await paragraphStart.evaluate((verse) => {
      const number = verse.querySelector(".kjv-verse-number").getBoundingClientRect();
      const marker = verse.querySelector(".kjv-pilcrow").getBoundingClientRect();
      const text = verse.querySelector(".kjv-verse-text").getBoundingClientRect();
      return { numberRight: number.right, markerLeft: marker.left, markerRight: marker.right, textLeft: text.left };
    });
    expect(markerLayout.markerLeft).toBeGreaterThanOrEqual(markerLayout.numberRight);
    expect(markerLayout.textLeft).toBeGreaterThanOrEqual(markerLayout.markerRight);

    const viewerFontSize = page.locator("#kjv-viewer-content");
    const initialFontSize = await viewerFontSize.evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    await page.locator("#kjv-viewer-font-up").click();
    const largerFontSize = await viewerFontSize.evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    expect(largerFontSize).toBeGreaterThan(initialFontSize);
    await page.locator("#kjv-viewer-font-down").click();
    const restoredFontSize = await viewerFontSize.evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    expect(restoredFontSize).toBeCloseTo(initialFontSize, 1);

    await page.emulateMedia({ media: "print" });
    await expect(page.locator(".kjv-viewer-toolbar")).toBeHidden();
    await expect(page.locator("#kjv-viewer-status")).toBeHidden();
    const pageChromeHidden = await page.locator(".md-content__inner > :not(#kjv-markdown-viewer)").evaluateAll((elements) =>
      elements.every((element) => getComputedStyle(element).display === "none")
    );
    expect(pageChromeHidden).toBeTruthy();
    const printStyles = await page.locator("#kjv-viewer-content h1").evaluate((heading) => ({
      color: getComputedStyle(heading).color,
      fontSize: getComputedStyle(document.querySelector("#kjv-viewer-content")).fontSize,
      background: getComputedStyle(document.querySelector("#kjv-markdown-viewer")).backgroundColor
    }));
    expect(printStyles.color).toBe("rgb(0, 0, 0)");
    expect(printStyles.fontSize).toBe("14px");
    expect(printStyles.background).toBe("rgb(255, 255, 255)");
  });

});

test.describe("KJVAMA bilingual language navigation", () => {
  test("header language links always navigate to the selected language home page", async ({ page }) => {
    await page.goto("/en/bible-reading/reading-the-kjv/");
    const header = page.locator(".site-language-switch");
    await expect(header).toBeVisible();
    await expect(header.getByRole("link", { name: "English" })).toHaveAttribute("href", "/en/");
    await expect(header.getByRole("link", { name: "Korean" })).toHaveAttribute("href", "/ko/");
    await header.getByRole("link", { name: "Korean" }).click();
    await expect(page).toHaveURL(/\\/ko\\/$/);

    const koreanHeader = page.locator(".site-language-switch");
    await expect(koreanHeader.getByRole("link", { name: "English" })).toHaveAttribute("href", "/en/");
    await expect(koreanHeader.getByRole("link", { name: "Korean" })).toHaveAttribute("href", "/ko/");
    await koreanHeader.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL(/\\/en\\/$/);
  });

  test("document language links preserve the current document path in both directions", async ({ page }) => {
    const englishPath = "/en/bible-study/walk-is-not-simply-do/";
    const koreanPath = "/ko/bible-study/walk-is-not-simply-do/";

    await page.goto(englishPath);
    const englishSelector = page.locator('[aria-label="Language selection"]');
    await expect(englishSelector.getByText("English", { exact: true })).toBeVisible();
    await expect(englishSelector.getByRole("link", { name: "Korean" })).toHaveAttribute("href", koreanPath);
    await englishSelector.getByRole("link", { name: "Korean" }).click();
    await expect(page).toHaveURL(new RegExp(koreanPath.replace(/[.*+?^${}()|[\]\\]/g, "\\\\
});
") + "$"));

    const koreanSelector = page.locator('[aria-label="Language selection"]');
    await expect(koreanSelector.getByText("Korean", { exact: true })).toBeVisible();
    await expect(koreanSelector.getByRole("link", { name: "English" })).toHaveAttribute("href", englishPath);
    await koreanSelector.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL(new RegExp(englishPath.replace(/[.*+?^${}()|[\]\\]/g, "\\\\
});
") + "$"));
  });
});

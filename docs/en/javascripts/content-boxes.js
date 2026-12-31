(() => {
  "use strict";

  // A pinned Scripture Block is always expanded. Capture the summary activation
  // before the browser's native <details> toggle behavior runs.
  document.addEventListener("click", (event) => {
    if (event.target.closest(".scripture-block__reader-link")) return;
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


  // Automatically add a Bible Reader shortcut to Scripture reference summaries.
  const bibleBooks = {
    "genesis":"genesis","exodus":"exodus","leviticus":"leviticus","numbers":"numbers",
    "deuteronomy":"deuteronomy","joshua":"joshua","judges":"judges","ruth":"ruth",
    "1 samuel":"1-samuel","2 samuel":"2-samuel","1 kings":"1-kings","2 kings":"2-kings",
    "1 chronicles":"1-chronicles","2 chronicles":"2-chronicles","ezra":"ezra","nehemiah":"nehemiah",
    "esther":"esther","job":"job","psalm":"psalms","psalms":"psalms","proverbs":"proverbs",
    "ecclesiastes":"ecclesiastes","song of solomon":"song-of-solomon","song of songs":"song-of-solomon",
    "isaiah":"isaiah","jeremiah":"jeremiah","lamentations":"lamentations","ezekiel":"ezekiel",
    "daniel":"daniel","hosea":"hosea","joel":"joel","amos":"amos","obadiah":"obadiah",
    "jonah":"jonah","micah":"micah","nahum":"nahum","habakkuk":"habakkuk","zephaniah":"zephaniah",
    "haggai":"haggai","zechariah":"zechariah","malachi":"malachi","matthew":"matthew",
    "mark":"mark","luke":"luke","john":"john","acts":"acts","romans":"romans",
    "1 corinthians":"1-corinthians","2 corinthians":"2-corinthians","galatians":"galatians",
    "ephesians":"ephesians","philippians":"philippians","colossians":"colossians",
    "1 thessalonians":"1-thessalonians","2 thessalonians":"2-thessalonians",
    "1 timothy":"1-timothy","2 timothy":"2-timothy","titus":"titus","philemon":"philemon",
    "hebrews":"hebrews","james":"james","1 peter":"1-peter","2 peter":"2-peter",
    "1 john":"1-john","2 john":"2-john","3 john":"3-john","jude":"jude","revelation":"revelation"
  };
  const ordinalBooks = { "first":"1","1st":"1","second":"2","2nd":"2","third":"3","3rd":"3" };

  function parseScriptureReference(summaryText) {
    const text = summaryText.replace(/[–—]/g, "-").replace(/\s+/g, " ").trim();
    const match = text.match(/(?:^|\b)(?:Read\s+|KJV Scripture\s*[·:—-]\s*)?((?:(?:First|Second|Third|1st|2nd|3rd|[1-3])\s+)?[A-Za-z]+(?:\s+of\s+[A-Za-z]+)?(?:\s+[A-Za-z]+)?)\s+(\d+)(?::(\d+))?/i);
    if (!match) return null;
    let bookName = match[1].toLowerCase().replace(/\s+/g, " ").trim();
    bookName = bookName.replace(/^(first|1st|second|2nd|third|3rd)\s+/, (prefix, ordinal) => ordinalBooks[ordinal] + " ");
    const bookSlug = bibleBooks[bookName];
    if (!bookSlug) return null;
    const chapter = Number(match[2]);
    const verse = Math.max(1, Number(match[3]) || 1);
    if (!Number.isInteger(chapter) || chapter < 1) return null;
    return { bookSlug, chapter, verse };
  }

  function addBibleReaderLinks(scope = document) {
    const summaries = [];
    if (scope.matches && scope.matches("details > summary")) summaries.push(scope);
    if (scope.querySelectorAll) summaries.push(...scope.querySelectorAll("details > summary"));
    summaries.forEach((summary) => {
      if (summary.querySelector(".scripture-block__reader-link")) return;
      const text = summary.textContent || "";
      if (!/^\s*(?:Read\s+|KJV Scripture\s*[·:—-])/i.test(text)) return;
      const reference = parseScriptureReference(text);
      if (!reference) return;

      const link = document.createElement("a");
      link.className = "scripture-block__reader-link";
      link.href = (window.location.pathname.startsWith("/ko/") ? "/ko" : "/en") + "/bible-reading/reading-the-kjv/?book=" + encodeURIComponent(reference.bookSlug) +
        "&chapter=" + reference.chapter + "&verse=" + reference.verse;
      link.setAttribute("aria-label", "Open this passage in the Bible Reader.");
      link.setAttribute("title", "Open this passage in the Bible Reader.");
      link.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"></path><path d="M4 5.5v16M8 7h8M8 10h8"></path></svg>';
      summary.append(link);
    });
  }

  function initializeScriptureReaderLinks() {
    addBibleReaderLinks();
    const observer = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) addBibleReaderLinks(node);
      }));
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeScriptureReaderLinks, { once: true });
  } else {
    initializeScriptureReaderLinks();
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest(".scripture-block__reader-link");
    if (!link) return;
    event.preventDefault();
    event.stopPropagation();
    window.location.assign(link.href);
  }, true);

})();
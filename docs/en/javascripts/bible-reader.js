(() => {
  "use strict";

  // MkDocs Material keeps the page shell alive during instant navigation.
  // Initialize the reader whenever its page content is inserted.
  function initializeReaderPage() {
  const DATA_ROOT = "/en/data/bible-json/";
  const books = [
    "genesis","exodus","leviticus","numbers","deuteronomy","joshua","judges","ruth",
    "1-samuel","2-samuel","1-kings","2-kings","1-chronicles","2-chronicles","ezra","nehemiah","esther",
    "job","psalms","proverbs","ecclesiastes","song-of-solomon","isaiah","jeremiah","lamentations","ezekiel","daniel",
    "hosea","joel","amos","obadiah","jonah","micah","nahum","habakkuk","zephaniah","haggai","zechariah","malachi",
    "matthew","mark","luke","john","acts","romans","1-corinthians","2-corinthians","galatians","ephesians",
    "philippians","colossians","1-thessalonians","2-thessalonians","1-timothy","2-timothy","titus","philemon",
    "hebrews","james","1-peter","2-peter","1-john","2-john","3-john","jude","revelation"
  ];

  const root = document.getElementById("kjv-reader");
  if (!root) return;

  const bookSelect = root.querySelector("#kjv-book");
  const chapterSelect = root.querySelector("#kjv-chapter");
  const bookGroups = root.querySelector("#kjv-book-groups");
  const passage = root.querySelector("#kjv-passage");
  const heading = root.querySelector("#kjv-passage-heading");
  const bottomHeading = root.querySelector("#kjv-passage-heading-bottom");
  const status = root.querySelector("#kjv-status");
  const previous = root.querySelector("#kjv-previous");
  const next = root.querySelector("#kjv-next");
  const topPrevious = root.querySelector("#kjv-previous-top");
  const topNext = root.querySelector("#kjv-next-top");
  const fontDown = root.querySelector("#kjv-font-down");
  const fontUp = root.querySelector("#kjv-font-up");
  const fontValue = root.querySelector("#kjv-font-value");
  const historyBuilderLauncher = root.querySelector("#kjv-history-builder-launcher");
  const historyBuilderAdd = root.querySelector("#kjv-history-builder-add");
  const historyBuilderList = root.querySelector("#kjv-history-builder-list");
  const searchTestament = root.querySelector("#kjv-search-testament");
  const searchBook = root.querySelector("#kjv-search-book");
  const searchChapter = root.querySelector("#kjv-search-chapter");
  const searchInput = root.querySelector("#kjv-search-input");
  const searchButton = root.querySelector("#kjv-search-button");
  const searchStatus = root.querySelector("#kjv-search-status");
  const searchResults = root.querySelector("#kjv-search-results");
  const searchHint = root.querySelector("#kjv-search-hint");
  const keepEnglishSearchCharacters = (value) => value.replace(/[^A-Za-z\s]/g, "").replace(/\s+/g, " ");
  if (searchInput) {
    searchInput.lang = "en";
    searchInput.setAttribute("inputmode", "latin");
    searchInput.setAttribute("autocapitalize", "none");
    searchInput.setAttribute("spellcheck", "false");

    const filterSearchInput = (event) => {
      const original = searchInput.value;
      const cleaned = keepEnglishSearchCharacters(original);
      const hadRejectedCharacters = original !== cleaned;
      if (hadRejectedCharacters) searchInput.value = cleaned;

      // Show a keyboard-language hint for Korean input and a character-rule
      // hint for numbers or symbols. Korean takes priority if both are present.
      if (searchHint) {
        if (hadRejectedCharacters) {
          searchHint.textContent = /[\uAC00-\uD7A3\u1100-\u11FF\u3130-\u318F]/.test(original)
            ? "Switch your keyboard to ENG before typing."
            : "Letters only. Numbers and symbols are ignored.";
          searchHint.hidden = false;
        } else if (!event.isComposing && /[A-Za-z]/.test(cleaned)) {
          searchHint.hidden = true;
        }
      }
    };

    // Filter every input event, including IME composition updates, so
    // non-English characters never remain visible in the search field.
    searchInput.addEventListener("input", filterSearchInput);
  }
  const cache = new Map();
  let groups = [];
  let currentBook = null;
  let currentChapter = 1;
  let currentTargetVerse = 1;
  let fontSize = 1.45;
  let searchRequest = 0;
  const historyBuilderEntries = [];
  const historyBuilderWindowName = "KJVAMABibleReadingHistoryBuilder";

  const fileName = (number) => String(number).padStart(2, "0") + "-" + books[number - 1] + ".json";

  function setStatus(message, isError = false) {
    status.textContent = message;
    status.hidden = !message;
    status.classList.toggle("is-error", isError);
  }

  async function loadJson(url) {
    const response = await fetch(url, { cache: "force-cache" });
    if (!response.ok) throw new Error("Unable to load " + url + " (" + response.status + ")");
    return response.json();
  }

  async function loadBook(number) {
    if (!cache.has(number)) {
      const data = await loadJson(DATA_ROOT + fileName(number));
      if (!Array.isArray(data.chapters)) throw new Error("The Bible data file has an unexpected structure.");
      cache.set(number, data);
    }
    return cache.get(number);
  }

  function getSearchBookNumbers() {
    if (searchBook.value !== "all") return [Number(searchBook.value)];
    if (searchTestament.value === "ot") return Array.from({ length: 39 }, (_, index) => index + 1);
    if (searchTestament.value === "nt") return Array.from({ length: 27 }, (_, index) => index + 40);
    return Array.from({ length: 66 }, (_, index) => index + 1);
  }

  function populateSearchBooks() {
    const previousValue = searchBook.value || "all";
    const testament = searchTestament.value;
    const first = testament === "nt" ? 40 : 1;
    const last = testament === "ot" ? 39 : testament === "nt" ? 66 : 66;
    searchBook.replaceChildren();
    const allOption = document.createElement("option");
    allOption.value = "all";
    allOption.textContent = testament === "ot" ? "All Old Testament Books" : testament === "nt" ? "All New Testament Books" : "All Books";
    searchBook.append(allOption);
    for (let number = first; number <= last; number += 1) {
      const option = document.createElement("option");
      option.value = String(number);
      option.textContent = books[number - 1].replace(/(^|-)\w/g, (part) => part.toUpperCase()).replace(/-/g, " ");
      searchBook.append(option);
    }
    searchBook.value = [...searchBook.options].some((option) => option.value === previousValue) ? previousValue : "all";
  }

  async function populateSearchChapters() {
    if (!searchChapter) return;
    const selectedBook = searchBook.value;
    searchChapter.replaceChildren();
    if (selectedBook === "all") {
      searchChapter.add(new Option("Chapter 1", "1"));
      return;
    }
    const book = await loadBook(Number(selectedBook));
    book.chapters.forEach((chapter) => searchChapter.add(new Option("Chapter " + chapter.chapterNo, String(chapter.chapterNo))));
  }

  async function loadSearchCorpus(requestId, bookNumbers) {
    const corpus = [];
    const batchSize = 8;
    for (let start = 0; start < bookNumbers.length; start += batchSize) {
      if (requestId !== searchRequest) return null;
      const batchNumbers = bookNumbers.slice(start, start + batchSize);
      const batch = await Promise.all(batchNumbers.map(loadBook));
      corpus.push(...batch);
      searchStatus.textContent = `Loading Bible text for search… ${Math.min(start + batch.length, bookNumbers.length)} of ${bookNumbers.length} selected books`;
    }
    return corpus;
  }

  let searchMatches = [];
  let submittedSearchCriteria = null;
  let searchPage = 1;
  let searchPageSize = 25;
  const searchPageSizes = [25, 50, 100];

  function renderSearchResults(query) {
    searchResults.replaceChildren();
    const total = searchMatches.length;
    searchResults.classList.toggle("has-results", total > 0);
    if (!total) {
      searchStatus.textContent = `No results found for “${query}”.`;
      return;
    }

    const pageCount = Math.ceil(total / searchPageSize);
    searchPage = Math.min(Math.max(searchPage, 1), pageCount);
    const firstResult = (searchPage - 1) * searchPageSize + 1;
    const lastResult = Math.min(searchPage * searchPageSize, total);
    if (submittedSearchCriteria) {
      const criteria = document.createElement("p");
      criteria.className = "kjv-search-criteria";
      criteria.textContent = `Search: “${submittedSearchCriteria.query}” · ${submittedSearchCriteria.testament} · ${submittedSearchCriteria.book} · ${submittedSearchCriteria.chapter}`;
      searchResults.append(criteria);
    }
    const summary = document.createElement("p");
    summary.className = "kjv-search-summary";
    summary.textContent = `${total.toLocaleString()} result${total === 1 ? "" : "s"} found. Showing ${firstResult.toLocaleString()}–${lastResult.toLocaleString()}.`;
    searchResults.append(summary);

    const resultList = document.createElement("div");
    resultList.className = "kjv-search-result-list";
    searchResults.append(resultList);

    searchMatches.slice(firstResult - 1, lastResult).forEach((match) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "kjv-search-result";
      const reference = document.createElement("strong");
      reference.textContent = `${match.bookName} ${match.chapterNo}:${match.verseNo}`;
      const excerpt = document.createElement("span");
      excerpt.textContent = match.textContent;
      button.append(reference, excerpt);
      button.addEventListener("click", async () => {
        root.classList.add("has-opened-search-result");
        bookSelect.value = String(match.bookNo);
        await showChapter(match.bookNo, match.chapterNo, match.verseNo);
        heading.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      resultList.append(button);
    });

    if (pageCount > 1 || total > 25) {
      const pagination = document.createElement("nav");
      pagination.className = "kjv-search-pagination";
      pagination.setAttribute("aria-label", "Search result pages");
      const pageControls = document.createElement("div");
      pageControls.className = "kjv-search-page-controls";

      const addPageButton = (label, page, options = {}) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = label;
        button.disabled = Boolean(options.disabled);
        if (options.current) {
          button.className = "is-current";
          button.setAttribute("aria-current", "page");
        }
        button.addEventListener("click", () => {
          searchPage = page;
          renderSearchResults(query);
        });
        pageControls.append(button);
      };

      addPageButton("«", 1, { disabled: searchPage === 1 });
      addPageButton("‹", searchPage - 1, { disabled: searchPage === 1 });

      const windowSize = 5;
      let firstPage = Math.max(1, searchPage - Math.floor(windowSize / 2));
      let lastPage = Math.min(pageCount, firstPage + windowSize - 1);
      firstPage = Math.max(1, lastPage - windowSize + 1);

      if (firstPage > 1) {
        addPageButton("1", 1);
        if (firstPage > 2) {
          const ellipsis = document.createElement("span");
          ellipsis.textContent = "…";
          ellipsis.className = "kjv-search-ellipsis";
          pageControls.append(ellipsis);
        }
      }
      for (let page = firstPage; page <= lastPage; page += 1) {
        addPageButton(String(page), page, { current: page === searchPage });
      }
      if (lastPage < pageCount) {
        if (lastPage < pageCount - 1) {
          const ellipsis = document.createElement("span");
          ellipsis.textContent = "…";
          ellipsis.className = "kjv-search-ellipsis";
          pageControls.append(ellipsis);
        }
        addPageButton(String(pageCount), pageCount);
      }

      addPageButton("›", searchPage + 1, { disabled: searchPage === pageCount });
      addPageButton("»", pageCount, { disabled: searchPage === pageCount });

      const pageSizeControl = document.createElement("label");
      pageSizeControl.className = "kjv-search-page-size";
      pageSizeControl.textContent = "Results per page";
      const pageSizeSelect = document.createElement("select");
      pageSizeSelect.setAttribute("aria-label", "Results per page");
      searchPageSizes.forEach((size) => {
        const option = document.createElement("option");
        option.value = String(size);
        option.textContent = String(size);
        pageSizeSelect.append(option);
      });
      pageSizeSelect.value = String(searchPageSize);
      pageSizeSelect.addEventListener("change", () => {
        searchPageSize = Number(pageSizeSelect.value);
        searchPage = 1;
        renderSearchResults(query);
      });
      pageSizeControl.append(pageSizeSelect);
      pagination.append(pageControls, pageSizeControl);
      searchResults.append(pagination);
    }
    searchStatus.textContent = submittedSearchCriteria
      ? `Search completed: “${submittedSearchCriteria.query}” · ${submittedSearchCriteria.testament} · ${submittedSearchCriteria.book} · ${submittedSearchCriteria.chapter}.`
      : `Search completed for “${query}”.`;
  }

  function clearSearchResults(message = "Search scope updated. Enter a word or phrase.") {
    searchRequest += 1;
    searchMatches = [];
    searchPage = 1;
    searchResults.replaceChildren();
    searchResults.classList.remove("has-results");
    searchStatus.textContent = message;
    searchButton.disabled = false;
  }

  // Re-entering the current Bible Reading sidebar item must reset the reader
  // without relying on a full page reload (Material navigation.instant).
  async function resetReaderEntry() {
    searchTestament.value = "all";
    populateSearchBooks();
    searchBook.value = "all";
    await populateSearchChapters();
    searchInput.value = "";
    searchMatches = [];
    submittedSearchCriteria = null;
    searchPage = 1;
    searchPageSize = 25;
    clearSearchResults("Search scope reset. Enter a word or phrase.");

    // Remove the previous book/chapter/verse selection from the address.
    const cleanUrl = new URL(window.location.href);
    cleanUrl.search = "";
    cleanUrl.hash = "";
    window.history.replaceState(
      { book: 1, chapter: 1, verse: 1 },
      "",
      cleanUrl.pathname
    );

    await showChapter(1, 1, 1, false);
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
  }

  async function searchBible() {
    const query = searchInput.value.trim().replace(/\s+/g, " ");
    const requestId = ++searchRequest;
    submittedSearchCriteria = {
      query,
      testament: searchTestament.options[searchTestament.selectedIndex]?.textContent || "All Testaments",
      book: searchBook.options[searchBook.selectedIndex]?.textContent || "All Books",
      chapter: searchChapter?.options[searchChapter.selectedIndex]?.textContent || "All Chapters"
    };
    searchMatches = [];
    searchPage = 1;
    searchResults.replaceChildren();
    searchResults.classList.remove("has-results");
    if (query.length < 2) {
      searchStatus.textContent = "Enter at least 2 characters to search.";
      searchButton.disabled = false;
      return;
    }
    searchButton.disabled = true;
    searchStatus.textContent = "Preparing the Bible text for search…";
    try {
      const selectedBooks = getSearchBookNumbers();
      const corpus = await loadSearchCorpus(requestId, selectedBooks);
      if (!corpus || requestId !== searchRequest) return;
      const normalizeSearchText = (value) =>
        value.toLocaleLowerCase().replace(/[^a-z]+/g, " ").trim().replace(/\s+/g, " ");
      const needle = normalizeSearchText(query);
      if (needle.length < 2) {
        searchStatus.textContent = "Enter at least 2 English letters to search.";
        return;
      }
      for (const book of corpus) {
        if (requestId !== searchRequest) return;
        for (const chapter of book.chapters) {
          if (searchChapter && searchChapter.value !== "1" && chapter.chapterNo !== Number(searchChapter.value)) continue;
          for (const verse of chapter.verses) {
            const searchableText = normalizeSearchText(verse.searchText || verse.textContent || "");
            if (searchableText.includes(needle)) {
              searchMatches.push({
                bookNo: book.bookNo, bookName: book.bookName,
                chapterNo: chapter.chapterNo, verseNo: verse.verseNo,
                textContent: verse.textContent
              });
            }
          }
        }
      }
      if (requestId === searchRequest) renderSearchResults(query);
    } catch (error) {
      if (requestId === searchRequest) searchStatus.textContent = "The Bible search could not be completed. " + error.message;
    } finally {
      if (requestId === searchRequest) searchButton.disabled = false;
    }
  }

  function populateChapters(book) {
    chapterSelect.replaceChildren();
    book.chapters.forEach((chapter) => {
      const option = document.createElement("option");
      option.value = String(chapter.chapterNo);
      option.textContent = "Chapter " + chapter.chapterNo;
      chapterSelect.append(option);
    });
    chapterSelect.value = String(currentChapter);
  }

  function createVerseBookmark(book, chapterNumber) {
    const bookmark = document.createElement("span");
    bookmark.className = "kjv-verse-bookmark";
    const bookLabel = document.createElement("span");
    bookLabel.className = "kjv-verse-bookmark-book";
    bookLabel.textContent = book.bookName;
    const chapterLabel = document.createElement("span");
    chapterLabel.className = "kjv-verse-bookmark-chapter";
    const chapterAbbreviation = document.createElement("span");
    chapterAbbreviation.className = "kjv-verse-bookmark-abbreviation";
    chapterAbbreviation.textContent = "ch.";
    const chapterNumberLabel = document.createElement("span");
    chapterNumberLabel.className = "kjv-verse-bookmark-number";
    chapterNumberLabel.textContent = String(chapterNumber);
    chapterLabel.append(chapterAbbreviation, " ", chapterNumberLabel);
    bookmark.append(bookLabel, chapterLabel);
    bookmark.setAttribute("aria-label", "Current location: " + book.bookName + ", chapter " + chapterNumber);
    return bookmark;
  }

  // Return true only when the pointer is over a visible, non-whitespace text glyph.
  function isPointOnVerseText(event, verseText) {
    if (!verseText) return false;

    // Treat each rendered text line as one continuous text area, from the
    // first visible character to the last. This includes spaces between words.
    const walker = document.createTreeWalker(verseText, NodeFilter.SHOW_TEXT);
    const lineRects = [];
    let node;

    while ((node = walker.nextNode())) {
      const value = node.nodeValue || "";
      const range = document.createRange();

      for (let index = 0; index < value.length; index += 1) {
        if (/\s/.test(value[index])) continue;

        range.setStart(node, index);
        range.setEnd(node, index + 1);

        for (const rect of range.getClientRects()) {
          if (rect.width <= 0 || rect.height <= 0) continue;

          let line = lineRects.find((item) =>
            Math.abs(item.top - rect.top) <= 2 &&
            Math.abs(item.bottom - rect.bottom) <= 2
          );

          if (!line) {
            line = { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
            lineRects.push(line);
          } else {
            line.left = Math.min(line.left, rect.left);
            line.right = Math.max(line.right, rect.right);
            line.top = Math.min(line.top, rect.top);
            line.bottom = Math.max(line.bottom, rect.bottom);
          }
        }
      }
    }

    return lineRects.some((line) =>
      event.clientX >= line.left &&
      event.clientX <= line.right &&
      event.clientY >= line.top &&
      event.clientY <= line.bottom
    );
  }

  // The selected binder panel is a visual state, never a verse-selection target.
  function isPointInsideSelectedPanel(event, verseLine) {
    if (!verseLine?.classList.contains("kjv-verse-highlight")) return false;
    const rect = verseLine.getBoundingClientRect();
    return event.clientX >= rect.left - 2 &&
      event.clientX <= rect.right + 2 &&
      event.clientY >= rect.top - 2 &&
      event.clientY <= rect.bottom + 2;
  }

  // Remove cursor overrides applied while this verse was selected.
  // Inline !important styles otherwise survive after the highlight is removed.
  function clearVerseCursorOverrides(verseLine) {
    if (!verseLine) return;
    verseLine.style.removeProperty("cursor");
    verseLine.querySelectorAll("*").forEach((element) => {
      element.style.removeProperty("cursor");
    });
  }

  // Update only the selected verse decoration. Keep the chapter DOM intact.
  function selectVerse(verseNumber, updateUrl = true) {
    if (!currentBook || !Number.isInteger(verseNumber) || verseNumber < 1) return;

    const verseLine = [...passage.querySelectorAll(".kjv-verse")].find(
      (line) => Number(line.querySelector(".kjv-verse-number")?.textContent) === verseNumber
    );
    if (!verseLine) return;

    if (verseNumber === currentTargetVerse) return;

    const previousSelection = passage.querySelector(".kjv-verse-highlight");
    if (previousSelection) {
      clearVerseCursorOverrides(previousSelection);
      previousSelection.classList.remove("kjv-verse-highlight");
      previousSelection.querySelector(".kjv-verse-bookmark")?.remove();
    }

    verseLine.classList.add("kjv-verse-highlight");
    verseLine.prepend(createVerseBookmark(currentBook, currentChapter));
    currentTargetVerse = verseNumber;

    if (updateUrl) updateReaderUrl(currentBook.bookNo, currentChapter, verseNumber);
  }

  // Render supplied words in square brackets as italic supplemental text in Scripture verses.
  // The brackets are a source-level distinction and are omitted from the reading display.
  // Closing notes are rendered separately and intentionally remain unchanged.
  function appendVerseTextWithBrackets(container, text) {
    const pattern = /\[([^\]]+)\]/g;
    let lastIndex = 0;
    let match;
    while ((match = pattern.exec(text)) !== null) {
      if (match.index > lastIndex) {
        container.append(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      const supplemental = document.createElement("span");
      supplemental.className = "kjv-supplemental-text";
      supplemental.textContent = match[1];
      container.append(supplemental);
      lastIndex = pattern.lastIndex;
    }
    if (lastIndex < text.length) {
      container.append(document.createTextNode(text.slice(lastIndex)));
    }
  }

  function renderChapter(book, chapterNumber, targetVerse = null, scrollToTarget = true) {
    const chapter = book.chapters.find((item) => item.chapterNo === chapterNumber);
    if (!chapter) throw new Error("The selected chapter could not be found.");

    passage.replaceChildren();
    let paragraph = null;

    chapter.verses.forEach((verse) => {
      if (!paragraph) {
        paragraph = document.createElement("p");
        paragraph.className = "kjv-paragraph";
        passage.append(paragraph);
      }

      const verseLine = document.createElement("span");
      verseLine.className = "kjv-verse";
      if (targetVerse === verse.verseNo) {
        verseLine.classList.add("kjv-verse-highlight");
        verseLine.append(createVerseBookmark(book, chapterNumber));
      }

      const number = document.createElement("span");
      number.className = "kjv-verse-number";
      number.textContent = String(verse.verseNo);
      number.setAttribute("aria-label", "Verse " + verse.verseNo);
      verseLine.append(number);

      const marker = document.createElement("span");
      marker.className = "kjv-pilcrow";
      if (verse.isItPilcrow) {
        marker.setAttribute("aria-label", "Paragraph marker");
        marker.textContent = "¶";
      } else {
        marker.setAttribute("aria-hidden", "true");
      }
      verseLine.append(marker);

      const verseText = document.createElement("span");
      verseText.className = "kjv-verse-text";
      appendVerseTextWithBrackets(verseText, verse.textContent);
      verseLine.append(verseText);
      paragraph.append(verseLine);
    });

    // Preserve the source closing note and place it directly after the final verse.
    if (chapterNumber === book.chapters.length && typeof book.closingNote === "string" && book.closingNote.trim()) {
      const note = document.createElement("p");
      note.className = "kjv-closing-note";

      const noteMatch = book.closingNote.match(/^\s*(¶)?\s*(.*)$/s);
      if (noteMatch && noteMatch[1]) {
        const marker = document.createElement("span");
        marker.className = "kjv-closing-note-marker";
        marker.textContent = "¶";
        marker.setAttribute("aria-label", "Paragraph marker");
        note.append(marker);
      } else {
        const spacer = document.createElement("span");
        spacer.setAttribute("aria-hidden", "true");
        note.append(spacer);
      }

      const noteText = document.createElement("span");
      noteText.className = "kjv-closing-note-text";
      noteText.textContent = noteMatch ? noteMatch[2] : book.closingNote;
      note.append(noteText);
      passage.append(note);
    }

    const renderChapterHeading = (element) => {
      element.replaceChildren(
        document.createTextNode(book.bookName + " "),
        Object.assign(document.createElement("span"), {
          className: "kjv-heading-abbreviation",
          textContent: "ch."
        }),
        document.createTextNode(String(chapterNumber))
      );
    };
    renderChapterHeading(heading);
    renderChapterHeading(bottomHeading);
    passage.style.setProperty("--kjv-reader-font-size", fontSize + "rem");
    fontValue.textContent = Math.round(fontSize * 100) + "%";
    bookSelect.value = String(book.bookNo);
    chapterSelect.value = String(chapterNumber);
    const atFirstChapter = book.bookNo === 1 && chapterNumber === 1;
    const atLastChapter = book.bookNo === 66 && chapterNumber === book.chapters.length;
    previous.disabled = atFirstChapter;
    next.disabled = atLastChapter;
    topPrevious.disabled = atFirstChapter;
    topNext.disabled = atLastChapter;
    currentBook = book;
    currentChapter = chapterNumber;
    currentTargetVerse = targetVerse;
    setStatus("");
    if (historyBuilderLauncher) historyBuilderLauncher.hidden = false;
    if (historyBuilderAdd) {
      historyBuilderAdd.disabled = false;
      historyBuilderAdd.textContent = "Add " + book.bookName + " Chapter " + chapterNumber + " to Bible Reading History Builder";
    }
    if (targetVerse !== null && scrollToTarget) {
      requestAnimationFrame(() => passage.querySelector(".kjv-verse-highlight")?.scrollIntoView({ behavior: "smooth", block: "center" }));
    }
  }

  function renderHistoryBuilderEntries() {
    if (!historyBuilderList) return;
    historyBuilderList.replaceChildren();
    historyBuilderEntries.forEach((entry, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "kjv-history-builder-item";
      button.textContent = "#" + (index + 1) + " " + entry.bookName + " " + entry.chapter;
      button.setAttribute("aria-label", "Open " + entry.bookName + " Chapter " + entry.chapter + " in Bible Reading History Builder");
      button.addEventListener("click", () => openHistoryBuilder(entry.bookNo, entry.chapter));
      historyBuilderList.append(button);
    });
  }

  function openHistoryBuilder(bookNumber, chapterNumber) {
    const builderUrl = new URL((window.location.pathname.startsWith("/ko/") ? "/ko" : "/en") + "/bible-reading/bible-reading-history-builder/", window.location.origin);
    builderUrl.searchParams.set("book", books[bookNumber - 1]);
    builderUrl.searchParams.set("chapter", String(chapterNumber));
    builderUrl.searchParams.set("verse", "1");

    // Reuse the named Builder browsing context, including when it was opened
    // from another Bible Reader tab. Only navigate when it is not on the Builder page.
    const builderWindow = window.open("", historyBuilderWindowName);
    if (!builderWindow) {
      const message = "The Bible Reading History Builder could not be opened. Please allow pop-ups for this site.";
      if (root.dataset.readerMode === "search") searchStatus.textContent = message;
      else setStatus(message, true);
      return;
    }

    try {
      const isBuilderPage =
        builderWindow.location.origin === window.location.origin &&
        (builderWindow.location.pathname.endsWith("/bible-reading/bible-reading-history-builder/") || builderWindow.location.pathname.endsWith("/bible-reading/bible-reading-history-builder"));
      if (isBuilderPage) {
        builderWindow.postMessage({
          type: "kjvama-history-builder-select-chapter",
          book: books[bookNumber - 1],
          chapter: chapterNumber
        }, window.location.origin);
      } else {
        builderWindow.location.href = builderUrl.href;
      }
    } catch {
      builderWindow.location.href = builderUrl.href;
    }
    builderWindow.focus();
  }

  function updateReaderUrl(bookNumber, chapterNumber, targetVerse = 1, replace = false) {
    const url = new URL(window.location.href);
    url.searchParams.set("book", books[bookNumber - 1]);
    url.searchParams.set("chapter", String(chapterNumber));
    if (targetVerse !== null) url.searchParams.set("verse", String(targetVerse));
    else url.searchParams.delete("verse");
    const method = replace ? "replaceState" : "pushState";
    window.history[method]({ book: bookNumber, chapter: chapterNumber, verse: targetVerse }, "", url);
  }

  async function showChapter(bookNumber, chapterNumber, targetVerse = 1, updateUrl = true) {
    if (updateUrl) updateReaderUrl(bookNumber, chapterNumber, targetVerse);
    setStatus("Loading Scripture…");
    passage.setAttribute("aria-busy", "true");
    try {
      const book = await loadBook(bookNumber);
      currentBook = book;
      currentChapter = chapterNumber;
      populateChapters(book);
      renderChapter(book, chapterNumber, targetVerse);
    } catch (error) {
      passage.replaceChildren();
      const message = "The Bible text could not be loaded. Please refresh the page and try again. " + error.message;
      if (root.dataset.readerMode === "search") {
        searchStatus.textContent = message;
      } else {
        setStatus(message, true);
      }
    } finally {
      passage.removeAttribute("aria-busy");
    }
  }


  function renderBookGroups() {
    if (!bookGroups) return;
    bookGroups.replaceChildren();
    groups
      .slice()
      .sort((a, b) => a.DisplayOrder - b.DisplayOrder)
      .forEach((group) => {
        const section = document.createElement("section");
        section.className = "kjv-book-group";
        const title = document.createElement("h3");
        title.textContent = group.EnglishName;
        section.append(title);
        const list = document.createElement("div");
        list.className = "kjv-book-list";
        group.Books.forEach((number) => {
          const link = document.createElement("a");
          link.className = "kjv-book-button";
          const bookSlug = books[number - 1];
          const destination = new URL((window.location.pathname.startsWith("/ko/") ? "/ko" : "/en") + "/bible-reading/reading-the-kjv/", window.location.origin);
          destination.searchParams.set("book", bookSlug);
          destination.searchParams.set("chapter", "1");
          destination.searchParams.set("verse", "1");
          link.href = destination.pathname + destination.search;
          link.textContent = bookSlug.replace(/(^|-)\w/g, (part) => part.toUpperCase()).replace(/-/g, " ");
          list.append(link);
        });
        section.append(list);
        bookGroups.append(section);
      });
  }


  async function initialize() {
    try {
      // The book-group renderer belongs only to the Browse page.
      // Reader and Search pages share this script but do not contain this element.
      if (bookGroups) {
        const groupData = await loadJson(DATA_ROOT + "bible-groups.json");
        groups = groupData.groups;
        renderBookGroups();
      }

      books.forEach((slug, index) => {
        const option = document.createElement("option");
        option.value = String(index + 1);
        option.textContent = slug.replace(/(^|-)\w/g, (part) => part.toUpperCase()).replace(/-/g, " ");
        bookSelect.append(option);
      });

      populateSearchBooks();
      await populateSearchChapters();
      searchTestament.addEventListener("change", () => {
        populateSearchBooks();
        populateSearchChapters();
        if (searchMatches.length) {
          searchStatus.textContent = "Search criteria changed. The previous results remain until you press Search.";
        }
      });
      searchBook.addEventListener("change", () => {
        populateSearchChapters();
        if (searchMatches.length) {
          searchStatus.textContent = "Search criteria changed. The previous results remain until you press Search.";
        }
        // Changing the search scope must not change the passage currently being read.
        // The reader navigates only after an explicit Search or result selection.
      });
      searchChapter?.addEventListener("change", () => {
        if (searchMatches.length) {
          searchStatus.textContent = "Search criteria changed. The previous results remain until you press Search.";
        }
      });
      // Unselected verse whitespace is clickable; the selected binder panel is inert.
      passage.addEventListener("pointermove", (event) => {
        const verseLine = event.target.closest(".kjv-verse");
        if (!verseLine || !passage.contains(verseLine)) return;

        // The bookmark tab is decorative and never a verse-selection target.
        if (event.target.closest(".kjv-verse-bookmark")) {
          verseLine.style.cursor = "default";
          return;
        }

        const verseText = verseLine.querySelector(".kjv-verse-text");
        const verseNumber = verseLine.querySelector(".kjv-verse-number");
        const onGlyph =
          isPointOnVerseText(event, verseNumber) ||
          isPointOnVerseText(event, verseText);

        const insideSelectedPanel = isPointInsideSelectedPanel(event, verseLine);

        // The selected verse has child elements with their own cursor styles.
        // Override the element currently under the pointer so text-line spaces
        // keep the text cursor inside the selected box as well.
        verseLine.style.cursor = insideSelectedPanel
          ? (onGlyph ? "text" : "default")
          : (onGlyph ? "text" : "pointer");

        if (insideSelectedPanel && event.target instanceof Element) {
          event.target.style.setProperty(
            "cursor",
            onGlyph ? "text" : "default",
            "important"
          );
        }
      });

      passage.addEventListener("click", (event) => {
        const verseLine = event.target.closest(".kjv-verse");
        if (!verseLine || !passage.contains(verseLine)) return;
        if (event.target.closest(".kjv-verse-bookmark")) return;
        if (isPointInsideSelectedPanel(event, verseLine)) return;
        if (!currentBook) return;

        const verseText = verseLine.querySelector(".kjv-verse-text");
        if (isPointOnVerseText(event, verseText)) return;

        const verseNumber = Number(verseLine.querySelector(".kjv-verse-number")?.textContent);
        if (!Number.isInteger(verseNumber) || verseNumber < 1 || verseNumber === currentTargetVerse) return;
        const selection = window.getSelection();
        if (selection && !selection.isCollapsed && selection.toString()) return;
        selectVerse(verseNumber);
      });

      searchButton.addEventListener("click", async () => {
        if (root.dataset.readerMode === "search") {
          await searchBible();
          return;
        }
        if (searchBook.value === "all") {
          searchBook.focus();
          return;
        }
        const selectedBook = Number(searchBook.value);
        const selectedChapter = Number(searchChapter?.value) || 1;
        bookSelect.value = String(selectedBook);
        await showChapter(selectedBook, selectedChapter, 1);
      });
      if (root.dataset.readerMode === "search") {
        searchInput.addEventListener("keydown", (event) => {
          if (event.key === "Enter") searchBible();
        });
      }
      if (historyBuilderAdd) {
        historyBuilderAdd.addEventListener("click", () => {
          if (!currentBook || !currentChapter) return;
          historyBuilderEntries.push({
            bookNo: currentBook.bookNo,
            bookName: currentBook.bookName,
            chapter: currentChapter
          });
          renderHistoryBuilderEntries();
        });
      }
      bookSelect.addEventListener("change", () => showChapter(Number(bookSelect.value), 1));
      chapterSelect.addEventListener("change", () => {
        if (currentBook) showChapter(currentBook.bookNo, Number(chapterSelect.value));
      });
      const navigateChapter = async (direction, navigationArea) => {
        if (!currentBook) return;

        let bookNumber = currentBook.bookNo;
        let chapterNumber = currentChapter;

        if (direction === "previous") {
          if (chapterNumber > 1) {
            chapterNumber -= 1;
          } else if (bookNumber > 1) {
            bookNumber -= 1;
            const priorBook = await loadBook(bookNumber);
            chapterNumber = priorBook.chapters.length;
          } else {
            return;
          }
        } else if (chapterNumber < currentBook.chapters.length) {
          chapterNumber += 1;
        } else if (bookNumber < 66) {
          bookNumber += 1;
          chapterNumber = 1;
        } else {
          return;
        }

        await showChapter(bookNumber, chapterNumber);
        requestAnimationFrame(() => {
          const isSearchPage = root.dataset.readerMode === "search";
          const anchor = isSearchPage
            ? (navigationArea === "top" ? heading : bottomHeading)
            : (navigationArea === "top"
              ? root.querySelector("#kjv-reader-controls")
              : root.querySelector(".kjv-chapter-navigation-bottom"));
          anchor?.scrollIntoView({
            behavior: "smooth",
            block: navigationArea === "top" ? "start" : "end"
          });
        });
      };

      topPrevious.addEventListener("click", () => navigateChapter("previous", "top"));
      topNext.addEventListener("click", () => navigateChapter("next", "top"));
      previous.addEventListener("click", () => navigateChapter("previous", "bottom"));
      next.addEventListener("click", () => navigateChapter("next", "bottom"));
      fontDown.addEventListener("click", () => {
        fontSize = Math.max(0.9, Math.round((fontSize - 0.1) * 10) / 10);
        if (currentBook) renderChapter(currentBook, currentChapter, currentTargetVerse);
      });
      fontUp.addEventListener("click", () => {
        fontSize = Math.min(1.7, Math.round((fontSize + 0.1) * 10) / 10);
        if (currentBook) renderChapter(currentBook, currentChapter, currentTargetVerse);
      });

      // Expose the current reader instance to the same-page sidebar handler.
      window.__kjvamaResetBibleReader = resetReaderEntry;

      const initialUrl = new URL(window.location.href);
      const requestedBookValue = (initialUrl.searchParams.get("book") || "genesis").toLowerCase();
      const requestedBookIndex = books.indexOf(requestedBookValue);
      const requestedBook = requestedBookIndex >= 0
        ? requestedBookIndex + 1
        : (Number(requestedBookValue) || 1);
      const requestedChapter = Number(initialUrl.searchParams.get("chapter")) || 1;
      const requestedVerse = Math.max(1, Number(initialUrl.searchParams.get("verse")) || 1);
      const initialBook = Math.min(66, Math.max(1, requestedBook));
      const initialChapter = Math.max(1, requestedChapter);

      const hasReaderPosition =
        initialUrl.searchParams.has("book") &&
        initialUrl.searchParams.has("chapter") &&
        initialUrl.searchParams.has("verse");
      bookSelect.value = String(initialBook);
      if (root.dataset.readerMode === "search" && !hasReaderPosition) {
        // The standalone Search page has no chapter selector and starts with all books.
        searchTestament.value = "all";
        populateSearchBooks();
        searchBook.value = "all";
      } else {
        searchTestament.value = initialBook >= 40 ? "nt" : "all";
        populateSearchBooks();
        searchBook.value = String(initialBook);
        await populateSearchChapters();
        if (searchChapter) searchChapter.value = String(initialChapter);
      }

      // The Search page stays search-only until a result is selected.
      // A complete reader position in the URL is still supported as a direct link.
      if (root.dataset.readerMode !== "search" || hasReaderPosition) {
        if (
          !hasReaderPosition &&
          root.dataset.readerMode !== "search"
        ) {
          updateReaderUrl(initialBook, initialChapter, requestedVerse, true);
        }
        if (root.dataset.readerMode === "search") {
          root.classList.add("has-opened-search-result");
        }
        await showChapter(initialBook, initialChapter, requestedVerse, false);
        if (requestedVerse <= 1) {
          requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
        }
      }

      window.addEventListener("popstate", async () => {
        const url = new URL(window.location.href);
        const hasPosition =
          url.searchParams.has("book") &&
          url.searchParams.has("chapter") &&
          url.searchParams.has("verse");

        if (root.dataset.readerMode === "search" && !hasPosition) {
          root.classList.remove("has-opened-search-result");
          passage.replaceChildren();
          heading.textContent = "";
          bottomHeading.textContent = "";
          if (historyBuilderLauncher) historyBuilderLauncher.hidden = true;
          currentBook = null;
          currentChapter = 1;
          currentTargetVerse = 1;
          return;
        }

        const bookValue = (url.searchParams.get("book") || "genesis").toLowerCase();
        const bookIndex = books.indexOf(bookValue);
        const requestedBook = bookIndex >= 0 ? bookIndex + 1 : (Number(bookValue) || 1);
        const bookNo = Math.min(66, Math.max(1, requestedBook));
        const chapterNo = Math.max(1, Number(url.searchParams.get("chapter")) || 1);
        const verseNo = Math.max(1, Number(url.searchParams.get("verse")) || 1);
        if (currentBook?.bookNo === bookNo && currentChapter === chapterNo) {
          selectVerse(verseNo, false);
          return;
        }
        if (root.dataset.readerMode === "search") {
          root.classList.add("has-opened-search-result");
        }
        await showChapter(bookNo, chapterNo, verseNo, false);
        if (verseNo <= 1) {
          requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
        }
      });
    } catch (error) {
      const message = "The Bible Reading data could not be initialized. " + error.message;
      if (root.dataset.readerMode === "search") {
        searchStatus.textContent = message;
      } else {
        setStatus(message, true);
      }
    }
  }

  initialize();
  }

  // Material's instant navigation may treat a click on the current page link
  // as a no-op. Intercept only that same-page Bible Reading link and reset the
  // existing reader instance; all other sidebar navigation remains untouched.
  if (!window.__kjvamaSidebarResetHandlerInstalled) {
    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : event.target.parentElement;
      const link = target?.closest("a[href]");
      if (!link) return;

      const targetUrl = new URL(link.href, window.location.href);
      const currentPath = window.location.pathname.replace(/index\.html$/, "");
      const targetPath = targetUrl.pathname.replace(/index\.html$/, "");
      const readerPath = new URL((window.location.pathname.startsWith("/ko/") ? "/ko" : "/en") + "/bible-reading/reading-the-kjv/", window.location.origin).pathname;

      if (currentPath !== readerPath || targetPath !== readerPath) return;

      event.preventDefault();
      event.stopPropagation();

      if (typeof window.__kjvamaResetBibleReader === "function") {
        window.__kjvamaResetBibleReader();
      } else {
        window.location.assign(readerPath);
      }
    }, true);

    window.__kjvamaSidebarResetHandlerInstalled = true;
  }

  if (typeof document$ !== "undefined" && document$ && typeof document$.subscribe === "function") {
    document$.subscribe(initializeReaderPage);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeReaderPage, { once: true });
  } else {
    initializeReaderPage();
  }
})();
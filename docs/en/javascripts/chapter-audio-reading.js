(() => {
  "use strict";
  function initializeChapterAudioPage() {
  const root = document.getElementById("kjv-chapter-audio");
  if (!root || root.dataset.initialized === "true") return;
  root.dataset.initialized = "true";

  const books = ["genesis","exodus","leviticus","numbers","deuteronomy","joshua","judges","ruth","1-samuel","2-samuel","1-kings","2-kings","1-chronicles","2-chronicles","ezra","nehemiah","esther","job","psalms","proverbs","ecclesiastes","song-of-solomon","isaiah","jeremiah","lamentations","ezekiel","daniel","hosea","joel","amos","obadiah","jonah","micah","nahum","habakkuk","zephaniah","haggai","zechariah","malachi","matthew","mark","luke","john","acts","romans","1-corinthians","2-corinthians","galatians","ephesians","philippians","colossians","1-thessalonians","2-thessalonians","1-timothy","2-timothy","titus","philemon","hebrews","james","1-peter","2-peter","1-john","2-john","3-john","jude","revelation"];
  const cache = new Map();
  const pendingLoads = new Map();
  const $ = (selector) => root.querySelector(selector);
  const bookSelect = $("#chapter-audio-book");
  const chapterSelect = $("#chapter-audio-chapter");
  const passage = $("#chapter-audio-passage");
  const heading = $("#chapter-audio-heading");
  const status = $("#chapter-audio-status");
  const player = $("#kjv-chapter-audio-player");
  const audio = $("#chapter-audio-element");
  const audioStatus = $("#chapter-audio-status-text");
  const bottomHeading = $("#chapter-audio-bottom-heading");
  const previous = $("#chapter-audio-previous");
  const next = $("#chapter-audio-next");
  const audioLibrary = $("#chapter-audio-library");
  let currentBook = null;
  let currentChapter = 1;
  let requestedBookNumber = null;
  let requestedChapterNumber = 1;
  let requestVersion = 0;

  const displayName = (slug) => slug.replace(/(^|-)([a-z0-9])/g, (_, dash, letter) => (dash ? " " : "") + letter.toUpperCase());
  const fileName = (number) => String(number).padStart(2, "0") + "-" + books[number - 1] + ".json";
  const audioUrl = (slug, chapter) => "/en/resources/audio/chapters/" + slug + "/" + String(chapter).padStart(2, "0") + ".mp3";

  async function loadBook(number) {
    if (cache.has(number)) return cache.get(number);
    if (!pendingLoads.has(number)) {
      const request = (async () => {
        const response = await fetch("/en/data/bible-json/" + fileName(number), { cache: "force-cache" });
        if (!response.ok) throw new Error("Unable to load the Bible data (" + response.status + ").");
        const data = await response.json();
        if (!Array.isArray(data.chapters)) throw new Error("The Bible data file has an unexpected format.");
        cache.set(number, data);
        return data;
      })();
      pendingLoads.set(number, request);
      request.finally(() => pendingLoads.delete(number)).catch(() => {});
    }
    return pendingLoads.get(number);
  }

  function appendVerseText(container, value) {
    const pattern = /\[([^\]]+)\]/g;
    let offset = 0;
    let match;
    while ((match = pattern.exec(value)) !== null) {
      if (match.index > offset) container.append(document.createTextNode(value.slice(offset, match.index)));
      const supplemental = document.createElement("span");
      supplemental.className = "kjv-supplemental-text";
      supplemental.textContent = match[1];
      container.append(supplemental);
      offset = pattern.lastIndex;
    }
    if (offset < value.length) container.append(document.createTextNode(value.slice(offset)));
  }

  function render(book, chapterNumber) {
    const chapter = book.chapters.find(item => item.chapterNo === chapterNumber);
    if (!chapter) throw new Error("Chapter " + chapterNumber + " is not available.");
    passage.replaceChildren();
    let paragraph = null;
    chapter.verses.forEach(verse => {
      if (!paragraph) {
        paragraph = document.createElement("p");
        paragraph.className = "kjv-paragraph";
        passage.append(paragraph);
      }

      const verseLine = document.createElement("span");
      verseLine.className = "kjv-verse";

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
      appendVerseText(verseText, verse.textContent);
      verseLine.append(verseText);
      paragraph.append(verseLine);
    });

    if (chapterNumber === book.chapters.length && book.closingNote) {
      const note = document.createElement("p");
      note.className = "chapter-audio-closing-note";
      const noteMatch = book.closingNote.match(/^\s*(¶)?\s*(.*)$/s);
      const marker = document.createElement("span");
      marker.className = "chapter-audio-closing-note-marker";
      if (noteMatch && noteMatch[1]) {
        marker.textContent = "¶";
        marker.setAttribute("aria-label", "Paragraph marker");
      } else {
        marker.setAttribute("aria-hidden", "true");
      }
      const noteText = document.createElement("span");
      noteText.className = "chapter-audio-closing-note-text";
      noteText.textContent = noteMatch ? noteMatch[2] : book.closingNote;
      note.append(marker, noteText);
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
    if (bottomHeading) renderChapterHeading(bottomHeading);
    bookSelect.value = String(book.bookNo);
    chapterSelect.replaceChildren();
    book.chapters.forEach(item => chapterSelect.add(new Option("Chapter " + item.chapterNo, String(item.chapterNo))));
    chapterSelect.value = String(chapterNumber);
    currentBook = book;
    currentChapter = chapterNumber;
    previous.disabled = book.bookNo === 1 && chapterNumber === 1;
    next.disabled = book.bookNo === 66 && chapterNumber === book.chapters.length;
    status.hidden = true;
    updateAudio(book, chapterNumber);
    updateLibrarySelection(book.bookNo, chapterNumber);
  }

  function updateLibrarySelection(bookNumber, chapterNumber) {
    if (!audioLibrary) return;
    audioLibrary.querySelectorAll("tbody tr[data-book-row]").forEach(row => {
      row.classList.toggle("is-selected-book", Number(row.dataset.bookRow) === bookNumber);
    });
    audioLibrary.querySelectorAll("a[data-book][data-chapter]").forEach(link => {
      const selected = Number(link.dataset.book) === bookNumber && Number(link.dataset.chapter) === chapterNumber;
      if (selected) {
        link.setAttribute("aria-current", "page");
        link.setAttribute("aria-disabled", "true");
        link.setAttribute("tabindex", "-1");
        link.setAttribute("title", "Currently selected chapter");
      } else {
        link.removeAttribute("aria-current");
        link.removeAttribute("aria-disabled");
        link.removeAttribute("tabindex");
        link.removeAttribute("title");
      }
    });
  }

  function updateAudio(book, chapterNumber) {
    const source = audioUrl(books[book.bookNo - 1], chapterNumber);
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    audio.src = source;
    audio.load();
    audioStatus.textContent = "Loading audio…";
    player.dataset.audioState = "loading";
  }

  audio.addEventListener("loadedmetadata", () => {
    audioStatus.textContent = currentBook ? currentBook.bookName + " ch." + currentChapter : "Audio ready";
    player.dataset.audioState = "ready";
  });
  audio.addEventListener("error", () => {
    audioStatus.textContent = "Audio recording is not available for this chapter yet.";
    player.dataset.audioState = "unavailable";
  });

  async function showChapter(bookNumber, chapterNumber, scroll = true, historyMode = "push") {
    const version = ++requestVersion;
    requestedBookNumber = bookNumber;
    requestedChapterNumber = chapterNumber;
    if (historyMode !== "none") {
      const url = new URL(window.location.href);
      url.searchParams.set("book", books[bookNumber - 1]);
      url.searchParams.set("chapter", String(chapterNumber));
      history[historyMode === "replace" ? "replaceState" : "pushState"]({ book: bookNumber, chapter: chapterNumber }, "", url);
    }
    status.hidden = false;
    status.textContent = "Loading Scripture…";
    try {
      const book = await loadBook(bookNumber);
      if (version !== requestVersion) return;
      const validChapter = Math.min(Math.max(1, chapterNumber), book.chapters.length);
      requestedBookNumber = bookNumber;
      requestedChapterNumber = validChapter;
      render(book, validChapter);
      if (scroll) window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      if (version !== requestVersion) return;
      status.hidden = false;
      status.textContent = "The chapter could not be loaded. " + error.message;
    }
  }

  async function moveChapter(direction) {
    const bookNumber = requestedBookNumber ?? currentBook?.bookNo;
    if (!bookNumber) return;
    const version = requestVersion;
    let targetBook = bookNumber;
    let targetChapter = requestedChapterNumber + direction;
    try {
      const book = await loadBook(targetBook);
      if (version !== requestVersion) return;
      if (targetChapter < 1 && targetBook > 1) {
        targetBook -= 1;
        const prior = await loadBook(targetBook);
        if (version !== requestVersion) return;
        targetChapter = prior.chapters.length;
      } else if (targetChapter > book.chapters.length && targetBook < 66) {
        targetBook += 1;
        targetChapter = 1;
      }
    } catch (error) {
      if (version !== requestVersion) return;
      status.hidden = false;
      status.textContent = "The chapter could not be loaded. " + error.message;
      return;
    }
    if (targetBook < 1 || targetBook > 66) return;
    await showChapter(targetBook, targetChapter);
  }

  books.forEach((slug, index) => bookSelect.add(new Option(displayName(slug), String(index + 1))));
  if (audioLibrary) {
    audioLibrary.querySelectorAll("tbody td").forEach(cell => {
      if (cell.querySelector(":scope > .chapter-audio-chapters")) return;
      const chapters = document.createElement("div");
      chapters.className = "chapter-audio-chapters";
      while (cell.firstChild) chapters.append(cell.firstChild);
      cell.append(chapters);
    });
    audioLibrary.querySelectorAll("a[data-book][data-chapter]").forEach(link => {
      link.addEventListener("click", event => {
        event.preventDefault();
        if (link.getAttribute("aria-disabled") === "true") return;
        showChapter(Number(link.dataset.book), Number(link.dataset.chapter), true);
      });
    });
  }
  bookSelect.addEventListener("change", () => showChapter(Number(bookSelect.value), 1));
  chapterSelect.addEventListener("change", () => {
    if (currentBook) showChapter(currentBook.bookNo, Number(chapterSelect.value), false);
  });
  previous.addEventListener("click", () => moveChapter(-1));
  next.addEventListener("click", () => moveChapter(1));
  window.addEventListener("popstate", () => {
    const url = new URL(window.location.href);
    const slug = (url.searchParams.get("book") || "genesis").toLowerCase();
    const index = books.indexOf(slug);
    showChapter(index < 0 ? 1 : index + 1, Number(url.searchParams.get("chapter")) || 1, false, "none");
  });

  const initialUrl = new URL(window.location.href);
  const initialSlug = (initialUrl.searchParams.get("book") || "genesis").toLowerCase();
  const initialIndex = books.indexOf(initialSlug);
  showChapter(initialIndex < 0 ? 1 : initialIndex + 1, Number(initialUrl.searchParams.get("chapter")) || 1, false, "replace");
  }

  if (typeof document$ !== "undefined" && document$ && typeof document$.subscribe === "function") {
    document$.subscribe(initializeChapterAudioPage);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeChapterAudioPage, { once: true });
  } else {
    initializeChapterAudioPage();
  }
})();
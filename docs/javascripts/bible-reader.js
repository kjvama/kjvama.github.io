(() => {
  "use strict";

  const DATA_ROOT = "/data/bible-json/";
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
  const status = root.querySelector("#kjv-status");
  const previous = root.querySelector("#kjv-previous");
  const next = root.querySelector("#kjv-next");
  const fontDown = root.querySelector("#kjv-font-down");
  const fontUp = root.querySelector("#kjv-font-up");
  const fontValue = root.querySelector("#kjv-font-value");
  const cache = new Map();
  let groups = [];
  let currentBook = null;
  let currentChapter = 1;
  let fontSize = 1.45;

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

  function renderChapter(book, chapterNumber) {
    const chapter = book.chapters.find((item) => item.chapterNo === chapterNumber);
    if (!chapter) throw new Error("The selected chapter could not be found.");

    passage.replaceChildren();
    let paragraph = null;

    chapter.verses.forEach((verse) => {
      if (!paragraph || verse.paragraphStart) {
        paragraph = document.createElement("p");
        paragraph.className = "kjv-paragraph";
        passage.append(paragraph);
      }

      const verseLine = document.createElement("span");
      verseLine.className = "kjv-verse";

      if (verse.isItPilcrow) {
        const marker = document.createElement("span");
        marker.className = "kjv-pilcrow";
        marker.setAttribute("aria-label", "Paragraph marker");
        marker.textContent = "¶";
        verseLine.append(marker);
      }

      const number = document.createElement("span");
      number.className = "kjv-verse-number";
      number.textContent = String(verse.verseNo);
      number.setAttribute("aria-label", "Verse " + verse.verseNo);
      verseLine.append(number);

      const verseText = document.createElement("span");
      verseText.className = "kjv-verse-text";
      verseText.textContent = verse.textContent;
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

    heading.textContent = book.bookName + " " + chapterNumber;
    passage.style.setProperty("--kjv-reader-font-size", fontSize + "rem");
    fontValue.textContent = Math.round(fontSize * 100) + "%";
    chapterSelect.value = String(chapterNumber);
    previous.disabled = book.bookNo === 1 && chapterNumber === 1;
    next.disabled = book.bookNo === 66 && chapterNumber === book.chapters.length;
    currentBook = book;
    currentChapter = chapterNumber;
    setStatus("");
  }

  async function showChapter(bookNumber, chapterNumber) {
    setStatus("Loading Scripture…");
    passage.setAttribute("aria-busy", "true");
    try {
      const book = await loadBook(bookNumber);
      currentBook = book;
      currentChapter = chapterNumber;
      populateChapters(book);
      renderChapter(book, chapterNumber);
    } catch (error) {
      passage.replaceChildren();
      setStatus("The Bible text could not be loaded. Please refresh the page and try again. " + error.message, true);
    } finally {
      passage.removeAttribute("aria-busy");
    }
  }

  function renderBookGroups() {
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
          const button = document.createElement("button");
          button.type = "button";
          button.className = "kjv-book-button";
          button.textContent = books[number - 1].replace(/(^|-)\w/g, (part) => part.toUpperCase()).replace(/-/g, " ");
          button.addEventListener("click", () => {
            bookSelect.value = String(number);
            showChapter(number, 1);
          });
          list.append(button);
        });
        section.append(list);
        bookGroups.append(section);
      });
  }

  async function initialize() {
    try {
      const groupData = await loadJson(DATA_ROOT + "bible-groups.json");
      groups = groupData.groups;
      renderBookGroups();

      books.forEach((slug, index) => {
        const option = document.createElement("option");
        option.value = String(index + 1);
        option.textContent = slug.replace(/(^|-)\w/g, (part) => part.toUpperCase()).replace(/-/g, " ");
        bookSelect.append(option);
      });

      bookSelect.addEventListener("change", () => showChapter(Number(bookSelect.value), 1));
      chapterSelect.addEventListener("change", () => {
        if (currentBook) showChapter(currentBook.bookNo, Number(chapterSelect.value));
      });
      previous.addEventListener("click", async () => {
        if (!currentBook) return;
        if (currentChapter > 1) showChapter(currentBook.bookNo, currentChapter - 1);
        else if (currentBook.bookNo > 1) {
          const priorBook = await loadBook(currentBook.bookNo - 1);
          showChapter(priorBook.bookNo, priorBook.chapters.length);
        }
      });
      next.addEventListener("click", () => {
        if (!currentBook) return;
        if (currentChapter < currentBook.chapters.length) showChapter(currentBook.bookNo, currentChapter + 1);
        else if (currentBook.bookNo < 66) showChapter(currentBook.bookNo + 1, 1);
      });
      fontDown.addEventListener("click", () => {
        fontSize = Math.max(0.9, Math.round((fontSize - 0.1) * 10) / 10);
        if (currentBook) renderChapter(currentBook, currentChapter);
      });
      fontUp.addEventListener("click", () => {
        fontSize = Math.min(1.7, Math.round((fontSize + 0.1) * 10) / 10);
        if (currentBook) renderChapter(currentBook, currentChapter);
      });

      bookSelect.value = "1";
      await showChapter(1, 1);
    } catch (error) {
      setStatus("The Bible Reading data could not be initialized. " + error.message, true);
    }
  }

  initialize();
})();
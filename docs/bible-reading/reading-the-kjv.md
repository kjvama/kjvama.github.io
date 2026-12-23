# Reading the King James Bible

Select a book and chapter to read the King James Version. The reader uses the original KJVAMA Bible JSON files and preserves their verse wording and paragraph markers.

<div id="kjv-reader" class="kjv-reader-shell">
  <section class="kjv-builder-filter" aria-label="Select a Bible chapter">
    <select id="kjv-search-testament" aria-label="Testament">
      <option value="all">Old &amp; New Testament</option>
      <option value="ot">Old Testament</option>
      <option value="nt">New Testament</option>
    </select>
    <div class="kjv-reader-book-field">
      <select id="kjv-search-book" aria-label="Book" aria-describedby="kjv-reader-book-hint"><option value="all">All Books</option></select>
      <p id="kjv-reader-book-hint" class="kjv-reader-book-hint">&#42; Select the book you want to read first.</p>
    </div>
    <select id="kjv-search-chapter" aria-label="Chapter"><option value="1">Chapter 1</option></select>
    <button id="kjv-search-button" type="button">Search</button>
  </section>
  <div class="kjv-reader-font-toolbar" aria-label="Reading text size">
    <button id="kjv-font-down" type="button" aria-label="Decrease text size">A−</button>
    <span id="kjv-font-value">145%</span>
    <button id="kjv-font-up" type="button" aria-label="Increase text size">A+</button>
  </div>
  <div class="kjv-reader-internal-controls" hidden>
    <select id="kjv-book" aria-label="Current Bible book"></select>
    <select id="kjv-chapter" aria-label="Current Bible chapter"></select>
    <input id="kjv-search-input" type="search">
    <p id="kjv-search-status" role="status" aria-live="polite"></p>
    <div id="kjv-search-results"></div>
  </div>

  <div class="kjv-chapter-navigation kjv-chapter-navigation-top" aria-label="Chapter navigation">
    <button id="kjv-previous-top" type="button" disabled>← Previous</button>
    <button id="kjv-next-top" type="button" disabled>Next →</button>
  </div>

  <div id="kjv-status" role="status" aria-live="polite">Loading Scripture…</div>
  <h2 id="kjv-passage-heading"></h2>
  <div id="kjv-passage" aria-live="polite"></div>
  <h2 id="kjv-passage-heading-bottom" class="kjv-passage-heading-bottom"></h2>
  <div class="kjv-chapter-navigation">
    <button id="kjv-previous" type="button" disabled>← Previous</button>
    <button id="kjv-next" type="button" disabled>Next →</button>
  </div>

  <section id="kjv-history-builder-launcher" class="kjv-history-builder-launcher" aria-label="Bible Reading History Builder" hidden>
    <button id="kjv-history-builder-add" class="kjv-history-builder-add" type="button" disabled>Add Bible Chapter to Bible Reading History Builder</button>
    <div id="kjv-history-builder-list" class="kjv-history-builder-list" aria-label="Added Bible chapters"></div>
  </section>

  <h2 id="kjv-browse-heading">Browse the Bible</h2>
  <p>Select any book below to begin reading from its first chapter.</p>
  <div id="kjv-book-groups" class="kjv-book-groups"></div>
</div>


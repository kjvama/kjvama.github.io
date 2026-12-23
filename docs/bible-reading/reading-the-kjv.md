# Reading the King James Bible

Select a book and chapter to read the King James Version. The reader uses the original KJVAMA Bible JSON files and preserves their verse wording and paragraph markers.

<div id="kjv-reader" class="kjv-reader-shell">
  <section class="kjv-bible-search" aria-label="Search the King James Bible">
    <label for="kjv-search-input">Search the King James Bible</label>
    <div class="kjv-bible-search-filters">
      <div class="kjv-search-filter">
        <label for="kjv-search-testament">Testament</label>
        <select id="kjv-search-testament">
          <option value="all">Old &amp; New Testament</option>
          <option value="ot">Old Testament</option>
          <option value="nt">New Testament</option>
        </select>
      </div>
      <div class="kjv-search-filter">
        <label for="kjv-search-book">Book</label>
        <select id="kjv-search-book">
          <option value="all">All Books</option>
        </select>
      </div>
      <div class="kjv-search-filter">
        <label for="kjv-search-chapter">Chapter</label>
        <select id="kjv-search-chapter">
          <option value="all">All Chapters</option>
        </select>
      </div>
    </div>
    <div class="kjv-bible-search-row">
      <input id="kjv-search-input" type="search" placeholder="Enter a word or phrase..." autocomplete="off">
      <button id="kjv-search-button" type="button">Search</button>
    </div>
    <p id="kjv-search-status" role="status" aria-live="polite"></p>
    <div id="kjv-search-results" class="kjv-search-results" aria-live="polite"></div>
  </section>
  <p class="kjv-search-hint">Search English Bible text using letters only.<br>Numbers and punctuation are ignored.</p>
  <p class="kjv-reader-search-link"><a href="/bible-reading/chapter-markdown-generator/">Open Bible Reading History Builder →</a></p>

  <div id="kjv-reader-controls" class="kjv-reader-controls">
    <div class="kjv-reader-field">
      <label for="kjv-book">Book</label>
      <select id="kjv-book" aria-label="Select Bible book"></select>
    </div>
    <div class="kjv-reader-field">
      <label for="kjv-chapter">Chapter</label>
      <select id="kjv-chapter" aria-label="Select chapter"></select>
    </div>
    <div class="kjv-reader-actions" aria-label="Reading text size">
      <button id="kjv-font-down" type="button" aria-label="Decrease text size">A−</button>
      <span id="kjv-font-value">115%</span>
      <button id="kjv-font-up" type="button" aria-label="Increase text size">A+</button>
    </div>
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


# Bible Reading History Builder

<div id="kjv-chapter-tool" class="kjv-reader-shell">
  <section class="kjv-builder-filter" aria-label="Select a Bible chapter">
    <select id="kjv-tool-search-testament" aria-label="Testament">
      <option value="all">Old &amp; New Testament</option>
      <option value="ot">Old Testament</option>
      <option value="nt">New Testament</option>
    </select>
    <select id="kjv-tool-search-book" aria-label="Book">
      <option value="all">All Books</option>
    </select>
    <select id="kjv-tool-search-chapter" aria-label="Chapter">
      <option value="1">Chapter 1</option>
    </select>
    <button id="kjv-tool-search-button" type="button">Search</button>
  </section>

  <section class="kjv-chapter-workspace" aria-label="Bible reading history builder">
    <div class="kjv-markdown-build-row">
      <button id="kjv-tool-add-full" type="button" disabled>Add Full Verse</button>
    </div>
    <p id="kjv-tool-chapter-status" role="status" aria-live="polite"></p>
    <div class="kjv-markdown-download-row" hidden>
      <span id="kjv-tool-filename-display"></span>
      <button id="kjv-tool-download" type="button" disabled>Download Markdown</button>
    </div>
    <h2 id="kjv-tool-chapter-heading"></h2>
    <p class="kjv-builder-instruction">Click a verse link to open that verse in Bible Reader.</p>
    <div id="kjv-tool-chapter-preview" class="kjv-tool-chapter-links"></div>
  </section>
</div>

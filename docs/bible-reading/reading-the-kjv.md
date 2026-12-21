# Reading the King James Bible

Select a book and chapter to read the King James Version. The reader uses the original KJVAMA Bible JSON files and preserves their verse wording and paragraph markers.

<div id="kjv-reader" class="kjv-reader-shell">
  <div class="kjv-reader-controls">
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

  <div id="kjv-status" role="status" aria-live="polite">Loading Scripture…</div>
  <h2 id="kjv-passage-heading"></h2>
  <div id="kjv-passage" aria-live="polite"></div>
  <div class="kjv-chapter-navigation">
    <button id="kjv-previous" type="button" disabled>← Previous</button>
    <button id="kjv-next" type="button" disabled>Next →</button>
  </div>

  <h2>Browse the Bible</h2>
  <p>Select any book below to begin reading from its first chapter.</p>
  <div id="kjv-book-groups" class="kjv-book-groups"></div>
</div>

<link rel="stylesheet" href="/stylesheets/bible-reader.css">
<script src="/javascripts/bible-reader.js"></script>

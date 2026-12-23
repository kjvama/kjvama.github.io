# Bible Chapter Search & Markdown Generator

Find a passage in the King James Bible, review the complete chapter, and create a standard Markdown document for reading, study, or editing.

<div id="kjv-chapter-tool" class="kjv-reader-shell">
  <section class="kjv-bible-search" aria-label="Search the King James Bible">
    <label for="kjv-tool-search-input">Search the King James Bible</label>
    <div class="kjv-bible-search-filters">
      <div class="kjv-search-filter">
        <label for="kjv-tool-search-testament">Testament</label>
        <select id="kjv-tool-search-testament">
          <option value="all">Old &amp; New Testament</option>
          <option value="ot">Old Testament</option>
          <option value="nt">New Testament</option>
        </select>
      </div>
      <div class="kjv-search-filter">
        <label for="kjv-tool-search-book">Book</label>
        <select id="kjv-tool-search-book"><option value="all">All Books</option></select>
      </div>
    </div>
    <div class="kjv-bible-search-row">
      <input id="kjv-tool-search-input" type="search" placeholder="Enter a word or phrase..." autocomplete="off">
      <button id="kjv-tool-search-button" type="button">Search</button>
    </div>
    <p id="kjv-tool-search-status" role="status" aria-live="polite">Search all 66 books of the King James Bible.</p>
    <div id="kjv-tool-search-results" class="kjv-search-results" aria-live="polite"></div>
  </section>

  <section class="kjv-chapter-workspace" aria-labelledby="kjv-chapter-workspace-title">
    <h2 id="kjv-chapter-workspace-title">Chapter Markdown</h2>
    <p>Search results are grouped by chapter. Open a chapter to review its complete text, then add the full chapter to the Markdown document.</p>
    <div class="kjv-chapter-workspace-selection">
      <label for="kjv-tool-book">Book</label>
      <select id="kjv-tool-book"></select>
      <label for="kjv-tool-chapter">Chapter</label>
      <select id="kjv-tool-chapter"></select>
      <button id="kjv-tool-add-full" type="button" disabled>Add Full Verse</button>
    </div>
    <p id="kjv-tool-chapter-status" role="status">Choose a book and chapter, or select a chapter from the search results.</p>
    <h3 id="kjv-tool-chapter-heading"></h3>
    <div id="kjv-tool-chapter-preview" class="kjv-tool-chapter-preview"></div>
    <div class="kjv-tool-document-actions">
      <a id="kjv-tool-open-reader" href="/bible-reading/reading-the-kjv/">Open in Bible Reader</a>
      <button id="kjv-tool-view" type="button" disabled>Open in Markdown Viewer</button>
      <button id="kjv-tool-download" type="button" disabled>Download Markdown</button>
      <button id="kjv-tool-clear" type="button" disabled>Clear Document</button>
    </div>
    <p id="kjv-tool-document-status" role="status">The Markdown document is empty.</p>
  </section>
</div>

The document is ordinary Markdown. The generator adds complete chapters only; edit the downloaded file separately if you need a shorter excerpt.

## Save and Reopen Your Markdown Document

After creating your document, select **Download Markdown** and save the `.md` file in a folder where you can find it later. Keep this file as your saved copy of the document. You can open it again at any time with the [Markdown Viewer](markdown-viewer.md): open the Viewer page and choose **Open Markdown file** to select the saved file from your computer.

The generated document is not automatically stored online. Keep your downloaded `.md` file if you want to preserve your work.

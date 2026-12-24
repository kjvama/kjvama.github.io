# Markdown Viewer

Open a Markdown document created with the Bible Chapter Markdown Generator, or choose a local Markdown file from your computer.

<div id="kjv-markdown-viewer" class="kjv-markdown-viewer">
  <div class="kjv-viewer-toolbar" role="toolbar" aria-label="Reading settings">
    <div class="kjv-viewer-open">
      <button id="kjv-viewer-browse" type="button">Open Markdown file</button>
      <input id="kjv-viewer-file" type="file" accept=".md,.markdown,text/markdown,text/plain" aria-label="Choose a Markdown file">
      <span id="kjv-viewer-file-name" aria-live="polite">No file selected</span>
    </div>
    <button id="kjv-viewer-font-down" type="button" aria-label="Decrease text size">A−</button>
    <button id="kjv-viewer-font-up" type="button" aria-label="Increase text size">A+</button>
    <button id="kjv-viewer-theme" type="button">Dark mode</button>
    <button id="kjv-viewer-fullscreen" type="button">Full screen</button>
    <button id="kjv-viewer-print" type="button">Print</button>
    <button id="kjv-viewer-download" type="button" disabled>Download .md</button>
  </div>
  <p class="kjv-viewer-note">For the best reading experience, use Markdown files created with the <a href="/bible-reading/chapter-markdown-generator/">Bible Chapter Markdown Generator</a>. This viewer supports KJVAMA chapter formatting and basic Markdown; other Markdown files may not display all formatting.</p>
  <p id="kjv-viewer-status" role="status">Open a Markdown file to begin reading.</p>
  <article id="kjv-viewer-content" class="kjv-viewer-content" aria-live="polite">
    <p class="kjv-viewer-empty">Your Markdown document will appear here.</p>
  </article>
</div>

The viewer changes only how the document is displayed. It does not modify the original Markdown file.

## Open a Previously Saved Document

If you created a document with the [Bible Chapter Search & Markdown Generator](chapter-markdown-generator.md), download the `.md` file and keep it in a folder on your computer. Whenever you want to read it again, return to this page, select **Open Markdown file**, and choose that saved file. You can keep and reopen the same file whenever you need it; opening it here does not upload or change the original file.

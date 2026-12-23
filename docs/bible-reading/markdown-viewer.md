# Markdown Viewer

Open a Markdown document created with the Bible Chapter Markdown Generator, or choose a local Markdown file from your computer.

<div id="kjv-markdown-viewer" class="kjv-markdown-viewer">
  <div class="kjv-viewer-toolbar" role="toolbar" aria-label="Reading settings">
    <label class="kjv-viewer-open">Open Markdown file<input id="kjv-viewer-file" type="file" accept=".md,.markdown,text/markdown,text/plain"></label>
    <button id="kjv-viewer-font-down" type="button" aria-label="Decrease text size">A−</button>
    <button id="kjv-viewer-font-up" type="button" aria-label="Increase text size">A+</button>
    <button id="kjv-viewer-theme" type="button">Dark mode</button>
    <button id="kjv-viewer-fullscreen" type="button">Full screen</button>
    <button id="kjv-viewer-print" type="button">Print</button>
    <button id="kjv-viewer-download" type="button" disabled>Download .md</button>
  </div>
  <p id="kjv-viewer-status" role="status">Open a Markdown file to begin reading.</p>
  <article id="kjv-viewer-content" class="kjv-viewer-content" aria-live="polite">
    <p class="kjv-viewer-empty">Your Markdown document will appear here.</p>
  </article>
</div>

The viewer changes only how the document is displayed. It does not modify the original Markdown file.

# Chapter Audio Reading

Read a complete chapter from the King James Bible while listening to its audio recording. Scripture text is loaded directly from the same Bible JSON source used by the Bible Reading pages, so the text is not duplicated in individual Markdown files.

<div id="kjv-chapter-audio" class="chapter-audio-shell">
  <div class="chapter-audio-controls" aria-label="Choose a Bible chapter">
    <div class="chapter-audio-field">
      <label for="chapter-audio-book">Book</label>
      <select id="chapter-audio-book"></select>
    </div>
    <div class="chapter-audio-field">
      <label for="chapter-audio-chapter">Chapter</label>
      <select id="chapter-audio-chapter"><option>Loading…</option></select>
    </div>
    <div class="chapter-audio-nav">
      <button id="chapter-audio-previous" type="button" disabled>← Previous</button>
      <button id="chapter-audio-next" type="button" disabled>Next →</button>
    </div>
  </div>
  <p id="chapter-audio-status" role="status" aria-live="polite">Loading Scripture…</p>
  <h2 id="chapter-audio-heading">Ephesians 2</h2>
  <div id="chapter-audio-passage" aria-live="polite"></div>
  <h2 id="chapter-audio-bottom-heading">Ephesians 2</h2>
  <div id="kjv-chapter-audio-player" data-audio-state="loading">
    <div class="chapter-audio-player-label">
      <strong>Chapter Audio</strong>
      <span id="chapter-audio-status-text" role="status" aria-live="polite">Loading audio…</span>
    </div>
    <audio id="chapter-audio-element" controls preload="metadata">
      Your browser does not support the audio element.
    </audio>
  </div>
</div>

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
  <section class="chapter-audio-library" aria-labelledby="chapter-audio-library-heading">
    <h2 id="chapter-audio-library-heading">Available Audio Recordings</h2>
    <div class="chapter-audio-library-scroll" role="region" aria-label="Available audio recordings" tabindex="0">
      <table id="chapter-audio-library" aria-label="Available chapter recordings">
      <colgroup><col class="chapter-audio-book-column"><col></colgroup>
      <thead>
        <tr><th scope="col">Book</th><th scope="col">Chapters</th></tr>
      </thead>
      <tbody>
        <tr data-book-row="1">
          <th scope="row">Genesis</th>
          <td><a href="?book=genesis&amp;chapter=1" data-book="1" data-chapter="1" aria-label="Genesis chapter 1">1</a></td>
        </tr>
        <tr data-book-row="39">
          <th scope="row">Malachi</th>
          <td><a href="?book=malachi&amp;chapter=4" data-book="39" data-chapter="4" aria-label="Malachi chapter 4">4</a></td>
        </tr>
        <tr data-book-row="49">
          <th scope="row">Ephesians</th>
          <td><a href="?book=ephesians&amp;chapter=2" data-book="49" data-chapter="2" aria-label="Ephesians chapter 2">2</a></td>
        </tr>
        <tr data-book-row="43">
          <th scope="row">John</th>
          <td><a href="?book=john&amp;chapter=1" data-book="43" data-chapter="1" aria-label="John chapter 1">1</a></td>
        </tr>
      </tbody>
      </table>
    </div>
  </section>
  <p id="chapter-audio-status" role="status" aria-live="polite">Loading Scripture…</p>
  <h2 id="chapter-audio-heading">Genesis ch.1</h2>
  <div id="chapter-audio-passage" aria-live="polite"></div>
  <h2 id="chapter-audio-bottom-heading">Genesis ch.1</h2>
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

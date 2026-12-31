# 성경 장 오디오 읽기

킹제임스성경의 한 장 전체를 읽으면서 오디오 녹음을 들을 수 있습니다. 성경 본문은 Bible Reading 페이지와 동일한 성경 JSON 원본에서 직접 불러오므로 각 Markdown 파일에 본문을 중복 저장하지 않습니다.

<div id="kjv-chapter-audio" class="chapter-audio-shell">
  <div class="chapter-audio-controls" aria-label="성경 장 선택">
    <div class="chapter-audio-field"><label for="chapter-audio-book">성경</label><select id="chapter-audio-book"></select></div>
    <div class="chapter-audio-field"><label for="chapter-audio-chapter">장</label><select id="chapter-audio-chapter"><option>불러오는 중…</option></select></div>
    <div class="chapter-audio-nav"><button id="chapter-audio-previous" type="button" disabled>← 이전</button><button id="chapter-audio-next" type="button" disabled>다음 →</button></div>
  </div>
  <section class="chapter-audio-library" aria-labelledby="chapter-audio-library-heading">
    <h2 id="chapter-audio-library-heading">사용 가능한 오디오 녹음</h2>
    <div class="chapter-audio-library-scroll" role="region" aria-label="사용 가능한 오디오 녹음" tabindex="0">
      <table id="chapter-audio-library" aria-label="사용 가능한 장별 녹음"><colgroup><col class="chapter-audio-book-column"><col></colgroup>
      <thead><tr><th scope="col">성경</th><th scope="col">장</th></tr></thead>
      <tbody>
        <tr data-book-row="1"><th scope="row">Genesis</th><td><a href="?book=genesis&amp;chapter=1" data-book="1" data-chapter="1" aria-label="Genesis 1장">1</a></td></tr>
        <tr data-book-row="39"><th scope="row">Malachi</th><td><a href="?book=malachi&amp;chapter=4" data-book="39" data-chapter="4" aria-label="Malachi 4장">4</a></td></tr>
        <tr data-book-row="49"><th scope="row">Ephesians</th><td><a href="?book=ephesians&amp;chapter=2" data-book="49" data-chapter="2" aria-label="Ephesians 2장">2</a></td></tr>
        <tr data-book-row="43"><th scope="row">John</th><td><a href="?book=john&amp;chapter=1" data-book="43" data-chapter="1" aria-label="John 1장">1</a></td></tr>
      </tbody></table>
    </div>
  </section>
  <p id="chapter-audio-status" role="status" aria-live="polite">성경 본문을 불러오는 중…</p>
  <h2 id="chapter-audio-heading">Genesis ch.1</h2><div id="chapter-audio-passage" aria-live="polite"></div><h2 id="chapter-audio-bottom-heading">Genesis ch.1</h2>
  <div id="kjv-chapter-audio-player" data-audio-state="loading"><div class="chapter-audio-player-label"><strong>장 오디오</strong><span id="chapter-audio-status-text" role="status" aria-live="polite">오디오를 불러오는 중…</span></div><audio id="chapter-audio-element" controls preload="metadata">브라우저가 오디오 요소를 지원하지 않습니다.</audio></div>
</div>

한국어 페이지에서도 기존 영어 MP3 파일을 공유합니다. 별도의 한국어 오디오 파일을 생성하는 기능은 포함하지 않습니다.

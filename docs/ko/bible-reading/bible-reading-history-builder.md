# 성경 읽기 기록 작성 도구

성경의 장을 선택하고 검색한 다음, 전체 구절을 Markdown 문서로 추가하고 다운로드할 수 있습니다. 검색 결과의 구절 링크를 선택하면 Bible Reader에서 해당 구절을 열 수 있습니다.

<div id="kjv-chapter-tool" class="kjv-reader-shell">
  <section class="kjv-builder-filter" aria-label="성경 장 선택">
    <select id="kjv-tool-search-testament" aria-label="성경 구분"><option value="all">Old & New Testament</option><option value="ot">Old Testament</option><option value="nt">New Testament</option></select>
    <div class="kjv-tool-book-field"><select id="kjv-tool-search-book" aria-label="성경" aria-describedby="kjv-tool-book-hint"><option value="all">모든 성경</option></select><p id="kjv-tool-book-hint" class="kjv-tool-book-hint">&#42; 먼저 읽을 성경을 선택하세요.</p></div>
    <select id="kjv-tool-search-chapter" aria-label="장"><option value="1">1장</option></select>
    <button id="kjv-tool-search-button" type="button">Search</button>
  </section>
  <section class="kjv-chapter-workspace" aria-label="성경 읽기 기록 작성 도구">
    <div class="kjv-markdown-build-row"><button id="kjv-tool-add-full" type="button" disabled>전체 구절 추가</button></div>
    <p id="kjv-tool-chapter-status" role="status" aria-live="polite"></p>
    <div class="kjv-markdown-download-row" hidden><span id="kjv-tool-filename-display"></span><button id="kjv-tool-download" type="button" disabled>Markdown 다운로드</button></div>
    <h2 id="kjv-tool-chapter-heading"></h2>
    <p class="kjv-builder-instruction">구절 링크를 선택하면 Bible Reader에서 해당 구절을 엽니다.</p>
    <div id="kjv-tool-chapter-preview" class="kjv-tool-chapter-links"></div>
  </section>
</div>

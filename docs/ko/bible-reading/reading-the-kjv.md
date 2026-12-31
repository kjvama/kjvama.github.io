# 킹제임스성경 읽기

성경과 장을 선택하여 킹제임스성경을 읽습니다. 이 리더는 기존 KJVAMA 성경 JSON 파일을 사용하며 구절의 원문과 문단 표시를 그대로 유지합니다.

<div id="kjv-reader" class="kjv-reader-shell">
  <section class="kjv-builder-filter" aria-label="성경 장 선택">
    <select id="kjv-search-testament" aria-label="성경 구분"><option value="all">Old & New Testament</option><option value="ot">Old Testament</option><option value="nt">New Testament</option></select>
    <div class="kjv-reader-book-field"><select id="kjv-search-book" aria-label="성경" aria-describedby="kjv-reader-book-hint"><option value="all">모든 성경</option></select><p id="kjv-reader-book-hint" class="kjv-reader-book-hint">&#42; 먼저 읽을 성경을 선택하세요.</p></div>
    <select id="kjv-search-chapter" aria-label="장"><option value="1">1장</option></select>
    <button id="kjv-search-button" type="button">Search</button>
  </section>
  <div class="kjv-reader-font-toolbar" aria-label="본문 글자 크기"><button id="kjv-font-down" type="button" aria-label="글자 크기 줄이기">A−</button><span id="kjv-font-value">145%</span><button id="kjv-font-up" type="button" aria-label="글자 크기 키우기">A+</button></div>
  <div class="kjv-reader-internal-controls" hidden><select id="kjv-book" aria-label="현재 성경"></select><select id="kjv-chapter" aria-label="현재 장"></select><input id="kjv-search-input" type="search"><p id="kjv-search-status" role="status" aria-live="polite"></p><div id="kjv-search-results"></div></div>
  <div class="kjv-chapter-navigation kjv-chapter-navigation-top" aria-label="장 이동"><button id="kjv-previous-top" type="button" disabled>← 이전</button><button id="kjv-next-top" type="button" disabled>다음 →</button></div>
  <div id="kjv-status" role="status" aria-live="polite">성경 본문을 불러오는 중…</div>
  <h2 id="kjv-passage-heading"></h2><div id="kjv-passage" aria-live="polite"></div><h2 id="kjv-passage-heading-bottom" class="kjv-passage-heading-bottom"></h2>
  <div class="kjv-chapter-navigation kjv-chapter-navigation-bottom"><button id="kjv-previous" type="button" disabled>← 이전</button><button id="kjv-next" type="button" disabled>다음 →</button></div>
  <section id="kjv-history-builder-launcher" class="kjv-history-builder-launcher" aria-label="성경 읽기 기록 작성 도구" hidden><button id="kjv-history-builder-add" class="kjv-history-builder-add" type="button" disabled>성경 장을 읽기 기록 작성 도구에 추가</button><div id="kjv-history-builder-list" class="kjv-history-builder-list" aria-label="추가한 성경 장"></div></section>
</div>

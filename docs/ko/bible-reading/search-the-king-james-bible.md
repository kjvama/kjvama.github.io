# 킹제임스성경 검색

단어나 구절로 킹제임스성경을 검색합니다. 검색 범위를 좁히려면 구약 또는 신약, 특정 성경을 선택한 다음 검색 결과를 선택하여 해당 본문을 엽니다.

<div id="kjv-reader" class="kjv-reader-shell" data-reader-mode="search">
  <section class="kjv-bible-search" aria-label="킹제임스성경 검색">
    <label for="kjv-search-input">킹제임스성경 검색</label>
    <div class="kjv-bible-search-filters">
      <div class="kjv-search-filter"><label for="kjv-search-testament">성경 구분</label><select id="kjv-search-testament"><option value="all">Old & New Testament</option><option value="ot">Old Testament</option><option value="nt">New Testament</option></select></div>
      <div class="kjv-search-filter"><label for="kjv-search-book">성경</label><select id="kjv-search-book"><option value="all">모든 성경</option></select></div>
    </div>
    <div class="kjv-bible-search-row"><input id="kjv-search-input" type="search" placeholder="영어 단어만 입력..." autocomplete="off" lang="en" inputmode="latin" autocapitalize="none" spellcheck="false"><button id="kjv-search-button" type="button">Search</button></div>
    <p id="kjv-search-hint" class="kjv-search-hint" role="status" aria-live="polite" hidden>입력하기 전에 키보드를 ENG로 전환하세요.</p>
    <p id="kjv-search-status" role="status" aria-live="polite">킹제임스성경 66권 전체를 검색합니다.</p>
    <div id="kjv-search-results" class="kjv-search-results" aria-live="polite"></div>
  </section>
  <div id="kjv-reader-controls" class="kjv-reader-controls">
    <div class="kjv-reader-field"><label for="kjv-book">성경</label><select id="kjv-book" aria-label="성경 선택"></select></div>
    <div class="kjv-reader-field"><label for="kjv-chapter">장</label><select id="kjv-chapter" aria-label="장 선택"></select></div>
    <div class="kjv-reader-actions" aria-label="본문 글자 크기"><button id="kjv-font-down" type="button" aria-label="글자 크기 줄이기">A−</button><span id="kjv-font-value">115%</span><button id="kjv-font-up" type="button" aria-label="글자 크기 키우기">A+</button></div>
  </div>
  <div class="kjv-chapter-navigation kjv-chapter-navigation-top" aria-label="장 이동"><button id="kjv-previous-top" type="button" disabled>← 이전</button><button id="kjv-next-top" type="button" disabled>다음 →</button></div>
  <div id="kjv-status" role="status" aria-live="polite">성경 본문을 불러오는 중…</div>
  <h2 id="kjv-passage-heading"></h2><div id="kjv-passage" aria-live="polite"></div>
  <h2 id="kjv-passage-heading-bottom" class="kjv-passage-heading-bottom"></h2>
  <div class="kjv-chapter-navigation"><button id="kjv-previous" type="button" disabled>← 이전</button><button id="kjv-next" type="button" disabled>다음 →</button></div>
  <section id="kjv-history-builder-launcher" class="kjv-history-builder-launcher" aria-label="성경 읽기 기록 작성 도구" hidden>
    <button id="kjv-history-builder-add" class="kjv-history-builder-add" type="button" disabled>성경 장을 읽기 기록 작성 도구에 추가</button>
    <div id="kjv-history-builder-list" class="kjv-history-builder-list" aria-label="추가한 성경 장"></div>
  </section>
  <h2 id="kjv-browse-heading">성경 찾아보기</h2><div id="kjv-book-groups" class="kjv-book-groups"></div>
</div>

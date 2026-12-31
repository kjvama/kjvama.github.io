# 성경 찾아보기

아래 도구를 사용하여 킹제임스성경 66권을 찾아보고 본문을 검색할 수 있습니다.

<div id="kjv-reader" class="kjv-reader-shell" data-reader-mode="browse">
  <section class="kjv-bible-search" aria-label="킹제임스성경 검색">
    <label for="kjv-search-input">킹제임스성경 검색</label>
    <div class="kjv-bible-search-filters">
      <div class="kjv-search-filter"><label for="kjv-search-testament">성경 구분</label><select id="kjv-search-testament"><option value="all">구약 및 신약</option><option value="ot">구약</option><option value="nt">신약</option></select></div>
      <div class="kjv-search-filter"><label for="kjv-search-book">성경</label><select id="kjv-search-book"><option value="all">모든 성경</option></select></div>
    </div>
    <div class="kjv-bible-search-row"><input id="kjv-search-input" type="search" placeholder="단어나 구절 입력..." autocomplete="off"><button id="kjv-search-button" type="button">검색</button></div>
    <p id="kjv-search-status" role="status" aria-live="polite">킹제임스성경 66권 전체를 검색합니다.</p>
    <div id="kjv-search-results" class="kjv-search-results" aria-live="polite"></div>
  </section>
  <p class="kjv-reader-generator-link"><a id="kjv-open-generator" href="/ko/bible-reading/bible-reading-history-builder/">이 장의 Markdown 사본 만들기</a></p>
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
  <p>아래에서 성경을 선택하면 해당 성경의 첫 번째 장부터 읽을 수 있습니다.</p>
  <div id="kjv-book-groups" class="kjv-book-groups"></div>
</div>

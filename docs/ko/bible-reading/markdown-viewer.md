# Markdown 뷰어

성경 읽기 기록 작성 도구로 만든 Markdown 문서를 열거나 컴퓨터에서 Markdown 파일을 선택할 수 있습니다.

<div id="kjv-markdown-viewer" class="kjv-markdown-viewer">
  <div class="kjv-viewer-toolbar" role="toolbar" aria-label="읽기 설정">
    <div class="kjv-viewer-open"><button id="kjv-viewer-browse" type="button">Markdown 파일 열기</button><input id="kjv-viewer-file" type="file" accept=".md,.markdown,text/markdown,text/plain" aria-label="Markdown 파일 선택"><span id="kjv-viewer-file-name" aria-live="polite">선택된 파일 없음</span></div>
    <button id="kjv-viewer-font-down" type="button" aria-label="글자 크기 줄이기">A−</button><button id="kjv-viewer-font-up" type="button" aria-label="글자 크기 키우기">A+</button>
    <button id="kjv-viewer-theme" type="button">어두운 모드</button><button id="kjv-viewer-fullscreen" type="button">전체 화면</button><button id="kjv-viewer-print" type="button">인쇄</button><button id="kjv-viewer-download" type="button" disabled>.md 다운로드</button>
  </div>
  <p class="kjv-viewer-note">가장 좋은 읽기 경험을 위해 <a href="/ko/bible-reading/bible-reading-history-builder/">성경 읽기 기록 작성 도구</a>로 만든 Markdown 파일을 사용하세요. 이 뷰어는 KJVAMA 장 형식과 기본 Markdown을 지원합니다. 다른 Markdown 파일은 모든 서식이 표시되지 않을 수 있습니다.</p>
  <p id="kjv-viewer-status" role="status">읽기를 시작하려면 Markdown 파일을 여세요.</p>
  <article id="kjv-viewer-content" class="kjv-viewer-content" aria-live="polite"><p class="kjv-viewer-empty">Markdown 문서가 이곳에 표시됩니다.</p></article>
</div>

뷰어는 문서의 표시 방식만 변경합니다. 원본 Markdown 파일은 수정하지 않습니다.

## 저장한 문서 다시 열기

[성경 읽기 기록 작성 도구](bible-reading-history-builder.md)로 문서를 만들었다면 `.md` 파일을 다운로드하여 컴퓨터의 폴더에 보관하세요. 다시 읽고 싶을 때 이 페이지에서 **Markdown 파일 열기**를 선택하고 저장한 파일을 지정하면 됩니다. 같은 파일을 필요할 때마다 다시 열 수 있으며, 여기서 파일을 연다고 원본이 업로드되거나 변경되는 것은 아닙니다.

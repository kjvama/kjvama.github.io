# 콘텐츠 블록 및 박스 스타일

이 안내서는 KJVAMA에서 사용할 수 있는 콘텐츠 박스의 실제 모양과 동작을 설명합니다. 각 예시 다음에는 해당 박스를 만드는 원본 마크업이 제시됩니다.

각 박스는 정해진 목적에 맞게 사용합니다. 장식만을 목적으로 스타일을 선택하지 마세요.

## 1. 기본 접이식 박스

독자가 필요할 때 열어볼 수 있는 선택적 보충 정보를 넣습니다. 처음에는 닫힌 상태이며 열고 닫을 수 있습니다.

??? info "추가 세부 정보"

    이 영역에는 주제를 검토할 때 유용할 수 있는 추가 정보가 들어갑니다.

    - 첫 번째 항목
    - 두 번째 항목
    - 세 번째 항목

**Markdown**

```markdown
??? info "추가 세부 정보"

    이 영역에는 주제를 검토할 때 유용할 수 있는 추가 정보가 들어갑니다.

    - 첫 번째 항목
    - 두 번째 항목
    - 세 번째 항목
```

처음부터 열린 상태로 표시하면서 독자가 닫을 수 있게 하려면 물음표 세 개 뒤에 `+`를 추가합니다.

## 2. 경고 박스

필수 조치나 중요한 제한, 반드시 해결해야 할 조건을 표시할 때 사용합니다. 항상 표시됩니다.

!!! warning "중요 안내"

    계속하기 전에 이 내용을 확인하세요.

## 3. 정보 박스

기술 지침과 구현 메모, 참고 자료를 표시할 때 사용합니다. 항상 표시됩니다.

!!! info "추가 세부 정보"

    다음 항목은 이 주제에 관한 추가 정보를 제공합니다.

    - 첫 번째 항목
    - 두 번째 항목
    - 세 번째 항목

## 4. 참고 박스

경고로 취급할 필요는 없지만 독자가 알아야 할 맥락이나 역할에 따른 동작, 알림을 표시합니다. 항상 표시됩니다.

!!! tip "참고 사항"

    간단한 알림이나 추가 설명이 필요할 때 이 내용을 참고할 수 있습니다.

## 5. 예시 박스

독자가 정보를 적용하는 데 도움이 되는 실제 사례나 샘플 출력, 단계별 설명을 보여줍니다. 보라색 스타일이며 항상 표시됩니다.

!!! example "실제 적용 예시"

    [블로그 만들기](https://example.com/build-a-blog)에서 단계별 과정을 확인할 수 있습니다.

샘플 링크는 관련 페이지나 자료로 바꾸세요. 제목은 행동 중심으로 작성하고 본문은 간결하게 유지합니다.

## 성경 및 오디오: 고정형 참고 박스 변형

Scripture Block은 청록색 Note 스타일을 재사용하며 고정 표시와 선택적 오디오 플레이어를 추가합니다. 하나의 연속된 본문으로 유지하고 오디오로도 들을 수 있어야 하는 완전한 KJV 구절에 사용합니다.

아래 예시는 하나의 본문 블록입니다. 모든 구절은 함께 속하며 각각 별도의 박스가 아닙니다.

<details class="admonition tip scripture-block" open data-pinned="true">
  <summary>KJV Scripture · Ephesians 2:12–18</summary>
  <div class="scripture-block__content">
    <div class="scripture-block__verses">
      <p><sup>12</sup> That at that time ye were without Christ, being aliens from the commonwealth of Israel, and strangers from the covenants of promise, having no hope, and without God in the world:</p>
      <p><sup>13</sup> But now in Christ Jesus ye who sometimes were far off are made nigh by the blood of Christ.</p>
      <p><sup>14</sup> For he is our peace, who hath made both one, and hath broken down the middle wall of partition between us;</p>
      <p><sup>15</sup> Having abolished in his flesh the enmity, even the law of commandments contained in ordinances; for to make in himself of twain one new man, so making peace;</p>
      <p><sup>16</sup> And that he might reconcile both unto God in one body by the cross, having slain the enmity thereby:</p>
      <p><sup>17</sup> And came and preached peace to you which were afar off, and to them that were nigh.</p>
      <p><sup>18</sup> For through him we both have access by one Spirit unto the Father.</p>
    </div>
    <div class="scripture-block__audio">
      <p class="scripture-block__audio-label">이 본문 듣기</p>
      <p>녹음이 준비되면 여기에 해당 MP3 플레이어를 배치합니다.</p>
    </div>
  </div>
</details>

**HTML 구조**

```html
<details class="admonition tip scripture-block" open data-pinned="true">
  <summary>KJV Scripture · Ephesians 2:12–18</summary>
  <div class="scripture-block__content">
    <div class="scripture-block__verses">
      <p><sup>12</sup> [12절 KJV 본문 전체]</p>
      <p><sup>13</sup> [13절 KJV 본문 전체]</p>
      <!-- 같은 본문 블록 안에 모든 구절을 이어서 배치합니다. -->
    </div>
    <div class="scripture-block__audio">
      <p class="scripture-block__audio-label">이 본문 듣기</p>
      <audio controls preload="metadata">
        <source src="/en/resources/audio/your-passage.mp3" type="audio/mpeg">
        Your browser does not support the audio element.
      </audio>
    </div>
  </div>
</details>
```

예시 본문과 오디오 경로를 완전한 KJV 본문 및 해당 MP3로 교체합니다. 한 본문의 모든 구절은 하나의 블록 안에 함께 유지하며 별도 박스로 나누지 않습니다.

## 적절한 박스 선택

| 박스 | 목적 | 독자가 닫을 수 있는가? |
|---|---|---|
| 기본 접이식 | 선택적 보충 정보 | 예 |
| 경고 | 필수 조치 및 중요한 제한 | 아니요 |
| 정보 | 기술 또는 설명 지침 | 아니요 |
| 참고 | 유용한 맥락 및 알림 | 아니요 |
| 예시 | 실제 예시 및 시연 | 아니요 |
| 고정형 성경 변형 | 오디오가 연결된 완전한 KJV 본문 | 아니요 |

Scripture Block은 별도의 색상 스타일이 아닙니다. Note 박스를 고정 표시하고 오디오를 사용할 수 있도록 변형한 것입니다.

## 작성 규칙

1. 선택적 세부 정보에는 기본 접이식 박스를 사용합니다.
2. 경고, 정보 및 참고 박스는 색상이 아니라 의미에 따라 선택합니다.
3. 실제 시연과 샘플 출력, 적용 안내에는 예시 박스를 사용합니다.
4. 함께 읽고 들을 완전한 본문에만 고정형 성경 변형을 사용합니다.
5. 한 본문의 모든 구절을 하나의 Scripture Block 안에 연속해서 배치합니다.
6. 완전한 본문에 이미 포함된 구절을 별도 Scripture Block으로 중복하지 않습니다. 실제로 별도의 본문이 필요한 경우만 예외입니다.
7. 짧은 성경 인용은 설명에 도움이 된다면 주변 설명문 안에 배치합니다.
8. 관계없는 안내나 기술 지침을 Scripture Block 안에 넣지 않습니다.

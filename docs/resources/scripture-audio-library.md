# Scripture Audio Library

This library provides reusable Scripture audio blocks for KJVAMA articles and study pages. It is intended for content authors: preview a recording, then copy the complete HTML block and paste it into another Markdown page.

Each block includes the complete KJV Scripture passage, an audio player, and a site-relative MP3 path. Keep the original audio file in the repository so copied blocks continue to work.

The Scripture reference in the block heading is also used by KJVAMA's automatic Bible Reader link. Keep the heading in the `KJV Scripture · Book Chapter:Verse` format (for example, `KJV Scripture · Ephesians 2:12–18`). KJVAMA adds the Bible Reader icon automatically; do not add a separate link or button to the copied HTML. The icon opens the English KJV Bible Reader at the first verse in the reference range. Its tooltip reads: `Open this passage in the Bible Reader.`

## Ephesians 2:12–18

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
      <p class="scripture-block__audio-label">Listen to this passage</p>
      <audio controls preload="metadata" style="width: 100%; max-width: 32rem;">
        <source src="/en/resources/audio/scripture/ephesians-2-12-18.mp3" type="audio/mpeg">
        Your browser does not support the audio element.
      </audio>
    </div>
  </div>
</details>

**Used in:** [WALK Is Not Simply DO](../bible-study/walk-is-not-simply-do.md)

**Audio file:** `resources/audio/scripture/ephesians-2-12-18.mp3`

### Reusable Scripture Block

Copy the complete HTML below and paste it into the Markdown source of another KJVAMA page. The copied block includes the full passage and its audio player.

```{.html #ephesians-2-12-18-block}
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
      <p class="scripture-block__audio-label">Listen to this passage</p>
      <audio controls preload="metadata" style="width: 100%; max-width: 32rem;">
        <source src="/resources/audio/scripture/ephesians-2-12-18.mp3" type="audio/mpeg">
        Your browser does not support the audio element.
      </audio>
    </div>
  </div>
</details>
```

<button type="button" class="md-button md-button--primary scripture-audio-copy" data-copy-target="ephesians-2-12-18-block">
  <span class="twemoji"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2m0 16H8V7h11z"/></svg></span>
  Copy Scripture Block
</button>
<span class="scripture-audio-copy-status" role="status" aria-live="polite"></span>

---

Additional Scripture passage recordings will be added in the same reusable format as they are prepared.

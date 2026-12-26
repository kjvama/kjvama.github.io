# Content Blocks & Box Styles

This guide shows the actual appearance and behavior of the content boxes available on KJVAMA. Each example is followed by the source markup used to create it.

Use each box for its intended purpose. Do not choose a style only for decoration.

## 1. Default Collapsible Box

Use this box for optional supporting information that readers may open when they need it. It starts closed and can be opened and closed.

??? info "For developers and IT"

    The Technical Manual explains how to install, configure, and extend this feature.

    - Admin (module reference)
    - Admin Dashboard (module reference)
    - Contents (module reference)

**Markdown**

```markdown
??? info "For developers and IT"

    The Technical Manual explains how to install, configure, and extend this feature.

    - Admin (module reference)
    - Admin Dashboard (module reference)
    - Contents (module reference)
```

To show the box open initially while still allowing readers to close it, add `+` after the three question marks:

```markdown
???+ info "Additional information"

    This box is initially expanded, but readers can still close it.
```

## 2. Warning Box

Use a warning box for required actions, important restrictions, or conditions that must be addressed. It is always visible.

!!! warning "Required by your site"

    If the site requires two-factor authentication, you must enable a method before proceeding.

**Markdown**

```markdown
!!! warning "Required by your site"

    If the site requires two-factor authentication, you must enable a method before proceeding.
```

## 3. Information Box

Use an information box for technical guidance, implementation notes, or supporting references. It is always visible.

!!! info "For developers and IT"

    The Technical Manual explains how to install, configure, and extend what this page describes:

    - Admin (module reference)
    - Admin Dashboard (module reference)
    - Contents (module reference)
    - Orchard Core Theming explained (module reference)

**Markdown**

```markdown
!!! info "For developers and IT"

    The Technical Manual explains how to install, configure, and extend what this page describes:

    - Admin (module reference)
    - Admin Dashboard (module reference)
    - Contents (module reference)
    - Orchard Core Theming explained (module reference)
```

## 4. Note Box

Use a note box for helpful context, role-dependent behavior, or reminders that readers should notice without treating them as warnings. It is always visible.

!!! tip "Your screens may look different"

    You see only the menus, buttons, and lists that your role allows, and only for the features that are turned on. If something on this page is missing for you, see Roles and permissions.

**Markdown**

```markdown
!!! tip "Your screens may look different"

    You see only the menus, buttons, and lists that your role allows, and only for the features that are turned on. If something on this page is missing for you, see Roles and permissions.
```

## Scripture & Audio: A Pinned Note-Style Variant

A Scripture Block reuses the teal Note appearance and adds pinned behavior and an optional audio player. It is intended for a complete KJV passage that should remain visible as one continuous passage and be available as audio.

The example below is a single passage block. All verses belong together; they are not separate boxes.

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
      <p>Place the matching MP3 player here when the recording is available.</p>
    </div>
  </div>
</details>

**HTML**

```html
<details class="admonition tip scripture-block" open data-pinned="true">
  <summary>KJV Scripture · Ephesians 2:12–18</summary>
  <div class="scripture-block__content">
    <div class="scripture-block__verses">
      <p><sup>12</sup> [Complete KJV text of verse 12]</p>
      <p><sup>13</sup> [Complete KJV text of verse 13]</p>
      <!-- Continue every verse in this same passage block. -->
    </div>
    <div class="scripture-block__audio">
      <p class="scripture-block__audio-label">Listen to this passage</p>
      <audio controls preload="metadata">
        <source src="/resources/audio/your-passage.mp3" type="audio/mpeg">
        Your browser does not support the audio element.
      </audio>
    </div>
  </div>
</details>
```

Replace the sample passage and audio path with the complete KJV text and its matching MP3. Keep the passage together in one block; do not split its verses into separate boxes.

The `data-pinned="true"` attribute identifies a Scripture Block that must remain expanded. The dedicated JavaScript prevents the summary from closing it. The `open` attribute makes it visible immediately, including before JavaScript runs.

## Choosing the Right Box

| Box | Purpose | Can readers close it? |
|---|---|---|
| Default collapsible | Optional supporting details | Yes |
| Warning | Required actions and important restrictions | No |
| Information | Technical or explanatory guidance | No |
| Note | Helpful context and reminders | No |
| Pinned Scripture variant | A complete KJV passage with matching audio | No |

The Scripture Block is not a fifth color style. It is a pinned, audio-capable variation of the Note box.

## Authoring Rules

1. Use the default collapsible box for optional details.
2. Use Warning, Information, and Note boxes according to their meaning, not merely their color.
3. Use the pinned Scripture variation only for a complete passage intended to be read and heard together.
4. Keep every verse of one passage continuous inside one Scripture Block.
5. Do not add a separate Scripture Block for a verse already included in the complete passage unless a genuinely separate passage is needed.
6. Keep shorter Scripture quotations in the surrounding explanatory text when they serve the discussion.
7. Do not place unrelated notices or technical instructions inside a Scripture Block.

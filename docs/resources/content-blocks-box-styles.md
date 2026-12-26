# Content Blocks & Box Styles

This guide defines the supported content-box patterns for KJVAMA. Use the appropriate block for the purpose of the content rather than choosing a color for decoration.

## 1. Default Collapsible Box

Use the standard MkDocs Material collapsible admonition when readers should be able to open and close supporting information. No pinned behavior is applied by default.

```markdown
??? info "For developers and IT"

    The Technical Manual explains how to install, configure, and extend this feature.

    - Admin
    - Admin Dashboard
    - Contents
```

The box starts closed. Readers can open and close it.

To make a collapsible box start open while remaining closable, use `???+ info`:

```markdown
???+ info "Additional information"

    This box is initially expanded, but readers can still close it.
```

## 2. Warning Box

Use a warning admonition for required actions, important restrictions, or conditions that must be addressed.

```markdown
!!! warning "Required by your site"

    Two-factor authentication must be enabled before proceeding.
```

Warning boxes are informational callouts. They are not substitutes for Scripture Blocks.

## 3. Information Box

Use an info admonition for technical guidance, implementation notes, or supporting references.

```markdown
!!! info "For developers and IT"

    The Technical Manual explains how to install, configure, and extend this feature.

    - Admin (module reference)
    - Admin Dashboard (module reference)
    - Contents (module reference)
```

## 4. Note Box

Use a tip admonition for helpful notes, role-dependent behavior, or contextual information that readers should notice without treating it as a warning.

```markdown
!!! tip "Your screens may look different"

    You see only the menus, buttons, and lists that your role allows, and only for features that are turned on.
```

## Scripture & Audio: A Pinned Note-Style Variant

A Scripture Block is not a fifth visual box style. It reuses the teal Note appearance and adds pinned behavior and an optional audio player. Use it when a complete KJV passage should remain visible as one continuous passage and should also be available as audio.

A Scripture Block:

- Uses the teal Note-style appearance.
- Remains expanded and cannot be collapsed.
- Keeps the complete passage together in one block.
- May include an MP3 player for the same passage.
- Does not replace shorter Scripture quotations inside the surrounding explanation.

### Example

```html
<details class="admonition tip scripture-block" open data-pinned="true">
  <summary>KJV Scripture · Ephesians 2:12–18</summary>
  <div class="scripture-block__content">
    <div class="scripture-block__verses">
      <p><sup>12</sup> [Full KJV text of verse 12]</p>
      <p><sup>13</sup> [Full KJV text of verse 13]</p>
      <p><sup>14</sup> [Full KJV text of verse 14]</p>
      <!-- Continue through verse 18 in this same passage block. -->
    </div>
    <div class="scripture-block__audio">
      <p class="scripture-block__audio-label">Listen to this passage</p>
      <audio controls preload="metadata">
        <source src="/resources/audio/example-passage.mp3" type="audio/mpeg">
        Your browser does not support the audio element.
      </audio>
    </div>
  </div>
</details>
```

Replace the example text and audio path with the complete passage and its matching MP3. Keep all verses in the same block; do not split one passage into multiple boxes.

The `data-pinned="true"` attribute marks the block as permanently expanded. The site's Scripture Block JavaScript prevents the summary from closing it. The `open` attribute ensures it is expanded before JavaScript runs.

## Choosing the Right Block

| Block | Use it for | Can readers collapse it? |
|---|---|---|
| Default collapsible | Optional supporting details | Yes |
| Warning | Required actions and important restrictions | No |
| Information | Technical or explanatory guidance | No |
| Note | Helpful context and reminders | No |
| Note-style Scripture variant | A complete KJV passage with its matching audio | No |

## Authoring Rules

1. Use the default collapsible box for optional details.
2. Use warning, info, and tip admonitions according to their meaning, not merely their color.
3. Use the Note-style Scripture variant only for a complete passage intended to be read and heard together.
4. Keep a passage continuous inside one Scripture Block.
5. Do not add a second Scripture Block for a verse already included in the complete passage unless a separate passage is genuinely needed.
6. Keep ordinary inline Scripture quotations in the explanatory text when they serve the discussion.
7. Do not place unrelated notices or technical instructions inside a Scripture Block.

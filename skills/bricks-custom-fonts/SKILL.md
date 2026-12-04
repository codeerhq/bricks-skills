---
name: bricks-custom-fonts
description: "Upload font files, create or rename Bricks font families, or edit weight/style faces. For applying an existing font across a site, use bricks-design-systems."
---

**Requires:** Bricks 2.4+ with the Abilities API enabled

# Bricks: custom fonts (via MCP)

For applying an existing font to headings or other site typography, use
**bricks-design-systems**. Font records describe available families and files;
Bricks typography controls reference a family as `custom_font_<id>`. Do not rename
or recreate the family merely to apply it.

Custom fonts in Bricks are three things bound together:

1. A `bricks_fonts` custom post type: one post per **font family**.
2. A `fontFaces` postmeta map on that family. Keys are weight/style strings such as `400`, `700`, or `400italic`.
3. Uploaded WP media attachments that store the actual font files.

The MCP abilities mirror that model (`includes/abilities/fonts.php`).

## Abilities

- **`bricks/list-custom-fonts`**: returns `{ items, total, page, perPage, hasMore }`. Each row includes `id`, `family`, and `faceCount`.
- **`bricks/get-custom-font`**: body `{ fontId }`. Returns `{ font: { id, family, fontFaces } }`, plus `font.ownership` on Bricks 2.5+.
- **`bricks/create-custom-font`**: body `{ family, fontFaces? }` on Bricks 2.4.3+. Earlier versions accept `{ family }`; check the runtime schema before supplying initial faces. Creates the `bricks_fonts` post and returns `{ font }`. There is no `displayName` parameter.
- **`bricks/upload-custom-font-file`**: body `{ filename, content }`, where `content` is base64. Returns `{ attachmentId, url, format, bytes }`.
- **`bricks/update-custom-font`**: body `{ fontId, expectedOwnership (2.5+), family?, fontFaces? }`. If `fontFaces` is provided, it replaces the whole font-face map.
- **`bricks/delete-custom-font`**: body `{ fontId, expectedOwnership (2.5+) }`. Deletes the font family post. It does not delete uploaded media attachments.

## Upload flow

Do not use `bricks/upload-media` for font files. The current font flow is:

```
bricks/upload-custom-font-file
  filename: "inter-regular.woff2"
  content: "<base64 bytes>"
  -> { attachmentId: 500, url: ".../inter-regular.woff2", format: "woff2", bytes: 42112 }

bricks/create-custom-font { family: "Inter" }
  -> { font: { id: 42, family: "Inter" } }

bricks/update-custom-font
  fontId: 42
  expectedOwnership: "<font.ownership from create-custom-font>"   # Bricks 2.5+
  fontFaces:
    "400":
      - { woff2: 500 }
```

The upload ability stores the font file as a WP attachment. `update-custom-font` references those attachment IDs inside `fontFaces`.

**Enforced at upload time:**

- Extension allow-list: `woff2`, `woff`, `ttf`, `otf`, `eot`.
- MIME sniff via `wp_check_filetype_and_ext()`: extension alone is not trusted.
- Size limit: 8 MB decoded by default, filterable through `bricks/abilities/fonts/max_bytes`.

## `fontFaces` shape

```json
{
  "400": { "woff2": 500, "woff": 501 },
  "400italic": [
    { "woff2": 502, "unicode-range": "U+0000-00FF" },
    { "woff2": 503, "unicode-range": "U+0100-017F" }
  ],
  "700": { "woff2": 504 }
}
```

Rules:

- Keys are non-empty weight/style strings. Use `400`, `700`, `400italic`, etc.
- Each value may be one subset object or an array of subset objects. `Fonts::validate_font_faces()` accepts both and normalizes a single subset back to an object (`includes/abilities/fonts.php`).
- File-format keys must be one of `woff2`, `woff`, `ttf`, `otf`, `eot`.
- File-format values are positive WP attachment IDs created by `bricks/upload-custom-font-file`.
- `unicode-range` is optional and lets multiple subsets share one weight/style variant.
- On Bricks 2.4.3+, a subset can also contain `"font-weight-range": "300 900"` for a variable font. The string must contain two numbers from 1 to 1000 with the minimum no greater than the maximum; decimals are accepted. This descriptor overrides the variant key’s weight in generated CSS (`Custom_Fonts::sanitize_font_weight_range()` in `includes/custom-fonts.php`). Check the runtime schema on older versions.
- `unicode-range` and `font-weight-range` are metadata, not file sources. Each subset still needs at least one file-format key. Read the existing map and preserve these descriptors when replacing `fontFaces`.

## CSS output

Bricks generates `@font-face` rules from the `fontFaces` map and attachment URLs:

```css
@font-face {
  font-family: "Inter";
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  src: url("/wp-content/uploads/.../inter-regular.woff2") format("woff2");
}
```

The family is then selectable in Bricks typography controls.

Frontend output currently emits `font-display: swap` in `includes/custom-fonts.php:731`. Bricks settings abilities do not expose a verified `customFontsDisplay` key, so do not claim font-display can be changed through MCP unless `bricks/list-settings-schema` shows that key on the target site.

## Tool availability

> **If a `bricks/*` ability is not available as a direct tool**: first check whether it is outside the fast path and call it through `mcp-adapter-execute-ability` with `ability_name: "bricks/<name>"`. If the dispatcher also rejects it, call `bricks-list-ability-status` to check whether a site admin disabled it under Bricks > AI.

## Adobe / Google fonts

Adobe Fonts uses the admin setting `adobeFontsProjectId`; Google Fonts can be disabled in the admin UI through `disableGoogleFonts`. Do not assume either is writable through MCP. Inspect `bricks/list-settings-schema` on the target site before changing provider settings.

## Don't

- Don't pass a URL or filesystem path as a face file. Upload base64 bytes with `bricks/upload-custom-font-file`.
- Don't send `displayName`, `id`, or `faces`; current schemas use `family`, `fontId`, and `fontFaces`.
- Don't update one face by sending a partial `fontFaces` object unless you intend to replace the whole map.
- Don't delete a family that's referenced by live typography controls without replacing the reference.

## Agency field notes

Deltas carried from the agency fork (vendor 0.1.3 does not contain them). Upstream these rather than editing the sections above.


### Abilities

- **`bricks/list-custom-fonts`**: returns `{ fonts, total, page, perPage }`. Each row includes `id`, `family`, and `faceCount`.

## Academy reference

For custom font management:
- **Custom Fonts**: https://academy.bricksbuilder.io/chapters/theme-styles/#fonts
- **Font Upload**: https://academy.bricksbuilder.io/chapters/theme-styles/#font-upload
- **Google Fonts**: https://academy.bricksbuilder.io/chapters/theme-styles/#google-fonts
- **Local Fonts**: https://academy.bricksbuilder.io/chapters/theme-styles/#local-fonts

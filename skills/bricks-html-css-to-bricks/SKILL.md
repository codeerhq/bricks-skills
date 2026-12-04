---
name: bricks-html-css-to-bricks
description: "Convert HTML/CSS to native Bricks data when direct empty-page import does not fit, including existing-page insertion and resource reconciliation."
---

**Requires:** Bricks 2.4+ with the Abilities API enabled

# Bricks: HTML/CSS to Bricks

For a known empty page body, write semantic HTML/CSS and call `commit-html-css-page-import` once with one page identifier, complete `html` and `css`, `documentPurpose: "page-content"`, `replaceExisting: false`, and a new stable `idempotencyKey`. Import sibling page sections only: omit `<main>` because Bricks owns that landmark, and never embed a site-wide `<header>` or `<footer>` in a normal page. For the interior of an empty Bricks header/footer template, use `documentPurpose: "template-content"` and omit the automatic landmark. Do not call version, context, status, discovery, repository, changeset, the generic dispatcher, raw converter, or explicit preview first.

The ability checks the current design system, previews the conversion, saves it safely, and returns the persisted result. Exact retries reuse the same key.

If the result has `autoApplied: true`, require `committed: true` and `transactionState: "committed"`; the compact default response is authoritative. Request `responseFormat: "detailed"` only when complete design snapshots and preview data are needed. If it has `nextAction: "review_warnings"`, inspect every warning and the frozen preview; responses that require warning acknowledgement remain detailed automatically. Call `apply-html-css-page-import` with the returned `previewToken`, the same `idempotencyKey`, and `acknowledgeWarnings: true` only after review. On errors or policy violations, revise the source and use a new idempotency key. Render-check desktop and mobile after persistence.

Check `partial` and `omittedElements` even on a successful commit. On an empty target, Bricks can omit elements the caller cannot author (and their descendants), retain the permitted content and its dependencies, and commit automatically when those omissions are the only warnings. Report the omissions and verify that the retained result still meets the brief; do not call it a complete import. Partial replacement of existing content is rejected. Other warnings still require the returned acknowledgement flow. Do not retry by increasing permissions or inventing a skip-policy parameter.

Use `documentPurpose: "migration"` only when faithfully migrating an external fragment whose semantic wrappers and browser defaults are part of the source contract. It is not an escape hatch for a rejected page shell.

## Native-only profile

When custom CSS and new globals are forbidden, preview with:

```json
{
  "options": {
    "preserve_html_defaults": false,
    "custom_css_policy": "forbid",
    "global_resource_policy": "forbid_creates"
  }
}
```

Do not weaken these policies to make a preview pass. Rewrite unsupported selectors or declarations into native-mappable HTML/CSS and preview the complete candidate again.

For one-off native styling, give elements stable HTML IDs and target those IDs in CSS. Ordinary class selectors propose global Bricks classes and can violate `forbid_creates`. Put responsive overrides in the `css` field using widths from `bricks/list-breakpoints`. Bricks uses `min-width` above `baseWidth` and `max-width` below it (`includes/assets.php`).

Check imported element settings and global class settings separately against the [responsive setting keys](../bricks-breakpoints/SKILL.md#responsive-setting-keys). The converter maps global-class base styles to the configured base. Preserve existing overrides and custom CSS fallbacks when correcting an affected key (`includes/html-to-bricks/class-creator.php`).

## Native element hints

- `<section>` creates a Section.
- `<div class="brxe-container">` creates a centered native Container.
- `<div class="brxe-block">` creates a native Block.
- `<a class="brxe-button" href="...">Label</a>` creates a linked native Button; a plain `<a>` remains a Text Link.
- Headings, paragraphs, images, video, audio, SVG, divs, and forms map conservatively to native elements.
- Code, iframe, canvas, tables, and unsupported structures can produce Code fallbacks. Rewrite them when native-only output is required.

Do not nest Containers inside Containers or Sections inside Sections. Use Blocks or Divs for inner layout. Make browser-default typography explicit in CSS. When the source uses `rem`, pass both `options.source_root_font_size_px` and `options.target_root_font_size_px`. Pass the same explicit value for both when no scaling is needed; this avoids a normalization warning and second acknowledgement call. Rem normalization does not rescale media-query widths, so author those widths for the target site.

## Other conversion work

Use `convert-html-css-to-bricks-data` only when the task needs converted data without immediately replacing one known empty page: snippets, component authoring, CSS-only reconciliation, reusable globals, or manual Bricks-specific wiring. Its output is read-only and must be reviewed before persistence.

For these advanced routes, read [full-guide.md](references/full-guide.md) before acting. It covers write preconditions, global classes and variables, CSS-only conversion, executable-content safety, source rendering fidelity, dynamic/nestable element limits, and post-conversion quality checks.

## Academy reference

For converting HTML/CSS to Bricks:
- **HTML Import**: https://academy.bricksbuilder.io/chapters/the-builder/#html-import
- **CSS Mapping**: https://academy.bricksbuilder.io/chapters/theme-styles/#css-mapping
- **Element Conversion**: https://academy.bricksbuilder.io/chapters/elements/#conversion

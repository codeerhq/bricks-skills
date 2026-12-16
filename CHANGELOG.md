# Bricks Skills Changelog

## 0.2.1

- Return the complete JSON when piping a large schema from `get-schema.mjs` into another tool.
- Refresh the bundled schemas for Bricks 2.5.1, including logical spacing and position controls. The export corrects the repeater field type list to match runtime support for icons.
- Explain how to preserve native icon values in repeater properties, condition row IDs in templates, and chained pseudo selectors in Bricks 2.5.1.

## 0.2.0

Aligned with Bricks 2.5. Guidance for Bricks 2.4 sites is unchanged unless noted.

- Apply ratio changes to an existing scale with `generate-scale-variables` and `save: true` in Bricks 2.5. New scales and step changes still persist previewed rows through `set-global-variables`.
- Add duplicate global data ID listing and repair to `bricks-maintenance`.
- Correct the query loop type discovery ability name in `bricks-dynamic-data` to `list-query-loop-types`.
- Explain mobile-first responsive setting keys (`<key>:<baseKey>`) and keep non-responsive settings unsuffixed.
- Add `bricks-drafts` for experimental drafts, site versions, design alternatives, comparisons, review links, publishing and undo in Bricks 2.5. Agents never fall back to live writes when a draft was requested.
- Use global data revisions in Bricks 2.5 to undo or restore deleted classes, variables, palettes, components and theme styles; transfer-package backups remain the path on older sites.
- Pass `expectedOwnership` when updating or deleting a custom font in Bricks 2.5.
- Check `get-global-class-usage` before renaming or deleting a global class, and bulk-assign component categories with `assign-component-category`.
- Document Filter Manager global filters, the Geolocation filter and distance sorting; linked global filters cannot be transferred yet.
- Document cookie element conditions, copy to clipboard, set text, slider playback and Lottie interaction actions, footer reveal, the `:label` dynamic data modifier, time-only form pickers, field descriptions and repeater component properties.
- Explain that Code element and Query Editor PHP errors in Bricks 2.5 are shown only to users who can execute code.
- Note that Bricks abilities are no longer experimental in Bricks 2.5, and list the new drafts and Filter Manager Builder permissions and settings.
- Refresh bundled element and settings schemas from Bricks 2.5, including Lottie, Filter - Geolocation, slider and carousel arrow controls, and API query settings.
- Update Bricks source line references that moved in 2.5.

## 0.1.5

- Note that Bricks 2.4.5 element-writing abilities and revision restores preserve backslashes in string settings; on 2.4.4 and older, read back values containing backslashes.
- Explain how to enable the checkout coupon and login elements when an advanced Woo checkout setup on Bricks 2.4.4 or older leaves them disabled.
- Update Bricks source line references that moved in 2.4.5.

## 0.1.4

- Refresh bundled element and settings schemas from Bricks 2.4.4, including controls added since 2.4.0 such as Map render mode and Product Stock visibility.
- Explain when abilities sign SVG Code sources in Bricks 2.4.4 and when they save unsigned.
- Note that rejected SVG uploads should be fixed rather than retried.
- Update Bricks source line references that moved in 2.4.4.

## 0.1.3

- Clarify that configured form dynamic tags render while visitor-submitted values stay literal in Bricks 2.4.3 and later.
- Preserve variable-font weight ranges and Unicode subset descriptors when editing font faces; document initial font faces on creation.
- Review top-level transfer permission warnings and explain when SVG permissions omit Icon Manager data from inspection.

## 0.1.2

- Correct custom-font list results and native typography references; distinguish applying an existing font from managing its files.
- Clarify theme styles, reusable classes, local controls and custom CSS, with variable and palette details in focused references.
- Explain Query Filters enablement, authorized MCP reindexing and verification of rendered options.
- Preserve unrelated content in file edits and use removal acknowledgments when advertised by the connected site's schema.
- Clarify when native elements, components or custom elements fit the requested behavior.

## 0.1.1

- Keep Nav Nested and Dropdown wrapper trees valid in Bricks 2.4.2, using the runtime `nestableChildren` defaults without replacing authored content.
- Account for permission-filtered component usage in Bricks 2.4.1: preserve deletion impact review and avoid treating visible references as a complete site-wide count.

## 0.1.0

- Tighten discovery descriptions across all 45 skills and move conditional form, hook and provider details into references.
- Preserve inspection scope, existing-page insertion, shared design resources and actual breakpoint/loop context.
- Correct child-theme, custom-element, custom-tag, Sidebar, color-control and form recipes; remove unsupported credential-storage and performance claims.
- Add executable recipe tests and workflow evaluation cases; keep stable installations on stable release discovery.

- Align existing skills and bundled schemas with Bricks 2.4 stable.
- Document CSS, JavaScript, and PHP ability permissions, PHP opt-in migration, and partial HTML/CSS imports.
- Correct transfer-package custom-code restrictions, responsive style keys, WooCommerce cart tags and account state repair, form action conditions, and deferred Turnstile.
- Include File element guidance and the cart-content interaction trigger.
- Correct Code snippet versus execution behavior, nested slide loops, and the Tabs open-index setting.
- Preserve explicit user naming and authorization, and keep compatibility checks read-only outside authorized test fixtures.


## 0.1.0-beta.3

- Updates the skills for the Bricks 2.4 Beta 3 ability surface and editing workflows.
- Adds the file-oriented agent repository workflow for fast exact-target edits and durable multi-resource refactors.
- Updates design-system editing guidance for current ownership and digest checks, lock and category requirements, and explicit orphan/removal acknowledgements.
- Adds complete component digest preconditions and safe slot/deletion review guidance.
- Corrects palette, variable-category, breakpoint, pseudo-class, and shade-generation examples to use current read-before-write values.
- Treats scale generation as preview-only and routes persistence through guarded variable/category abilities.
- Documents compact enabled-only ability status results and exact/detailed disabled-state diagnostics.
- Improves HTML/CSS migration guidance for root-font normalization, browser-default semantic styles, code-sensitive output, scoped CSS, and rendered parity checks.
- Removes duplicated per-skill update checks from task execution; release upgrades are now explicit so ordinary Bricks work stays reproducible and avoids an extra shell/network check.
- Prevents update checks and upgrades from treating an older release as newer; explicit downgrades now require user intent.
- Ensures release-managed installs are pinned to the published release tag even when `main` reports the same package version.

## 0.1.0-beta.2

- Replaces removed global-data rollback instructions with the unified transfer-package backup and restore flow.
- Routes element catalog and schema lookups through the MCP dispatcher when they are not named direct tools.
- Makes the self-updater fail closed when local changes cannot be stashed or the worktree remains dirty, while supporting Git worktree installs.
- Adds package-contract validation, updater regression tests, and GitHub Actions checks for every push and pull request.
- Documents Codex and shared agent global skill directories for manual installs.

## 0.1.0-beta.1

- Documents WP-CLI as another transport for Bricks abilities while keeping MCP as the default skill workflow.
- Updates Bricks AI screen references to match the current `Bricks > AI` location.
- Documents the required `light`, `dark`, and `transparent` keys for scale categories in design-system guidance.

## 0.1.0-alpha.9

- Updates import/export guidance for the unified MCP transfer package flow.
- Documents list, export, inspect, and import abilities with explicit item selection and hash-checked imports.
- Adds safety guidance for conflicts, sensitive settings, code-bearing payloads, media import, and legacy tool avoidance.

## 0.1.0-alpha.8

- Prefixes public skill IDs and folders with `bricks-` to avoid collisions in mixed public skill environments.
- Updates the Claude Code marketplace manifest and README skill list to use the prefixed IDs.
- Keeps existing `bricks-settings` and `bricks-skills-update` IDs unchanged.

## 0.1.0-alpha.7

- Adds the mega-menus skill covering Bricks-native Nav Nested plus Dropdown mega menus and WordPress menu-backed mega menu setup.
- Documents the default decision path, menu-template assignment, safe WordPress menu editing, and verification checks for rich header navigation.
- Cross-links mega-menu guidance from start-here, headers-footers, and nestable-elements.

## 0.1.0-alpha.6

- Adds Bricks 2.4 WooCommerce setup guidance for the new MCP setup, status, and setup option abilities.
- Documents classic versus experimental modular Woo setup, safe page reuse/overwrite rules, and v2 state-element handling.
- Refreshes bundled element schemas to the Bricks 2.4 schema set, including advanced modular WooCommerce elements.

## 0.1.0-alpha.5

- Syncs the bundled color palette schema reference with the current Bricks MCP contract.
- Documents builder-shaped transparent palette shades with `light` or `dark` values.
- Adds palette shade metadata fields for dark mode, parent relationships, shade type, index, and utility classes.

## 0.1.0-alpha.4

- Clarifies component class properties as single-select by default and multi-select only with `multiple: true`.
- Documents class preset option IDs and `replace: true` behavior for component variants.
- Tightens the bundled component schema so class-property options require stable IDs.

## 0.1.0-alpha.3

- Adds element conditions guidance and interaction read/write verification.
- Expands component guidance for properties, slots, nested components, import/export safety, and reuse.
- Improves query-loop, element ID, and schema lookup guidance.

## 0.1.0-alpha.2

- Adds breakpoint awareness guidance for compact design context.
- Documents native Container and Block hints for HTML/CSS conversion.
- Clarifies Container usage as the section-level site-width wrapper, and avoids nested Containers or Sections.

## 0.1.0-alpha.1

- Adds concise guidance for batch element updates and verify-after-write checks.
- Recommends compact media searches before fetching full attachment detail.
- Clarifies when batching same-post element setting edits is appropriate.

## 0.1.0-alpha.0

- Initial Bricks skills pack.
- Adds the Bricks-owned update checker and upgrade skill.
- Uses GitHub Releases as the update channel.
- Includes the full GPL-2.0 license text.

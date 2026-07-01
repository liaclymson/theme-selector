# Theme Selector Bible

Static library for CSS theme presets. It is self-contained: the app reads generated data from
`data/theme-reference.js`, and the generator reads only local collections in `collections/*`.

Open `index.html` directly in a browser. No dev server is required.

## Current Library

- `Automaker`: 40 Appearance presets, 20 dark, 20 light, 69 unique CSS variables.

## Files

- `index.html`: preset browser and component preview app.
- `styles.css`: UI and preview styling.
- `app.js`: filters, application grouping, preset selection, CSS variable application.
- `collections/automaker/theme-library.json`: autonomous archived Automaker collection.
- `data/theme-reference.js`: generated browser data used by the app.
- `docs/theme-library-reference.md`: long-form reference table.
- `docs/theme-library-reference.csv`: spreadsheet-friendly long table.
- `scripts/generate-theme-library.mjs`: rebuilds data and docs from local collections.
- `scripts/import-css-theme-library.mjs`: imports CSS custom-property themes from local files or URLs.

## Regenerate The Library

```bash
cd /Users/admin/mekko/workshop/theme-selector
node scripts/generate-theme-library.mjs
```

`scripts/generate-appearance-reference.mjs` is kept as a compatibility alias and calls the library
generator.

## Import Another App Or Site

```bash
cd /Users/admin/mekko/workshop/theme-selector
node scripts/import-css-theme-library.mjs \
  --app-id my-app \
  --app-name "My App" \
  --input /path/to/theme.css

node scripts/generate-theme-library.mjs
```

The importer also accepts `https://...` CSS URLs when network access is available.
Local `.html` files are accepted too: inline `<style>` blocks are extracted automatically before
theme analysis.

## Scan From The App

The sidebar has a `Scan app/site` panel. You can paste CSS, upload one or more `.css` files, select
a local folder of CSS/HTML files, or enter a public CSS/site URL. Browser scans normalize common design
token names (`--bg-primary`, `--text-primary`, `--surface-*`, `--accent`, status colors, fonts,
radius, shadows, etc.) into the product UI tokens used by the preview/export. Theme overrides are
composed with the nearest base theme, so a light block like `[data-theme="light"]` inherits shared
variables from `:root`. Browser scans are merged into the selector immediately and saved in
`localStorage`; they do not write to `collections/*`.

Scans also infer component and layout recipes from non-token CSS selectors. The scanner groups
classes such as `.btn`, `.card`, `.badge`, `.cmd`, `.preview`, `.header`, or `.grid` into UI roles,
stores source selectors in the design package, and adapts the component preview when a clear app
profile is detected. For example, a localhost supervisor dashboard produces a compact supervisor
preview with port badges, process details, danger actions, mono command fields, and preview panels
instead of only the generic component set.

Use the CLI importer above when the scan should become a permanent collection. The CLI importer uses
the same token normalization and theme composition as the browser scanner. URL scans are limited by
normal browser CORS rules, so authenticated apps or sites that block cross-origin fetches usually
need CSS paste, CSS upload/folder selection, or the CLI importer.

## Export A Design Package

The app can export the selected preset as a Design Package:

- `Export Design Package`: downloads a JSON file with source metadata, CSS variables, token
  coverage, typography defaults, component recipes, fidelity notes, and embedded CSS.
- `Export package CSS`: downloads a CSS file with the selected theme variables plus reusable
  product UI recipes (`.dp-settings-card`, `.dp-theme-option`, `.dp-input`, action buttons, tabs,
  running indicators, etc.).

The Design Package is intentionally broader than raw CSS variables. Exact visual reproduction in a
new app requires both the variables and the component recipes that describe how to consume them:
opacity ratios, borders, gradients, hover/focus/active states, shadows, radius, and typography.

For Automaker presets, typography is exported with the application defaults (`Geist Sans` and
`Geist Mono`) unless the scanned theme CSS contains explicit `--font-*` tokens. Load those fonts in
the target app before importing the generated package CSS.

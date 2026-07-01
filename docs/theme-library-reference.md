# Theme Selector Library Reference

Autonomous theme preset library generated from `collections/*/theme-library.json`. Each collection is grouped by analyzed application or site.

## Coverage

| Item | Count |
|---|---:|
| Applications | 3 |
| Presets | 43 |
| Dark presets | 22 |
| Light presets | 21 |
| Unique CSS variables | 105 |
| Preset-variable rows | 2456 |

## Applications

| Application | ID | Kind | Source | Profile | Presets | Variables | Recipes | Rows |
|---|---|---|---|---|---:|---:|---:|---:|
| Agentic OS | `agentic-os` | css-source | ../tool-tests/agentic-os/dashboard/styles.css |  | 2 | 80 | 0 | 160 |
| Automaker | `automaker` | web-app | Automaker Settings > Appearance |  | 40 | 69 | 0 | 2243 |
| Localhost Supervisor | `localhost-supervisor` | css-source | ../localhost-supervisor/public/index.html | supervisor-dashboard | 1 | 53 | 36 | 53 |

## Preset Index

| Application | Type | Preset value | Label | Source selector | Source file | Variables |
|---|---|---|---|---|---|---:|
| Agentic OS | Dark | `default` | Default | `:root` | `../tool-tests/agentic-os/dashboard/styles.css` | 80 |
| Agentic OS | Light | `light` | Light | `[data-theme="light"]` | `../tool-tests/agentic-os/dashboard/styles.css` | 80 |
| Automaker | Dark | `dark` | Dark | `:root.dark` | `archived-source/apps/ui/src/styles/themes/dark.css` | 65 |
| Automaker | Dark | `ayu-dark` | Ayu Dark | `.ayu-dark` | `archived-source/apps/ui/src/styles/themes/ayu-dark.css` | 49 |
| Automaker | Dark | `ayu-mirage` | Ayu Mirage | `.ayu-mirage` | `archived-source/apps/ui/src/styles/themes/ayu-mirage.css` | 49 |
| Automaker | Dark | `catppuccin` | Catppuccin | `.catppuccin` | `archived-source/apps/ui/src/styles/themes/catppuccin.css` | 49 |
| Automaker | Dark | `dracula` | Dracula | `.dracula` | `archived-source/apps/ui/src/styles/themes/dracula.css` | 49 |
| Automaker | Dark | `ember` | Ember | `.ember` | `archived-source/apps/ui/src/styles/themes/ember.css` | 49 |
| Automaker | Dark | `forest` | Forest | `.forest` | `archived-source/apps/ui/src/styles/themes/forest.css` | 65 |
| Automaker | Dark | `gray` | Gray | `.gray` | `archived-source/apps/ui/src/styles/themes/gray.css` | 60 |
| Automaker | Dark | `gruvbox` | Gruvbox | `.gruvbox` | `archived-source/apps/ui/src/styles/themes/gruvbox.css` | 49 |
| Automaker | Dark | `matcha` | Matcha | `.matcha` | `archived-source/apps/ui/src/styles/themes/matcha.css` | 62 |
| Automaker | Dark | `monokai` | Monokai | `.monokai` | `archived-source/apps/ui/src/styles/themes/monokai.css` | 49 |
| Automaker | Dark | `nord` | Nord | `.nord` | `archived-source/apps/ui/src/styles/themes/nord.css` | 49 |
| Automaker | Dark | `ocean` | Ocean | `.ocean` | `archived-source/apps/ui/src/styles/themes/ocean.css` | 65 |
| Automaker | Dark | `onedark` | One Dark | `.onedark` | `archived-source/apps/ui/src/styles/themes/onedark.css` | 49 |
| Automaker | Dark | `red` | Red | `.red` | `archived-source/apps/ui/src/styles/themes/red.css` | 49 |
| Automaker | Dark | `retro` | Retro | `.retro` | `archived-source/apps/ui/src/styles/themes/retro.css` | 51 |
| Automaker | Dark | `solarized` | Solarized Dark | `.solarized` | `archived-source/apps/ui/src/styles/themes/solarized.css` | 49 |
| Automaker | Dark | `sunset` | Sunset | `.sunset` | `archived-source/apps/ui/src/styles/themes/sunset.css` | 60 |
| Automaker | Dark | `synthwave` | Synthwave | `.synthwave` | `archived-source/apps/ui/src/styles/themes/synthwave.css` | 49 |
| Automaker | Dark | `tokyonight` | Tokyo Night | `.tokyonight` | `archived-source/apps/ui/src/styles/themes/tokyonight.css` | 49 |
| Automaker | Light | `light` | Light | `:root.light` | `archived-source/apps/ui/src/styles/global.css` | 49 |
| Automaker | Light | `ayu-light` | Ayu Light | `.ayu-light` | `archived-source/apps/ui/src/styles/themes/ayu-light.css` | 49 |
| Automaker | Light | `blossom` | Blossom | `.blossom` | `archived-source/apps/ui/src/styles/themes/blossom.css` | 60 |
| Automaker | Light | `bluloco` | Bluloco | `.bluloco` | `archived-source/apps/ui/src/styles/themes/bluloco.css` | 60 |
| Automaker | Light | `cream` | Cream | `.cream` | `archived-source/apps/ui/src/styles/themes/cream.css` | 60 |
| Automaker | Light | `feather` | Feather | `.feather` | `archived-source/apps/ui/src/styles/themes/feather.css` | 60 |
| Automaker | Light | `github` | GitHub | `.github` | `archived-source/apps/ui/src/styles/themes/github.css` | 60 |
| Automaker | Light | `gruvboxlight` | Gruvbox Light | `.gruvboxlight` | `archived-source/apps/ui/src/styles/themes/gruvboxlight.css` | 60 |
| Automaker | Light | `lavender` | Lavender | `.lavender` | `archived-source/apps/ui/src/styles/themes/lavender.css` | 60 |
| Automaker | Light | `mint` | Mint | `.mint` | `archived-source/apps/ui/src/styles/themes/mint.css` | 60 |
| Automaker | Light | `nordlight` | Nord Light | `.nordlight` | `archived-source/apps/ui/src/styles/themes/nordlight.css` | 60 |
| Automaker | Light | `onelight` | One Light | `.onelight` | `archived-source/apps/ui/src/styles/themes/onelight.css` | 60 |
| Automaker | Light | `paper` | Paper | `.paper` | `archived-source/apps/ui/src/styles/themes/paper.css` | 60 |
| Automaker | Light | `peach` | Peach | `.peach` | `archived-source/apps/ui/src/styles/themes/peach.css` | 60 |
| Automaker | Light | `rose` | Rose | `.rose` | `archived-source/apps/ui/src/styles/themes/rose.css` | 60 |
| Automaker | Light | `sand` | Sand | `.sand` | `archived-source/apps/ui/src/styles/themes/sand.css` | 60 |
| Automaker | Light | `sepia` | Sepia | `.sepia` | `archived-source/apps/ui/src/styles/themes/sepia.css` | 60 |
| Automaker | Light | `sky` | Sky | `.sky` | `archived-source/apps/ui/src/styles/themes/sky.css` | 60 |
| Automaker | Light | `snow` | Snow | `.snow` | `archived-source/apps/ui/src/styles/themes/snow.css` | 60 |
| Automaker | Light | `solarizedlight` | Solarized Light | `.solarizedlight` | `archived-source/apps/ui/src/styles/themes/solarizedlight.css` | 60 |
| Localhost Supervisor | Dark | `default` | Default | `:root` | `../localhost-supervisor/public/index.html` | 53 |

## CSS Variable Inventory

| Variable | Category | Presets defining it | Applications |
|---|---|---:|---:|
| `--accent` | Tone | 42 | 2 |
| `--accent-foreground` | Tone | 43 | 3 |
| `--accent-glow` | Tone | 2 | 1 |
| `--accent-light` | Tone | 2 | 1 |
| `--action-commit` | Action | 43 | 3 |
| `--action-commit-hover` | Action | 43 | 3 |
| `--action-followup` | Action | 43 | 3 |
| `--action-followup-hover` | Action | 43 | 3 |
| `--action-verify` | Action | 43 | 3 |
| `--action-verify-hover` | Action | 43 | 3 |
| `--action-view` | Action | 43 | 3 |
| `--action-view-hover` | Action | 42 | 2 |
| `--background` | Background | 43 | 3 |
| `--background-50` | Background | 40 | 1 |
| `--background-80` | Background | 40 | 1 |
| `--background-secondary` | Background | 1 | 1 |
| `--background-tertiary` | Background | 1 | 1 |
| `--bg` | Other | 1 | 1 |
| `--bg-card` | Other | 2 | 1 |
| `--bg-card-hover` | Other | 2 | 1 |
| `--bg-input` | Other | 2 | 1 |
| `--bg-primary` | Other | 2 | 1 |
| `--bg-secondary` | Other | 2 | 1 |
| `--blue` | Other | 3 | 2 |
| `--blue-dim` | Other | 2 | 1 |
| `--border` | Border/Input | 43 | 3 |
| `--border-glass` | Border/Input | 40 | 1 |
| `--border-hover` | Border/Input | 2 | 1 |
| `--brand-400` | Brand | 43 | 3 |
| `--brand-500` | Brand | 43 | 3 |
| `--brand-600` | Brand | 41 | 2 |
| `--card` | Surface | 43 | 3 |
| `--card-foreground` | Surface | 43 | 3 |
| `--chart-1` | Chart | 43 | 3 |
| `--chart-2` | Chart | 43 | 3 |
| `--chart-3` | Chart | 42 | 2 |
| `--chart-4` | Chart | 42 | 2 |
| `--chart-5` | Chart | 43 | 3 |
| `--destructive` | Destructive | 40 | 1 |
| `--font` | Font | 2 | 1 |
| `--font-mono` | Font | 3 | 2 |
| `--font-sans` | Font | 4 | 3 |
| `--foreground` | Text | 43 | 3 |
| `--foreground-muted` | Text | 43 | 3 |
| `--foreground-secondary` | Text | 43 | 3 |
| `--green` | Other | 3 | 2 |
| `--green-dim` | Other | 2 | 1 |
| `--input` | Border/Input | 43 | 3 |
| `--mono` | Other | 1 | 1 |
| `--muted` | Tone | 43 | 3 |
| `--muted-foreground` | Tone | 43 | 3 |
| `--orange` | Other | 1 | 1 |
| `--pink` | Other | 2 | 1 |
| `--popover` | Surface | 43 | 3 |
| `--popover-foreground` | Surface | 43 | 3 |
| `--primary` | Brand | 43 | 3 |
| `--primary-foreground` | Brand | 43 | 3 |
| `--purple` | Other | 2 | 1 |
| `--radius` | Border/Input | 4 | 3 |
| `--radius-lg` | Other | 2 | 1 |
| `--radius-sm` | Other | 2 | 1 |
| `--red` | Other | 3 | 2 |
| `--red-dim` | Other | 2 | 1 |
| `--ring` | Border/Input | 43 | 3 |
| `--running-indicator` | Running | 43 | 3 |
| `--running-indicator-text` | Running | 43 | 3 |
| `--sans` | Other | 1 | 1 |
| `--secondary` | Tone | 43 | 3 |
| `--secondary-foreground` | Tone | 43 | 3 |
| `--shadow` | Shadow | 2 | 1 |
| `--shadow-lg` | Shadow | 5 | 2 |
| `--shadow-md` | Shadow | 3 | 1 |
| `--shadow-sm` | Shadow | 3 | 1 |
| `--shadow-xl` | Shadow | 3 | 1 |
| `--shadow-xs` | Shadow | 3 | 1 |
| `--sidebar` | Sidebar | 42 | 2 |
| `--sidebar-accent` | Sidebar | 42 | 2 |
| `--sidebar-accent-foreground` | Sidebar | 43 | 3 |
| `--sidebar-border` | Sidebar | 43 | 3 |
| `--sidebar-foreground` | Sidebar | 43 | 3 |
| `--sidebar-primary` | Sidebar | 40 | 1 |
| `--sidebar-primary-foreground` | Sidebar | 40 | 1 |
| `--sidebar-ring` | Sidebar | 40 | 1 |
| `--sidebar-width` | Sidebar | 2 | 1 |
| `--status-backlog` | Status | 24 | 1 |
| `--status-error` | Status | 27 | 3 |
| `--status-error-bg` | Status | 26 | 2 |
| `--status-in-progress` | Status | 24 | 1 |
| `--status-info` | Status | 27 | 3 |
| `--status-info-bg` | Status | 26 | 2 |
| `--status-success` | Status | 27 | 3 |
| `--status-success-bg` | Status | 26 | 2 |
| `--status-waiting` | Status | 24 | 1 |
| `--status-warning` | Status | 26 | 2 |
| `--status-warning-bg` | Status | 26 | 2 |
| `--surface` | Other | 1 | 1 |
| `--surface-2` | Other | 1 | 1 |
| `--text` | Other | 1 | 1 |
| `--text-dim` | Other | 1 | 1 |
| `--text-muted` | Other | 2 | 1 |
| `--text-primary` | Other | 2 | 1 |
| `--text-secondary` | Other | 2 | 1 |
| `--transition` | Other | 2 | 1 |
| `--yellow` | Other | 2 | 1 |
| `--yellow-dim` | Other | 2 | 1 |

## Preset Variables

| Application | Preset value | Label | Type | Category | CSS variable | Value | Source selector |
|---|---|---|---|---|---|---|---|
| Agentic OS | `default` | Default | Dark | Background | `--bg-primary` | `#0d1117` | `:root` |
| Agentic OS | `default` | Default | Dark | Background | `--bg-secondary` | `#151b24` | `:root` |
| Agentic OS | `default` | Default | Dark | Background | `--bg-card` | `#1c2333` | `:root` |
| Agentic OS | `default` | Default | Dark | Background | `--bg-card-hover` | `#232b3e` | `:root` |
| Agentic OS | `default` | Default | Dark | Background | `--bg-input` | `#0d1117` | `:root` |
| Agentic OS | `default` | Default | Dark | Border/Input | `--border` | `#293042` | `:root` |
| Agentic OS | `default` | Default | Dark | Border/Input | `--border-hover` | `#4a5280` | `:root` |
| Agentic OS | `default` | Default | Dark | Text | `--text-primary` | `#e6edf3` | `:root` |
| Agentic OS | `default` | Default | Dark | Text | `--text-secondary` | `#8b949e` | `:root` |
| Agentic OS | `default` | Default | Dark | Text | `--text-muted` | `#5d6570` | `:root` |
| Agentic OS | `default` | Default | Dark | Brand | `--accent` | `#6c5ce7` | `:root` |
| Agentic OS | `default` | Default | Dark | Brand | `--accent-light` | `#8b7cf7` | `:root` |
| Agentic OS | `default` | Default | Dark | Brand | `--accent-glow` | `rgba(108, 92, 231, 0.25)` | `:root` |
| Agentic OS | `default` | Default | Dark | Status | `--green` | `#00d4aa` | `:root` |
| Agentic OS | `default` | Default | Dark | Other | `--green-dim` | `rgba(0, 212, 170, 0.15)` | `:root` |
| Agentic OS | `default` | Default | Dark | Status | `--red` | `#ff4757` | `:root` |
| Agentic OS | `default` | Default | Dark | Other | `--red-dim` | `rgba(255, 71, 87, 0.15)` | `:root` |
| Agentic OS | `default` | Default | Dark | Status | `--yellow` | `#ffa502` | `:root` |
| Agentic OS | `default` | Default | Dark | Other | `--yellow-dim` | `rgba(255, 165, 2, 0.15)` | `:root` |
| Agentic OS | `default` | Default | Dark | Status | `--blue` | `#45aaf2` | `:root` |
| Agentic OS | `default` | Default | Dark | Other | `--blue-dim` | `rgba(69, 170, 242, 0.15)` | `:root` |
| Agentic OS | `default` | Default | Dark | Status | `--pink` | `#fd79a8` | `:root` |
| Agentic OS | `default` | Default | Dark | Status | `--purple` | `#a29bfe` | `:root` |
| Agentic OS | `default` | Default | Dark | Other | `--radius-sm` | `6px` | `:root` |
| Agentic OS | `default` | Default | Dark | Border/Input | `--radius` | `10px` | `:root` |
| Agentic OS | `default` | Default | Dark | Other | `--radius-lg` | `16px` | `:root` |
| Agentic OS | `default` | Default | Dark | Shadow | `--shadow` | `0 4px 24px rgba(0, 0, 0, 0.3)` | `:root` |
| Agentic OS | `default` | Default | Dark | Shadow | `--shadow-lg` | `0 8px 48px rgba(0, 0, 0, 0.4)` | `:root` |
| Agentic OS | `default` | Default | Dark | Other | `--transition` | `all 0.25s cubic-bezier(0.4, 0, 0.2, 1)` | `:root` |
| Agentic OS | `default` | Default | Dark | Font | `--font` | `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif` | `:root` |
| Agentic OS | `default` | Default | Dark | Font | `--font-mono` | `'JetBrains Mono', 'Fira Code', 'SF Mono', monospace` | `:root` |
| Agentic OS | `default` | Default | Dark | Sidebar | `--sidebar-width` | `260px` | `:root` |
| Agentic OS | `default` | Default | Dark | Background | `--background` | `#0d1117` | `:root` |
| Agentic OS | `default` | Default | Dark | Text | `--foreground` | `#e6edf3` | `:root` |
| Agentic OS | `default` | Default | Dark | Text | `--foreground-secondary` | `#8b949e` | `:root` |
| Agentic OS | `default` | Default | Dark | Text | `--foreground-muted` | `#5d6570` | `:root` |
| Agentic OS | `default` | Default | Dark | Surface | `--card` | `#1c2333` | `:root` |
| Agentic OS | `default` | Default | Dark | Surface | `--card-foreground` | `#e6edf3` | `:root` |
| Agentic OS | `default` | Default | Dark | Surface | `--popover` | `#151b24` | `:root` |
| Agentic OS | `default` | Default | Dark | Surface | `--popover-foreground` | `#e6edf3` | `:root` |
| Agentic OS | `default` | Default | Dark | Brand | `--primary` | `#6c5ce7` | `:root` |
| Agentic OS | `default` | Default | Dark | Brand | `--brand-500` | `#6c5ce7` | `:root` |
| Agentic OS | `default` | Default | Dark | Brand | `--brand-400` | `#8b7cf7` | `:root` |
| Agentic OS | `default` | Default | Dark | Tone | `--secondary` | `#151b24` | `:root` |
| Agentic OS | `default` | Default | Dark | Tone | `--secondary-foreground` | `#e6edf3` | `:root` |
| Agentic OS | `default` | Default | Dark | Tone | `--muted` | `#232b3e` | `:root` |
| Agentic OS | `default` | Default | Dark | Tone | `--muted-foreground` | `#8b949e` | `:root` |
| Agentic OS | `default` | Default | Dark | Brand | `--accent-foreground` | `#e6edf3` | `:root` |
| Agentic OS | `default` | Default | Dark | Border/Input | `--input` | `#0d1117` | `:root` |
| Agentic OS | `default` | Default | Dark | Border/Input | `--ring` | `#6c5ce7` | `:root` |
| Agentic OS | `default` | Default | Dark | Font | `--font-sans` | `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif` | `:root` |
| Agentic OS | `default` | Default | Dark | Status | `--status-success` | `#00d4aa` | `:root` |
| Agentic OS | `default` | Default | Dark | Background | `--status-success-bg` | `rgba(0, 212, 170, 0.15)` | `:root` |
| Agentic OS | `default` | Default | Dark | Status | `--status-warning` | `#ffa502` | `:root` |
| Agentic OS | `default` | Default | Dark | Background | `--status-warning-bg` | `rgba(255, 165, 2, 0.15)` | `:root` |
| Agentic OS | `default` | Default | Dark | Status | `--status-error` | `#ff4757` | `:root` |
| Agentic OS | `default` | Default | Dark | Background | `--status-error-bg` | `rgba(255, 71, 87, 0.15)` | `:root` |
| Agentic OS | `default` | Default | Dark | Status | `--status-info` | `#45aaf2` | `:root` |
| Agentic OS | `default` | Default | Dark | Background | `--status-info-bg` | `rgba(69, 170, 242, 0.15)` | `:root` |
| Agentic OS | `default` | Default | Dark | Chart | `--chart-1` | `#6c5ce7` | `:root` |
| Agentic OS | `default` | Default | Dark | Chart | `--chart-2` | `#00d4aa` | `:root` |
| Agentic OS | `default` | Default | Dark | Chart | `--chart-3` | `#ffa502` | `:root` |
| Agentic OS | `default` | Default | Dark | Chart | `--chart-4` | `#fd79a8` | `:root` |
| Agentic OS | `default` | Default | Dark | Chart | `--chart-5` | `#a29bfe` | `:root` |
| Agentic OS | `default` | Default | Dark | Sidebar | `--sidebar` | `#151b24` | `:root` |
| Agentic OS | `default` | Default | Dark | Sidebar | `--sidebar-foreground` | `#e6edf3` | `:root` |
| Agentic OS | `default` | Default | Dark | Sidebar | `--sidebar-accent` | `#232b3e` | `:root` |
| Agentic OS | `default` | Default | Dark | Sidebar | `--sidebar-accent-foreground` | `#8b7cf7` | `:root` |
| Agentic OS | `default` | Default | Dark | Sidebar | `--sidebar-border` | `#293042` | `:root` |
| Agentic OS | `default` | Default | Dark | Action | `--action-view` | `#6c5ce7` | `:root` |
| Agentic OS | `default` | Default | Dark | Action | `--action-view-hover` | `#8b7cf7` | `:root` |
| Agentic OS | `default` | Default | Dark | Action | `--action-verify` | `#00d4aa` | `:root` |
| Agentic OS | `default` | Default | Dark | Action | `--action-verify-hover` | `#00d4aa` | `:root` |
| Agentic OS | `default` | Default | Dark | Action | `--action-followup` | `#45aaf2` | `:root` |
| Agentic OS | `default` | Default | Dark | Action | `--action-followup-hover` | `#45aaf2` | `:root` |
| Agentic OS | `default` | Default | Dark | Action | `--action-commit` | `#00d4aa` | `:root` |
| Agentic OS | `default` | Default | Dark | Action | `--action-commit-hover` | `#00d4aa` | `:root` |
| Agentic OS | `default` | Default | Dark | Running | `--running-indicator` | `#6c5ce7` | `:root` |
| Agentic OS | `default` | Default | Dark | Running | `--running-indicator-text` | `#8b7cf7` | `:root` |
| Agentic OS | `default` | Default | Dark | Brand | `--primary-foreground` | `#ffffff` | `:root` |
| Agentic OS | `light` | Light | Light | Background | `--bg-primary` | `#f0f2f8` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Background | `--bg-secondary` | `#ffffff` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Background | `--bg-card` | `#ffffff` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Background | `--bg-card-hover` | `#f5f7fe` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Background | `--bg-input` | `#f0f2f8` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Border/Input | `--border` | `#e2e5f0` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Border/Input | `--border-hover` | `#6c5ce7` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Text | `--text-primary` | `#1a1d2e` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Text | `--text-secondary` | `#6b7194` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Text | `--text-muted` | `#9ea3c0` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Brand | `--accent` | `#6c5ce7` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Brand | `--accent-light` | `#8b7cf7` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Brand | `--accent-glow` | `rgba(108, 92, 231, 0.25)` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Status | `--green` | `#00d4aa` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Other | `--green-dim` | `rgba(0, 212, 170, 0.15)` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Status | `--red` | `#ff4757` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Other | `--red-dim` | `rgba(255, 71, 87, 0.15)` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Status | `--yellow` | `#ffa502` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Other | `--yellow-dim` | `rgba(255, 165, 2, 0.15)` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Status | `--blue` | `#45aaf2` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Other | `--blue-dim` | `rgba(69, 170, 242, 0.15)` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Status | `--pink` | `#fd79a8` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Status | `--purple` | `#a29bfe` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Other | `--radius-sm` | `6px` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Border/Input | `--radius` | `10px` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Other | `--radius-lg` | `16px` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Shadow | `--shadow` | `0 4px 24px rgba(0, 0, 0, 0.06)` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Shadow | `--shadow-lg` | `0 8px 48px rgba(0, 0, 0, 0.08)` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Other | `--transition` | `all 0.25s cubic-bezier(0.4, 0, 0.2, 1)` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Font | `--font` | `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Font | `--font-mono` | `'JetBrains Mono', 'Fira Code', 'SF Mono', monospace` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Sidebar | `--sidebar-width` | `260px` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Background | `--background` | `#f0f2f8` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Text | `--foreground` | `#1a1d2e` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Text | `--foreground-secondary` | `#6b7194` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Text | `--foreground-muted` | `#9ea3c0` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Surface | `--card` | `#ffffff` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Surface | `--card-foreground` | `#1a1d2e` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Surface | `--popover` | `#ffffff` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Surface | `--popover-foreground` | `#1a1d2e` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Brand | `--primary` | `#6c5ce7` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Brand | `--brand-500` | `#6c5ce7` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Brand | `--brand-400` | `#8b7cf7` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Tone | `--secondary` | `#ffffff` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Tone | `--secondary-foreground` | `#1a1d2e` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Tone | `--muted` | `#f5f7fe` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Tone | `--muted-foreground` | `#6b7194` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Brand | `--accent-foreground` | `#1a1d2e` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Border/Input | `--input` | `#f0f2f8` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Border/Input | `--ring` | `#6c5ce7` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Font | `--font-sans` | `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Status | `--status-success` | `#00d4aa` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Background | `--status-success-bg` | `rgba(0, 212, 170, 0.15)` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Status | `--status-warning` | `#ffa502` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Background | `--status-warning-bg` | `rgba(255, 165, 2, 0.15)` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Status | `--status-error` | `#ff4757` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Background | `--status-error-bg` | `rgba(255, 71, 87, 0.15)` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Status | `--status-info` | `#45aaf2` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Background | `--status-info-bg` | `rgba(69, 170, 242, 0.15)` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Chart | `--chart-1` | `#6c5ce7` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Chart | `--chart-2` | `#00d4aa` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Chart | `--chart-3` | `#ffa502` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Chart | `--chart-4` | `#fd79a8` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Chart | `--chart-5` | `#a29bfe` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Sidebar | `--sidebar` | `#ffffff` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Sidebar | `--sidebar-foreground` | `#1a1d2e` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Sidebar | `--sidebar-accent` | `#f5f7fe` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Sidebar | `--sidebar-accent-foreground` | `#8b7cf7` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Sidebar | `--sidebar-border` | `#e2e5f0` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Action | `--action-view` | `#6c5ce7` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Action | `--action-view-hover` | `#8b7cf7` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Action | `--action-verify` | `#00d4aa` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Action | `--action-verify-hover` | `#00d4aa` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Action | `--action-followup` | `#45aaf2` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Action | `--action-followup-hover` | `#45aaf2` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Action | `--action-commit` | `#00d4aa` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Action | `--action-commit-hover` | `#00d4aa` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Running | `--running-indicator` | `#6c5ce7` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Running | `--running-indicator-text` | `#8b7cf7` | `[data-theme="light"]` |
| Agentic OS | `light` | Light | Light | Brand | `--primary-foreground` | `#ffffff` | `[data-theme="light"]` |
| Automaker | `dark` | Dark | Dark | Background | `--background` | `oklch(0.04 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Background | `--background-50` | `oklch(0.04 0 0 / 0.5)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Background | `--background-80` | `oklch(0.04 0 0 / 0.8)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Text | `--foreground` | `oklch(1 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Text | `--foreground-secondary` | `oklch(0.588 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Text | `--foreground-muted` | `oklch(0.525 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Surface | `--card` | `oklch(0.14 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Surface | `--card-foreground` | `oklch(1 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Surface | `--popover` | `oklch(0.1 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Surface | `--popover-foreground` | `oklch(1 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Brand | `--primary` | `oklch(0.55 0.25 265)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Brand | `--primary-foreground` | `oklch(1 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Brand | `--brand-400` | `oklch(0.6 0.22 265)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Brand | `--brand-500` | `oklch(0.55 0.25 265)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Brand | `--brand-600` | `oklch(0.5 0.28 270)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Tone | `--secondary` | `oklch(1 0 0 / 0.05)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Tone | `--secondary-foreground` | `oklch(1 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Tone | `--muted` | `oklch(0.176 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Tone | `--muted-foreground` | `oklch(0.588 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Tone | `--accent` | `oklch(1 0 0 / 0.1)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Tone | `--accent-foreground` | `oklch(1 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Border/Input | `--border` | `oklch(0.176 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Border/Input | `--border-glass` | `oklch(1 0 0 / 0.1)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Destructive | `--destructive` | `oklch(0.6 0.25 25)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Border/Input | `--input` | `oklch(0.04 0 0 / 0.8)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Border/Input | `--ring` | `oklch(0.55 0.25 265)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Chart | `--chart-1` | `oklch(0.55 0.25 265)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Chart | `--chart-2` | `oklch(0.65 0.2 160)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Chart | `--chart-3` | `oklch(0.75 0.2 70)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Chart | `--chart-4` | `oklch(0.6 0.25 300)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Chart | `--chart-5` | `oklch(0.6 0.25 20)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Sidebar | `--sidebar` | `oklch(0.04 0 0 / 0.5)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Sidebar | `--sidebar-foreground` | `oklch(1 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Sidebar | `--sidebar-primary` | `oklch(0.55 0.25 265)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(1 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Sidebar | `--sidebar-accent` | `oklch(1 0 0 / 0.05)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(1 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Sidebar | `--sidebar-border` | `oklch(1 0 0 / 0.1)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Sidebar | `--sidebar-ring` | `oklch(0.55 0.25 265)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Action | `--action-view` | `oklch(0.6 0.25 265)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Action | `--action-view-hover` | `oklch(0.55 0.27 270)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Action | `--action-followup` | `oklch(0.6 0.2 230)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Action | `--action-followup-hover` | `oklch(0.55 0.22 230)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Action | `--action-commit` | `oklch(0.55 0.2 140)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Action | `--action-commit-hover` | `oklch(0.5 0.22 140)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Action | `--action-verify` | `oklch(0.55 0.2 140)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Action | `--action-verify-hover` | `oklch(0.5 0.22 140)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Running | `--running-indicator` | `oklch(0.6 0.25 265)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Running | `--running-indicator-text` | `oklch(0.65 0.22 265)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Status | `--status-success` | `oklch(0.65 0.2 140)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Status | `--status-success-bg` | `oklch(0.65 0.2 140 / 0.2)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Status | `--status-warning` | `oklch(0.75 0.15 70)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Status | `--status-warning-bg` | `oklch(0.75 0.15 70 / 0.2)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Status | `--status-error` | `oklch(0.65 0.22 25)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Status | `--status-error-bg` | `oklch(0.65 0.22 25 / 0.2)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Status | `--status-info` | `oklch(0.65 0.2 230)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Status | `--status-info-bg` | `oklch(0.65 0.2 230 / 0.2)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Status | `--status-backlog` | `oklch(0.6 0 0)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Status | `--status-in-progress` | `oklch(0.75 0.15 70)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Status | `--status-waiting` | `oklch(0.7 0.18 50)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Shadow | `--shadow-xs` | `0 1px 2px rgba(0, 0, 0, 0.3)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Shadow | `--shadow-sm` | `0 1px 3px rgba(0, 0, 0, 0.4), 0 1px 2px rgba(0, 0, 0, 0.3)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Shadow | `--shadow-md` | `0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -1px rgba(0, 0, 0, 0.3)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Shadow | `--shadow-lg` | `0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.2)` | `:root.dark` |
| Automaker | `dark` | Dark | Dark | Shadow | `--shadow-xl` | `0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.3)` | `:root.dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Background | `--background` | `oklch(0.12 0.02 250)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Background | `--background-50` | `oklch(0.12 0.02 250 / 0.5)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Background | `--background-80` | `oklch(0.12 0.02 250 / 0.8)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Text | `--foreground` | `oklch(0.95 0.01 90)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Text | `--foreground-secondary` | `oklch(0.75 0.02 240)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Text | `--foreground-muted` | `oklch(0.6 0.03 240)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Surface | `--card` | `oklch(0.15 0.02 250)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Surface | `--card-foreground` | `oklch(0.95 0.01 90)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Surface | `--popover` | `oklch(0.13 0.02 250)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Surface | `--popover-foreground` | `oklch(0.95 0.01 90)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Brand | `--primary` | `oklch(0.78 0.15 75)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Brand | `--primary-foreground` | `oklch(0.12 0.02 250)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Brand | `--brand-400` | `oklch(0.82 0.14 75)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Brand | `--brand-500` | `oklch(0.78 0.15 75)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Brand | `--brand-600` | `oklch(0.72 0.17 70)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Tone | `--secondary` | `oklch(0.18 0.02 250)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Tone | `--secondary-foreground` | `oklch(0.95 0.01 90)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Tone | `--muted` | `oklch(0.18 0.02 250)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Tone | `--muted-foreground` | `oklch(0.45 0.04 240)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Tone | `--accent` | `oklch(0.22 0.03 250)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Tone | `--accent-foreground` | `oklch(0.95 0.01 90)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Destructive | `--destructive` | `oklch(0.55 0.2 25)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Border/Input | `--border` | `oklch(0.2 0.02 250)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Border/Input | `--border-glass` | `oklch(0.78 0.15 75 / 0.3)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Border/Input | `--input` | `oklch(0.15 0.02 250)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Border/Input | `--ring` | `oklch(0.78 0.15 75)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Chart | `--chart-1` | `oklch(0.78 0.15 75)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Chart | `--chart-2` | `oklch(0.75 0.2 130)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Chart | `--chart-3` | `oklch(0.7 0.15 220)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Chart | `--chart-4` | `oklch(0.7 0.2 320)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Chart | `--chart-5` | `oklch(0.65 0.2 15)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Sidebar | `--sidebar` | `oklch(0.1 0.02 250)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.95 0.01 90)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Sidebar | `--sidebar-primary` | `oklch(0.78 0.15 75)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0.12 0.02 250)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Sidebar | `--sidebar-accent` | `oklch(0.18 0.02 250)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.95 0.01 90)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Sidebar | `--sidebar-border` | `oklch(0.2 0.02 250)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Sidebar | `--sidebar-ring` | `oklch(0.78 0.15 75)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Action | `--action-view` | `oklch(0.78 0.15 75)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Action | `--action-view-hover` | `oklch(0.72 0.17 70)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Action | `--action-followup` | `oklch(0.7 0.15 220)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Action | `--action-followup-hover` | `oklch(0.65 0.17 220)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Action | `--action-commit` | `oklch(0.75 0.2 130)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Action | `--action-commit-hover` | `oklch(0.7 0.22 130)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Action | `--action-verify` | `oklch(0.75 0.2 130)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Action | `--action-verify-hover` | `oklch(0.7 0.22 130)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Running | `--running-indicator` | `oklch(0.78 0.15 75)` | `.ayu-dark` |
| Automaker | `ayu-dark` | Ayu Dark | Dark | Running | `--running-indicator-text` | `oklch(0.82 0.14 75)` | `.ayu-dark` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Background | `--background` | `oklch(0.2 0.02 260)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Background | `--background-50` | `oklch(0.2 0.02 260 / 0.5)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Background | `--background-80` | `oklch(0.2 0.02 260 / 0.8)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Text | `--foreground` | `oklch(0.82 0.01 90)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Text | `--foreground-secondary` | `oklch(0.58 0.03 240)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Text | `--foreground-muted` | `oklch(0.52 0.04 240)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Surface | `--card` | `oklch(0.24 0.02 260)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Surface | `--card-foreground` | `oklch(0.82 0.01 90)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Surface | `--popover` | `oklch(0.18 0.02 260)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Surface | `--popover-foreground` | `oklch(0.82 0.01 90)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Brand | `--primary` | `oklch(0.85 0.14 85)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Brand | `--primary-foreground` | `oklch(0.18 0.02 260)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Brand | `--brand-400` | `oklch(0.88 0.12 85)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Brand | `--brand-500` | `oklch(0.85 0.14 85)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Brand | `--brand-600` | `oklch(0.78 0.16 80)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Tone | `--secondary` | `oklch(0.22 0.02 260)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Tone | `--secondary-foreground` | `oklch(0.82 0.01 90)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Tone | `--muted` | `oklch(0.22 0.02 260)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Tone | `--muted-foreground` | `oklch(0.52 0.04 240)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Tone | `--accent` | `oklch(0.28 0.03 260)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Tone | `--accent-foreground` | `oklch(0.82 0.01 90)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Destructive | `--destructive` | `oklch(0.62 0.22 20)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Border/Input | `--border` | `oklch(0.22 0.02 260)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Border/Input | `--border-glass` | `oklch(0.85 0.14 85 / 0.3)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Border/Input | `--input` | `oklch(0.2 0.02 260)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Border/Input | `--ring` | `oklch(0.85 0.14 85)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Chart | `--chart-1` | `oklch(0.85 0.14 85)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Chart | `--chart-2` | `oklch(0.85 0.2 120)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Chart | `--chart-3` | `oklch(0.78 0.12 200)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Chart | `--chart-4` | `oklch(0.82 0.15 310)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Chart | `--chart-5` | `oklch(0.68 0.18 20)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Sidebar | `--sidebar` | `oklch(0.16 0.02 260)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.82 0.01 90)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Sidebar | `--sidebar-primary` | `oklch(0.85 0.14 85)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0.18 0.02 260)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Sidebar | `--sidebar-accent` | `oklch(0.22 0.02 260)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.82 0.01 90)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Sidebar | `--sidebar-border` | `oklch(0.22 0.02 260)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Sidebar | `--sidebar-ring` | `oklch(0.85 0.14 85)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Action | `--action-view` | `oklch(0.85 0.14 85)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Action | `--action-view-hover` | `oklch(0.78 0.16 80)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Action | `--action-followup` | `oklch(0.78 0.12 200)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Action | `--action-followup-hover` | `oklch(0.72 0.14 200)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Action | `--action-commit` | `oklch(0.85 0.2 120)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Action | `--action-commit-hover` | `oklch(0.78 0.22 120)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Action | `--action-verify` | `oklch(0.85 0.2 120)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Action | `--action-verify-hover` | `oklch(0.78 0.22 120)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Running | `--running-indicator` | `oklch(0.85 0.14 85)` | `.ayu-mirage` |
| Automaker | `ayu-mirage` | Ayu Mirage | Dark | Running | `--running-indicator-text` | `oklch(0.88 0.12 85)` | `.ayu-mirage` |
| Automaker | `catppuccin` | Catppuccin | Dark | Background | `--background` | `oklch(0.18 0.02 260)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Background | `--background-50` | `oklch(0.18 0.02 260 / 0.5)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Background | `--background-80` | `oklch(0.18 0.02 260 / 0.8)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Text | `--foreground` | `oklch(0.9 0.01 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Text | `--foreground-secondary` | `oklch(0.75 0.02 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Text | `--foreground-muted` | `oklch(0.6 0.03 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Surface | `--card` | `oklch(0.22 0.02 260)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Surface | `--card-foreground` | `oklch(0.9 0.01 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Surface | `--popover` | `oklch(0.2 0.02 260)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Surface | `--popover-foreground` | `oklch(0.9 0.01 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Brand | `--primary` | `oklch(0.75 0.15 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Brand | `--primary-foreground` | `oklch(0.18 0.02 260)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Brand | `--brand-400` | `oklch(0.8 0.15 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Brand | `--brand-500` | `oklch(0.75 0.15 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Brand | `--brand-600` | `oklch(0.7 0.17 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Tone | `--secondary` | `oklch(0.26 0.02 260)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Tone | `--secondary-foreground` | `oklch(0.9 0.01 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Tone | `--muted` | `oklch(0.26 0.02 260)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Tone | `--muted-foreground` | `oklch(0.6 0.03 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Tone | `--accent` | `oklch(0.3 0.03 260)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Tone | `--accent-foreground` | `oklch(0.9 0.01 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Destructive | `--destructive` | `oklch(0.65 0.2 15)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Border/Input | `--border` | `oklch(0.35 0.03 260)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Border/Input | `--border-glass` | `oklch(0.75 0.15 280 / 0.3)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Border/Input | `--input` | `oklch(0.22 0.02 260)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Border/Input | `--ring` | `oklch(0.75 0.15 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Chart | `--chart-1` | `oklch(0.75 0.15 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Chart | `--chart-2` | `oklch(0.75 0.15 220)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Chart | `--chart-3` | `oklch(0.8 0.15 160)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Chart | `--chart-4` | `oklch(0.8 0.15 350)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Chart | `--chart-5` | `oklch(0.85 0.12 90)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Sidebar | `--sidebar` | `oklch(0.16 0.02 260)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.9 0.01 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Sidebar | `--sidebar-primary` | `oklch(0.75 0.15 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0.18 0.02 260)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Sidebar | `--sidebar-accent` | `oklch(0.26 0.02 260)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.9 0.01 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Sidebar | `--sidebar-border` | `oklch(0.35 0.03 260)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Sidebar | `--sidebar-ring` | `oklch(0.75 0.15 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Action | `--action-view` | `oklch(0.75 0.15 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Action | `--action-view-hover` | `oklch(0.7 0.17 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Action | `--action-followup` | `oklch(0.75 0.15 220)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Action | `--action-followup-hover` | `oklch(0.7 0.17 220)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Action | `--action-commit` | `oklch(0.8 0.15 160)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Action | `--action-commit-hover` | `oklch(0.75 0.17 160)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Action | `--action-verify` | `oklch(0.8 0.15 160)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Action | `--action-verify-hover` | `oklch(0.75 0.17 160)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Running | `--running-indicator` | `oklch(0.75 0.15 280)` | `.catppuccin` |
| Automaker | `catppuccin` | Catppuccin | Dark | Running | `--running-indicator-text` | `oklch(0.8 0.13 280)` | `.catppuccin` |
| Automaker | `dracula` | Dracula | Dark | Background | `--background` | `oklch(0.18 0.02 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Background | `--background-50` | `oklch(0.18 0.02 280 / 0.5)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Background | `--background-80` | `oklch(0.18 0.02 280 / 0.8)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Text | `--foreground` | `oklch(0.95 0.01 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Text | `--foreground-secondary` | `oklch(0.7 0.05 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Text | `--foreground-muted` | `oklch(0.55 0.08 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Surface | `--card` | `oklch(0.22 0.02 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Surface | `--card-foreground` | `oklch(0.95 0.01 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Surface | `--popover` | `oklch(0.2 0.02 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Surface | `--popover-foreground` | `oklch(0.95 0.01 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Brand | `--primary` | `oklch(0.7 0.2 320)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Brand | `--primary-foreground` | `oklch(0.18 0.02 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Brand | `--brand-400` | `oklch(0.75 0.2 320)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Brand | `--brand-500` | `oklch(0.7 0.2 320)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Brand | `--brand-600` | `oklch(0.65 0.22 320)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Tone | `--secondary` | `oklch(0.28 0.03 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Tone | `--secondary-foreground` | `oklch(0.95 0.01 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Tone | `--muted` | `oklch(0.28 0.03 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Tone | `--muted-foreground` | `oklch(0.55 0.08 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Tone | `--accent` | `oklch(0.32 0.04 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Tone | `--accent-foreground` | `oklch(0.95 0.01 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Destructive | `--destructive` | `oklch(0.65 0.25 15)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Border/Input | `--border` | `oklch(0.35 0.05 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Border/Input | `--border-glass` | `oklch(0.7 0.2 320 / 0.3)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Border/Input | `--input` | `oklch(0.22 0.02 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Border/Input | `--ring` | `oklch(0.7 0.2 320)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Chart | `--chart-1` | `oklch(0.7 0.2 320)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Chart | `--chart-2` | `oklch(0.75 0.2 180)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Chart | `--chart-3` | `oklch(0.8 0.2 130)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Chart | `--chart-4` | `oklch(0.7 0.25 350)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Chart | `--chart-5` | `oklch(0.85 0.2 90)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Sidebar | `--sidebar` | `oklch(0.16 0.02 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.95 0.01 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Sidebar | `--sidebar-primary` | `oklch(0.7 0.2 320)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0.18 0.02 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Sidebar | `--sidebar-accent` | `oklch(0.28 0.03 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.95 0.01 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Sidebar | `--sidebar-border` | `oklch(0.35 0.05 280)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Sidebar | `--sidebar-ring` | `oklch(0.7 0.2 320)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Action | `--action-view` | `oklch(0.7 0.2 320)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Action | `--action-view-hover` | `oklch(0.65 0.22 320)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Action | `--action-followup` | `oklch(0.65 0.25 350)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Action | `--action-followup-hover` | `oklch(0.6 0.27 350)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Action | `--action-commit` | `oklch(0.75 0.2 130)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Action | `--action-commit-hover` | `oklch(0.7 0.22 130)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Action | `--action-verify` | `oklch(0.75 0.2 130)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Action | `--action-verify-hover` | `oklch(0.7 0.22 130)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Running | `--running-indicator` | `oklch(0.7 0.2 320)` | `.dracula` |
| Automaker | `dracula` | Dracula | Dark | Running | `--running-indicator-text` | `oklch(0.75 0.18 320)` | `.dracula` |
| Automaker | `ember` | Ember | Dark | Background | `--background` | `oklch(0.2 0.02 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Background | `--background-50` | `oklch(0.2 0.02 100 / 0.5)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Background | `--background-80` | `oklch(0.2 0.02 100 / 0.8)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Text | `--foreground` | `oklch(0.97 0.01 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Text | `--foreground-secondary` | `oklch(0.65 0.02 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Text | `--foreground-muted` | `oklch(0.6 0.02 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Surface | `--card` | `oklch(0.28 0.02 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Surface | `--card-foreground` | `oklch(0.97 0.01 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Surface | `--popover` | `oklch(0.24 0.02 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Surface | `--popover-foreground` | `oklch(0.97 0.01 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Brand | `--primary` | `oklch(0.75 0.18 60)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Brand | `--primary-foreground` | `oklch(0.18 0.02 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Brand | `--brand-400` | `oklch(0.8 0.16 60)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Brand | `--brand-500` | `oklch(0.75 0.18 60)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Brand | `--brand-600` | `oklch(0.68 0.2 55)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Tone | `--secondary` | `oklch(0.28 0.02 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Tone | `--secondary-foreground` | `oklch(0.97 0.01 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Tone | `--muted` | `oklch(0.28 0.02 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Tone | `--muted-foreground` | `oklch(0.6 0.02 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Tone | `--accent` | `oklch(0.32 0.04 80)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Tone | `--accent-foreground` | `oklch(0.97 0.01 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Destructive | `--destructive` | `oklch(0.6 0.28 350)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Border/Input | `--border` | `oklch(0.35 0.03 90)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Border/Input | `--border-glass` | `oklch(0.75 0.18 60 / 0.3)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Border/Input | `--input` | `oklch(0.24 0.02 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Border/Input | `--ring` | `oklch(0.75 0.18 60)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Chart | `--chart-1` | `oklch(0.75 0.18 60)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Chart | `--chart-2` | `oklch(0.75 0.22 130)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Chart | `--chart-3` | `oklch(0.85 0.15 95)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Chart | `--chart-4` | `oklch(0.6 0.28 350)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Chart | `--chart-5` | `oklch(0.7 0.2 200)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Sidebar | `--sidebar` | `oklch(0.16 0.02 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.97 0.01 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Sidebar | `--sidebar-primary` | `oklch(0.75 0.18 60)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0.18 0.02 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Sidebar | `--sidebar-accent` | `oklch(0.28 0.02 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.97 0.01 100)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Sidebar | `--sidebar-border` | `oklch(0.35 0.03 90)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Sidebar | `--sidebar-ring` | `oklch(0.75 0.18 60)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Action | `--action-view` | `oklch(0.75 0.18 60)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Action | `--action-view-hover` | `oklch(0.7 0.2 55)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Action | `--action-followup` | `oklch(0.7 0.2 200)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Action | `--action-followup-hover` | `oklch(0.65 0.22 200)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Action | `--action-commit` | `oklch(0.75 0.22 130)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Action | `--action-commit-hover` | `oklch(0.7 0.24 130)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Action | `--action-verify` | `oklch(0.75 0.22 130)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Action | `--action-verify-hover` | `oklch(0.7 0.24 130)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Running | `--running-indicator` | `oklch(0.75 0.18 60)` | `.ember` |
| Automaker | `ember` | Ember | Dark | Running | `--running-indicator-text` | `oklch(0.8 0.16 60)` | `.ember` |
| Automaker | `forest` | Forest | Dark | Background | `--background` | `oklch(0.12 0.02 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Background | `--background-50` | `oklch(0.12 0.02 150 / 0.5)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Background | `--background-80` | `oklch(0.12 0.02 150 / 0.8)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Text | `--foreground` | `oklch(0.95 0.02 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Text | `--foreground-secondary` | `oklch(0.7 0.03 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Text | `--foreground-muted` | `oklch(0.6 0.03 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Surface | `--card` | `oklch(0.16 0.025 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Surface | `--card-foreground` | `oklch(0.95 0.02 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Surface | `--popover` | `oklch(0.14 0.022 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Surface | `--popover-foreground` | `oklch(0.95 0.02 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Brand | `--primary` | `oklch(0.6 0.18 145)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Brand | `--primary-foreground` | `oklch(0.12 0.02 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Brand | `--brand-400` | `oklch(0.65 0.16 145)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Brand | `--brand-500` | `oklch(0.6 0.18 145)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Brand | `--brand-600` | `oklch(0.55 0.2 145)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Tone | `--secondary` | `oklch(1 0 0 / 0.05)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Tone | `--secondary-foreground` | `oklch(0.95 0.02 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Tone | `--muted` | `oklch(0.2 0.03 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Tone | `--muted-foreground` | `oklch(0.65 0.03 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Tone | `--accent` | `oklch(1 0 0 / 0.08)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Tone | `--accent-foreground` | `oklch(0.95 0.02 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Destructive | `--destructive` | `oklch(0.6 0.22 25)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Border/Input | `--border` | `oklch(0.25 0.04 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Border/Input | `--border-glass` | `oklch(1 0 0 / 0.1)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Border/Input | `--input` | `oklch(0.14 0.022 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Border/Input | `--ring` | `oklch(0.6 0.18 145)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Chart | `--chart-1` | `oklch(0.6 0.18 145)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Chart | `--chart-2` | `oklch(0.65 0.15 100)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Chart | `--chart-3` | `oklch(0.7 0.12 180)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Chart | `--chart-4` | `oklch(0.6 0.2 200)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Chart | `--chart-5` | `oklch(0.55 0.15 50)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Sidebar | `--sidebar` | `oklch(0.1 0.02 150 / 0.8)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.95 0.02 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Sidebar | `--sidebar-primary` | `oklch(0.6 0.18 145)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0.12 0.02 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Sidebar | `--sidebar-accent` | `oklch(1 0 0 / 0.05)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.95 0.02 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Sidebar | `--sidebar-border` | `oklch(1 0 0 / 0.1)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Sidebar | `--sidebar-ring` | `oklch(0.6 0.18 145)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Action | `--action-view` | `oklch(0.6 0.18 145)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Action | `--action-view-hover` | `oklch(0.55 0.2 145)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Action | `--action-followup` | `oklch(0.6 0.15 180)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Action | `--action-followup-hover` | `oklch(0.55 0.17 180)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Action | `--action-commit` | `oklch(0.6 0.18 145)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Action | `--action-commit-hover` | `oklch(0.55 0.2 145)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Action | `--action-verify` | `oklch(0.6 0.18 145)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Action | `--action-verify-hover` | `oklch(0.55 0.2 145)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Running | `--running-indicator` | `oklch(0.6 0.18 145)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Running | `--running-indicator-text` | `oklch(0.65 0.16 145)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Status | `--status-success` | `oklch(0.65 0.18 145)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Status | `--status-success-bg` | `oklch(0.65 0.18 145 / 0.2)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Status | `--status-warning` | `oklch(0.7 0.15 80)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Status | `--status-warning-bg` | `oklch(0.7 0.15 80 / 0.2)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Status | `--status-error` | `oklch(0.6 0.22 25)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Status | `--status-error-bg` | `oklch(0.6 0.22 25 / 0.2)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Status | `--status-info` | `oklch(0.6 0.15 180)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Status | `--status-info-bg` | `oklch(0.6 0.15 180 / 0.2)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Status | `--status-backlog` | `oklch(0.55 0.03 150)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Status | `--status-in-progress` | `oklch(0.7 0.15 80)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Status | `--status-waiting` | `oklch(0.65 0.12 60)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Shadow | `--shadow-xs` | `0 1px 2px rgba(0, 20, 10, 0.3)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Shadow | `--shadow-sm` | `0 1px 3px rgba(0, 20, 10, 0.4), 0 1px 2px rgba(0, 20, 10, 0.3)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Shadow | `--shadow-md` | `0 4px 6px -1px rgba(0, 20, 10, 0.4), 0 2px 4px -1px rgba(0, 20, 10, 0.3)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Shadow | `--shadow-lg` | `0 10px 15px -3px rgba(0, 20, 10, 0.4), 0 4px 6px -2px rgba(0, 20, 10, 0.2)` | `.forest` |
| Automaker | `forest` | Forest | Dark | Shadow | `--shadow-xl` | `0 20px 25px -5px rgba(0, 20, 10, 0.5), 0 10px 10px -5px rgba(0, 20, 10, 0.3)` | `.forest` |
| Automaker | `gray` | Gray | Dark | Background | `--background` | `oklch(0.2 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Background | `--background-50` | `oklch(0.2 0.005 250 / 0.5)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Background | `--background-80` | `oklch(0.2 0.005 250 / 0.8)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Text | `--foreground` | `oklch(0.9 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Text | `--foreground-secondary` | `oklch(0.65 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Text | `--foreground-muted` | `oklch(0.5 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Surface | `--card` | `oklch(0.24 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Surface | `--card-foreground` | `oklch(0.9 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Surface | `--popover` | `oklch(0.22 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Surface | `--popover-foreground` | `oklch(0.9 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Brand | `--primary` | `oklch(0.6 0.08 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Brand | `--primary-foreground` | `oklch(0.95 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Brand | `--brand-400` | `oklch(0.65 0.08 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Brand | `--brand-500` | `oklch(0.6 0.08 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Brand | `--brand-600` | `oklch(0.55 0.09 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Tone | `--secondary` | `oklch(0.28 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Tone | `--secondary-foreground` | `oklch(0.9 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Tone | `--muted` | `oklch(0.3 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Tone | `--muted-foreground` | `oklch(0.6 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Tone | `--accent` | `oklch(0.35 0.01 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Tone | `--accent-foreground` | `oklch(0.9 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Destructive | `--destructive` | `oklch(0.6 0.2 25)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Border/Input | `--border` | `oklch(0.32 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Border/Input | `--border-glass` | `oklch(0.6 0.08 250 / 0.2)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Border/Input | `--input` | `oklch(0.24 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Border/Input | `--ring` | `oklch(0.6 0.08 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Chart | `--chart-1` | `oklch(0.6 0.08 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Chart | `--chart-2` | `oklch(0.65 0.1 210)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Chart | `--chart-3` | `oklch(0.7 0.12 160)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Chart | `--chart-4` | `oklch(0.65 0.1 280)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Chart | `--chart-5` | `oklch(0.7 0.08 300)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Sidebar | `--sidebar` | `oklch(0.18 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.9 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Sidebar | `--sidebar-primary` | `oklch(0.6 0.08 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0.95 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Sidebar | `--sidebar-accent` | `oklch(0.28 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.9 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Sidebar | `--sidebar-border` | `oklch(0.32 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Sidebar | `--sidebar-ring` | `oklch(0.6 0.08 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Action | `--action-view` | `oklch(0.6 0.08 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Action | `--action-view-hover` | `oklch(0.55 0.09 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Action | `--action-followup` | `oklch(0.65 0.1 210)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Action | `--action-followup-hover` | `oklch(0.6 0.11 210)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Action | `--action-commit` | `oklch(0.65 0.12 150)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Action | `--action-commit-hover` | `oklch(0.6 0.13 150)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Action | `--action-verify` | `oklch(0.65 0.12 150)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Action | `--action-verify-hover` | `oklch(0.6 0.13 150)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Running | `--running-indicator` | `oklch(0.6 0.08 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Running | `--running-indicator-text` | `oklch(0.65 0.08 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Status | `--status-success` | `oklch(0.65 0.12 150)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Status | `--status-success-bg` | `oklch(0.65 0.12 150 / 0.2)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Status | `--status-warning` | `oklch(0.7 0.15 70)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Status | `--status-warning-bg` | `oklch(0.7 0.15 70 / 0.2)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Status | `--status-error` | `oklch(0.6 0.2 25)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Status | `--status-error-bg` | `oklch(0.6 0.2 25 / 0.2)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Status | `--status-info` | `oklch(0.65 0.1 210)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Status | `--status-info-bg` | `oklch(0.65 0.1 210 / 0.2)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Status | `--status-backlog` | `oklch(0.6 0.005 250)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Status | `--status-in-progress` | `oklch(0.7 0.15 70)` | `.gray` |
| Automaker | `gray` | Gray | Dark | Status | `--status-waiting` | `oklch(0.68 0.1 220)` | `.gray` |
| Automaker | `gruvbox` | Gruvbox | Dark | Background | `--background` | `oklch(0.18 0.02 60)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Background | `--background-50` | `oklch(0.18 0.02 60 / 0.5)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Background | `--background-80` | `oklch(0.18 0.02 60 / 0.8)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Text | `--foreground` | `oklch(0.85 0.05 85)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Text | `--foreground-secondary` | `oklch(0.7 0.04 85)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Text | `--foreground-muted` | `oklch(0.55 0.04 85)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Surface | `--card` | `oklch(0.22 0.02 60)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Surface | `--card-foreground` | `oklch(0.85 0.05 85)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Surface | `--popover` | `oklch(0.2 0.02 60)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Surface | `--popover-foreground` | `oklch(0.85 0.05 85)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Brand | `--primary` | `oklch(0.7 0.18 55)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Brand | `--primary-foreground` | `oklch(0.18 0.02 60)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Brand | `--brand-400` | `oklch(0.75 0.18 55)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Brand | `--brand-500` | `oklch(0.7 0.18 55)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Brand | `--brand-600` | `oklch(0.65 0.2 55)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Tone | `--secondary` | `oklch(0.26 0.02 60)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Tone | `--secondary-foreground` | `oklch(0.85 0.05 85)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Tone | `--muted` | `oklch(0.26 0.02 60)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Tone | `--muted-foreground` | `oklch(0.55 0.04 85)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Tone | `--accent` | `oklch(0.3 0.03 60)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Tone | `--accent-foreground` | `oklch(0.85 0.05 85)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Destructive | `--destructive` | `oklch(0.55 0.22 25)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Border/Input | `--border` | `oklch(0.35 0.03 60)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Border/Input | `--border-glass` | `oklch(0.7 0.18 55 / 0.3)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Border/Input | `--input` | `oklch(0.22 0.02 60)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Border/Input | `--ring` | `oklch(0.7 0.18 55)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Chart | `--chart-1` | `oklch(0.7 0.18 55)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Chart | `--chart-2` | `oklch(0.65 0.2 140)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Chart | `--chart-3` | `oklch(0.7 0.15 200)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Chart | `--chart-4` | `oklch(0.6 0.2 30)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Chart | `--chart-5` | `oklch(0.6 0.2 320)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Sidebar | `--sidebar` | `oklch(0.16 0.02 60)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.85 0.05 85)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Sidebar | `--sidebar-primary` | `oklch(0.7 0.18 55)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0.18 0.02 60)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Sidebar | `--sidebar-accent` | `oklch(0.26 0.02 60)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.85 0.05 85)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Sidebar | `--sidebar-border` | `oklch(0.35 0.03 60)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Sidebar | `--sidebar-ring` | `oklch(0.7 0.18 55)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Action | `--action-view` | `oklch(0.7 0.18 55)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Action | `--action-view-hover` | `oklch(0.65 0.2 55)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Action | `--action-followup` | `oklch(0.7 0.15 200)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Action | `--action-followup-hover` | `oklch(0.65 0.17 200)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Action | `--action-commit` | `oklch(0.65 0.2 140)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Action | `--action-commit-hover` | `oklch(0.6 0.22 140)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Action | `--action-verify` | `oklch(0.65 0.2 140)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Action | `--action-verify-hover` | `oklch(0.6 0.22 140)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Running | `--running-indicator` | `oklch(0.7 0.18 55)` | `.gruvbox` |
| Automaker | `gruvbox` | Gruvbox | Dark | Running | `--running-indicator-text` | `oklch(0.75 0.16 55)` | `.gruvbox` |
| Automaker | `matcha` | Matcha | Dark | Background | `--background` | `oklch(20% 0.015 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Background | `--background-secondary` | `oklch(24% 0.015 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Background | `--background-tertiary` | `oklch(16% 0.015 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Background | `--background-50` | `oklch(20% 0.015 145 / 0.5)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Background | `--background-80` | `oklch(20% 0.015 145 / 0.8)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Text | `--foreground` | `oklch(90% 0.025 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Text | `--foreground-secondary` | `oklch(70% 0.02 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Text | `--foreground-muted` | `oklch(60% 0.015 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Brand | `--brand-400` | `oklch(72% 0.12 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Brand | `--brand-500` | `oklch(68% 0.14 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Brand | `--brand-600` | `oklch(62% 0.16 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Brand | `--primary` | `oklch(68% 0.14 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Brand | `--primary-foreground` | `oklch(15% 0.02 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Sidebar | `--sidebar` | `oklch(22% 0.02 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Sidebar | `--sidebar-foreground` | `oklch(90% 0.025 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Sidebar | `--sidebar-primary` | `oklch(68% 0.14 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(15% 0.02 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Sidebar | `--sidebar-accent` | `oklch(28% 0.025 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(90% 0.025 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Sidebar | `--sidebar-border` | `oklch(30% 0.02 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Sidebar | `--sidebar-ring` | `oklch(68% 0.14 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Surface | `--card` | `oklch(22% 0.02 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Surface | `--card-foreground` | `oklch(90% 0.025 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Border/Input | `--input` | `oklch(18% 0.015 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Border/Input | `--border` | `oklch(32% 0.025 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Border/Input | `--border-glass` | `oklch(90% 0.02 145 / 0.1)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Surface | `--popover` | `oklch(20% 0.02 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Surface | `--popover-foreground` | `oklch(90% 0.025 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Tone | `--secondary` | `oklch(28% 0.025 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Tone | `--secondary-foreground` | `oklch(90% 0.025 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Tone | `--muted` | `oklch(26% 0.02 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Tone | `--muted-foreground` | `oklch(65% 0.02 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Tone | `--accent` | `oklch(30% 0.03 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Tone | `--accent-foreground` | `oklch(90% 0.025 145)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Destructive | `--destructive` | `oklch(60% 0.18 25)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Border/Input | `--ring` | `oklch(68% 0.14 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Action | `--action-view` | `oklch(78% 0.06 90)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Action | `--action-view-hover` | `oklch(72% 0.07 90)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Action | `--action-followup` | `oklch(68% 0.14 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Action | `--action-followup-hover` | `oklch(62% 0.16 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Action | `--action-commit` | `oklch(68% 0.14 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Action | `--action-commit-hover` | `oklch(62% 0.16 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Action | `--action-verify` | `oklch(68% 0.14 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Action | `--action-verify-hover` | `oklch(62% 0.16 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Running | `--running-indicator` | `oklch(68% 0.14 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Running | `--running-indicator-text` | `oklch(72% 0.12 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Status | `--status-success` | `oklch(68% 0.14 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Status | `--status-success-bg` | `oklch(68% 0.14 135 / 0.2)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Status | `--status-warning` | `oklch(78% 0.12 85)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Status | `--status-warning-bg` | `oklch(78% 0.12 85 / 0.2)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Status | `--status-error` | `oklch(65% 0.18 25)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Status | `--status-error-bg` | `oklch(65% 0.18 25 / 0.2)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Status | `--status-info` | `oklch(68% 0.14 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Status | `--status-info-bg` | `oklch(68% 0.14 135 / 0.2)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Status | `--status-backlog` | `oklch(55% 0 0)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Status | `--status-in-progress` | `oklch(78% 0.12 85)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Status | `--status-waiting` | `oklch(70% 0.15 55)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Chart | `--chart-1` | `oklch(68% 0.14 135)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Chart | `--chart-2` | `oklch(70% 0.1 170)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Chart | `--chart-3` | `oklch(78% 0.12 85)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Chart | `--chart-4` | `oklch(65% 0.12 280)` | `.matcha` |
| Automaker | `matcha` | Matcha | Dark | Chart | `--chart-5` | `oklch(60% 0.15 25)` | `.matcha` |
| Automaker | `monokai` | Monokai | Dark | Background | `--background` | `oklch(0.17 0.01 90)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Background | `--background-50` | `oklch(0.17 0.01 90 / 0.5)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Background | `--background-80` | `oklch(0.17 0.01 90 / 0.8)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Text | `--foreground` | `oklch(0.95 0.02 100)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Text | `--foreground-secondary` | `oklch(0.8 0.02 100)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Text | `--foreground-muted` | `oklch(0.55 0.04 100)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Surface | `--card` | `oklch(0.22 0.01 90)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Surface | `--card-foreground` | `oklch(0.95 0.02 100)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Surface | `--popover` | `oklch(0.2 0.01 90)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Surface | `--popover-foreground` | `oklch(0.95 0.02 100)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Brand | `--primary` | `oklch(0.8 0.2 350)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Brand | `--primary-foreground` | `oklch(0.17 0.01 90)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Brand | `--brand-400` | `oklch(0.85 0.2 350)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Brand | `--brand-500` | `oklch(0.8 0.2 350)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Brand | `--brand-600` | `oklch(0.75 0.22 350)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Tone | `--secondary` | `oklch(0.25 0.02 90)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Tone | `--secondary-foreground` | `oklch(0.95 0.02 100)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Tone | `--muted` | `oklch(0.25 0.02 90)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Tone | `--muted-foreground` | `oklch(0.55 0.04 100)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Tone | `--accent` | `oklch(0.3 0.02 90)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Tone | `--accent-foreground` | `oklch(0.95 0.02 100)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Destructive | `--destructive` | `oklch(0.65 0.25 15)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Border/Input | `--border` | `oklch(0.35 0.03 90)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Border/Input | `--border-glass` | `oklch(0.8 0.2 350 / 0.3)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Border/Input | `--input` | `oklch(0.22 0.01 90)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Border/Input | `--ring` | `oklch(0.8 0.2 350)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Chart | `--chart-1` | `oklch(0.8 0.2 350)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Chart | `--chart-2` | `oklch(0.85 0.2 90)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Chart | `--chart-3` | `oklch(0.8 0.2 140)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Chart | `--chart-4` | `oklch(0.75 0.2 200)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Chart | `--chart-5` | `oklch(0.75 0.2 30)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Sidebar | `--sidebar` | `oklch(0.15 0.01 90)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.95 0.02 100)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Sidebar | `--sidebar-primary` | `oklch(0.8 0.2 350)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0.17 0.01 90)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Sidebar | `--sidebar-accent` | `oklch(0.25 0.02 90)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.95 0.02 100)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Sidebar | `--sidebar-border` | `oklch(0.35 0.03 90)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Sidebar | `--sidebar-ring` | `oklch(0.8 0.2 350)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Action | `--action-view` | `oklch(0.8 0.2 350)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Action | `--action-view-hover` | `oklch(0.75 0.22 350)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Action | `--action-followup` | `oklch(0.75 0.2 200)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Action | `--action-followup-hover` | `oklch(0.7 0.22 200)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Action | `--action-commit` | `oklch(0.8 0.2 140)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Action | `--action-commit-hover` | `oklch(0.75 0.22 140)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Action | `--action-verify` | `oklch(0.8 0.2 140)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Action | `--action-verify-hover` | `oklch(0.75 0.22 140)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Running | `--running-indicator` | `oklch(0.8 0.2 350)` | `.monokai` |
| Automaker | `monokai` | Monokai | Dark | Running | `--running-indicator-text` | `oklch(0.85 0.18 350)` | `.monokai` |
| Automaker | `nord` | Nord | Dark | Background | `--background` | `oklch(0.23 0.02 240)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Background | `--background-50` | `oklch(0.23 0.02 240 / 0.5)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Background | `--background-80` | `oklch(0.23 0.02 240 / 0.8)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Text | `--foreground` | `oklch(0.9 0.01 230)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Text | `--foreground-secondary` | `oklch(0.75 0.02 230)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Text | `--foreground-muted` | `oklch(0.6 0.03 230)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Surface | `--card` | `oklch(0.27 0.02 240)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Surface | `--card-foreground` | `oklch(0.9 0.01 230)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Surface | `--popover` | `oklch(0.25 0.02 240)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Surface | `--popover-foreground` | `oklch(0.9 0.01 230)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Brand | `--primary` | `oklch(0.7 0.12 220)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Brand | `--primary-foreground` | `oklch(0.23 0.02 240)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Brand | `--brand-400` | `oklch(0.75 0.12 220)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Brand | `--brand-500` | `oklch(0.7 0.12 220)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Brand | `--brand-600` | `oklch(0.65 0.14 220)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Tone | `--secondary` | `oklch(0.31 0.02 240)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Tone | `--secondary-foreground` | `oklch(0.9 0.01 230)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Tone | `--muted` | `oklch(0.31 0.02 240)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Tone | `--muted-foreground` | `oklch(0.55 0.03 230)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Tone | `--accent` | `oklch(0.35 0.03 240)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Tone | `--accent-foreground` | `oklch(0.9 0.01 230)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Destructive | `--destructive` | `oklch(0.65 0.2 15)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Border/Input | `--border` | `oklch(0.35 0.03 240)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Border/Input | `--border-glass` | `oklch(0.7 0.12 220 / 0.3)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Border/Input | `--input` | `oklch(0.27 0.02 240)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Border/Input | `--ring` | `oklch(0.7 0.12 220)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Chart | `--chart-1` | `oklch(0.7 0.12 220)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Chart | `--chart-2` | `oklch(0.65 0.14 220)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Chart | `--chart-3` | `oklch(0.7 0.15 140)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Chart | `--chart-4` | `oklch(0.7 0.2 320)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Chart | `--chart-5` | `oklch(0.75 0.15 70)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Sidebar | `--sidebar` | `oklch(0.21 0.02 240)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.9 0.01 230)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Sidebar | `--sidebar-primary` | `oklch(0.7 0.12 220)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0.23 0.02 240)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Sidebar | `--sidebar-accent` | `oklch(0.31 0.02 240)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.9 0.01 230)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Sidebar | `--sidebar-border` | `oklch(0.35 0.03 240)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Sidebar | `--sidebar-ring` | `oklch(0.7 0.12 220)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Action | `--action-view` | `oklch(0.7 0.12 220)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Action | `--action-view-hover` | `oklch(0.65 0.14 220)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Action | `--action-followup` | `oklch(0.65 0.14 220)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Action | `--action-followup-hover` | `oklch(0.6 0.16 220)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Action | `--action-commit` | `oklch(0.7 0.15 140)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Action | `--action-commit-hover` | `oklch(0.65 0.17 140)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Action | `--action-verify` | `oklch(0.7 0.15 140)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Action | `--action-verify-hover` | `oklch(0.65 0.17 140)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Running | `--running-indicator` | `oklch(0.7 0.12 220)` | `.nord` |
| Automaker | `nord` | Nord | Dark | Running | `--running-indicator-text` | `oklch(0.75 0.1 220)` | `.nord` |
| Automaker | `ocean` | Ocean | Dark | Background | `--background` | `oklch(0.12 0.03 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Background | `--background-50` | `oklch(0.12 0.03 230 / 0.5)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Background | `--background-80` | `oklch(0.12 0.03 230 / 0.8)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Text | `--foreground` | `oklch(0.95 0.02 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Text | `--foreground-secondary` | `oklch(0.7 0.03 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Text | `--foreground-muted` | `oklch(0.6 0.03 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Surface | `--card` | `oklch(0.16 0.035 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Surface | `--card-foreground` | `oklch(0.95 0.02 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Surface | `--popover` | `oklch(0.14 0.032 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Surface | `--popover-foreground` | `oklch(0.95 0.02 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Brand | `--primary` | `oklch(0.6 0.18 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Brand | `--primary-foreground` | `oklch(0.12 0.03 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Brand | `--brand-400` | `oklch(0.65 0.16 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Brand | `--brand-500` | `oklch(0.6 0.18 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Brand | `--brand-600` | `oklch(0.55 0.2 235)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Tone | `--secondary` | `oklch(1 0 0 / 0.05)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Tone | `--secondary-foreground` | `oklch(0.95 0.02 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Tone | `--muted` | `oklch(0.2 0.04 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Tone | `--muted-foreground` | `oklch(0.65 0.03 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Tone | `--accent` | `oklch(1 0 0 / 0.08)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Tone | `--accent-foreground` | `oklch(0.95 0.02 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Destructive | `--destructive` | `oklch(0.6 0.22 25)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Border/Input | `--border` | `oklch(0.25 0.05 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Border/Input | `--border-glass` | `oklch(1 0 0 / 0.1)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Border/Input | `--input` | `oklch(0.14 0.032 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Border/Input | `--ring` | `oklch(0.6 0.18 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Chart | `--chart-1` | `oklch(0.6 0.18 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Chart | `--chart-2` | `oklch(0.6 0.15 200)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Chart | `--chart-3` | `oklch(0.65 0.15 180)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Chart | `--chart-4` | `oklch(0.6 0.2 260)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Chart | `--chart-5` | `oklch(0.55 0.15 300)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Sidebar | `--sidebar` | `oklch(0.1 0.03 230 / 0.8)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.95 0.02 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Sidebar | `--sidebar-primary` | `oklch(0.6 0.18 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0.12 0.03 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Sidebar | `--sidebar-accent` | `oklch(1 0 0 / 0.05)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.95 0.02 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Sidebar | `--sidebar-border` | `oklch(1 0 0 / 0.1)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Sidebar | `--sidebar-ring` | `oklch(0.6 0.18 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Action | `--action-view` | `oklch(0.6 0.18 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Action | `--action-view-hover` | `oklch(0.55 0.2 235)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Action | `--action-followup` | `oklch(0.6 0.15 200)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Action | `--action-followup-hover` | `oklch(0.55 0.17 200)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Action | `--action-commit` | `oklch(0.6 0.15 180)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Action | `--action-commit-hover` | `oklch(0.55 0.17 180)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Action | `--action-verify` | `oklch(0.6 0.15 180)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Action | `--action-verify-hover` | `oklch(0.55 0.17 180)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Running | `--running-indicator` | `oklch(0.6 0.18 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Running | `--running-indicator-text` | `oklch(0.65 0.16 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Status | `--status-success` | `oklch(0.6 0.15 180)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Status | `--status-success-bg` | `oklch(0.6 0.15 180 / 0.2)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Status | `--status-warning` | `oklch(0.7 0.15 80)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Status | `--status-warning-bg` | `oklch(0.7 0.15 80 / 0.2)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Status | `--status-error` | `oklch(0.6 0.22 25)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Status | `--status-error-bg` | `oklch(0.6 0.22 25 / 0.2)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Status | `--status-info` | `oklch(0.6 0.18 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Status | `--status-info-bg` | `oklch(0.6 0.18 230 / 0.2)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Status | `--status-backlog` | `oklch(0.55 0.03 230)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Status | `--status-in-progress` | `oklch(0.7 0.15 80)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Status | `--status-waiting` | `oklch(0.65 0.12 60)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Shadow | `--shadow-xs` | `0 1px 2px rgba(0, 10, 30, 0.3)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Shadow | `--shadow-sm` | `0 1px 3px rgba(0, 10, 30, 0.4), 0 1px 2px rgba(0, 10, 30, 0.3)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Shadow | `--shadow-md` | `0 4px 6px -1px rgba(0, 10, 30, 0.4), 0 2px 4px -1px rgba(0, 10, 30, 0.3)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Shadow | `--shadow-lg` | `0 10px 15px -3px rgba(0, 10, 30, 0.4), 0 4px 6px -2px rgba(0, 10, 30, 0.2)` | `.ocean` |
| Automaker | `ocean` | Ocean | Dark | Shadow | `--shadow-xl` | `0 20px 25px -5px rgba(0, 10, 30, 0.5), 0 10px 10px -5px rgba(0, 10, 30, 0.3)` | `.ocean` |
| Automaker | `onedark` | One Dark | Dark | Background | `--background` | `oklch(0.19 0.01 250)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Background | `--background-50` | `oklch(0.19 0.01 250 / 0.5)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Background | `--background-80` | `oklch(0.19 0.01 250 / 0.8)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Text | `--foreground` | `oklch(0.85 0.02 240)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Text | `--foreground-secondary` | `oklch(0.7 0.02 240)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Text | `--foreground-muted` | `oklch(0.5 0.03 240)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Surface | `--card` | `oklch(0.23 0.01 250)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Surface | `--card-foreground` | `oklch(0.85 0.02 240)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Surface | `--popover` | `oklch(0.21 0.01 250)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Surface | `--popover-foreground` | `oklch(0.85 0.02 240)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Brand | `--primary` | `oklch(0.7 0.18 230)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Brand | `--primary-foreground` | `oklch(0.19 0.01 250)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Brand | `--brand-400` | `oklch(0.75 0.18 230)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Brand | `--brand-500` | `oklch(0.7 0.18 230)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Brand | `--brand-600` | `oklch(0.65 0.2 230)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Tone | `--secondary` | `oklch(0.25 0.01 250)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Tone | `--secondary-foreground` | `oklch(0.85 0.02 240)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Tone | `--muted` | `oklch(0.25 0.01 250)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Tone | `--muted-foreground` | `oklch(0.5 0.03 240)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Tone | `--accent` | `oklch(0.28 0.02 250)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Tone | `--accent-foreground` | `oklch(0.85 0.02 240)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Destructive | `--destructive` | `oklch(0.6 0.2 20)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Border/Input | `--border` | `oklch(0.35 0.02 250)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Border/Input | `--border-glass` | `oklch(0.7 0.18 230 / 0.3)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Border/Input | `--input` | `oklch(0.23 0.01 250)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Border/Input | `--ring` | `oklch(0.7 0.18 230)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Chart | `--chart-1` | `oklch(0.7 0.18 230)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Chart | `--chart-2` | `oklch(0.75 0.15 320)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Chart | `--chart-3` | `oklch(0.75 0.18 150)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Chart | `--chart-4` | `oklch(0.8 0.15 80)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Chart | `--chart-5` | `oklch(0.7 0.15 180)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Sidebar | `--sidebar` | `oklch(0.17 0.01 250)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.85 0.02 240)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Sidebar | `--sidebar-primary` | `oklch(0.7 0.18 230)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0.19 0.01 250)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Sidebar | `--sidebar-accent` | `oklch(0.25 0.01 250)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.85 0.02 240)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Sidebar | `--sidebar-border` | `oklch(0.35 0.02 250)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Sidebar | `--sidebar-ring` | `oklch(0.7 0.18 230)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Action | `--action-view` | `oklch(0.7 0.18 230)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Action | `--action-view-hover` | `oklch(0.65 0.2 230)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Action | `--action-followup` | `oklch(0.75 0.15 320)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Action | `--action-followup-hover` | `oklch(0.7 0.17 320)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Action | `--action-commit` | `oklch(0.75 0.18 150)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Action | `--action-commit-hover` | `oklch(0.7 0.2 150)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Action | `--action-verify` | `oklch(0.75 0.18 150)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Action | `--action-verify-hover` | `oklch(0.7 0.2 150)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Running | `--running-indicator` | `oklch(0.7 0.18 230)` | `.onedark` |
| Automaker | `onedark` | One Dark | Dark | Running | `--running-indicator-text` | `oklch(0.75 0.16 230)` | `.onedark` |
| Automaker | `red` | Red | Dark | Background | `--background` | `oklch(0.12 0.03 15)` | `.red` |
| Automaker | `red` | Red | Dark | Background | `--background-50` | `oklch(0.12 0.03 15 / 0.5)` | `.red` |
| Automaker | `red` | Red | Dark | Background | `--background-80` | `oklch(0.12 0.03 15 / 0.8)` | `.red` |
| Automaker | `red` | Red | Dark | Text | `--foreground` | `oklch(0.95 0.01 15)` | `.red` |
| Automaker | `red` | Red | Dark | Text | `--foreground-secondary` | `oklch(0.7 0.02 15)` | `.red` |
| Automaker | `red` | Red | Dark | Text | `--foreground-muted` | `oklch(0.5 0.03 15)` | `.red` |
| Automaker | `red` | Red | Dark | Surface | `--card` | `oklch(0.18 0.04 15)` | `.red` |
| Automaker | `red` | Red | Dark | Surface | `--card-foreground` | `oklch(0.95 0.01 15)` | `.red` |
| Automaker | `red` | Red | Dark | Surface | `--popover` | `oklch(0.15 0.035 15)` | `.red` |
| Automaker | `red` | Red | Dark | Surface | `--popover-foreground` | `oklch(0.95 0.01 15)` | `.red` |
| Automaker | `red` | Red | Dark | Brand | `--primary` | `oklch(0.55 0.25 25)` | `.red` |
| Automaker | `red` | Red | Dark | Brand | `--primary-foreground` | `oklch(0.98 0 0)` | `.red` |
| Automaker | `red` | Red | Dark | Brand | `--brand-400` | `oklch(0.6 0.23 25)` | `.red` |
| Automaker | `red` | Red | Dark | Brand | `--brand-500` | `oklch(0.55 0.25 25)` | `.red` |
| Automaker | `red` | Red | Dark | Brand | `--brand-600` | `oklch(0.5 0.27 25)` | `.red` |
| Automaker | `red` | Red | Dark | Tone | `--secondary` | `oklch(0.22 0.05 15)` | `.red` |
| Automaker | `red` | Red | Dark | Tone | `--secondary-foreground` | `oklch(0.95 0.01 15)` | `.red` |
| Automaker | `red` | Red | Dark | Tone | `--muted` | `oklch(0.22 0.05 15)` | `.red` |
| Automaker | `red` | Red | Dark | Tone | `--muted-foreground` | `oklch(0.5 0.03 15)` | `.red` |
| Automaker | `red` | Red | Dark | Tone | `--accent` | `oklch(0.28 0.06 15)` | `.red` |
| Automaker | `red` | Red | Dark | Tone | `--accent-foreground` | `oklch(0.95 0.01 15)` | `.red` |
| Automaker | `red` | Red | Dark | Destructive | `--destructive` | `oklch(0.6 0.28 30)` | `.red` |
| Automaker | `red` | Red | Dark | Border/Input | `--border` | `oklch(0.35 0.08 15)` | `.red` |
| Automaker | `red` | Red | Dark | Border/Input | `--border-glass` | `oklch(0.55 0.25 25 / 0.3)` | `.red` |
| Automaker | `red` | Red | Dark | Border/Input | `--input` | `oklch(0.18 0.04 15)` | `.red` |
| Automaker | `red` | Red | Dark | Border/Input | `--ring` | `oklch(0.55 0.25 25)` | `.red` |
| Automaker | `red` | Red | Dark | Chart | `--chart-1` | `oklch(0.55 0.25 25)` | `.red` |
| Automaker | `red` | Red | Dark | Chart | `--chart-2` | `oklch(0.7 0.2 50)` | `.red` |
| Automaker | `red` | Red | Dark | Chart | `--chart-3` | `oklch(0.8 0.18 80)` | `.red` |
| Automaker | `red` | Red | Dark | Chart | `--chart-4` | `oklch(0.6 0.22 0)` | `.red` |
| Automaker | `red` | Red | Dark | Chart | `--chart-5` | `oklch(0.65 0.2 350)` | `.red` |
| Automaker | `red` | Red | Dark | Sidebar | `--sidebar` | `oklch(0.1 0.025 15)` | `.red` |
| Automaker | `red` | Red | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.95 0.01 15)` | `.red` |
| Automaker | `red` | Red | Dark | Sidebar | `--sidebar-primary` | `oklch(0.55 0.25 25)` | `.red` |
| Automaker | `red` | Red | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0.98 0 0)` | `.red` |
| Automaker | `red` | Red | Dark | Sidebar | `--sidebar-accent` | `oklch(0.22 0.05 15)` | `.red` |
| Automaker | `red` | Red | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.95 0.01 15)` | `.red` |
| Automaker | `red` | Red | Dark | Sidebar | `--sidebar-border` | `oklch(0.35 0.08 15)` | `.red` |
| Automaker | `red` | Red | Dark | Sidebar | `--sidebar-ring` | `oklch(0.55 0.25 25)` | `.red` |
| Automaker | `red` | Red | Dark | Action | `--action-view` | `oklch(0.55 0.25 25)` | `.red` |
| Automaker | `red` | Red | Dark | Action | `--action-view-hover` | `oklch(0.5 0.27 25)` | `.red` |
| Automaker | `red` | Red | Dark | Action | `--action-followup` | `oklch(0.7 0.2 50)` | `.red` |
| Automaker | `red` | Red | Dark | Action | `--action-followup-hover` | `oklch(0.65 0.22 50)` | `.red` |
| Automaker | `red` | Red | Dark | Action | `--action-commit` | `oklch(0.6 0.2 140)` | `.red` |
| Automaker | `red` | Red | Dark | Action | `--action-commit-hover` | `oklch(0.55 0.22 140)` | `.red` |
| Automaker | `red` | Red | Dark | Action | `--action-verify` | `oklch(0.6 0.2 140)` | `.red` |
| Automaker | `red` | Red | Dark | Action | `--action-verify-hover` | `oklch(0.55 0.22 140)` | `.red` |
| Automaker | `red` | Red | Dark | Running | `--running-indicator` | `oklch(0.55 0.25 25)` | `.red` |
| Automaker | `red` | Red | Dark | Running | `--running-indicator-text` | `oklch(0.6 0.23 25)` | `.red` |
| Automaker | `retro` | Retro | Dark | Background | `--background` | `oklch(0 0 0)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Background | `--background-50` | `oklch(0 0 0 / 0.5)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Background | `--background-80` | `oklch(0 0 0 / 0.8)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Text | `--foreground` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Text | `--foreground-secondary` | `oklch(0.7 0.2 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Text | `--foreground-muted` | `oklch(0.5 0.15 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Border/Input | `--radius` | `0px` | `.retro` |
| Automaker | `retro` | Retro | Dark | Surface | `--card` | `oklch(0 0 0)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Surface | `--card-foreground` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Surface | `--popover` | `oklch(0.05 0.05 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Surface | `--popover-foreground` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Brand | `--primary` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Brand | `--primary-foreground` | `oklch(0 0 0)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Brand | `--brand-400` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Brand | `--brand-500` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Brand | `--brand-600` | `oklch(0.75 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Tone | `--secondary` | `oklch(0.1 0.1 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Tone | `--secondary-foreground` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Tone | `--muted` | `oklch(0.1 0.05 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Tone | `--muted-foreground` | `oklch(0.5 0.15 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Tone | `--accent` | `oklch(0.2 0.2 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Tone | `--accent-foreground` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Destructive | `--destructive` | `oklch(0.6 0.25 25)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Border/Input | `--border` | `oklch(0.3 0.15 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Border/Input | `--border-glass` | `oklch(0.85 0.25 145 / 0.3)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Border/Input | `--input` | `oklch(0.1 0.1 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Border/Input | `--ring` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Chart | `--chart-1` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Chart | `--chart-2` | `oklch(0.8 0.25 300)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Chart | `--chart-3` | `oklch(0.8 0.25 200)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Chart | `--chart-4` | `oklch(0.8 0.25 60)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Chart | `--chart-5` | `oklch(0.8 0.25 20)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Sidebar | `--sidebar` | `oklch(0 0 0)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Sidebar | `--sidebar-primary` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0 0 0)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Sidebar | `--sidebar-accent` | `oklch(0.1 0.1 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Sidebar | `--sidebar-border` | `oklch(0.3 0.15 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Sidebar | `--sidebar-ring` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Font | `--font-sans` | `var(--font-geist-mono)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Action | `--action-view` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Action | `--action-view-hover` | `oklch(0.9 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Action | `--action-followup` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Action | `--action-followup-hover` | `oklch(0.9 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Action | `--action-commit` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Action | `--action-commit-hover` | `oklch(0.9 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Action | `--action-verify` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Action | `--action-verify-hover` | `oklch(0.9 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Running | `--running-indicator` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `retro` | Retro | Dark | Running | `--running-indicator-text` | `oklch(0.85 0.25 145)` | `.retro` |
| Automaker | `solarized` | Solarized Dark | Dark | Background | `--background` | `oklch(0.2 0.02 230)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Background | `--background-50` | `oklch(0.2 0.02 230 / 0.5)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Background | `--background-80` | `oklch(0.2 0.02 230 / 0.8)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Text | `--foreground` | `oklch(0.75 0.02 90)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Text | `--foreground-secondary` | `oklch(0.6 0.03 200)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Text | `--foreground-muted` | `oklch(0.5 0.04 200)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Surface | `--card` | `oklch(0.23 0.02 230)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Surface | `--card-foreground` | `oklch(0.75 0.02 90)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Surface | `--popover` | `oklch(0.22 0.02 230)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Surface | `--popover-foreground` | `oklch(0.75 0.02 90)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Brand | `--primary` | `oklch(0.65 0.15 220)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Brand | `--primary-foreground` | `oklch(0.2 0.02 230)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Brand | `--brand-400` | `oklch(0.7 0.15 220)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Brand | `--brand-500` | `oklch(0.65 0.15 220)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Brand | `--brand-600` | `oklch(0.6 0.17 220)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Tone | `--secondary` | `oklch(0.25 0.02 230)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Tone | `--secondary-foreground` | `oklch(0.75 0.02 90)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Tone | `--muted` | `oklch(0.25 0.02 230)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Tone | `--muted-foreground` | `oklch(0.5 0.04 200)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Tone | `--accent` | `oklch(0.28 0.03 230)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Tone | `--accent-foreground` | `oklch(0.75 0.02 90)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Destructive | `--destructive` | `oklch(0.55 0.2 25)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Border/Input | `--border` | `oklch(0.35 0.03 230)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Border/Input | `--border-glass` | `oklch(0.65 0.15 220 / 0.3)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Border/Input | `--input` | `oklch(0.23 0.02 230)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Border/Input | `--ring` | `oklch(0.65 0.15 220)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Chart | `--chart-1` | `oklch(0.65 0.15 220)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Chart | `--chart-2` | `oklch(0.6 0.18 180)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Chart | `--chart-3` | `oklch(0.65 0.2 140)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Chart | `--chart-4` | `oklch(0.7 0.18 55)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Chart | `--chart-5` | `oklch(0.6 0.2 30)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Sidebar | `--sidebar` | `oklch(0.18 0.02 230)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.75 0.02 90)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Sidebar | `--sidebar-primary` | `oklch(0.65 0.15 220)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0.2 0.02 230)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Sidebar | `--sidebar-accent` | `oklch(0.25 0.02 230)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.75 0.02 90)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Sidebar | `--sidebar-border` | `oklch(0.35 0.03 230)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Sidebar | `--sidebar-ring` | `oklch(0.65 0.15 220)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Action | `--action-view` | `oklch(0.65 0.15 220)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Action | `--action-view-hover` | `oklch(0.6 0.17 220)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Action | `--action-followup` | `oklch(0.6 0.18 180)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Action | `--action-followup-hover` | `oklch(0.55 0.2 180)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Action | `--action-commit` | `oklch(0.65 0.2 140)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Action | `--action-commit-hover` | `oklch(0.6 0.22 140)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Action | `--action-verify` | `oklch(0.65 0.2 140)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Action | `--action-verify-hover` | `oklch(0.6 0.22 140)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Running | `--running-indicator` | `oklch(0.65 0.15 220)` | `.solarized` |
| Automaker | `solarized` | Solarized Dark | Dark | Running | `--running-indicator-text` | `oklch(0.7 0.13 220)` | `.solarized` |
| Automaker | `sunset` | Sunset | Dark | Background | `--background` | `oklch(0.15 0.02 280)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Background | `--background-50` | `oklch(0.15 0.02 280 / 0.5)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Background | `--background-80` | `oklch(0.15 0.02 280 / 0.8)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Text | `--foreground` | `oklch(0.95 0.01 80)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Text | `--foreground-secondary` | `oklch(0.75 0.02 60)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Text | `--foreground-muted` | `oklch(0.6 0.02 60)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Surface | `--card` | `oklch(0.2 0.025 280)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Surface | `--card-foreground` | `oklch(0.95 0.01 80)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Surface | `--popover` | `oklch(0.18 0.02 280)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Surface | `--popover-foreground` | `oklch(0.95 0.01 80)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Brand | `--primary` | `oklch(0.68 0.18 45)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Brand | `--primary-foreground` | `oklch(0.15 0.02 280)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Brand | `--brand-400` | `oklch(0.72 0.17 45)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Brand | `--brand-500` | `oklch(0.68 0.18 45)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Brand | `--brand-600` | `oklch(0.64 0.19 42)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Tone | `--secondary` | `oklch(0.25 0.03 280)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Tone | `--secondary-foreground` | `oklch(0.95 0.01 80)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Tone | `--muted` | `oklch(0.27 0.03 280)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Tone | `--muted-foreground` | `oklch(0.6 0.02 60)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Tone | `--accent` | `oklch(0.35 0.04 310)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Tone | `--accent-foreground` | `oklch(0.95 0.01 80)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Destructive | `--destructive` | `oklch(0.6 0.2 25)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Border/Input | `--border` | `oklch(0.32 0.04 280)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Border/Input | `--border-glass` | `oklch(0.68 0.18 45 / 0.3)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Border/Input | `--input` | `oklch(0.2 0.025 280)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Border/Input | `--ring` | `oklch(0.68 0.18 45)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Chart | `--chart-1` | `oklch(0.68 0.18 45)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Chart | `--chart-2` | `oklch(0.75 0.16 340)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Chart | `--chart-3` | `oklch(0.78 0.18 70)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Chart | `--chart-4` | `oklch(0.66 0.19 42)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Chart | `--chart-5` | `oklch(0.72 0.14 310)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Sidebar | `--sidebar` | `oklch(0.13 0.015 280)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.95 0.01 80)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Sidebar | `--sidebar-primary` | `oklch(0.68 0.18 45)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0.15 0.02 280)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Sidebar | `--sidebar-accent` | `oklch(0.25 0.03 280)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.95 0.01 80)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Sidebar | `--sidebar-border` | `oklch(0.32 0.04 280)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Sidebar | `--sidebar-ring` | `oklch(0.68 0.18 45)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Action | `--action-view` | `oklch(0.68 0.18 45)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Action | `--action-view-hover` | `oklch(0.64 0.19 42)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Action | `--action-followup` | `oklch(0.75 0.16 340)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Action | `--action-followup-hover` | `oklch(0.7 0.17 340)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Action | `--action-commit` | `oklch(0.65 0.16 140)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Action | `--action-commit-hover` | `oklch(0.6 0.17 140)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Action | `--action-verify` | `oklch(0.65 0.16 140)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Action | `--action-verify-hover` | `oklch(0.6 0.17 140)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Running | `--running-indicator` | `oklch(0.68 0.18 45)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Running | `--running-indicator-text` | `oklch(0.72 0.17 45)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Status | `--status-success` | `oklch(0.65 0.16 140)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Status | `--status-success-bg` | `oklch(0.65 0.16 140 / 0.2)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Status | `--status-warning` | `oklch(0.78 0.18 70)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Status | `--status-warning-bg` | `oklch(0.78 0.18 70 / 0.2)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Status | `--status-error` | `oklch(0.65 0.2 25)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Status | `--status-error-bg` | `oklch(0.65 0.2 25 / 0.2)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Status | `--status-info` | `oklch(0.75 0.16 340)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Status | `--status-info-bg` | `oklch(0.75 0.16 340 / 0.2)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Status | `--status-backlog` | `oklch(0.65 0.02 280)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Status | `--status-in-progress` | `oklch(0.78 0.18 70)` | `.sunset` |
| Automaker | `sunset` | Sunset | Dark | Status | `--status-waiting` | `oklch(0.72 0.17 60)` | `.sunset` |
| Automaker | `synthwave` | Synthwave | Dark | Background | `--background` | `oklch(0.15 0.05 290)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Background | `--background-50` | `oklch(0.15 0.05 290 / 0.5)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Background | `--background-80` | `oklch(0.15 0.05 290 / 0.8)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Text | `--foreground` | `oklch(0.95 0.02 320)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Text | `--foreground-secondary` | `oklch(0.75 0.05 320)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Text | `--foreground-muted` | `oklch(0.55 0.08 290)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Surface | `--card` | `oklch(0.2 0.06 290)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Surface | `--card-foreground` | `oklch(0.95 0.02 320)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Surface | `--popover` | `oklch(0.18 0.05 290)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Surface | `--popover-foreground` | `oklch(0.95 0.02 320)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Brand | `--primary` | `oklch(0.7 0.28 350)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Brand | `--primary-foreground` | `oklch(0.15 0.05 290)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Brand | `--brand-400` | `oklch(0.75 0.28 350)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Brand | `--brand-500` | `oklch(0.7 0.28 350)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Brand | `--brand-600` | `oklch(0.65 0.3 350)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Tone | `--secondary` | `oklch(0.25 0.07 290)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Tone | `--secondary-foreground` | `oklch(0.95 0.02 320)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Tone | `--muted` | `oklch(0.25 0.07 290)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Tone | `--muted-foreground` | `oklch(0.55 0.08 290)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Tone | `--accent` | `oklch(0.3 0.08 290)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Tone | `--accent-foreground` | `oklch(0.95 0.02 320)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Destructive | `--destructive` | `oklch(0.6 0.25 15)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Border/Input | `--border` | `oklch(0.4 0.1 290)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Border/Input | `--border-glass` | `oklch(0.7 0.28 350 / 0.3)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Border/Input | `--input` | `oklch(0.2 0.06 290)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Border/Input | `--ring` | `oklch(0.7 0.28 350)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Chart | `--chart-1` | `oklch(0.7 0.28 350)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Chart | `--chart-2` | `oklch(0.8 0.25 200)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Chart | `--chart-3` | `oklch(0.85 0.2 60)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Chart | `--chart-4` | `oklch(0.7 0.25 280)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Chart | `--chart-5` | `oklch(0.7 0.2 30)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Sidebar | `--sidebar` | `oklch(0.13 0.05 290)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.95 0.02 320)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Sidebar | `--sidebar-primary` | `oklch(0.7 0.28 350)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0.15 0.05 290)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Sidebar | `--sidebar-accent` | `oklch(0.25 0.07 290)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.95 0.02 320)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Sidebar | `--sidebar-border` | `oklch(0.4 0.1 290)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Sidebar | `--sidebar-ring` | `oklch(0.7 0.28 350)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Action | `--action-view` | `oklch(0.7 0.28 350)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Action | `--action-view-hover` | `oklch(0.65 0.3 350)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Action | `--action-followup` | `oklch(0.8 0.25 200)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Action | `--action-followup-hover` | `oklch(0.75 0.27 200)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Action | `--action-commit` | `oklch(0.85 0.2 60)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Action | `--action-commit-hover` | `oklch(0.8 0.22 60)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Action | `--action-verify` | `oklch(0.85 0.2 60)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Action | `--action-verify-hover` | `oklch(0.8 0.22 60)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Running | `--running-indicator` | `oklch(0.7 0.28 350)` | `.synthwave` |
| Automaker | `synthwave` | Synthwave | Dark | Running | `--running-indicator-text` | `oklch(0.75 0.26 350)` | `.synthwave` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Background | `--background` | `oklch(0.16 0.03 260)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Background | `--background-50` | `oklch(0.16 0.03 260 / 0.5)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Background | `--background-80` | `oklch(0.16 0.03 260 / 0.8)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Text | `--foreground` | `oklch(0.85 0.02 250)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Text | `--foreground-secondary` | `oklch(0.7 0.03 250)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Text | `--foreground-muted` | `oklch(0.5 0.04 250)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Surface | `--card` | `oklch(0.2 0.03 260)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Surface | `--card-foreground` | `oklch(0.85 0.02 250)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Surface | `--popover` | `oklch(0.18 0.03 260)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Surface | `--popover-foreground` | `oklch(0.85 0.02 250)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Brand | `--primary` | `oklch(0.7 0.18 280)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Brand | `--primary-foreground` | `oklch(0.16 0.03 260)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Brand | `--brand-400` | `oklch(0.75 0.18 280)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Brand | `--brand-500` | `oklch(0.7 0.18 280)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Brand | `--brand-600` | `oklch(0.65 0.2 280)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Tone | `--secondary` | `oklch(0.24 0.03 260)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Tone | `--secondary-foreground` | `oklch(0.85 0.02 250)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Tone | `--muted` | `oklch(0.24 0.03 260)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Tone | `--muted-foreground` | `oklch(0.5 0.04 250)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Tone | `--accent` | `oklch(0.28 0.04 260)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Tone | `--accent-foreground` | `oklch(0.85 0.02 250)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Destructive | `--destructive` | `oklch(0.65 0.2 15)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Border/Input | `--border` | `oklch(0.32 0.04 260)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Border/Input | `--border-glass` | `oklch(0.7 0.18 280 / 0.3)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Border/Input | `--input` | `oklch(0.2 0.03 260)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Border/Input | `--ring` | `oklch(0.7 0.18 280)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Chart | `--chart-1` | `oklch(0.7 0.18 280)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Chart | `--chart-2` | `oklch(0.75 0.18 200)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Chart | `--chart-3` | `oklch(0.75 0.18 140)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Chart | `--chart-4` | `oklch(0.7 0.2 320)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Chart | `--chart-5` | `oklch(0.8 0.18 70)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Sidebar | `--sidebar` | `oklch(0.14 0.03 260)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Sidebar | `--sidebar-foreground` | `oklch(0.85 0.02 250)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Sidebar | `--sidebar-primary` | `oklch(0.7 0.18 280)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Sidebar | `--sidebar-primary-foreground` | `oklch(0.16 0.03 260)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Sidebar | `--sidebar-accent` | `oklch(0.24 0.03 260)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Sidebar | `--sidebar-accent-foreground` | `oklch(0.85 0.02 250)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Sidebar | `--sidebar-border` | `oklch(0.32 0.04 260)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Sidebar | `--sidebar-ring` | `oklch(0.7 0.18 280)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Action | `--action-view` | `oklch(0.7 0.18 280)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Action | `--action-view-hover` | `oklch(0.65 0.2 280)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Action | `--action-followup` | `oklch(0.75 0.18 200)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Action | `--action-followup-hover` | `oklch(0.7 0.2 200)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Action | `--action-commit` | `oklch(0.75 0.18 140)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Action | `--action-commit-hover` | `oklch(0.7 0.2 140)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Action | `--action-verify` | `oklch(0.75 0.18 140)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Action | `--action-verify-hover` | `oklch(0.7 0.2 140)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Running | `--running-indicator` | `oklch(0.7 0.18 280)` | `.tokyonight` |
| Automaker | `tokyonight` | Tokyo Night | Dark | Running | `--running-indicator-text` | `oklch(0.75 0.16 280)` | `.tokyonight` |
| Automaker | `light` | Light | Light | Background | `--background` | `oklch(1 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Background | `--background-50` | `oklch(1 0 0 / 0.5)` | `:root.light` |
| Automaker | `light` | Light | Light | Background | `--background-80` | `oklch(1 0 0 / 0.8)` | `:root.light` |
| Automaker | `light` | Light | Light | Text | `--foreground` | `oklch(0.145 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Text | `--foreground-secondary` | `oklch(0.4 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Text | `--foreground-muted` | `oklch(0.556 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Surface | `--card` | `oklch(1 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Surface | `--card-foreground` | `oklch(0.145 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Surface | `--popover` | `oklch(1 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Surface | `--popover-foreground` | `oklch(0.145 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Brand | `--primary` | `oklch(0.55 0.25 265)` | `:root.light` |
| Automaker | `light` | Light | Light | Brand | `--primary-foreground` | `oklch(1 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Brand | `--brand-400` | `oklch(0.6 0.22 265)` | `:root.light` |
| Automaker | `light` | Light | Light | Brand | `--brand-500` | `oklch(0.55 0.25 265)` | `:root.light` |
| Automaker | `light` | Light | Light | Brand | `--brand-600` | `oklch(0.5 0.28 270)` | `:root.light` |
| Automaker | `light` | Light | Light | Tone | `--secondary` | `oklch(0.97 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Tone | `--secondary-foreground` | `oklch(0.205 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Tone | `--muted` | `oklch(0.97 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Tone | `--muted-foreground` | `oklch(0.556 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Tone | `--accent` | `oklch(0.95 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Tone | `--accent-foreground` | `oklch(0.205 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Destructive | `--destructive` | `oklch(0.577 0.245 27.325)` | `:root.light` |
| Automaker | `light` | Light | Light | Border/Input | `--border` | `oklch(0.922 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Border/Input | `--border-glass` | `oklch(0.145 0 0 / 0.1)` | `:root.light` |
| Automaker | `light` | Light | Light | Border/Input | `--input` | `oklch(1 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Border/Input | `--ring` | `oklch(0.55 0.25 265)` | `:root.light` |
| Automaker | `light` | Light | Light | Chart | `--chart-1` | `oklch(0.646 0.222 41.116)` | `:root.light` |
| Automaker | `light` | Light | Light | Chart | `--chart-2` | `oklch(0.6 0.118 184.704)` | `:root.light` |
| Automaker | `light` | Light | Light | Chart | `--chart-3` | `oklch(0.398 0.07 227.392)` | `:root.light` |
| Automaker | `light` | Light | Light | Chart | `--chart-4` | `oklch(0.828 0.189 84.429)` | `:root.light` |
| Automaker | `light` | Light | Light | Chart | `--chart-5` | `oklch(0.769 0.188 70.08)` | `:root.light` |
| Automaker | `light` | Light | Light | Sidebar | `--sidebar` | `oklch(0.98 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Sidebar | `--sidebar-foreground` | `oklch(0.145 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Sidebar | `--sidebar-primary` | `oklch(0.55 0.25 265)` | `:root.light` |
| Automaker | `light` | Light | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(1 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Sidebar | `--sidebar-accent` | `oklch(0.95 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.205 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Sidebar | `--sidebar-border` | `oklch(0.9 0 0)` | `:root.light` |
| Automaker | `light` | Light | Light | Sidebar | `--sidebar-ring` | `oklch(0.55 0.25 265)` | `:root.light` |
| Automaker | `light` | Light | Light | Action | `--action-view` | `oklch(0.55 0.25 265)` | `:root.light` |
| Automaker | `light` | Light | Light | Action | `--action-view-hover` | `oklch(0.5 0.28 270)` | `:root.light` |
| Automaker | `light` | Light | Light | Action | `--action-followup` | `oklch(0.55 0.2 230)` | `:root.light` |
| Automaker | `light` | Light | Light | Action | `--action-followup-hover` | `oklch(0.5 0.22 230)` | `:root.light` |
| Automaker | `light` | Light | Light | Action | `--action-commit` | `oklch(0.55 0.2 140)` | `:root.light` |
| Automaker | `light` | Light | Light | Action | `--action-commit-hover` | `oklch(0.5 0.22 140)` | `:root.light` |
| Automaker | `light` | Light | Light | Action | `--action-verify` | `oklch(0.55 0.2 140)` | `:root.light` |
| Automaker | `light` | Light | Light | Action | `--action-verify-hover` | `oklch(0.5 0.22 140)` | `:root.light` |
| Automaker | `light` | Light | Light | Running | `--running-indicator` | `oklch(0.55 0.25 265)` | `:root.light` |
| Automaker | `light` | Light | Light | Running | `--running-indicator-text` | `oklch(0.6 0.22 265)` | `:root.light` |
| Automaker | `ayu-light` | Ayu Light | Light | Background | `--background` | `oklch(0.98 0.005 90)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Background | `--background-50` | `oklch(0.98 0.005 90 / 0.5)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Background | `--background-80` | `oklch(0.98 0.005 90 / 0.8)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Text | `--foreground` | `oklch(0.42 0.02 240)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Text | `--foreground-secondary` | `oklch(0.52 0.02 240)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Text | `--foreground-muted` | `oklch(0.58 0.03 240)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Surface | `--card` | `oklch(0.98 0.003 90)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Surface | `--card-foreground` | `oklch(0.42 0.02 240)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Surface | `--popover` | `oklch(1 0 0)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Surface | `--popover-foreground` | `oklch(0.42 0.02 240)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Brand | `--primary` | `oklch(0.72 0.18 55)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Brand | `--primary-foreground` | `oklch(1 0 0)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Brand | `--brand-400` | `oklch(0.78 0.16 55)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Brand | `--brand-500` | `oklch(0.72 0.18 55)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Brand | `--brand-600` | `oklch(0.65 0.2 50)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Tone | `--secondary` | `oklch(0.96 0.005 90)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Tone | `--secondary-foreground` | `oklch(0.42 0.02 240)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Tone | `--muted` | `oklch(0.96 0.005 90)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Tone | `--muted-foreground` | `oklch(0.58 0.03 240)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Tone | `--accent` | `oklch(0.94 0.01 90)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Tone | `--accent-foreground` | `oklch(0.42 0.02 240)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Destructive | `--destructive` | `oklch(0.55 0.22 25)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Border/Input | `--border` | `oklch(0.9 0.01 90)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Border/Input | `--border-glass` | `oklch(0.42 0.02 240 / 0.1)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Border/Input | `--input` | `oklch(1 0 0)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Border/Input | `--ring` | `oklch(0.72 0.18 55)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Chart | `--chart-1` | `oklch(0.72 0.18 55)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Chart | `--chart-2` | `oklch(0.6 0.18 130)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Chart | `--chart-3` | `oklch(0.65 0.15 210)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Chart | `--chart-4` | `oklch(0.55 0.18 310)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Chart | `--chart-5` | `oklch(0.58 0.2 20)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Sidebar | `--sidebar` | `oklch(0.97 0.005 90)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Sidebar | `--sidebar-foreground` | `oklch(0.42 0.02 240)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Sidebar | `--sidebar-primary` | `oklch(0.72 0.18 55)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(1 0 0)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Sidebar | `--sidebar-accent` | `oklch(0.94 0.01 90)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.42 0.02 240)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Sidebar | `--sidebar-border` | `oklch(0.9 0.01 90)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Sidebar | `--sidebar-ring` | `oklch(0.72 0.18 55)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Action | `--action-view` | `oklch(0.72 0.18 55)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Action | `--action-view-hover` | `oklch(0.65 0.2 50)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Action | `--action-followup` | `oklch(0.65 0.15 210)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Action | `--action-followup-hover` | `oklch(0.58 0.17 210)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Action | `--action-commit` | `oklch(0.6 0.18 130)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Action | `--action-commit-hover` | `oklch(0.55 0.2 130)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Action | `--action-verify` | `oklch(0.6 0.18 130)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Action | `--action-verify-hover` | `oklch(0.55 0.2 130)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Running | `--running-indicator` | `oklch(0.72 0.18 55)` | `.ayu-light` |
| Automaker | `ayu-light` | Ayu Light | Light | Running | `--running-indicator-text` | `oklch(0.65 0.2 50)` | `.ayu-light` |
| Automaker | `blossom` | Blossom | Light | Background | `--background` | `oklch(0.98 0.02 330)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Background | `--background-50` | `oklch(0.98 0.02 330 / 0.5)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Background | `--background-80` | `oklch(0.98 0.02 330 / 0.8)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Text | `--foreground` | `oklch(0.25 0.04 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Text | `--foreground-secondary` | `oklch(0.45 0.03 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Text | `--foreground-muted` | `oklch(0.55 0.025 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Surface | `--card` | `oklch(0.99 0.015 330)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Surface | `--card-foreground` | `oklch(0.25 0.04 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Surface | `--popover` | `oklch(0.99 0.015 330)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Surface | `--popover-foreground` | `oklch(0.25 0.04 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Brand | `--primary` | `oklch(0.65 0.15 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Brand | `--primary-foreground` | `oklch(0.99 0.015 330)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Brand | `--brand-400` | `oklch(0.7 0.13 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Brand | `--brand-500` | `oklch(0.65 0.15 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Brand | `--brand-600` | `oklch(0.6 0.17 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Tone | `--secondary` | `oklch(0.95 0.025 330)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Tone | `--secondary-foreground` | `oklch(0.25 0.04 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Tone | `--muted` | `oklch(0.94 0.028 330)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Tone | `--muted-foreground` | `oklch(0.5 0.03 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Tone | `--accent` | `oklch(0.92 0.032 330)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Tone | `--accent-foreground` | `oklch(0.25 0.04 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Destructive | `--destructive` | `oklch(0.55 0.2 15)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Border/Input | `--border` | `oklch(0.9 0.025 330)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Border/Input | `--border-glass` | `oklch(0.65 0.15 340 / 0.15)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Border/Input | `--input` | `oklch(0.98 0.018 330)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Border/Input | `--ring` | `oklch(0.65 0.15 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Chart | `--chart-1` | `oklch(0.65 0.15 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Chart | `--chart-2` | `oklch(0.6 0.15 300)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Chart | `--chart-3` | `oklch(0.55 0.15 15)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Chart | `--chart-4` | `oklch(0.6 0.12 350)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Chart | `--chart-5` | `oklch(0.55 0.1 280)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Sidebar | `--sidebar` | `oklch(0.97 0.022 330)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Sidebar | `--sidebar-foreground` | `oklch(0.25 0.04 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Sidebar | `--sidebar-primary` | `oklch(0.65 0.15 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(0.99 0.015 330)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Sidebar | `--sidebar-accent` | `oklch(0.94 0.028 330)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.25 0.04 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Sidebar | `--sidebar-border` | `oklch(0.9 0.025 330)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Sidebar | `--sidebar-ring` | `oklch(0.65 0.15 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Action | `--action-view` | `oklch(0.65 0.15 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Action | `--action-view-hover` | `oklch(0.6 0.17 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Action | `--action-followup` | `oklch(0.6 0.15 300)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Action | `--action-followup-hover` | `oklch(0.55 0.17 300)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Action | `--action-commit` | `oklch(0.55 0.15 145)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Action | `--action-commit-hover` | `oklch(0.5 0.17 145)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Action | `--action-verify` | `oklch(0.55 0.15 145)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Action | `--action-verify-hover` | `oklch(0.5 0.17 145)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Running | `--running-indicator` | `oklch(0.65 0.15 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Running | `--running-indicator-text` | `oklch(0.6 0.17 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Status | `--status-success` | `oklch(0.55 0.15 145)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Status | `--status-success-bg` | `oklch(0.55 0.15 145 / 0.15)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Status | `--status-warning` | `oklch(0.65 0.15 70)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Status | `--status-warning-bg` | `oklch(0.65 0.15 70 / 0.15)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Status | `--status-error` | `oklch(0.55 0.2 15)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Status | `--status-error-bg` | `oklch(0.55 0.2 15 / 0.15)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Status | `--status-info` | `oklch(0.55 0.15 230)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Status | `--status-info-bg` | `oklch(0.55 0.15 230 / 0.15)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Status | `--status-backlog` | `oklch(0.6 0.025 340)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Status | `--status-in-progress` | `oklch(0.65 0.15 70)` | `.blossom` |
| Automaker | `blossom` | Blossom | Light | Status | `--status-waiting` | `oklch(0.6 0.12 50)` | `.blossom` |
| Automaker | `bluloco` | Bluloco | Light | Background | `--background` | `oklch(0.98 0.002 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Background | `--background-50` | `oklch(0.98 0.002 250 / 0.5)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Background | `--background-80` | `oklch(0.98 0.002 250 / 0.8)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Text | `--foreground` | `oklch(0.3 0.02 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Text | `--foreground-secondary` | `oklch(0.45 0.02 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Text | `--foreground-muted` | `oklch(0.55 0.015 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Surface | `--card` | `oklch(0.96 0.003 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Surface | `--card-foreground` | `oklch(0.3 0.02 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Surface | `--popover` | `oklch(0.98 0.002 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Surface | `--popover-foreground` | `oklch(0.3 0.02 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Brand | `--primary` | `oklch(0.62 0.18 220)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Brand | `--primary-foreground` | `oklch(1 0 0)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Brand | `--brand-400` | `oklch(0.67 0.16 220)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Brand | `--brand-500` | `oklch(0.62 0.18 220)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Brand | `--brand-600` | `oklch(0.55 0.2 220)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Tone | `--secondary` | `oklch(0.92 0.005 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Tone | `--secondary-foreground` | `oklch(0.3 0.02 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Tone | `--muted` | `oklch(0.93 0.005 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Tone | `--muted-foreground` | `oklch(0.5 0.015 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Tone | `--accent` | `oklch(0.94 0.005 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Tone | `--accent-foreground` | `oklch(0.3 0.02 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Destructive | `--destructive` | `oklch(0.5 0.22 15)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Border/Input | `--border` | `oklch(0.88 0.005 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Border/Input | `--border-glass` | `oklch(0.3 0.02 250 / 0.1)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Border/Input | `--input` | `oklch(0.98 0.002 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Border/Input | `--ring` | `oklch(0.62 0.18 220)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Chart | `--chart-1` | `oklch(0.62 0.18 220)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Chart | `--chart-2` | `oklch(0.55 0.15 145)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Chart | `--chart-3` | `oklch(0.5 0.22 15)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Chart | `--chart-4` | `oklch(0.6 0.2 320)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Chart | `--chart-5` | `oklch(0.7 0.15 85)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Sidebar | `--sidebar` | `oklch(0.93 0.005 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Sidebar | `--sidebar-foreground` | `oklch(0.3 0.02 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Sidebar | `--sidebar-primary` | `oklch(0.62 0.18 220)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(1 0 0)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Sidebar | `--sidebar-accent` | `oklch(0.9 0.005 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.3 0.02 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Sidebar | `--sidebar-border` | `oklch(0.88 0.005 250)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Sidebar | `--sidebar-ring` | `oklch(0.62 0.18 220)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Action | `--action-view` | `oklch(0.62 0.18 220)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Action | `--action-view-hover` | `oklch(0.55 0.2 220)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Action | `--action-followup` | `oklch(0.55 0.15 265)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Action | `--action-followup-hover` | `oklch(0.5 0.17 265)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Action | `--action-commit` | `oklch(0.55 0.15 145)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Action | `--action-commit-hover` | `oklch(0.5 0.17 145)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Action | `--action-verify` | `oklch(0.55 0.15 145)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Action | `--action-verify-hover` | `oklch(0.5 0.17 145)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Running | `--running-indicator` | `oklch(0.62 0.18 220)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Running | `--running-indicator-text` | `oklch(0.55 0.2 220)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Status | `--status-success` | `oklch(0.55 0.15 145)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Status | `--status-success-bg` | `oklch(0.55 0.15 145 / 0.15)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Status | `--status-warning` | `oklch(0.7 0.15 85)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Status | `--status-warning-bg` | `oklch(0.7 0.15 85 / 0.15)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Status | `--status-error` | `oklch(0.5 0.22 15)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Status | `--status-error-bg` | `oklch(0.5 0.22 15 / 0.15)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Status | `--status-info` | `oklch(0.62 0.18 220)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Status | `--status-info-bg` | `oklch(0.62 0.18 220 / 0.15)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Status | `--status-backlog` | `oklch(0.5 0 0)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Status | `--status-in-progress` | `oklch(0.7 0.15 85)` | `.bluloco` |
| Automaker | `bluloco` | Bluloco | Light | Status | `--status-waiting` | `oklch(0.65 0.18 50)` | `.bluloco` |
| Automaker | `cream` | Cream | Light | Background | `--background` | `oklch(0.95 0.01 70)` | `.cream` |
| Automaker | `cream` | Cream | Light | Background | `--background-50` | `oklch(0.95 0.01 70 / 0.5)` | `.cream` |
| Automaker | `cream` | Cream | Light | Background | `--background-80` | `oklch(0.95 0.01 70 / 0.8)` | `.cream` |
| Automaker | `cream` | Cream | Light | Text | `--foreground` | `oklch(0.25 0.02 60)` | `.cream` |
| Automaker | `cream` | Cream | Light | Text | `--foreground-secondary` | `oklch(0.45 0.02 60)` | `.cream` |
| Automaker | `cream` | Cream | Light | Text | `--foreground-muted` | `oklch(0.55 0.02 60)` | `.cream` |
| Automaker | `cream` | Cream | Light | Surface | `--card` | `oklch(0.98 0.005 70)` | `.cream` |
| Automaker | `cream` | Cream | Light | Surface | `--card-foreground` | `oklch(0.25 0.02 60)` | `.cream` |
| Automaker | `cream` | Cream | Light | Surface | `--popover` | `oklch(0.97 0.008 70)` | `.cream` |
| Automaker | `cream` | Cream | Light | Surface | `--popover-foreground` | `oklch(0.25 0.02 60)` | `.cream` |
| Automaker | `cream` | Cream | Light | Brand | `--primary` | `oklch(0.5 0.12 45)` | `.cream` |
| Automaker | `cream` | Cream | Light | Brand | `--primary-foreground` | `oklch(0.98 0.005 70)` | `.cream` |
| Automaker | `cream` | Cream | Light | Brand | `--brand-400` | `oklch(0.55 0.12 45)` | `.cream` |
| Automaker | `cream` | Cream | Light | Brand | `--brand-500` | `oklch(0.5 0.12 45)` | `.cream` |
| Automaker | `cream` | Cream | Light | Brand | `--brand-600` | `oklch(0.45 0.13 45)` | `.cream` |
| Automaker | `cream` | Cream | Light | Tone | `--secondary` | `oklch(0.88 0.02 70)` | `.cream` |
| Automaker | `cream` | Cream | Light | Tone | `--secondary-foreground` | `oklch(0.25 0.02 60)` | `.cream` |
| Automaker | `cream` | Cream | Light | Tone | `--muted` | `oklch(0.9 0.015 70)` | `.cream` |
| Automaker | `cream` | Cream | Light | Tone | `--muted-foreground` | `oklch(0.45 0.02 60)` | `.cream` |
| Automaker | `cream` | Cream | Light | Tone | `--accent` | `oklch(0.85 0.025 70)` | `.cream` |
| Automaker | `cream` | Cream | Light | Tone | `--accent-foreground` | `oklch(0.25 0.02 60)` | `.cream` |
| Automaker | `cream` | Cream | Light | Destructive | `--destructive` | `oklch(0.55 0.22 25)` | `.cream` |
| Automaker | `cream` | Cream | Light | Border/Input | `--border` | `oklch(0.85 0.015 70)` | `.cream` |
| Automaker | `cream` | Cream | Light | Border/Input | `--border-glass` | `oklch(0.5 0.12 45 / 0.2)` | `.cream` |
| Automaker | `cream` | Cream | Light | Border/Input | `--input` | `oklch(0.98 0.005 70)` | `.cream` |
| Automaker | `cream` | Cream | Light | Border/Input | `--ring` | `oklch(0.5 0.12 45)` | `.cream` |
| Automaker | `cream` | Cream | Light | Chart | `--chart-1` | `oklch(0.5 0.12 45)` | `.cream` |
| Automaker | `cream` | Cream | Light | Chart | `--chart-2` | `oklch(0.55 0.15 35)` | `.cream` |
| Automaker | `cream` | Cream | Light | Chart | `--chart-3` | `oklch(0.6 0.12 100)` | `.cream` |
| Automaker | `cream` | Cream | Light | Chart | `--chart-4` | `oklch(0.5 0.15 20)` | `.cream` |
| Automaker | `cream` | Cream | Light | Chart | `--chart-5` | `oklch(0.65 0.1 80)` | `.cream` |
| Automaker | `cream` | Cream | Light | Sidebar | `--sidebar` | `oklch(0.93 0.012 70)` | `.cream` |
| Automaker | `cream` | Cream | Light | Sidebar | `--sidebar-foreground` | `oklch(0.25 0.02 60)` | `.cream` |
| Automaker | `cream` | Cream | Light | Sidebar | `--sidebar-primary` | `oklch(0.5 0.12 45)` | `.cream` |
| Automaker | `cream` | Cream | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(0.98 0.005 70)` | `.cream` |
| Automaker | `cream` | Cream | Light | Sidebar | `--sidebar-accent` | `oklch(0.88 0.02 70)` | `.cream` |
| Automaker | `cream` | Cream | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.25 0.02 60)` | `.cream` |
| Automaker | `cream` | Cream | Light | Sidebar | `--sidebar-border` | `oklch(0.85 0.015 70)` | `.cream` |
| Automaker | `cream` | Cream | Light | Sidebar | `--sidebar-ring` | `oklch(0.5 0.12 45)` | `.cream` |
| Automaker | `cream` | Cream | Light | Action | `--action-view` | `oklch(0.5 0.12 45)` | `.cream` |
| Automaker | `cream` | Cream | Light | Action | `--action-view-hover` | `oklch(0.45 0.13 45)` | `.cream` |
| Automaker | `cream` | Cream | Light | Action | `--action-followup` | `oklch(0.55 0.15 35)` | `.cream` |
| Automaker | `cream` | Cream | Light | Action | `--action-followup-hover` | `oklch(0.5 0.16 35)` | `.cream` |
| Automaker | `cream` | Cream | Light | Action | `--action-commit` | `oklch(0.55 0.12 130)` | `.cream` |
| Automaker | `cream` | Cream | Light | Action | `--action-commit-hover` | `oklch(0.5 0.13 130)` | `.cream` |
| Automaker | `cream` | Cream | Light | Action | `--action-verify` | `oklch(0.55 0.12 130)` | `.cream` |
| Automaker | `cream` | Cream | Light | Action | `--action-verify-hover` | `oklch(0.5 0.13 130)` | `.cream` |
| Automaker | `cream` | Cream | Light | Running | `--running-indicator` | `oklch(0.5 0.12 45)` | `.cream` |
| Automaker | `cream` | Cream | Light | Running | `--running-indicator-text` | `oklch(0.55 0.12 45)` | `.cream` |
| Automaker | `cream` | Cream | Light | Status | `--status-success` | `oklch(0.55 0.15 130)` | `.cream` |
| Automaker | `cream` | Cream | Light | Status | `--status-success-bg` | `oklch(0.55 0.15 130 / 0.15)` | `.cream` |
| Automaker | `cream` | Cream | Light | Status | `--status-warning` | `oklch(0.6 0.15 70)` | `.cream` |
| Automaker | `cream` | Cream | Light | Status | `--status-warning-bg` | `oklch(0.6 0.15 70 / 0.15)` | `.cream` |
| Automaker | `cream` | Cream | Light | Status | `--status-error` | `oklch(0.55 0.22 25)` | `.cream` |
| Automaker | `cream` | Cream | Light | Status | `--status-error-bg` | `oklch(0.55 0.22 25 / 0.15)` | `.cream` |
| Automaker | `cream` | Cream | Light | Status | `--status-info` | `oklch(0.5 0.15 230)` | `.cream` |
| Automaker | `cream` | Cream | Light | Status | `--status-info-bg` | `oklch(0.5 0.15 230 / 0.15)` | `.cream` |
| Automaker | `cream` | Cream | Light | Status | `--status-backlog` | `oklch(0.6 0.02 60)` | `.cream` |
| Automaker | `cream` | Cream | Light | Status | `--status-in-progress` | `oklch(0.6 0.15 70)` | `.cream` |
| Automaker | `cream` | Cream | Light | Status | `--status-waiting` | `oklch(0.58 0.13 50)` | `.cream` |
| Automaker | `feather` | Feather | Light | Background | `--background` | `oklch(1 0 0)` | `.feather` |
| Automaker | `feather` | Feather | Light | Background | `--background-50` | `oklch(1 0 0 / 0.5)` | `.feather` |
| Automaker | `feather` | Feather | Light | Background | `--background-80` | `oklch(1 0 0 / 0.8)` | `.feather` |
| Automaker | `feather` | Feather | Light | Text | `--foreground` | `oklch(0.38 0.03 230)` | `.feather` |
| Automaker | `feather` | Feather | Light | Text | `--foreground-secondary` | `oklch(0.5 0.025 230)` | `.feather` |
| Automaker | `feather` | Feather | Light | Text | `--foreground-muted` | `oklch(0.6 0.02 230)` | `.feather` |
| Automaker | `feather` | Feather | Light | Surface | `--card` | `oklch(0.99 0.001 250)` | `.feather` |
| Automaker | `feather` | Feather | Light | Surface | `--card-foreground` | `oklch(0.38 0.03 230)` | `.feather` |
| Automaker | `feather` | Feather | Light | Surface | `--popover` | `oklch(1 0 0)` | `.feather` |
| Automaker | `feather` | Feather | Light | Surface | `--popover-foreground` | `oklch(0.38 0.03 230)` | `.feather` |
| Automaker | `feather` | Feather | Light | Brand | `--primary` | `oklch(0.7 0.2 45)` | `.feather` |
| Automaker | `feather` | Feather | Light | Brand | `--primary-foreground` | `oklch(1 0 0)` | `.feather` |
| Automaker | `feather` | Feather | Light | Brand | `--brand-400` | `oklch(0.75 0.18 45)` | `.feather` |
| Automaker | `feather` | Feather | Light | Brand | `--brand-500` | `oklch(0.7 0.2 45)` | `.feather` |
| Automaker | `feather` | Feather | Light | Brand | `--brand-600` | `oklch(0.62 0.22 40)` | `.feather` |
| Automaker | `feather` | Feather | Light | Tone | `--secondary` | `oklch(0.95 0.003 250)` | `.feather` |
| Automaker | `feather` | Feather | Light | Tone | `--secondary-foreground` | `oklch(0.38 0.03 230)` | `.feather` |
| Automaker | `feather` | Feather | Light | Tone | `--muted` | `oklch(0.96 0.003 250)` | `.feather` |
| Automaker | `feather` | Feather | Light | Tone | `--muted-foreground` | `oklch(0.55 0.02 230)` | `.feather` |
| Automaker | `feather` | Feather | Light | Tone | `--accent` | `oklch(0.97 0.003 250)` | `.feather` |
| Automaker | `feather` | Feather | Light | Tone | `--accent-foreground` | `oklch(0.38 0.03 230)` | `.feather` |
| Automaker | `feather` | Feather | Light | Destructive | `--destructive` | `oklch(0.55 0.22 30)` | `.feather` |
| Automaker | `feather` | Feather | Light | Border/Input | `--border` | `oklch(0.9 0.003 250)` | `.feather` |
| Automaker | `feather` | Feather | Light | Border/Input | `--border-glass` | `oklch(0.38 0.03 230 / 0.1)` | `.feather` |
| Automaker | `feather` | Feather | Light | Border/Input | `--input` | `oklch(1 0 0)` | `.feather` |
| Automaker | `feather` | Feather | Light | Border/Input | `--ring` | `oklch(0.7 0.2 45)` | `.feather` |
| Automaker | `feather` | Feather | Light | Chart | `--chart-1` | `oklch(0.7 0.2 45)` | `.feather` |
| Automaker | `feather` | Feather | Light | Chart | `--chart-2` | `oklch(0.6 0.15 175)` | `.feather` |
| Automaker | `feather` | Feather | Light | Chart | `--chart-3` | `oklch(0.6 0.18 320)` | `.feather` |
| Automaker | `feather` | Feather | Light | Chart | `--chart-4` | `oklch(0.55 0.15 220)` | `.feather` |
| Automaker | `feather` | Feather | Light | Chart | `--chart-5` | `oklch(0.55 0.22 30)` | `.feather` |
| Automaker | `feather` | Feather | Light | Sidebar | `--sidebar` | `oklch(0.99 0.001 250)` | `.feather` |
| Automaker | `feather` | Feather | Light | Sidebar | `--sidebar-foreground` | `oklch(0.38 0.03 230)` | `.feather` |
| Automaker | `feather` | Feather | Light | Sidebar | `--sidebar-primary` | `oklch(0.7 0.2 45)` | `.feather` |
| Automaker | `feather` | Feather | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(1 0 0)` | `.feather` |
| Automaker | `feather` | Feather | Light | Sidebar | `--sidebar-accent` | `oklch(0.96 0.003 250)` | `.feather` |
| Automaker | `feather` | Feather | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.38 0.03 230)` | `.feather` |
| Automaker | `feather` | Feather | Light | Sidebar | `--sidebar-border` | `oklch(0.92 0.003 250)` | `.feather` |
| Automaker | `feather` | Feather | Light | Sidebar | `--sidebar-ring` | `oklch(0.7 0.2 45)` | `.feather` |
| Automaker | `feather` | Feather | Light | Action | `--action-view` | `oklch(0.7 0.2 45)` | `.feather` |
| Automaker | `feather` | Feather | Light | Action | `--action-view-hover` | `oklch(0.62 0.22 40)` | `.feather` |
| Automaker | `feather` | Feather | Light | Action | `--action-followup` | `oklch(0.55 0.15 220)` | `.feather` |
| Automaker | `feather` | Feather | Light | Action | `--action-followup-hover` | `oklch(0.5 0.17 220)` | `.feather` |
| Automaker | `feather` | Feather | Light | Action | `--action-commit` | `oklch(0.6 0.15 175)` | `.feather` |
| Automaker | `feather` | Feather | Light | Action | `--action-commit-hover` | `oklch(0.55 0.17 175)` | `.feather` |
| Automaker | `feather` | Feather | Light | Action | `--action-verify` | `oklch(0.6 0.15 175)` | `.feather` |
| Automaker | `feather` | Feather | Light | Action | `--action-verify-hover` | `oklch(0.55 0.17 175)` | `.feather` |
| Automaker | `feather` | Feather | Light | Running | `--running-indicator` | `oklch(0.7 0.2 45)` | `.feather` |
| Automaker | `feather` | Feather | Light | Running | `--running-indicator-text` | `oklch(0.62 0.22 40)` | `.feather` |
| Automaker | `feather` | Feather | Light | Status | `--status-success` | `oklch(0.6 0.15 175)` | `.feather` |
| Automaker | `feather` | Feather | Light | Status | `--status-success-bg` | `oklch(0.6 0.15 175 / 0.15)` | `.feather` |
| Automaker | `feather` | Feather | Light | Status | `--status-warning` | `oklch(0.7 0.2 45)` | `.feather` |
| Automaker | `feather` | Feather | Light | Status | `--status-warning-bg` | `oklch(0.7 0.2 45 / 0.15)` | `.feather` |
| Automaker | `feather` | Feather | Light | Status | `--status-error` | `oklch(0.55 0.22 30)` | `.feather` |
| Automaker | `feather` | Feather | Light | Status | `--status-error-bg` | `oklch(0.55 0.22 30 / 0.15)` | `.feather` |
| Automaker | `feather` | Feather | Light | Status | `--status-info` | `oklch(0.55 0.15 220)` | `.feather` |
| Automaker | `feather` | Feather | Light | Status | `--status-info-bg` | `oklch(0.55 0.15 220 / 0.15)` | `.feather` |
| Automaker | `feather` | Feather | Light | Status | `--status-backlog` | `oklch(0.5 0 0)` | `.feather` |
| Automaker | `feather` | Feather | Light | Status | `--status-in-progress` | `oklch(0.7 0.2 45)` | `.feather` |
| Automaker | `feather` | Feather | Light | Status | `--status-waiting` | `oklch(0.65 0.18 50)` | `.feather` |
| Automaker | `github` | GitHub | Light | Background | `--background` | `oklch(0.99 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Background | `--background-50` | `oklch(0.99 0 0 / 0.5)` | `.github` |
| Automaker | `github` | GitHub | Light | Background | `--background-80` | `oklch(0.99 0 0 / 0.8)` | `.github` |
| Automaker | `github` | GitHub | Light | Text | `--foreground` | `oklch(0.2 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Text | `--foreground-secondary` | `oklch(0.4 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Text | `--foreground-muted` | `oklch(0.55 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Surface | `--card` | `oklch(1 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Surface | `--card-foreground` | `oklch(0.2 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Surface | `--popover` | `oklch(1 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Surface | `--popover-foreground` | `oklch(0.2 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Brand | `--primary` | `oklch(0.5 0.15 250)` | `.github` |
| Automaker | `github` | GitHub | Light | Brand | `--primary-foreground` | `oklch(1 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Brand | `--brand-400` | `oklch(0.55 0.13 250)` | `.github` |
| Automaker | `github` | GitHub | Light | Brand | `--brand-500` | `oklch(0.5 0.15 250)` | `.github` |
| Automaker | `github` | GitHub | Light | Brand | `--brand-600` | `oklch(0.45 0.17 250)` | `.github` |
| Automaker | `github` | GitHub | Light | Tone | `--secondary` | `oklch(0.96 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Tone | `--secondary-foreground` | `oklch(0.2 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Tone | `--muted` | `oklch(0.96 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Tone | `--muted-foreground` | `oklch(0.45 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Tone | `--accent` | `oklch(0.94 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Tone | `--accent-foreground` | `oklch(0.2 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Destructive | `--destructive` | `oklch(0.55 0.22 25)` | `.github` |
| Automaker | `github` | GitHub | Light | Border/Input | `--border` | `oklch(0.88 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Border/Input | `--border-glass` | `oklch(0.2 0 0 / 0.1)` | `.github` |
| Automaker | `github` | GitHub | Light | Border/Input | `--input` | `oklch(0.98 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Border/Input | `--ring` | `oklch(0.5 0.15 250)` | `.github` |
| Automaker | `github` | GitHub | Light | Chart | `--chart-1` | `oklch(0.5 0.15 250)` | `.github` |
| Automaker | `github` | GitHub | Light | Chart | `--chart-2` | `oklch(0.55 0.18 145)` | `.github` |
| Automaker | `github` | GitHub | Light | Chart | `--chart-3` | `oklch(0.6 0.15 45)` | `.github` |
| Automaker | `github` | GitHub | Light | Chart | `--chart-4` | `oklch(0.55 0.15 300)` | `.github` |
| Automaker | `github` | GitHub | Light | Chart | `--chart-5` | `oklch(0.55 0.18 25)` | `.github` |
| Automaker | `github` | GitHub | Light | Sidebar | `--sidebar` | `oklch(0.98 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Sidebar | `--sidebar-foreground` | `oklch(0.2 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Sidebar | `--sidebar-primary` | `oklch(0.5 0.15 250)` | `.github` |
| Automaker | `github` | GitHub | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(1 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Sidebar | `--sidebar-accent` | `oklch(0.94 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.2 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Sidebar | `--sidebar-border` | `oklch(0.88 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Sidebar | `--sidebar-ring` | `oklch(0.5 0.15 250)` | `.github` |
| Automaker | `github` | GitHub | Light | Action | `--action-view` | `oklch(0.5 0.15 250)` | `.github` |
| Automaker | `github` | GitHub | Light | Action | `--action-view-hover` | `oklch(0.45 0.17 250)` | `.github` |
| Automaker | `github` | GitHub | Light | Action | `--action-followup` | `oklch(0.55 0.15 230)` | `.github` |
| Automaker | `github` | GitHub | Light | Action | `--action-followup-hover` | `oklch(0.5 0.17 230)` | `.github` |
| Automaker | `github` | GitHub | Light | Action | `--action-commit` | `oklch(0.55 0.18 145)` | `.github` |
| Automaker | `github` | GitHub | Light | Action | `--action-commit-hover` | `oklch(0.5 0.2 145)` | `.github` |
| Automaker | `github` | GitHub | Light | Action | `--action-verify` | `oklch(0.55 0.18 145)` | `.github` |
| Automaker | `github` | GitHub | Light | Action | `--action-verify-hover` | `oklch(0.5 0.2 145)` | `.github` |
| Automaker | `github` | GitHub | Light | Running | `--running-indicator` | `oklch(0.5 0.15 250)` | `.github` |
| Automaker | `github` | GitHub | Light | Running | `--running-indicator-text` | `oklch(0.45 0.17 250)` | `.github` |
| Automaker | `github` | GitHub | Light | Status | `--status-success` | `oklch(0.55 0.18 145)` | `.github` |
| Automaker | `github` | GitHub | Light | Status | `--status-success-bg` | `oklch(0.55 0.18 145 / 0.15)` | `.github` |
| Automaker | `github` | GitHub | Light | Status | `--status-warning` | `oklch(0.65 0.15 80)` | `.github` |
| Automaker | `github` | GitHub | Light | Status | `--status-warning-bg` | `oklch(0.65 0.15 80 / 0.15)` | `.github` |
| Automaker | `github` | GitHub | Light | Status | `--status-error` | `oklch(0.55 0.22 25)` | `.github` |
| Automaker | `github` | GitHub | Light | Status | `--status-error-bg` | `oklch(0.55 0.22 25 / 0.15)` | `.github` |
| Automaker | `github` | GitHub | Light | Status | `--status-info` | `oklch(0.5 0.15 250)` | `.github` |
| Automaker | `github` | GitHub | Light | Status | `--status-info-bg` | `oklch(0.5 0.15 250 / 0.15)` | `.github` |
| Automaker | `github` | GitHub | Light | Status | `--status-backlog` | `oklch(0.55 0 0)` | `.github` |
| Automaker | `github` | GitHub | Light | Status | `--status-in-progress` | `oklch(0.65 0.15 80)` | `.github` |
| Automaker | `github` | GitHub | Light | Status | `--status-waiting` | `oklch(0.6 0.12 50)` | `.github` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Background | `--background` | `oklch(0.96 0.02 85)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Background | `--background-50` | `oklch(0.96 0.02 85 / 0.5)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Background | `--background-80` | `oklch(0.96 0.02 85 / 0.8)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Text | `--foreground` | `oklch(0.25 0.04 65)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Text | `--foreground-secondary` | `oklch(0.4 0.04 65)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Text | `--foreground-muted` | `oklch(0.55 0.03 65)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Surface | `--card` | `oklch(0.98 0.015 85)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Surface | `--card-foreground` | `oklch(0.25 0.04 65)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Surface | `--popover` | `oklch(0.97 0.018 85)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Surface | `--popover-foreground` | `oklch(0.25 0.04 65)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Brand | `--primary` | `oklch(0.55 0.15 70)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Brand | `--primary-foreground` | `oklch(0.98 0.015 85)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Brand | `--brand-400` | `oklch(0.6 0.13 70)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Brand | `--brand-500` | `oklch(0.55 0.15 70)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Brand | `--brand-600` | `oklch(0.5 0.17 70)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Tone | `--secondary` | `oklch(0.93 0.025 85)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Tone | `--secondary-foreground` | `oklch(0.25 0.04 65)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Tone | `--muted` | `oklch(0.92 0.028 85)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Tone | `--muted-foreground` | `oklch(0.5 0.03 65)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Tone | `--accent` | `oklch(0.9 0.032 85)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Tone | `--accent-foreground` | `oklch(0.25 0.04 65)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Destructive | `--destructive` | `oklch(0.55 0.2 25)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Border/Input | `--border` | `oklch(0.87 0.03 85)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Border/Input | `--border-glass` | `oklch(0.55 0.15 70 / 0.15)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Border/Input | `--input` | `oklch(0.97 0.018 85)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Border/Input | `--ring` | `oklch(0.55 0.15 70)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Chart | `--chart-1` | `oklch(0.55 0.15 70)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Chart | `--chart-2` | `oklch(0.55 0.18 25)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Chart | `--chart-3` | `oklch(0.5 0.15 145)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Chart | `--chart-4` | `oklch(0.55 0.15 230)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Chart | `--chart-5` | `oklch(0.55 0.15 300)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Sidebar | `--sidebar` | `oklch(0.95 0.022 85)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Sidebar | `--sidebar-foreground` | `oklch(0.25 0.04 65)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Sidebar | `--sidebar-primary` | `oklch(0.55 0.15 70)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(0.98 0.015 85)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Sidebar | `--sidebar-accent` | `oklch(0.92 0.028 85)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.25 0.04 65)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Sidebar | `--sidebar-border` | `oklch(0.87 0.03 85)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Sidebar | `--sidebar-ring` | `oklch(0.55 0.15 70)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Action | `--action-view` | `oklch(0.55 0.15 70)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Action | `--action-view-hover` | `oklch(0.5 0.17 70)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Action | `--action-followup` | `oklch(0.55 0.15 230)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Action | `--action-followup-hover` | `oklch(0.5 0.17 230)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Action | `--action-commit` | `oklch(0.5 0.15 145)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Action | `--action-commit-hover` | `oklch(0.45 0.17 145)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Action | `--action-verify` | `oklch(0.5 0.15 145)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Action | `--action-verify-hover` | `oklch(0.45 0.17 145)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Running | `--running-indicator` | `oklch(0.55 0.15 70)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Running | `--running-indicator-text` | `oklch(0.5 0.17 70)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Status | `--status-success` | `oklch(0.5 0.15 145)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Status | `--status-success-bg` | `oklch(0.5 0.15 145 / 0.15)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Status | `--status-warning` | `oklch(0.6 0.15 70)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Status | `--status-warning-bg` | `oklch(0.6 0.15 70 / 0.15)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Status | `--status-error` | `oklch(0.55 0.2 25)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Status | `--status-error-bg` | `oklch(0.55 0.2 25 / 0.15)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Status | `--status-info` | `oklch(0.55 0.15 230)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Status | `--status-info-bg` | `oklch(0.55 0.15 230 / 0.15)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Status | `--status-backlog` | `oklch(0.6 0.03 65)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Status | `--status-in-progress` | `oklch(0.6 0.15 70)` | `.gruvboxlight` |
| Automaker | `gruvboxlight` | Gruvbox Light | Light | Status | `--status-waiting` | `oklch(0.58 0.12 55)` | `.gruvboxlight` |
| Automaker | `lavender` | Lavender | Light | Background | `--background` | `oklch(0.97 0.02 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Background | `--background-50` | `oklch(0.97 0.02 285 / 0.5)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Background | `--background-80` | `oklch(0.97 0.02 285 / 0.8)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Text | `--foreground` | `oklch(0.25 0.04 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Text | `--foreground-secondary` | `oklch(0.45 0.04 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Text | `--foreground-muted` | `oklch(0.55 0.03 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Surface | `--card` | `oklch(0.98 0.015 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Surface | `--card-foreground` | `oklch(0.25 0.04 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Surface | `--popover` | `oklch(0.98 0.015 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Surface | `--popover-foreground` | `oklch(0.25 0.04 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Brand | `--primary` | `oklch(0.55 0.18 280)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Brand | `--primary-foreground` | `oklch(0.98 0.015 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Brand | `--brand-400` | `oklch(0.6 0.16 280)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Brand | `--brand-500` | `oklch(0.55 0.18 280)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Brand | `--brand-600` | `oklch(0.5 0.2 280)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Tone | `--secondary` | `oklch(0.94 0.025 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Tone | `--secondary-foreground` | `oklch(0.25 0.04 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Tone | `--muted` | `oklch(0.93 0.028 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Tone | `--muted-foreground` | `oklch(0.5 0.04 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Tone | `--accent` | `oklch(0.91 0.032 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Tone | `--accent-foreground` | `oklch(0.25 0.04 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Destructive | `--destructive` | `oklch(0.55 0.2 25)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Border/Input | `--border` | `oklch(0.88 0.025 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Border/Input | `--border-glass` | `oklch(0.55 0.18 280 / 0.15)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Border/Input | `--input` | `oklch(0.97 0.018 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Border/Input | `--ring` | `oklch(0.55 0.18 280)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Chart | `--chart-1` | `oklch(0.55 0.18 280)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Chart | `--chart-2` | `oklch(0.6 0.15 320)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Chart | `--chart-3` | `oklch(0.55 0.15 250)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Chart | `--chart-4` | `oklch(0.6 0.12 200)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Chart | `--chart-5` | `oklch(0.55 0.15 350)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Sidebar | `--sidebar` | `oklch(0.96 0.022 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Sidebar | `--sidebar-foreground` | `oklch(0.25 0.04 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Sidebar | `--sidebar-primary` | `oklch(0.55 0.18 280)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(0.98 0.015 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Sidebar | `--sidebar-accent` | `oklch(0.93 0.028 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.25 0.04 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Sidebar | `--sidebar-border` | `oklch(0.88 0.025 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Sidebar | `--sidebar-ring` | `oklch(0.55 0.18 280)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Action | `--action-view` | `oklch(0.55 0.18 280)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Action | `--action-view-hover` | `oklch(0.5 0.2 280)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Action | `--action-followup` | `oklch(0.55 0.15 250)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Action | `--action-followup-hover` | `oklch(0.5 0.17 250)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Action | `--action-commit` | `oklch(0.55 0.15 145)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Action | `--action-commit-hover` | `oklch(0.5 0.17 145)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Action | `--action-verify` | `oklch(0.55 0.15 145)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Action | `--action-verify-hover` | `oklch(0.5 0.17 145)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Running | `--running-indicator` | `oklch(0.55 0.18 280)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Running | `--running-indicator-text` | `oklch(0.5 0.2 280)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Status | `--status-success` | `oklch(0.55 0.15 145)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Status | `--status-success-bg` | `oklch(0.55 0.15 145 / 0.15)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Status | `--status-warning` | `oklch(0.65 0.15 70)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Status | `--status-warning-bg` | `oklch(0.65 0.15 70 / 0.15)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Status | `--status-error` | `oklch(0.55 0.2 25)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Status | `--status-error-bg` | `oklch(0.55 0.2 25 / 0.15)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Status | `--status-info` | `oklch(0.55 0.15 250)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Status | `--status-info-bg` | `oklch(0.55 0.15 250 / 0.15)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Status | `--status-backlog` | `oklch(0.6 0.03 285)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Status | `--status-in-progress` | `oklch(0.65 0.15 70)` | `.lavender` |
| Automaker | `lavender` | Lavender | Light | Status | `--status-waiting` | `oklch(0.6 0.12 50)` | `.lavender` |
| Automaker | `mint` | Mint | Light | Background | `--background` | `oklch(0.98 0.015 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Background | `--background-50` | `oklch(0.98 0.015 160 / 0.5)` | `.mint` |
| Automaker | `mint` | Mint | Light | Background | `--background-80` | `oklch(0.98 0.015 160 / 0.8)` | `.mint` |
| Automaker | `mint` | Mint | Light | Text | `--foreground` | `oklch(0.2 0.03 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Text | `--foreground-secondary` | `oklch(0.4 0.03 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Text | `--foreground-muted` | `oklch(0.55 0.02 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Surface | `--card` | `oklch(0.99 0.01 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Surface | `--card-foreground` | `oklch(0.2 0.03 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Surface | `--popover` | `oklch(0.99 0.01 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Surface | `--popover-foreground` | `oklch(0.2 0.03 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Brand | `--primary` | `oklch(0.55 0.15 165)` | `.mint` |
| Automaker | `mint` | Mint | Light | Brand | `--primary-foreground` | `oklch(0.99 0.01 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Brand | `--brand-400` | `oklch(0.6 0.13 165)` | `.mint` |
| Automaker | `mint` | Mint | Light | Brand | `--brand-500` | `oklch(0.55 0.15 165)` | `.mint` |
| Automaker | `mint` | Mint | Light | Brand | `--brand-600` | `oklch(0.5 0.17 165)` | `.mint` |
| Automaker | `mint` | Mint | Light | Tone | `--secondary` | `oklch(0.95 0.018 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Tone | `--secondary-foreground` | `oklch(0.2 0.03 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Tone | `--muted` | `oklch(0.94 0.02 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Tone | `--muted-foreground` | `oklch(0.5 0.03 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Tone | `--accent` | `oklch(0.92 0.025 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Tone | `--accent-foreground` | `oklch(0.2 0.03 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Destructive | `--destructive` | `oklch(0.55 0.2 25)` | `.mint` |
| Automaker | `mint` | Mint | Light | Border/Input | `--border` | `oklch(0.88 0.02 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Border/Input | `--border-glass` | `oklch(0.55 0.15 165 / 0.15)` | `.mint` |
| Automaker | `mint` | Mint | Light | Border/Input | `--input` | `oklch(0.98 0.012 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Border/Input | `--ring` | `oklch(0.55 0.15 165)` | `.mint` |
| Automaker | `mint` | Mint | Light | Chart | `--chart-1` | `oklch(0.55 0.15 165)` | `.mint` |
| Automaker | `mint` | Mint | Light | Chart | `--chart-2` | `oklch(0.6 0.12 200)` | `.mint` |
| Automaker | `mint` | Mint | Light | Chart | `--chart-3` | `oklch(0.55 0.15 140)` | `.mint` |
| Automaker | `mint` | Mint | Light | Chart | `--chart-4` | `oklch(0.6 0.12 180)` | `.mint` |
| Automaker | `mint` | Mint | Light | Chart | `--chart-5` | `oklch(0.55 0.1 230)` | `.mint` |
| Automaker | `mint` | Mint | Light | Sidebar | `--sidebar` | `oklch(0.97 0.015 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Sidebar | `--sidebar-foreground` | `oklch(0.2 0.03 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Sidebar | `--sidebar-primary` | `oklch(0.55 0.15 165)` | `.mint` |
| Automaker | `mint` | Mint | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(0.99 0.01 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Sidebar | `--sidebar-accent` | `oklch(0.94 0.02 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.2 0.03 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Sidebar | `--sidebar-border` | `oklch(0.88 0.02 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Sidebar | `--sidebar-ring` | `oklch(0.55 0.15 165)` | `.mint` |
| Automaker | `mint` | Mint | Light | Action | `--action-view` | `oklch(0.55 0.15 165)` | `.mint` |
| Automaker | `mint` | Mint | Light | Action | `--action-view-hover` | `oklch(0.5 0.17 165)` | `.mint` |
| Automaker | `mint` | Mint | Light | Action | `--action-followup` | `oklch(0.55 0.12 200)` | `.mint` |
| Automaker | `mint` | Mint | Light | Action | `--action-followup-hover` | `oklch(0.5 0.14 200)` | `.mint` |
| Automaker | `mint` | Mint | Light | Action | `--action-commit` | `oklch(0.55 0.15 145)` | `.mint` |
| Automaker | `mint` | Mint | Light | Action | `--action-commit-hover` | `oklch(0.5 0.17 145)` | `.mint` |
| Automaker | `mint` | Mint | Light | Action | `--action-verify` | `oklch(0.55 0.15 145)` | `.mint` |
| Automaker | `mint` | Mint | Light | Action | `--action-verify-hover` | `oklch(0.5 0.17 145)` | `.mint` |
| Automaker | `mint` | Mint | Light | Running | `--running-indicator` | `oklch(0.55 0.15 165)` | `.mint` |
| Automaker | `mint` | Mint | Light | Running | `--running-indicator-text` | `oklch(0.5 0.17 165)` | `.mint` |
| Automaker | `mint` | Mint | Light | Status | `--status-success` | `oklch(0.55 0.15 145)` | `.mint` |
| Automaker | `mint` | Mint | Light | Status | `--status-success-bg` | `oklch(0.55 0.15 145 / 0.15)` | `.mint` |
| Automaker | `mint` | Mint | Light | Status | `--status-warning` | `oklch(0.65 0.15 70)` | `.mint` |
| Automaker | `mint` | Mint | Light | Status | `--status-warning-bg` | `oklch(0.65 0.15 70 / 0.15)` | `.mint` |
| Automaker | `mint` | Mint | Light | Status | `--status-error` | `oklch(0.55 0.2 25)` | `.mint` |
| Automaker | `mint` | Mint | Light | Status | `--status-error-bg` | `oklch(0.55 0.2 25 / 0.15)` | `.mint` |
| Automaker | `mint` | Mint | Light | Status | `--status-info` | `oklch(0.55 0.12 200)` | `.mint` |
| Automaker | `mint` | Mint | Light | Status | `--status-info-bg` | `oklch(0.55 0.12 200 / 0.15)` | `.mint` |
| Automaker | `mint` | Mint | Light | Status | `--status-backlog` | `oklch(0.6 0.02 160)` | `.mint` |
| Automaker | `mint` | Mint | Light | Status | `--status-in-progress` | `oklch(0.65 0.15 70)` | `.mint` |
| Automaker | `mint` | Mint | Light | Status | `--status-waiting` | `oklch(0.6 0.12 50)` | `.mint` |
| Automaker | `nordlight` | Nord Light | Light | Background | `--background` | `oklch(0.97 0.01 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Background | `--background-50` | `oklch(0.97 0.01 220 / 0.5)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Background | `--background-80` | `oklch(0.97 0.01 220 / 0.8)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Text | `--foreground` | `oklch(0.25 0.03 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Text | `--foreground-secondary` | `oklch(0.45 0.025 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Text | `--foreground-muted` | `oklch(0.55 0.02 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Surface | `--card` | `oklch(0.99 0.008 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Surface | `--card-foreground` | `oklch(0.25 0.03 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Surface | `--popover` | `oklch(0.98 0.01 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Surface | `--popover-foreground` | `oklch(0.25 0.03 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Brand | `--primary` | `oklch(0.55 0.12 225)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Brand | `--primary-foreground` | `oklch(0.99 0.008 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Brand | `--brand-400` | `oklch(0.6 0.1 225)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Brand | `--brand-500` | `oklch(0.55 0.12 225)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Brand | `--brand-600` | `oklch(0.5 0.14 225)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Tone | `--secondary` | `oklch(0.94 0.012 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Tone | `--secondary-foreground` | `oklch(0.25 0.03 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Tone | `--muted` | `oklch(0.93 0.015 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Tone | `--muted-foreground` | `oklch(0.5 0.025 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Tone | `--accent` | `oklch(0.91 0.018 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Tone | `--accent-foreground` | `oklch(0.25 0.03 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Destructive | `--destructive` | `oklch(0.55 0.18 25)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Border/Input | `--border` | `oklch(0.88 0.015 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Border/Input | `--border-glass` | `oklch(0.55 0.12 225 / 0.12)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Border/Input | `--input` | `oklch(0.98 0.01 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Border/Input | `--ring` | `oklch(0.55 0.12 225)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Chart | `--chart-1` | `oklch(0.55 0.12 225)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Chart | `--chart-2` | `oklch(0.55 0.15 25)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Chart | `--chart-3` | `oklch(0.55 0.12 145)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Chart | `--chart-4` | `oklch(0.55 0.12 300)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Chart | `--chart-5` | `oklch(0.6 0.12 80)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Sidebar | `--sidebar` | `oklch(0.96 0.01 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Sidebar | `--sidebar-foreground` | `oklch(0.25 0.03 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Sidebar | `--sidebar-primary` | `oklch(0.55 0.12 225)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(0.99 0.008 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Sidebar | `--sidebar-accent` | `oklch(0.93 0.015 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.25 0.03 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Sidebar | `--sidebar-border` | `oklch(0.88 0.015 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Sidebar | `--sidebar-ring` | `oklch(0.55 0.12 225)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Action | `--action-view` | `oklch(0.55 0.12 225)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Action | `--action-view-hover` | `oklch(0.5 0.14 225)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Action | `--action-followup` | `oklch(0.55 0.12 200)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Action | `--action-followup-hover` | `oklch(0.5 0.14 200)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Action | `--action-commit` | `oklch(0.55 0.12 145)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Action | `--action-commit-hover` | `oklch(0.5 0.14 145)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Action | `--action-verify` | `oklch(0.55 0.12 145)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Action | `--action-verify-hover` | `oklch(0.5 0.14 145)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Running | `--running-indicator` | `oklch(0.55 0.12 225)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Running | `--running-indicator-text` | `oklch(0.5 0.14 225)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Status | `--status-success` | `oklch(0.55 0.12 145)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Status | `--status-success-bg` | `oklch(0.55 0.12 145 / 0.15)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Status | `--status-warning` | `oklch(0.65 0.12 80)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Status | `--status-warning-bg` | `oklch(0.65 0.12 80 / 0.15)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Status | `--status-error` | `oklch(0.55 0.18 25)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Status | `--status-error-bg` | `oklch(0.55 0.18 25 / 0.15)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Status | `--status-info` | `oklch(0.55 0.12 225)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Status | `--status-info-bg` | `oklch(0.55 0.12 225 / 0.15)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Status | `--status-backlog` | `oklch(0.6 0.02 220)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Status | `--status-in-progress` | `oklch(0.65 0.12 80)` | `.nordlight` |
| Automaker | `nordlight` | Nord Light | Light | Status | `--status-waiting` | `oklch(0.6 0.1 55)` | `.nordlight` |
| Automaker | `onelight` | One Light | Light | Background | `--background` | `oklch(0.98 0.002 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Background | `--background-50` | `oklch(0.98 0.002 250 / 0.5)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Background | `--background-80` | `oklch(0.98 0.002 250 / 0.8)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Text | `--foreground` | `oklch(0.3 0.02 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Text | `--foreground-secondary` | `oklch(0.45 0.02 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Text | `--foreground-muted` | `oklch(0.55 0.015 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Surface | `--card` | `oklch(0.97 0.002 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Surface | `--card-foreground` | `oklch(0.3 0.02 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Surface | `--popover` | `oklch(0.98 0.002 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Surface | `--popover-foreground` | `oklch(0.3 0.02 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Brand | `--primary` | `oklch(0.55 0.22 265)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Brand | `--primary-foreground` | `oklch(1 0 0)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Brand | `--brand-400` | `oklch(0.6 0.2 265)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Brand | `--brand-500` | `oklch(0.55 0.22 265)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Brand | `--brand-600` | `oklch(0.5 0.24 265)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Tone | `--secondary` | `oklch(0.92 0.005 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Tone | `--secondary-foreground` | `oklch(0.3 0.02 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Tone | `--muted` | `oklch(0.93 0.005 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Tone | `--muted-foreground` | `oklch(0.5 0.015 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Tone | `--accent` | `oklch(0.94 0.005 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Tone | `--accent-foreground` | `oklch(0.3 0.02 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Destructive | `--destructive` | `oklch(0.55 0.2 25)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Border/Input | `--border` | `oklch(0.88 0.005 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Border/Input | `--border-glass` | `oklch(0.3 0.02 250 / 0.1)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Border/Input | `--input` | `oklch(0.98 0.002 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Border/Input | `--ring` | `oklch(0.55 0.22 265)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Chart | `--chart-1` | `oklch(0.55 0.22 265)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Chart | `--chart-2` | `oklch(0.55 0.15 145)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Chart | `--chart-3` | `oklch(0.55 0.2 25)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Chart | `--chart-4` | `oklch(0.55 0.18 320)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Chart | `--chart-5` | `oklch(0.55 0.15 70)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Sidebar | `--sidebar` | `oklch(0.93 0.005 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Sidebar | `--sidebar-foreground` | `oklch(0.3 0.02 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Sidebar | `--sidebar-primary` | `oklch(0.55 0.22 265)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(1 0 0)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Sidebar | `--sidebar-accent` | `oklch(0.9 0.005 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.3 0.02 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Sidebar | `--sidebar-border` | `oklch(0.88 0.005 250)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Sidebar | `--sidebar-ring` | `oklch(0.55 0.22 265)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Action | `--action-view` | `oklch(0.55 0.22 265)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Action | `--action-view-hover` | `oklch(0.5 0.24 265)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Action | `--action-followup` | `oklch(0.55 0.18 230)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Action | `--action-followup-hover` | `oklch(0.5 0.2 230)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Action | `--action-commit` | `oklch(0.55 0.15 145)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Action | `--action-commit-hover` | `oklch(0.5 0.17 145)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Action | `--action-verify` | `oklch(0.55 0.15 145)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Action | `--action-verify-hover` | `oklch(0.5 0.17 145)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Running | `--running-indicator` | `oklch(0.55 0.22 265)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Running | `--running-indicator-text` | `oklch(0.5 0.24 265)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Status | `--status-success` | `oklch(0.55 0.15 145)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Status | `--status-success-bg` | `oklch(0.55 0.15 145 / 0.15)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Status | `--status-warning` | `oklch(0.7 0.15 70)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Status | `--status-warning-bg` | `oklch(0.7 0.15 70 / 0.15)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Status | `--status-error` | `oklch(0.55 0.2 25)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Status | `--status-error-bg` | `oklch(0.55 0.2 25 / 0.15)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Status | `--status-info` | `oklch(0.55 0.22 265)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Status | `--status-info-bg` | `oklch(0.55 0.22 265 / 0.15)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Status | `--status-backlog` | `oklch(0.5 0 0)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Status | `--status-in-progress` | `oklch(0.7 0.15 70)` | `.onelight` |
| Automaker | `onelight` | One Light | Light | Status | `--status-waiting` | `oklch(0.65 0.18 50)` | `.onelight` |
| Automaker | `paper` | Paper | Light | Background | `--background` | `oklch(0.99 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Background | `--background-50` | `oklch(0.99 0 0 / 0.5)` | `.paper` |
| Automaker | `paper` | Paper | Light | Background | `--background-80` | `oklch(0.99 0 0 / 0.8)` | `.paper` |
| Automaker | `paper` | Paper | Light | Text | `--foreground` | `oklch(0.15 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Text | `--foreground-secondary` | `oklch(0.35 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Text | `--foreground-muted` | `oklch(0.5 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Surface | `--card` | `oklch(1 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Surface | `--card-foreground` | `oklch(0.15 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Surface | `--popover` | `oklch(1 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Surface | `--popover-foreground` | `oklch(0.15 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Brand | `--primary` | `oklch(0.3 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Brand | `--primary-foreground` | `oklch(1 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Brand | `--brand-400` | `oklch(0.35 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Brand | `--brand-500` | `oklch(0.3 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Brand | `--brand-600` | `oklch(0.25 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Tone | `--secondary` | `oklch(0.97 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Tone | `--secondary-foreground` | `oklch(0.15 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Tone | `--muted` | `oklch(0.96 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Tone | `--muted-foreground` | `oklch(0.45 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Tone | `--accent` | `oklch(0.95 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Tone | `--accent-foreground` | `oklch(0.15 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Destructive | `--destructive` | `oklch(0.5 0.2 25)` | `.paper` |
| Automaker | `paper` | Paper | Light | Border/Input | `--border` | `oklch(0.9 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Border/Input | `--border-glass` | `oklch(0.15 0 0 / 0.08)` | `.paper` |
| Automaker | `paper` | Paper | Light | Border/Input | `--input` | `oklch(0.98 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Border/Input | `--ring` | `oklch(0.3 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Chart | `--chart-1` | `oklch(0.5 0.14 25)` | `.paper` |
| Automaker | `paper` | Paper | Light | Chart | `--chart-2` | `oklch(0.5 0.13 250)` | `.paper` |
| Automaker | `paper` | Paper | Light | Chart | `--chart-3` | `oklch(0.55 0.13 145)` | `.paper` |
| Automaker | `paper` | Paper | Light | Chart | `--chart-4` | `oklch(0.45 0.14 300)` | `.paper` |
| Automaker | `paper` | Paper | Light | Chart | `--chart-5` | `oklch(0.5 0.12 180)` | `.paper` |
| Automaker | `paper` | Paper | Light | Sidebar | `--sidebar` | `oklch(0.98 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Sidebar | `--sidebar-foreground` | `oklch(0.15 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Sidebar | `--sidebar-primary` | `oklch(0.3 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(1 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Sidebar | `--sidebar-accent` | `oklch(0.95 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.15 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Sidebar | `--sidebar-border` | `oklch(0.9 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Sidebar | `--sidebar-ring` | `oklch(0.3 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Action | `--action-view` | `oklch(0.3 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Action | `--action-view-hover` | `oklch(0.25 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Action | `--action-followup` | `oklch(0.4 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Action | `--action-followup-hover` | `oklch(0.35 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Action | `--action-commit` | `oklch(0.35 0.1 145)` | `.paper` |
| Automaker | `paper` | Paper | Light | Action | `--action-commit-hover` | `oklch(0.3 0.12 145)` | `.paper` |
| Automaker | `paper` | Paper | Light | Action | `--action-verify` | `oklch(0.35 0.1 145)` | `.paper` |
| Automaker | `paper` | Paper | Light | Action | `--action-verify-hover` | `oklch(0.3 0.12 145)` | `.paper` |
| Automaker | `paper` | Paper | Light | Running | `--running-indicator` | `oklch(0.3 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Running | `--running-indicator-text` | `oklch(0.25 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Status | `--status-success` | `oklch(0.4 0.15 145)` | `.paper` |
| Automaker | `paper` | Paper | Light | Status | `--status-success-bg` | `oklch(0.4 0.15 145 / 0.12)` | `.paper` |
| Automaker | `paper` | Paper | Light | Status | `--status-warning` | `oklch(0.55 0.15 70)` | `.paper` |
| Automaker | `paper` | Paper | Light | Status | `--status-warning-bg` | `oklch(0.55 0.15 70 / 0.12)` | `.paper` |
| Automaker | `paper` | Paper | Light | Status | `--status-error` | `oklch(0.5 0.2 25)` | `.paper` |
| Automaker | `paper` | Paper | Light | Status | `--status-error-bg` | `oklch(0.5 0.2 25 / 0.12)` | `.paper` |
| Automaker | `paper` | Paper | Light | Status | `--status-info` | `oklch(0.45 0.12 230)` | `.paper` |
| Automaker | `paper` | Paper | Light | Status | `--status-info-bg` | `oklch(0.45 0.12 230 / 0.12)` | `.paper` |
| Automaker | `paper` | Paper | Light | Status | `--status-backlog` | `oklch(0.55 0 0)` | `.paper` |
| Automaker | `paper` | Paper | Light | Status | `--status-in-progress` | `oklch(0.55 0.15 70)` | `.paper` |
| Automaker | `paper` | Paper | Light | Status | `--status-waiting` | `oklch(0.5 0.1 50)` | `.paper` |
| Automaker | `peach` | Peach | Light | Background | `--background` | `oklch(0.98 0.02 50)` | `.peach` |
| Automaker | `peach` | Peach | Light | Background | `--background-50` | `oklch(0.98 0.02 50 / 0.5)` | `.peach` |
| Automaker | `peach` | Peach | Light | Background | `--background-80` | `oklch(0.98 0.02 50 / 0.8)` | `.peach` |
| Automaker | `peach` | Peach | Light | Text | `--foreground` | `oklch(0.25 0.04 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Text | `--foreground-secondary` | `oklch(0.45 0.03 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Text | `--foreground-muted` | `oklch(0.55 0.03 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Surface | `--card` | `oklch(0.99 0.015 50)` | `.peach` |
| Automaker | `peach` | Peach | Light | Surface | `--card-foreground` | `oklch(0.25 0.04 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Surface | `--popover` | `oklch(0.99 0.015 50)` | `.peach` |
| Automaker | `peach` | Peach | Light | Surface | `--popover-foreground` | `oklch(0.25 0.04 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Brand | `--primary` | `oklch(0.65 0.15 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Brand | `--primary-foreground` | `oklch(0.99 0.015 50)` | `.peach` |
| Automaker | `peach` | Peach | Light | Brand | `--brand-400` | `oklch(0.7 0.13 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Brand | `--brand-500` | `oklch(0.65 0.15 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Brand | `--brand-600` | `oklch(0.6 0.17 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Tone | `--secondary` | `oklch(0.95 0.025 50)` | `.peach` |
| Automaker | `peach` | Peach | Light | Tone | `--secondary-foreground` | `oklch(0.25 0.04 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Tone | `--muted` | `oklch(0.94 0.028 50)` | `.peach` |
| Automaker | `peach` | Peach | Light | Tone | `--muted-foreground` | `oklch(0.5 0.03 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Tone | `--accent` | `oklch(0.92 0.032 50)` | `.peach` |
| Automaker | `peach` | Peach | Light | Tone | `--accent-foreground` | `oklch(0.25 0.04 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Destructive | `--destructive` | `oklch(0.55 0.2 20)` | `.peach` |
| Automaker | `peach` | Peach | Light | Border/Input | `--border` | `oklch(0.9 0.025 50)` | `.peach` |
| Automaker | `peach` | Peach | Light | Border/Input | `--border-glass` | `oklch(0.65 0.15 40 / 0.15)` | `.peach` |
| Automaker | `peach` | Peach | Light | Border/Input | `--input` | `oklch(0.98 0.018 50)` | `.peach` |
| Automaker | `peach` | Peach | Light | Border/Input | `--ring` | `oklch(0.65 0.15 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Chart | `--chart-1` | `oklch(0.65 0.15 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Chart | `--chart-2` | `oklch(0.6 0.15 25)` | `.peach` |
| Automaker | `peach` | Peach | Light | Chart | `--chart-3` | `oklch(0.6 0.12 70)` | `.peach` |
| Automaker | `peach` | Peach | Light | Chart | `--chart-4` | `oklch(0.55 0.12 350)` | `.peach` |
| Automaker | `peach` | Peach | Light | Chart | `--chart-5` | `oklch(0.55 0.1 100)` | `.peach` |
| Automaker | `peach` | Peach | Light | Sidebar | `--sidebar` | `oklch(0.97 0.022 50)` | `.peach` |
| Automaker | `peach` | Peach | Light | Sidebar | `--sidebar-foreground` | `oklch(0.25 0.04 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Sidebar | `--sidebar-primary` | `oklch(0.65 0.15 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(0.99 0.015 50)` | `.peach` |
| Automaker | `peach` | Peach | Light | Sidebar | `--sidebar-accent` | `oklch(0.94 0.028 50)` | `.peach` |
| Automaker | `peach` | Peach | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.25 0.04 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Sidebar | `--sidebar-border` | `oklch(0.9 0.025 50)` | `.peach` |
| Automaker | `peach` | Peach | Light | Sidebar | `--sidebar-ring` | `oklch(0.65 0.15 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Action | `--action-view` | `oklch(0.65 0.15 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Action | `--action-view-hover` | `oklch(0.6 0.17 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Action | `--action-followup` | `oklch(0.6 0.15 25)` | `.peach` |
| Automaker | `peach` | Peach | Light | Action | `--action-followup-hover` | `oklch(0.55 0.17 25)` | `.peach` |
| Automaker | `peach` | Peach | Light | Action | `--action-commit` | `oklch(0.55 0.15 145)` | `.peach` |
| Automaker | `peach` | Peach | Light | Action | `--action-commit-hover` | `oklch(0.5 0.17 145)` | `.peach` |
| Automaker | `peach` | Peach | Light | Action | `--action-verify` | `oklch(0.55 0.15 145)` | `.peach` |
| Automaker | `peach` | Peach | Light | Action | `--action-verify-hover` | `oklch(0.5 0.17 145)` | `.peach` |
| Automaker | `peach` | Peach | Light | Running | `--running-indicator` | `oklch(0.65 0.15 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Running | `--running-indicator-text` | `oklch(0.6 0.17 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Status | `--status-success` | `oklch(0.55 0.15 145)` | `.peach` |
| Automaker | `peach` | Peach | Light | Status | `--status-success-bg` | `oklch(0.55 0.15 145 / 0.15)` | `.peach` |
| Automaker | `peach` | Peach | Light | Status | `--status-warning` | `oklch(0.65 0.15 70)` | `.peach` |
| Automaker | `peach` | Peach | Light | Status | `--status-warning-bg` | `oklch(0.65 0.15 70 / 0.15)` | `.peach` |
| Automaker | `peach` | Peach | Light | Status | `--status-error` | `oklch(0.55 0.2 20)` | `.peach` |
| Automaker | `peach` | Peach | Light | Status | `--status-error-bg` | `oklch(0.55 0.2 20 / 0.15)` | `.peach` |
| Automaker | `peach` | Peach | Light | Status | `--status-info` | `oklch(0.55 0.12 230)` | `.peach` |
| Automaker | `peach` | Peach | Light | Status | `--status-info-bg` | `oklch(0.55 0.12 230 / 0.15)` | `.peach` |
| Automaker | `peach` | Peach | Light | Status | `--status-backlog` | `oklch(0.6 0.03 40)` | `.peach` |
| Automaker | `peach` | Peach | Light | Status | `--status-in-progress` | `oklch(0.65 0.15 70)` | `.peach` |
| Automaker | `peach` | Peach | Light | Status | `--status-waiting` | `oklch(0.6 0.12 50)` | `.peach` |
| Automaker | `rose` | Rose | Light | Background | `--background` | `oklch(0.98 0.01 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Background | `--background-50` | `oklch(0.98 0.01 350 / 0.5)` | `.rose` |
| Automaker | `rose` | Rose | Light | Background | `--background-80` | `oklch(0.98 0.01 350 / 0.8)` | `.rose` |
| Automaker | `rose` | Rose | Light | Text | `--foreground` | `oklch(0.25 0.03 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Text | `--foreground-secondary` | `oklch(0.45 0.03 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Text | `--foreground-muted` | `oklch(0.55 0.02 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Surface | `--card` | `oklch(0.99 0.008 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Surface | `--card-foreground` | `oklch(0.25 0.03 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Surface | `--popover` | `oklch(0.99 0.008 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Surface | `--popover-foreground` | `oklch(0.25 0.03 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Brand | `--primary` | `oklch(0.6 0.18 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Brand | `--primary-foreground` | `oklch(0.99 0.008 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Brand | `--brand-400` | `oklch(0.65 0.16 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Brand | `--brand-500` | `oklch(0.6 0.18 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Brand | `--brand-600` | `oklch(0.55 0.2 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Tone | `--secondary` | `oklch(0.95 0.015 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Tone | `--secondary-foreground` | `oklch(0.25 0.03 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Tone | `--muted` | `oklch(0.94 0.02 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Tone | `--muted-foreground` | `oklch(0.5 0.03 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Tone | `--accent` | `oklch(0.92 0.025 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Tone | `--accent-foreground` | `oklch(0.25 0.03 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Destructive | `--destructive` | `oklch(0.55 0.2 15)` | `.rose` |
| Automaker | `rose` | Rose | Light | Border/Input | `--border` | `oklch(0.9 0.02 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Border/Input | `--border-glass` | `oklch(0.6 0.18 350 / 0.15)` | `.rose` |
| Automaker | `rose` | Rose | Light | Border/Input | `--input` | `oklch(0.98 0.01 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Border/Input | `--ring` | `oklch(0.6 0.18 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Chart | `--chart-1` | `oklch(0.6 0.18 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Chart | `--chart-2` | `oklch(0.65 0.15 320)` | `.rose` |
| Automaker | `rose` | Rose | Light | Chart | `--chart-3` | `oklch(0.55 0.15 15)` | `.rose` |
| Automaker | `rose` | Rose | Light | Chart | `--chart-4` | `oklch(0.6 0.15 280)` | `.rose` |
| Automaker | `rose` | Rose | Light | Chart | `--chart-5` | `oklch(0.55 0.12 200)` | `.rose` |
| Automaker | `rose` | Rose | Light | Sidebar | `--sidebar` | `oklch(0.97 0.012 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Sidebar | `--sidebar-foreground` | `oklch(0.25 0.03 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Sidebar | `--sidebar-primary` | `oklch(0.6 0.18 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(0.99 0.008 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Sidebar | `--sidebar-accent` | `oklch(0.94 0.02 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.25 0.03 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Sidebar | `--sidebar-border` | `oklch(0.9 0.02 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Sidebar | `--sidebar-ring` | `oklch(0.6 0.18 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Action | `--action-view` | `oklch(0.6 0.18 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Action | `--action-view-hover` | `oklch(0.55 0.2 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Action | `--action-followup` | `oklch(0.6 0.15 320)` | `.rose` |
| Automaker | `rose` | Rose | Light | Action | `--action-followup-hover` | `oklch(0.55 0.17 320)` | `.rose` |
| Automaker | `rose` | Rose | Light | Action | `--action-commit` | `oklch(0.55 0.15 145)` | `.rose` |
| Automaker | `rose` | Rose | Light | Action | `--action-commit-hover` | `oklch(0.5 0.17 145)` | `.rose` |
| Automaker | `rose` | Rose | Light | Action | `--action-verify` | `oklch(0.55 0.15 145)` | `.rose` |
| Automaker | `rose` | Rose | Light | Action | `--action-verify-hover` | `oklch(0.5 0.17 145)` | `.rose` |
| Automaker | `rose` | Rose | Light | Running | `--running-indicator` | `oklch(0.6 0.18 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Running | `--running-indicator-text` | `oklch(0.55 0.2 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Status | `--status-success` | `oklch(0.55 0.15 145)` | `.rose` |
| Automaker | `rose` | Rose | Light | Status | `--status-success-bg` | `oklch(0.55 0.15 145 / 0.15)` | `.rose` |
| Automaker | `rose` | Rose | Light | Status | `--status-warning` | `oklch(0.65 0.15 70)` | `.rose` |
| Automaker | `rose` | Rose | Light | Status | `--status-warning-bg` | `oklch(0.65 0.15 70 / 0.15)` | `.rose` |
| Automaker | `rose` | Rose | Light | Status | `--status-error` | `oklch(0.55 0.2 15)` | `.rose` |
| Automaker | `rose` | Rose | Light | Status | `--status-error-bg` | `oklch(0.55 0.2 15 / 0.15)` | `.rose` |
| Automaker | `rose` | Rose | Light | Status | `--status-info` | `oklch(0.55 0.15 230)` | `.rose` |
| Automaker | `rose` | Rose | Light | Status | `--status-info-bg` | `oklch(0.55 0.15 230 / 0.15)` | `.rose` |
| Automaker | `rose` | Rose | Light | Status | `--status-backlog` | `oklch(0.6 0.02 350)` | `.rose` |
| Automaker | `rose` | Rose | Light | Status | `--status-in-progress` | `oklch(0.65 0.15 70)` | `.rose` |
| Automaker | `rose` | Rose | Light | Status | `--status-waiting` | `oklch(0.6 0.12 50)` | `.rose` |
| Automaker | `sand` | Sand | Light | Background | `--background` | `oklch(0.96 0.02 80)` | `.sand` |
| Automaker | `sand` | Sand | Light | Background | `--background-50` | `oklch(0.96 0.02 80 / 0.5)` | `.sand` |
| Automaker | `sand` | Sand | Light | Background | `--background-80` | `oklch(0.96 0.02 80 / 0.8)` | `.sand` |
| Automaker | `sand` | Sand | Light | Text | `--foreground` | `oklch(0.25 0.03 70)` | `.sand` |
| Automaker | `sand` | Sand | Light | Text | `--foreground-secondary` | `oklch(0.45 0.03 70)` | `.sand` |
| Automaker | `sand` | Sand | Light | Text | `--foreground-muted` | `oklch(0.55 0.02 70)` | `.sand` |
| Automaker | `sand` | Sand | Light | Surface | `--card` | `oklch(0.98 0.015 80)` | `.sand` |
| Automaker | `sand` | Sand | Light | Surface | `--card-foreground` | `oklch(0.25 0.03 70)` | `.sand` |
| Automaker | `sand` | Sand | Light | Surface | `--popover` | `oklch(0.97 0.015 80)` | `.sand` |
| Automaker | `sand` | Sand | Light | Surface | `--popover-foreground` | `oklch(0.25 0.03 70)` | `.sand` |
| Automaker | `sand` | Sand | Light | Brand | `--primary` | `oklch(0.55 0.12 60)` | `.sand` |
| Automaker | `sand` | Sand | Light | Brand | `--primary-foreground` | `oklch(0.98 0.015 80)` | `.sand` |
| Automaker | `sand` | Sand | Light | Brand | `--brand-400` | `oklch(0.6 0.1 60)` | `.sand` |
| Automaker | `sand` | Sand | Light | Brand | `--brand-500` | `oklch(0.55 0.12 60)` | `.sand` |
| Automaker | `sand` | Sand | Light | Brand | `--brand-600` | `oklch(0.5 0.14 60)` | `.sand` |
| Automaker | `sand` | Sand | Light | Tone | `--secondary` | `oklch(0.93 0.025 80)` | `.sand` |
| Automaker | `sand` | Sand | Light | Tone | `--secondary-foreground` | `oklch(0.25 0.03 70)` | `.sand` |
| Automaker | `sand` | Sand | Light | Tone | `--muted` | `oklch(0.92 0.028 80)` | `.sand` |
| Automaker | `sand` | Sand | Light | Tone | `--muted-foreground` | `oklch(0.5 0.03 70)` | `.sand` |
| Automaker | `sand` | Sand | Light | Tone | `--accent` | `oklch(0.9 0.03 80)` | `.sand` |
| Automaker | `sand` | Sand | Light | Tone | `--accent-foreground` | `oklch(0.25 0.03 70)` | `.sand` |
| Automaker | `sand` | Sand | Light | Destructive | `--destructive` | `oklch(0.55 0.2 25)` | `.sand` |
| Automaker | `sand` | Sand | Light | Border/Input | `--border` | `oklch(0.87 0.03 80)` | `.sand` |
| Automaker | `sand` | Sand | Light | Border/Input | `--border-glass` | `oklch(0.55 0.12 60 / 0.15)` | `.sand` |
| Automaker | `sand` | Sand | Light | Border/Input | `--input` | `oklch(0.97 0.018 80)` | `.sand` |
| Automaker | `sand` | Sand | Light | Border/Input | `--ring` | `oklch(0.55 0.12 60)` | `.sand` |
| Automaker | `sand` | Sand | Light | Chart | `--chart-1` | `oklch(0.55 0.12 60)` | `.sand` |
| Automaker | `sand` | Sand | Light | Chart | `--chart-2` | `oklch(0.6 0.1 40)` | `.sand` |
| Automaker | `sand` | Sand | Light | Chart | `--chart-3` | `oklch(0.55 0.1 100)` | `.sand` |
| Automaker | `sand` | Sand | Light | Chart | `--chart-4` | `oklch(0.5 0.08 30)` | `.sand` |
| Automaker | `sand` | Sand | Light | Chart | `--chart-5` | `oklch(0.55 0.08 120)` | `.sand` |
| Automaker | `sand` | Sand | Light | Sidebar | `--sidebar` | `oklch(0.95 0.022 80)` | `.sand` |
| Automaker | `sand` | Sand | Light | Sidebar | `--sidebar-foreground` | `oklch(0.25 0.03 70)` | `.sand` |
| Automaker | `sand` | Sand | Light | Sidebar | `--sidebar-primary` | `oklch(0.55 0.12 60)` | `.sand` |
| Automaker | `sand` | Sand | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(0.98 0.015 80)` | `.sand` |
| Automaker | `sand` | Sand | Light | Sidebar | `--sidebar-accent` | `oklch(0.92 0.028 80)` | `.sand` |
| Automaker | `sand` | Sand | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.25 0.03 70)` | `.sand` |
| Automaker | `sand` | Sand | Light | Sidebar | `--sidebar-border` | `oklch(0.87 0.03 80)` | `.sand` |
| Automaker | `sand` | Sand | Light | Sidebar | `--sidebar-ring` | `oklch(0.55 0.12 60)` | `.sand` |
| Automaker | `sand` | Sand | Light | Action | `--action-view` | `oklch(0.55 0.12 60)` | `.sand` |
| Automaker | `sand` | Sand | Light | Action | `--action-view-hover` | `oklch(0.5 0.14 60)` | `.sand` |
| Automaker | `sand` | Sand | Light | Action | `--action-followup` | `oklch(0.55 0.1 40)` | `.sand` |
| Automaker | `sand` | Sand | Light | Action | `--action-followup-hover` | `oklch(0.5 0.12 40)` | `.sand` |
| Automaker | `sand` | Sand | Light | Action | `--action-commit` | `oklch(0.55 0.12 130)` | `.sand` |
| Automaker | `sand` | Sand | Light | Action | `--action-commit-hover` | `oklch(0.5 0.14 130)` | `.sand` |
| Automaker | `sand` | Sand | Light | Action | `--action-verify` | `oklch(0.55 0.12 130)` | `.sand` |
| Automaker | `sand` | Sand | Light | Action | `--action-verify-hover` | `oklch(0.5 0.14 130)` | `.sand` |
| Automaker | `sand` | Sand | Light | Running | `--running-indicator` | `oklch(0.55 0.12 60)` | `.sand` |
| Automaker | `sand` | Sand | Light | Running | `--running-indicator-text` | `oklch(0.5 0.14 60)` | `.sand` |
| Automaker | `sand` | Sand | Light | Status | `--status-success` | `oklch(0.55 0.12 130)` | `.sand` |
| Automaker | `sand` | Sand | Light | Status | `--status-success-bg` | `oklch(0.55 0.12 130 / 0.15)` | `.sand` |
| Automaker | `sand` | Sand | Light | Status | `--status-warning` | `oklch(0.6 0.12 70)` | `.sand` |
| Automaker | `sand` | Sand | Light | Status | `--status-warning-bg` | `oklch(0.6 0.12 70 / 0.15)` | `.sand` |
| Automaker | `sand` | Sand | Light | Status | `--status-error` | `oklch(0.55 0.18 25)` | `.sand` |
| Automaker | `sand` | Sand | Light | Status | `--status-error-bg` | `oklch(0.55 0.18 25 / 0.15)` | `.sand` |
| Automaker | `sand` | Sand | Light | Status | `--status-info` | `oklch(0.5 0.12 230)` | `.sand` |
| Automaker | `sand` | Sand | Light | Status | `--status-info-bg` | `oklch(0.5 0.12 230 / 0.15)` | `.sand` |
| Automaker | `sand` | Sand | Light | Status | `--status-backlog` | `oklch(0.6 0.03 70)` | `.sand` |
| Automaker | `sand` | Sand | Light | Status | `--status-in-progress` | `oklch(0.6 0.12 70)` | `.sand` |
| Automaker | `sand` | Sand | Light | Status | `--status-waiting` | `oklch(0.58 0.1 55)` | `.sand` |
| Automaker | `sepia` | Sepia | Light | Background | `--background` | `oklch(0.95 0.025 70)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Background | `--background-50` | `oklch(0.95 0.025 70 / 0.5)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Background | `--background-80` | `oklch(0.95 0.025 70 / 0.8)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Text | `--foreground` | `oklch(0.25 0.04 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Text | `--foreground-secondary` | `oklch(0.45 0.03 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Text | `--foreground-muted` | `oklch(0.55 0.03 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Surface | `--card` | `oklch(0.97 0.02 70)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Surface | `--card-foreground` | `oklch(0.25 0.04 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Surface | `--popover` | `oklch(0.96 0.022 70)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Surface | `--popover-foreground` | `oklch(0.25 0.04 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Brand | `--primary` | `oklch(0.5 0.12 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Brand | `--primary-foreground` | `oklch(0.97 0.02 70)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Brand | `--brand-400` | `oklch(0.55 0.1 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Brand | `--brand-500` | `oklch(0.5 0.12 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Brand | `--brand-600` | `oklch(0.45 0.14 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Tone | `--secondary` | `oklch(0.92 0.028 70)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Tone | `--secondary-foreground` | `oklch(0.25 0.04 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Tone | `--muted` | `oklch(0.91 0.03 70)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Tone | `--muted-foreground` | `oklch(0.5 0.03 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Tone | `--accent` | `oklch(0.89 0.035 70)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Tone | `--accent-foreground` | `oklch(0.25 0.04 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Destructive | `--destructive` | `oklch(0.55 0.18 25)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Border/Input | `--border` | `oklch(0.86 0.035 70)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Border/Input | `--border-glass` | `oklch(0.5 0.12 50 / 0.15)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Border/Input | `--input` | `oklch(0.96 0.022 70)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Border/Input | `--ring` | `oklch(0.5 0.12 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Chart | `--chart-1` | `oklch(0.5 0.12 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Chart | `--chart-2` | `oklch(0.55 0.1 35)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Chart | `--chart-3` | `oklch(0.5 0.08 80)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Chart | `--chart-4` | `oklch(0.45 0.1 30)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Chart | `--chart-5` | `oklch(0.5 0.06 100)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Sidebar | `--sidebar` | `oklch(0.94 0.026 70)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Sidebar | `--sidebar-foreground` | `oklch(0.25 0.04 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Sidebar | `--sidebar-primary` | `oklch(0.5 0.12 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(0.97 0.02 70)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Sidebar | `--sidebar-accent` | `oklch(0.91 0.03 70)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.25 0.04 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Sidebar | `--sidebar-border` | `oklch(0.86 0.035 70)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Sidebar | `--sidebar-ring` | `oklch(0.5 0.12 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Action | `--action-view` | `oklch(0.5 0.12 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Action | `--action-view-hover` | `oklch(0.45 0.14 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Action | `--action-followup` | `oklch(0.5 0.1 35)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Action | `--action-followup-hover` | `oklch(0.45 0.12 35)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Action | `--action-commit` | `oklch(0.5 0.12 130)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Action | `--action-commit-hover` | `oklch(0.45 0.14 130)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Action | `--action-verify` | `oklch(0.5 0.12 130)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Action | `--action-verify-hover` | `oklch(0.45 0.14 130)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Running | `--running-indicator` | `oklch(0.5 0.12 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Running | `--running-indicator-text` | `oklch(0.45 0.14 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Status | `--status-success` | `oklch(0.5 0.12 130)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Status | `--status-success-bg` | `oklch(0.5 0.12 130 / 0.15)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Status | `--status-warning` | `oklch(0.58 0.12 70)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Status | `--status-warning-bg` | `oklch(0.58 0.12 70 / 0.15)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Status | `--status-error` | `oklch(0.55 0.18 25)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Status | `--status-error-bg` | `oklch(0.55 0.18 25 / 0.15)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Status | `--status-info` | `oklch(0.5 0.1 230)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Status | `--status-info-bg` | `oklch(0.5 0.1 230 / 0.15)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Status | `--status-backlog` | `oklch(0.58 0.03 50)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Status | `--status-in-progress` | `oklch(0.58 0.12 70)` | `.sepia` |
| Automaker | `sepia` | Sepia | Light | Status | `--status-waiting` | `oklch(0.55 0.1 55)` | `.sepia` |
| Automaker | `sky` | Sky | Light | Background | `--background` | `oklch(0.98 0.015 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Background | `--background-50` | `oklch(0.98 0.015 220 / 0.5)` | `.sky` |
| Automaker | `sky` | Sky | Light | Background | `--background-80` | `oklch(0.98 0.015 220 / 0.8)` | `.sky` |
| Automaker | `sky` | Sky | Light | Text | `--foreground` | `oklch(0.2 0.03 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Text | `--foreground-secondary` | `oklch(0.4 0.03 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Text | `--foreground-muted` | `oklch(0.55 0.02 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Surface | `--card` | `oklch(0.99 0.01 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Surface | `--card-foreground` | `oklch(0.2 0.03 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Surface | `--popover` | `oklch(0.99 0.01 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Surface | `--popover-foreground` | `oklch(0.2 0.03 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Brand | `--primary` | `oklch(0.55 0.15 225)` | `.sky` |
| Automaker | `sky` | Sky | Light | Brand | `--primary-foreground` | `oklch(0.99 0.01 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Brand | `--brand-400` | `oklch(0.6 0.13 225)` | `.sky` |
| Automaker | `sky` | Sky | Light | Brand | `--brand-500` | `oklch(0.55 0.15 225)` | `.sky` |
| Automaker | `sky` | Sky | Light | Brand | `--brand-600` | `oklch(0.5 0.17 225)` | `.sky` |
| Automaker | `sky` | Sky | Light | Tone | `--secondary` | `oklch(0.95 0.018 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Tone | `--secondary-foreground` | `oklch(0.2 0.03 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Tone | `--muted` | `oklch(0.94 0.02 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Tone | `--muted-foreground` | `oklch(0.5 0.03 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Tone | `--accent` | `oklch(0.92 0.025 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Tone | `--accent-foreground` | `oklch(0.2 0.03 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Destructive | `--destructive` | `oklch(0.55 0.2 25)` | `.sky` |
| Automaker | `sky` | Sky | Light | Border/Input | `--border` | `oklch(0.88 0.02 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Border/Input | `--border-glass` | `oklch(0.55 0.15 225 / 0.15)` | `.sky` |
| Automaker | `sky` | Sky | Light | Border/Input | `--input` | `oklch(0.98 0.012 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Border/Input | `--ring` | `oklch(0.55 0.15 225)` | `.sky` |
| Automaker | `sky` | Sky | Light | Chart | `--chart-1` | `oklch(0.55 0.15 225)` | `.sky` |
| Automaker | `sky` | Sky | Light | Chart | `--chart-2` | `oklch(0.6 0.12 200)` | `.sky` |
| Automaker | `sky` | Sky | Light | Chart | `--chart-3` | `oklch(0.55 0.15 250)` | `.sky` |
| Automaker | `sky` | Sky | Light | Chart | `--chart-4` | `oklch(0.6 0.12 180)` | `.sky` |
| Automaker | `sky` | Sky | Light | Chart | `--chart-5` | `oklch(0.55 0.1 270)` | `.sky` |
| Automaker | `sky` | Sky | Light | Sidebar | `--sidebar` | `oklch(0.97 0.015 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Sidebar | `--sidebar-foreground` | `oklch(0.2 0.03 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Sidebar | `--sidebar-primary` | `oklch(0.55 0.15 225)` | `.sky` |
| Automaker | `sky` | Sky | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(0.99 0.01 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Sidebar | `--sidebar-accent` | `oklch(0.94 0.02 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.2 0.03 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Sidebar | `--sidebar-border` | `oklch(0.88 0.02 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Sidebar | `--sidebar-ring` | `oklch(0.55 0.15 225)` | `.sky` |
| Automaker | `sky` | Sky | Light | Action | `--action-view` | `oklch(0.55 0.15 225)` | `.sky` |
| Automaker | `sky` | Sky | Light | Action | `--action-view-hover` | `oklch(0.5 0.17 225)` | `.sky` |
| Automaker | `sky` | Sky | Light | Action | `--action-followup` | `oklch(0.55 0.12 200)` | `.sky` |
| Automaker | `sky` | Sky | Light | Action | `--action-followup-hover` | `oklch(0.5 0.14 200)` | `.sky` |
| Automaker | `sky` | Sky | Light | Action | `--action-commit` | `oklch(0.55 0.15 145)` | `.sky` |
| Automaker | `sky` | Sky | Light | Action | `--action-commit-hover` | `oklch(0.5 0.17 145)` | `.sky` |
| Automaker | `sky` | Sky | Light | Action | `--action-verify` | `oklch(0.55 0.15 145)` | `.sky` |
| Automaker | `sky` | Sky | Light | Action | `--action-verify-hover` | `oklch(0.5 0.17 145)` | `.sky` |
| Automaker | `sky` | Sky | Light | Running | `--running-indicator` | `oklch(0.55 0.15 225)` | `.sky` |
| Automaker | `sky` | Sky | Light | Running | `--running-indicator-text` | `oklch(0.5 0.17 225)` | `.sky` |
| Automaker | `sky` | Sky | Light | Status | `--status-success` | `oklch(0.55 0.15 145)` | `.sky` |
| Automaker | `sky` | Sky | Light | Status | `--status-success-bg` | `oklch(0.55 0.15 145 / 0.15)` | `.sky` |
| Automaker | `sky` | Sky | Light | Status | `--status-warning` | `oklch(0.65 0.15 70)` | `.sky` |
| Automaker | `sky` | Sky | Light | Status | `--status-warning-bg` | `oklch(0.65 0.15 70 / 0.15)` | `.sky` |
| Automaker | `sky` | Sky | Light | Status | `--status-error` | `oklch(0.55 0.2 25)` | `.sky` |
| Automaker | `sky` | Sky | Light | Status | `--status-error-bg` | `oklch(0.55 0.2 25 / 0.15)` | `.sky` |
| Automaker | `sky` | Sky | Light | Status | `--status-info` | `oklch(0.55 0.15 225)` | `.sky` |
| Automaker | `sky` | Sky | Light | Status | `--status-info-bg` | `oklch(0.55 0.15 225 / 0.15)` | `.sky` |
| Automaker | `sky` | Sky | Light | Status | `--status-backlog` | `oklch(0.6 0.02 220)` | `.sky` |
| Automaker | `sky` | Sky | Light | Status | `--status-in-progress` | `oklch(0.65 0.15 70)` | `.sky` |
| Automaker | `sky` | Sky | Light | Status | `--status-waiting` | `oklch(0.6 0.12 50)` | `.sky` |
| Automaker | `snow` | Snow | Light | Background | `--background` | `oklch(0.99 0.005 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Background | `--background-50` | `oklch(0.99 0.005 240 / 0.5)` | `.snow` |
| Automaker | `snow` | Snow | Light | Background | `--background-80` | `oklch(0.99 0.005 240 / 0.8)` | `.snow` |
| Automaker | `snow` | Snow | Light | Text | `--foreground` | `oklch(0.2 0.02 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Text | `--foreground-secondary` | `oklch(0.4 0.02 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Text | `--foreground-muted` | `oklch(0.55 0.015 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Surface | `--card` | `oklch(1 0 0)` | `.snow` |
| Automaker | `snow` | Snow | Light | Surface | `--card-foreground` | `oklch(0.2 0.02 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Surface | `--popover` | `oklch(1 0 0)` | `.snow` |
| Automaker | `snow` | Snow | Light | Surface | `--popover-foreground` | `oklch(0.2 0.02 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Brand | `--primary` | `oklch(0.5 0.15 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Brand | `--primary-foreground` | `oklch(1 0 0)` | `.snow` |
| Automaker | `snow` | Snow | Light | Brand | `--brand-400` | `oklch(0.55 0.13 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Brand | `--brand-500` | `oklch(0.5 0.15 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Brand | `--brand-600` | `oklch(0.45 0.17 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Tone | `--secondary` | `oklch(0.97 0.008 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Tone | `--secondary-foreground` | `oklch(0.2 0.02 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Tone | `--muted` | `oklch(0.96 0.01 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Tone | `--muted-foreground` | `oklch(0.5 0.015 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Tone | `--accent` | `oklch(0.95 0.012 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Tone | `--accent-foreground` | `oklch(0.2 0.02 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Destructive | `--destructive` | `oklch(0.55 0.2 25)` | `.snow` |
| Automaker | `snow` | Snow | Light | Border/Input | `--border` | `oklch(0.92 0.008 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Border/Input | `--border-glass` | `oklch(0.5 0.15 240 / 0.1)` | `.snow` |
| Automaker | `snow` | Snow | Light | Border/Input | `--input` | `oklch(0.98 0.005 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Border/Input | `--ring` | `oklch(0.5 0.15 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Chart | `--chart-1` | `oklch(0.5 0.15 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Chart | `--chart-2` | `oklch(0.55 0.12 200)` | `.snow` |
| Automaker | `snow` | Snow | Light | Chart | `--chart-3` | `oklch(0.5 0.15 280)` | `.snow` |
| Automaker | `snow` | Snow | Light | Chart | `--chart-4` | `oklch(0.55 0.12 180)` | `.snow` |
| Automaker | `snow` | Snow | Light | Chart | `--chart-5` | `oklch(0.5 0.1 260)` | `.snow` |
| Automaker | `snow` | Snow | Light | Sidebar | `--sidebar` | `oklch(0.98 0.006 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Sidebar | `--sidebar-foreground` | `oklch(0.2 0.02 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Sidebar | `--sidebar-primary` | `oklch(0.5 0.15 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(1 0 0)` | `.snow` |
| Automaker | `snow` | Snow | Light | Sidebar | `--sidebar-accent` | `oklch(0.96 0.01 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.2 0.02 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Sidebar | `--sidebar-border` | `oklch(0.92 0.008 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Sidebar | `--sidebar-ring` | `oklch(0.5 0.15 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Action | `--action-view` | `oklch(0.5 0.15 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Action | `--action-view-hover` | `oklch(0.45 0.17 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Action | `--action-followup` | `oklch(0.5 0.12 200)` | `.snow` |
| Automaker | `snow` | Snow | Light | Action | `--action-followup-hover` | `oklch(0.45 0.14 200)` | `.snow` |
| Automaker | `snow` | Snow | Light | Action | `--action-commit` | `oklch(0.55 0.15 145)` | `.snow` |
| Automaker | `snow` | Snow | Light | Action | `--action-commit-hover` | `oklch(0.5 0.17 145)` | `.snow` |
| Automaker | `snow` | Snow | Light | Action | `--action-verify` | `oklch(0.55 0.15 145)` | `.snow` |
| Automaker | `snow` | Snow | Light | Action | `--action-verify-hover` | `oklch(0.5 0.17 145)` | `.snow` |
| Automaker | `snow` | Snow | Light | Running | `--running-indicator` | `oklch(0.5 0.15 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Running | `--running-indicator-text` | `oklch(0.45 0.17 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Status | `--status-success` | `oklch(0.55 0.15 145)` | `.snow` |
| Automaker | `snow` | Snow | Light | Status | `--status-success-bg` | `oklch(0.55 0.15 145 / 0.12)` | `.snow` |
| Automaker | `snow` | Snow | Light | Status | `--status-warning` | `oklch(0.65 0.15 70)` | `.snow` |
| Automaker | `snow` | Snow | Light | Status | `--status-warning-bg` | `oklch(0.65 0.15 70 / 0.12)` | `.snow` |
| Automaker | `snow` | Snow | Light | Status | `--status-error` | `oklch(0.55 0.2 25)` | `.snow` |
| Automaker | `snow` | Snow | Light | Status | `--status-error-bg` | `oklch(0.55 0.2 25 / 0.12)` | `.snow` |
| Automaker | `snow` | Snow | Light | Status | `--status-info` | `oklch(0.5 0.15 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Status | `--status-info-bg` | `oklch(0.5 0.15 240 / 0.12)` | `.snow` |
| Automaker | `snow` | Snow | Light | Status | `--status-backlog` | `oklch(0.6 0.015 240)` | `.snow` |
| Automaker | `snow` | Snow | Light | Status | `--status-in-progress` | `oklch(0.65 0.15 70)` | `.snow` |
| Automaker | `snow` | Snow | Light | Status | `--status-waiting` | `oklch(0.6 0.12 50)` | `.snow` |
| Automaker | `solarizedlight` | Solarized Light | Light | Background | `--background` | `oklch(0.98 0.01 90)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Background | `--background-50` | `oklch(0.98 0.01 90 / 0.5)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Background | `--background-80` | `oklch(0.98 0.01 90 / 0.8)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Text | `--foreground` | `oklch(0.35 0.05 200)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Text | `--foreground-secondary` | `oklch(0.5 0.05 200)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Text | `--foreground-muted` | `oklch(0.6 0.04 200)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Surface | `--card` | `oklch(0.95 0.01 90)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Surface | `--card-foreground` | `oklch(0.35 0.05 200)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Surface | `--popover` | `oklch(0.96 0.01 90)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Surface | `--popover-foreground` | `oklch(0.35 0.05 200)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Brand | `--primary` | `oklch(0.55 0.15 230)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Brand | `--primary-foreground` | `oklch(0.98 0.01 90)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Brand | `--brand-400` | `oklch(0.6 0.13 230)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Brand | `--brand-500` | `oklch(0.55 0.15 230)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Brand | `--brand-600` | `oklch(0.5 0.17 230)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Tone | `--secondary` | `oklch(0.92 0.01 90)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Tone | `--secondary-foreground` | `oklch(0.35 0.05 200)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Tone | `--muted` | `oklch(0.93 0.01 90)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Tone | `--muted-foreground` | `oklch(0.5 0.04 200)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Tone | `--accent` | `oklch(0.9 0.02 90)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Tone | `--accent-foreground` | `oklch(0.35 0.05 200)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Destructive | `--destructive` | `oklch(0.55 0.2 25)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Border/Input | `--border` | `oklch(0.88 0.015 90)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Border/Input | `--border-glass` | `oklch(0.35 0.05 200 / 0.1)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Border/Input | `--input` | `oklch(0.97 0.008 90)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Border/Input | `--ring` | `oklch(0.55 0.15 230)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Chart | `--chart-1` | `oklch(0.55 0.15 230)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Chart | `--chart-2` | `oklch(0.6 0.18 25)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Chart | `--chart-3` | `oklch(0.55 0.15 300)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Chart | `--chart-4` | `oklch(0.6 0.15 180)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Chart | `--chart-5` | `oklch(0.65 0.12 80)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Sidebar | `--sidebar` | `oklch(0.96 0.01 90)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Sidebar | `--sidebar-foreground` | `oklch(0.35 0.05 200)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Sidebar | `--sidebar-primary` | `oklch(0.55 0.15 230)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Sidebar | `--sidebar-primary-foreground` | `oklch(0.98 0.01 90)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Sidebar | `--sidebar-accent` | `oklch(0.92 0.01 90)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Sidebar | `--sidebar-accent-foreground` | `oklch(0.35 0.05 200)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Sidebar | `--sidebar-border` | `oklch(0.88 0.015 90)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Sidebar | `--sidebar-ring` | `oklch(0.55 0.15 230)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Action | `--action-view` | `oklch(0.55 0.15 230)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Action | `--action-view-hover` | `oklch(0.5 0.17 230)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Action | `--action-followup` | `oklch(0.6 0.18 25)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Action | `--action-followup-hover` | `oklch(0.55 0.2 25)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Action | `--action-commit` | `oklch(0.55 0.15 145)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Action | `--action-commit-hover` | `oklch(0.5 0.17 145)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Action | `--action-verify` | `oklch(0.55 0.15 145)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Action | `--action-verify-hover` | `oklch(0.5 0.17 145)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Running | `--running-indicator` | `oklch(0.55 0.15 230)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Running | `--running-indicator-text` | `oklch(0.5 0.17 230)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Status | `--status-success` | `oklch(0.55 0.15 145)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Status | `--status-success-bg` | `oklch(0.55 0.15 145 / 0.15)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Status | `--status-warning` | `oklch(0.65 0.15 80)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Status | `--status-warning-bg` | `oklch(0.65 0.15 80 / 0.15)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Status | `--status-error` | `oklch(0.55 0.2 25)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Status | `--status-error-bg` | `oklch(0.55 0.2 25 / 0.15)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Status | `--status-info` | `oklch(0.55 0.15 230)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Status | `--status-info-bg` | `oklch(0.55 0.15 230 / 0.15)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Status | `--status-backlog` | `oklch(0.6 0.04 200)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Status | `--status-in-progress` | `oklch(0.65 0.15 80)` | `.solarizedlight` |
| Automaker | `solarizedlight` | Solarized Light | Light | Status | `--status-waiting` | `oklch(0.6 0.12 50)` | `.solarizedlight` |
| Localhost Supervisor | `default` | Default | Dark | Background | `--bg` | `#0d1117` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Surface | `--surface` | `#161b22` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Surface | `--surface-2` | `#1c2128` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Border/Input | `--border` | `#30363d` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Text | `--text` | `#e6edf3` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Text | `--text-dim` | `#8b949e` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Status | `--blue` | `#58a6ff` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Status | `--green` | `#3fb950` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Other | `--orange` | `#d29922` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Status | `--red` | `#f85149` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Other | `--mono` | `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Other | `--sans` | `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Border/Input | `--radius` | `8px` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Background | `--background` | `#0d1117` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Text | `--foreground` | `#e6edf3` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Text | `--foreground-secondary` | `#8b949e` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Text | `--foreground-muted` | `#8b949e` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Surface | `--card` | `#161b22` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Surface | `--card-foreground` | `#e6edf3` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Surface | `--popover` | `#1c2128` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Surface | `--popover-foreground` | `#e6edf3` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Brand | `--primary` | `#58a6ff` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Brand | `--brand-500` | `#58a6ff` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Brand | `--brand-400` | `#58a6ff` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Brand | `--brand-600` | `#58a6ff` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Tone | `--secondary` | `#1c2128` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Tone | `--secondary-foreground` | `#e6edf3` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Tone | `--muted` | `#1c2128` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Tone | `--muted-foreground` | `#8b949e` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Brand | `--accent-foreground` | `#e6edf3` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Border/Input | `--input` | `#1c2128` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Border/Input | `--ring` | `#58a6ff` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Font | `--font-sans` | `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Font | `--font-mono` | `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Status | `--status-success` | `#3fb950` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Status | `--status-error` | `#f85149` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Status | `--status-info` | `#58a6ff` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Chart | `--chart-1` | `#58a6ff` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Chart | `--chart-2` | `#3fb950` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Chart | `--chart-5` | `#f85149` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Sidebar | `--sidebar-foreground` | `#e6edf3` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Sidebar | `--sidebar-accent-foreground` | `#e6edf3` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Sidebar | `--sidebar-border` | `#30363d` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Action | `--action-view` | `#58a6ff` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Action | `--action-verify` | `#3fb950` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Action | `--action-verify-hover` | `#3fb950` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Action | `--action-followup` | `#58a6ff` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Action | `--action-followup-hover` | `#58a6ff` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Action | `--action-commit` | `#3fb950` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Action | `--action-commit-hover` | `#3fb950` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Running | `--running-indicator` | `#58a6ff` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Running | `--running-indicator-text` | `#58a6ff` | `:root` |
| Localhost Supervisor | `default` | Default | Dark | Brand | `--primary-foreground` | `#111827` | `:root` |

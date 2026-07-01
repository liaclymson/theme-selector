const baseReference = window.THEME_LIBRARY ?? window.THEME_REFERENCE;
const localCollectionsKey = 'theme-selector:local-collections';
const favoritePresetsKey = 'theme-selector:favorite-presets';
let reference = mergeReferences(baseReference, loadLocalCollections());

const state = {
  selectedPreset: null,
  applicationFilter: 'All',
  typeFilter: 'All',
  presetSearch: '',
  variableSearch: '',
  categoryFilter: 'All',
  activePanel: null,
  favoriteKeys: new Set(loadFavoriteKeys()),
};

const els = {
  presetSummary: document.querySelector('#presetSummary'),
  presetList: document.querySelector('#presetList'),
  applicationFilter: document.querySelector('#applicationFilter'),
  presetSearch: document.querySelector('#presetSearch'),
  typeButtons: [...document.querySelectorAll('[data-type-filter]')],
  panelButtons: [...document.querySelectorAll('[data-panel-target]')],
  modulePanels: [...document.querySelectorAll('[data-module-panel]')],
  utilityDrawer: document.querySelector('#utilityDrawer'),
  closeUtilityPanel: document.querySelector('#closeUtilityPanel'),
  drawerTitle: document.querySelector('#drawerTitle'),
  scannerAppId: document.querySelector('#scannerAppId'),
  scannerAppName: document.querySelector('#scannerAppName'),
  scannerUrl: document.querySelector('#scannerUrl'),
  scannerCss: document.querySelector('#scannerCss'),
  scannerFiles: document.querySelector('#scannerFiles'),
  scannerDirectory: document.querySelector('#scannerDirectory'),
  scanThemeSource: document.querySelector('#scanThemeSource'),
  clearLocalScans: document.querySelector('#clearLocalScans'),
  scannerStatus: document.querySelector('#scannerStatus'),
  drawerExportDesignPackage: document.querySelector('#drawerExportDesignPackage'),
  drawerExportDesignCss: document.querySelector('#drawerExportDesignCss'),
  previewExportPackage: document.querySelector('#previewExportPackage'),
  previewOpenVariables: document.querySelector('#previewOpenVariables'),
  previewFavoriteToggle: document.querySelector('#previewFavoriteToggle'),
  designPackageSummary: document.querySelector('#designPackageSummary'),
  selectedType: document.querySelector('#selectedType'),
  selectedLabel: document.querySelector('#selectedLabel'),
  metricVariables: document.querySelector('#metricVariables'),
  metricRows: document.querySelector('#metricRows'),
  metricUnique: document.querySelector('#metricUnique'),
  swatchGrid: document.querySelector('#swatchGrid'),
  copyPresetVars: document.querySelector('#copyPresetVars'),
  previewSurface: document.querySelector('#previewSurface'),
  recipePreview: document.querySelector('#recipePreview'),
  previewTokenRows: document.querySelector('#previewTokenRows'),
  variableSearch: document.querySelector('#variableSearch'),
  categoryFilter: document.querySelector('#categoryFilter'),
  variableSummary: document.querySelector('#variableSummary'),
  variableRows: document.querySelector('#variableRows'),
};

const swatchVariables = [
  '--background',
  '--foreground',
  '--card',
  '--primary',
  '--brand-500',
  '--accent',
  '--border',
  '--status-success',
  '--status-warning',
  '--status-error',
  '--chart-1',
  '--chart-2',
];

const previewVariables = [
  ['--background', 'Background'],
  ['--foreground', 'Text'],
  ['--card', 'Card'],
  ['--primary', 'Primary'],
  ['--brand-500', 'Brand'],
  ['--border', 'Border'],
  ['--ring', 'Focus'],
  ['--input', 'Input'],
  ['--action-view', 'Action'],
  ['--action-view-hover', 'Action hover'],
  ['--action-verify', 'Verify'],
  ['--action-verify-hover', 'Verify hover'],
  ['--running-indicator', 'Loading'],
];

const panelLabels = {
  library: 'Library',
  variables: 'Variables',
  scan: 'Scan app/site',
  package: 'Design Package',
};

const automakerRecipeEvidence = [
  'AppearanceSection panel: rounded-2xl border-border/50 bg-gradient-to-br from-card/90 via-card/70 to-card/80 backdrop-blur-xl.',
  'Active theme button: from-brand-500/15 to-brand-600/10, border-brand-500/40, shadow-brand-500/10.',
  'Inactive theme button: bg-accent/30, hover:bg-accent/50, border-border/50.',
  'Typography is configured outside theme CSS: Default (Geist Sans) and Default (Geist Mono).',
];

const designTokenAliases = {
  '--background': [
    '--bg-primary',
    '--bg',
    '--body-bg',
    '--page-bg',
    '--app-bg',
    '--canvas',
    '--surface-ground',
    '--color-background',
    '--color-bg',
  ],
  '--foreground': [
    '--text-primary',
    '--text',
    '--text-color',
    '--body-color',
    '--fg',
    '--ink',
    '--color-text',
    '--color-foreground',
  ],
  '--foreground-secondary': ['--text-secondary', '--text-muted', '--text-dim', '--muted-text', '--color-text-muted'],
  '--foreground-muted': ['--text-muted', '--text-tertiary', '--text-dim', '--color-text-subtle'],
  '--card': [
    '--bg-card',
    '--card-bg',
    '--panel',
    '--panel-bg',
    '--surface',
    '--surface-primary',
    '--surface-card',
    '--color-surface',
  ],
  '--card-foreground': ['--text-primary', '--foreground', '--color-text'],
  '--popover': ['--bg-secondary', '--surface-2', '--popover-bg', '--overlay', '--dropdown-bg', '--surface-elevated'],
  '--popover-foreground': ['--text-primary', '--foreground', '--color-text'],
  '--primary': ['--accent', '--brand', '--brand-primary', '--color-primary', '--primary-color', '--blue'],
  '--primary-foreground': ['--accent-foreground', '--primary-text', '--on-primary'],
  '--brand-500': ['--accent', '--brand', '--brand-primary', '--color-primary', '--blue'],
  '--brand-400': ['--accent-light', '--brand-light', '--color-primary-light', '--blue'],
  '--brand-600': ['--accent-dark', '--brand-dark', '--color-primary-dark', '--blue'],
  '--secondary': ['--bg-secondary', '--surface-2', '--surface-secondary', '--neutral', '--color-secondary'],
  '--secondary-foreground': ['--text-primary', '--text-secondary', '--foreground'],
  '--muted': ['--bg-card-hover', '--bg-secondary', '--surface-2', '--surface-muted', '--muted-bg'],
  '--muted-foreground': ['--text-secondary', '--text-muted', '--text-dim', '--foreground-secondary'],
  '--accent': ['--accent', '--accent-light', '--color-accent', '--highlight'],
  '--accent-foreground': ['--accent-foreground', '--text-primary', '--foreground'],
  '--border': ['--border', '--border-color', '--color-border', '--stroke'],
  '--input': ['--bg-input', '--input-bg', '--field-bg', '--surface-2', '--background'],
  '--ring': ['--focus', '--focus-ring', '--focus-color', '--accent', '--primary', '--blue'],
  '--radius': ['--radius', '--border-radius', '--radius-md'],
  '--font-sans': ['--font', '--font-family', '--font-body', '--font-sans', '--sans'],
  '--font-mono': ['--font-mono', '--font-code', '--font-family-mono', '--mono'],
  '--shadow': ['--shadow', '--box-shadow', '--elevation'],
  '--shadow-lg': ['--shadow-lg', '--box-shadow-lg', '--elevation-lg'],
  '--status-success': ['--green', '--success', '--success-color', '--color-success'],
  '--status-success-bg': ['--green-dim', '--success-bg', '--success-background'],
  '--status-warning': ['--yellow', '--warning', '--warning-color', '--color-warning'],
  '--status-warning-bg': ['--yellow-dim', '--warning-bg', '--warning-background'],
  '--status-error': ['--red', '--error', '--danger', '--error-color', '--color-danger'],
  '--status-error-bg': ['--red-dim', '--error-bg', '--danger-bg'],
  '--status-info': ['--blue', '--info', '--info-color', '--color-info'],
  '--status-info-bg': ['--blue-dim', '--info-bg', '--info-background'],
  '--chart-1': ['--accent', '--primary', '--blue', '--brand-500'],
  '--chart-2': ['--green', '--success', '--color-success'],
  '--chart-3': ['--yellow', '--warning', '--color-warning'],
  '--chart-4': ['--pink', '--purple', '--magenta'],
  '--chart-5': ['--purple', '--red', '--danger'],
  '--sidebar': ['--sidebar', '--bg-secondary', '--side-nav-bg', '--nav-bg'],
  '--sidebar-foreground': ['--sidebar-foreground', '--text-primary', '--foreground'],
  '--sidebar-accent': ['--sidebar-accent', '--bg-card-hover', '--accent-glow'],
  '--sidebar-accent-foreground': ['--sidebar-accent-foreground', '--accent-light', '--foreground'],
  '--sidebar-border': ['--sidebar-border', '--border', '--border-color'],
  '--action-view': ['--action-view', '--primary', '--accent', '--blue'],
  '--action-view-hover': ['--action-view-hover', '--accent-light', '--primary-hover', '--border-hover'],
  '--action-verify': ['--action-verify', '--green', '--success', '--status-success'],
  '--action-verify-hover': ['--action-verify-hover', '--green', '--success'],
  '--action-followup': ['--action-followup', '--blue', '--info', '--primary'],
  '--action-followup-hover': ['--action-followup-hover', '--blue', '--info'],
  '--action-commit': ['--action-commit', '--green', '--success', '--status-success'],
  '--action-commit-hover': ['--action-commit-hover', '--green', '--success'],
  '--running-indicator': ['--running-indicator', '--accent', '--primary'],
  '--running-indicator-text': ['--running-indicator-text', '--accent-light', '--primary'],
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cssValueLooksPaintable(value) {
  return (
    value &&
    (value.startsWith('oklch(') ||
      value.startsWith('rgb(') ||
      value.startsWith('rgba(') ||
      value.startsWith('#') ||
      value.startsWith('hsl(') ||
      value.startsWith('hsla(') ||
      value.startsWith('color-mix('))
  );
}

function resolveVariableValue(value, variables, seen = new Set()) {
  if (!value || !String(value).includes('var(')) {
    return value;
  }

  return String(value).replace(/var\(\s*(--[a-zA-Z0-9-]+)\s*(?:,\s*([^)]+))?\)/g, (_, variable, fallback) => {
    if (seen.has(variable)) {
      return fallback?.trim() ?? `var(${variable})`;
    }
    const nextValue = variables[variable];
    if (!nextValue) {
      return fallback?.trim() ?? `var(${variable})`;
    }
    return resolveVariableValue(nextValue, variables, new Set([...seen, variable]));
  });
}

function normalizeText(value) {
  return String(value).toLowerCase().trim();
}

function slugify(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function stripComments(source) {
  return source.replace(/\/\*[\s\S]*?\*\//g, '');
}

function firstExistingVariable(variables, candidates) {
  for (const candidate of candidates) {
    if (variables[candidate]) {
      return {
        variable: candidate,
        value: resolveVariableValue(variables[candidate], variables),
      };
    }
  }
  return null;
}

function readableForegroundFor(background) {
  if (String(background).startsWith('#')) {
    const hex = String(background).replace('#', '').slice(0, 6);
    if (hex.length === 6) {
      const red = parseInt(hex.slice(0, 2), 16);
      const green = parseInt(hex.slice(2, 4), 16);
      const blue = parseInt(hex.slice(4, 6), 16);
      const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
      return luminance < 0.5 ? '#ffffff' : '#111827';
    }
  }
  if (String(background).startsWith('oklch(')) {
    const lightness = Number(String(background).match(/oklch\(([\d.]+)/)?.[1]);
    if (!Number.isNaN(lightness)) {
      return lightness < 0.58 ? 'oklch(1 0 0)' : 'oklch(0.18 0.02 260)';
    }
  }
  return '#ffffff';
}

function normalizeDesignVariables(rawVariables) {
  const variables = { ...rawVariables };
  const aliases = {};

  for (const [canonical, candidates] of Object.entries(designTokenAliases)) {
    if (variables[canonical]) {
      continue;
    }
    const match = firstExistingVariable(variables, candidates);
    if (match) {
      variables[canonical] = match.value;
      aliases[canonical] = match.variable;
    }
  }

  if (!variables['--primary-foreground'] && variables['--primary']) {
    variables['--primary-foreground'] = readableForegroundFor(variables['--primary']);
    aliases['--primary-foreground'] = 'inferred-contrast';
  }
  if (!variables['--card-foreground'] && variables['--foreground']) {
    variables['--card-foreground'] = variables['--foreground'];
    aliases['--card-foreground'] = '--foreground';
  }
  if (!variables['--popover-foreground'] && variables['--foreground']) {
    variables['--popover-foreground'] = variables['--foreground'];
    aliases['--popover-foreground'] = '--foreground';
  }
  if (!variables['--accent-foreground'] && variables['--foreground']) {
    variables['--accent-foreground'] = variables['--foreground'];
    aliases['--accent-foreground'] = '--foreground';
  }
  if (!variables['--secondary-foreground'] && variables['--foreground']) {
    variables['--secondary-foreground'] = variables['--foreground'];
    aliases['--secondary-foreground'] = '--foreground';
  }
  if (!variables['--brand-500'] && variables['--primary']) {
    variables['--brand-500'] = variables['--primary'];
    aliases['--brand-500'] = '--primary';
  }
  if (!variables['--ring'] && variables['--primary']) {
    variables['--ring'] = variables['--primary'];
    aliases['--ring'] = '--primary';
  }
  if (!variables['--input'] && variables['--background']) {
    variables['--input'] = variables['--background'];
    aliases['--input'] = '--background';
  }

  return { variables, aliases };
}

function selectorIsBaseTheme(selector) {
  const normalized = selector.trim();
  return (
    normalized === ':root' ||
    normalized === 'html' ||
    normalized === 'body' ||
    normalized === ':host' ||
    normalized.split(',').some((part) => [':root', 'html', 'body', ':host'].includes(part.trim()))
  );
}

function composeThemeBlocks(blocks) {
  let baseVariables = {};
  return blocks.map((block) => {
    const composedRaw = selectorIsBaseTheme(block.selector)
      ? { ...baseVariables, ...block.variables }
      : { ...baseVariables, ...block.variables };
    if (selectorIsBaseTheme(block.selector)) {
      baseVariables = { ...baseVariables, ...block.variables };
    }
    const normalized = normalizeDesignVariables(composedRaw);
    return {
      ...block,
      rawVariables: block.variables,
      inheritedVariableCount: Object.keys(baseVariables).length,
      normalizedAliases: normalized.aliases,
      variables: normalized.variables,
    };
  });
}

function categoryForVariable(variable) {
  if (variable.startsWith('--background') || variable.startsWith('--bg-') || variable.endsWith('-bg')) {
    return 'Background';
  }
  if (variable.startsWith('--foreground') || variable.startsWith('--text') || variable === '--ink') {
    return 'Text';
  }
  if (
    variable.startsWith('--card') ||
    variable.startsWith('--popover') ||
    variable.startsWith('--surface') ||
    variable.startsWith('--panel')
  ) {
    return 'Surface';
  }
  if (
    variable.startsWith('--primary') ||
    variable.startsWith('--brand') ||
    variable === '--accent' ||
    variable.startsWith('--accent-')
  ) {
    return 'Brand';
  }
  if (
    variable.startsWith('--secondary') ||
    variable.startsWith('--muted') ||
    variable.startsWith('--neutral')
  ) {
    return 'Tone';
  }
  if (
    variable.startsWith('--border') ||
    variable === '--input' ||
    variable === '--ring' ||
    variable === '--radius'
  ) {
    return 'Border/Input';
  }
  if (variable.startsWith('--chart')) return 'Chart';
  if (variable.startsWith('--sidebar')) return 'Sidebar';
  if (variable.startsWith('--action')) return 'Action';
  if (variable.startsWith('--running')) return 'Running';
  if (variable.startsWith('--status')) return 'Status';
  if (['--green', '--red', '--yellow', '--blue', '--pink', '--purple'].includes(variable)) return 'Status';
  if (variable.startsWith('--shadow')) return 'Shadow';
  if (variable.startsWith('--font')) return 'Font';
  if (variable === '--destructive') return 'Destructive';
  return 'Other';
}

function firstPaintValue(variables) {
  return (
    variables['--brand-500'] ??
    variables['--primary'] ??
    variables['--accent'] ??
    variables['--accent-light'] ??
    variables['--foreground'] ??
    variables['--text-primary'] ??
    '#64748b'
  );
}

function inferType(variables) {
  const background = variables['--background'] ?? '';
  if (background.includes('oklch(')) {
    const lightness = Number(background.match(/oklch\(([\d.]+)/)?.[1]);
    if (!Number.isNaN(lightness)) {
      return lightness < 0.5 ? 'Dark' : 'Light';
    }
  }

  if (background.startsWith('#')) {
    const hex = background.replace('#', '').slice(0, 6);
    if (hex.length === 6) {
      const red = parseInt(hex.slice(0, 2), 16);
      const green = parseInt(hex.slice(2, 4), 16);
      const blue = parseInt(hex.slice(4, 6), 16);
      const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
      return luminance < 0.5 ? 'Dark' : 'Light';
    }
  }

  return 'Unknown';
}

function extractRuleBlocks(css) {
  const blocks = [];
  const source = stripComments(css);
  const rulePattern = /([^{}]+)\{([^{}]*--[a-zA-Z0-9-]+[^{}]*)\}/g;
  let match;
  while ((match = rulePattern.exec(source))) {
    const selector = match[1].trim().replace(/\s+/g, ' ');
    const body = match[2];
    const variables = Object.fromEntries(
      [...body.matchAll(/(--[a-zA-Z0-9-]+)\s*:\s*([^;]+);/g)].map((variableMatch) => [
        variableMatch[1],
        variableMatch[2].trim(),
      ])
    );

    if (Object.keys(variables).length) {
      blocks.push({ selector, variables });
    }
  }
  return blocks;
}

function inlineCssSourcesFromHtml(html, sourceLabel) {
  const documentFromHtml = new DOMParser().parseFromString(html, 'text/html');
  return [...documentFromHtml.querySelectorAll('style')]
    .map((style, index) => ({
      sourceLabel: `${sourceLabel}#inline-style-${index + 1}`,
      css: style.textContent ?? '',
    }))
    .filter((source) => source.css.trim());
}

const recipeProperties = [
  'display',
  'grid-template-columns',
  'grid-template-rows',
  'flex-direction',
  'align-items',
  'justify-content',
  'gap',
  'padding',
  'margin',
  'width',
  'min-width',
  'max-width',
  'height',
  'min-height',
  'background',
  'color',
  'border',
  'border-color',
  'border-radius',
  'box-shadow',
  'font-family',
  'font-size',
  'font-weight',
  'line-height',
  'letter-spacing',
  'text-transform',
  'overflow',
  'cursor',
  'transition',
];

function parseCssDeclarations(body) {
  const declarations = {};
  for (const match of body.matchAll(/([a-zA-Z-]+)\s*:\s*([^;]+);/g)) {
    declarations[match[1]] = match[2].trim();
  }
  return declarations;
}

function extractStyleRules(css) {
  const rules = [];
  const source = stripComments(css);
  const rulePattern = /([^{}]+)\{([^{}]+)\}/g;
  let match;
  while ((match = rulePattern.exec(source))) {
    const selector = match[1].trim().replace(/\s+/g, ' ');
    if (!selector || selector.startsWith('@') || /(^|\s)(from|to|\d+%)($|\s)/.test(selector)) {
      continue;
    }
    const declarations = parseCssDeclarations(match[2]);
    const cssProperties = Object.fromEntries(
      Object.entries(declarations).filter(([property]) => recipeProperties.includes(property))
    );
    if (Object.keys(cssProperties).length) {
      rules.push({ selector, cssProperties });
    }
  }
  return rules;
}

function selectorHas(selector, terms) {
  const normalized = selector.toLowerCase();
  return terms.some((term) => normalized.includes(term));
}

function selectorTokens(selector) {
  const tokens = [
    ...selector.matchAll(/[.#]([a-zA-Z0-9_-]+)/g),
    ...selector.matchAll(/\[([a-zA-Z0-9_-]+)/g),
  ].map((match) => match[1]);
  return [...new Set(tokens)].slice(0, 5);
}

function compactRecipeProperties(cssProperties) {
  return Object.fromEntries(
    Object.entries(cssProperties).filter(([property, value]) => {
      if (!value) return false;
      if (property === 'transition') return false;
      return true;
    })
  );
}

function inferRecipe(rule) {
  const selector = rule.selector.toLowerCase();
  const props = rule.cssProperties;
  const scores = {
    layout: 0,
    navigation: 0,
    surface: 0,
    button: 0,
    badge: 0,
    field: 0,
    table: 0,
    preview: 0,
    typography: 0,
  };

  if (selectorHas(selector, ['wrap', 'grid', 'layout', 'shell', 'main', 'header', 'footer', 'row', 'column'])) scores.layout += 2;
  if (props.display === 'grid' || props.display === 'flex' || props['grid-template-columns']) scores.layout += 2;
  if (selectorHas(selector, ['nav', 'menu', 'tab', 'sidebar', 'breadcrumb'])) scores.navigation += 3;
  if (selectorHas(selector, ['card', 'panel', 'surface', 'strip', 'item', 'container'])) scores.surface += 3;
  if (props.background && props.border && props['border-radius']) scores.surface += 2;
  if (selectorHas(selector, ['btn', 'button', 'action', 'kill', 'danger', 'primary', 'warn'])) scores.button += 4;
  if (props.cursor === 'pointer' && props.padding && props['border-radius']) scores.button += 2;
  if (selectorHas(selector, ['badge', 'pill', 'tag', 'status', 'port', 'uptime', 'count'])) scores.badge += 4;
  if (selectorHas(selector, ['input', 'field', 'cmd', 'code', 'mono', 'textarea', 'select'])) scores.field += 3;
  if (props['font-family'] || selectorHas(selector, ['mono', 'code', 'cmd'])) scores.field += 1;
  if (selectorHas(selector, ['table', 'thead', 'tbody', 'tr', 'td', 'cell'])) scores.table += 3;
  if (selectorHas(selector, ['preview', 'iframe', 'screenshot', 'thumb', 'media'])) scores.preview += 4;
  if (props['font-size'] || props['font-weight'] || props['text-transform']) scores.typography += 1;

  const [role, score] = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  if (score < 2) {
    return null;
  }

  const variant =
    (selectorHas(selector, ['danger', 'kill', 'error', 'red']) && 'danger') ||
    (selectorHas(selector, ['primary', 'blue']) && 'primary') ||
    (selectorHas(selector, ['warn', 'orange', 'yellow']) && 'warning') ||
    (selectorHas(selector, ['success', 'green']) && 'success') ||
    (selectorHas(selector, ['active', 'selected', 'expanded']) && 'active') ||
    (selectorHas(selector, ['muted', 'dim', 'disabled']) && 'muted') ||
    'default';
  const tokens = selectorTokens(rule.selector);
  const label = tokens.length ? tokens.join(' ') : role;

  return {
    id: slugify(`${role}-${variant}-${tokens[0] ?? label}`),
    role,
    variant,
    label,
    selectors: [rule.selector],
    cssProperties: compactRecipeProperties(props),
    importance: score + Object.keys(props).length,
  };
}

function inferComponentProfile(recipes, layoutRecipes) {
  const roleCounts = recipes.reduce((counts, recipe) => {
    counts[recipe.role] = (counts[recipe.role] ?? 0) + 1;
    return counts;
  }, {});
  const selectorText = recipes.flatMap((recipe) => recipe.selectors).join(' ').toLowerCase();
  const hasSupervisorSignals = selectorHas(selectorText, [
    'port',
    'pid',
    'uptime',
    'kill',
    'cmd',
    'preview',
    'screenshot',
    'localhost',
  ]);
  const hasSettingsSignals = selectorHas(selectorText, ['settings', 'theme', 'appearance', 'sidebar']);
  const profileId =
    (hasSupervisorSignals && 'supervisor-dashboard') ||
    (hasSettingsSignals && 'settings-panel') ||
    ((roleCounts.table || roleCounts.badge >= 2) && 'operations-dashboard') ||
    'generic-product-ui';
  const requiredRoles = profileId === 'supervisor-dashboard'
    ? ['surface', 'button', 'badge', 'field', 'preview', 'layout']
    : ['surface', 'button', 'field', 'layout'];
  const missingSignals = requiredRoles.filter((role) => !roleCounts[role]);
  const compactSignals = recipes.filter((recipe) => {
    const size = recipe.cssProperties['font-size'];
    return size && /(^|\s)(1[0-3]px|0\.[6-8]rem)/.test(size);
  }).length;
  const fidelityScore = Math.max(
    10,
    Math.min(100, 35 + recipes.length * 1.4 + layoutRecipes.length * 2.4 - missingSignals.length * 12)
  );

  return {
    profileId,
    density: compactSignals >= 3 ? 'compact' : 'standard',
    roleCounts,
    primaryLayout: layoutRecipes.some((recipe) => recipe.cssProperties['grid-template-columns'])
      ? 'grid'
      : layoutRecipes.some((recipe) => recipe.cssProperties.display === 'flex')
        ? 'flex'
        : 'unknown',
    confidence: recipes.length >= 8 ? 'medium' : recipes.length >= 3 ? 'low' : 'token-only',
    fidelityScore: Math.round(fidelityScore),
    missingSignals,
    sourceSelectors: recipes.flatMap((recipe) => recipe.selectors).slice(0, 16),
  };
}

function buildRecipeModel(sources) {
  const recipesByKey = new Map();
  for (const source of sources) {
    for (const rule of extractStyleRules(source.css)) {
      const recipe = inferRecipe(rule);
      if (!recipe) continue;
      const key = `${recipe.role}:${recipe.variant}:${recipe.selectors[0]}`;
      const previous = recipesByKey.get(key);
      if (!previous || recipe.importance > previous.importance) {
        recipesByKey.set(key, {
          ...recipe,
          sourceFile: source.sourceLabel,
        });
      }
    }
  }

  const recipes = [...recipesByKey.values()]
    .sort((a, b) => b.importance - a.importance)
    .slice(0, 36);
  const layoutRecipes = recipes
    .filter((recipe) => ['layout', 'navigation', 'surface', 'preview'].includes(recipe.role))
    .slice(0, 12);
  const profile = inferComponentProfile(recipes, layoutRecipes);

  return {
    schemaVersion: 'recipe-scan.v1',
    generatedAt: new Date().toISOString(),
    profile,
    recipes,
    layoutRecipes,
  };
}

function labelFromSelector(selector, fallback) {
  const candidate =
    (selector.trim() === ':root' ? 'default' : null) ??
    selector.match(/:root\.([a-zA-Z0-9_-]+)/)?.[1] ??
    selector.match(/\.([a-zA-Z0-9_-]+)/)?.[1] ??
    selector.match(/\[data-theme=['"]?([a-zA-Z0-9_-]+)/)?.[1] ??
    fallback;

  return candidate
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ');
}

function applicationFromCollection(collection) {
  return {
    ...collection.application,
    metadata: collection.metadata,
  };
}

function metadataForRows(presets, rows, applications) {
  return {
    applicationCount: applications.length,
    presetCount: presets.length,
    darkPresetCount: presets.filter((preset) => preset.type === 'Dark').length,
    lightPresetCount: presets.filter((preset) => preset.type === 'Light').length,
    uniqueVariableCount: new Set(rows.map((row) => row.variable)).size,
    rowCount: rows.length,
    localCollectionCount: applications.filter((app) => app.origin === 'browser-scan').length,
  };
}

function mergeReferences(seedReference, localCollections) {
  const seedApplications = seedReference?.applications?.length
    ? seedReference.applications
    : [
        {
          id: 'automaker',
          name: 'Automaker',
          metadata: seedReference?.metadata ?? {},
        },
      ];
  const applications = [
    ...seedApplications,
    ...localCollections.map((collection) => applicationFromCollection(collection)),
  ];
  const presets = [
    ...(seedReference?.presets ?? []),
    ...localCollections.flatMap((collection) => collection.presets ?? []),
  ];
  const rows = [
    ...(seedReference?.rows ?? []),
    ...localCollections.flatMap((collection) => collection.rows ?? []),
  ];
  const categories = [...new Set(rows.map((row) => row.category))].sort();
  const variables = [...new Set(rows.map((row) => row.variable))]
    .sort()
    .map((variable) => ({
      variable,
      category: categoryForVariable(variable),
      presetCount: rows.filter((row) => row.variable === variable).length,
    }));

  return {
    schemaVersion: seedReference?.schemaVersion ?? 1,
    applications,
    metadata: metadataForRows(presets, rows, applications),
    categories,
    variables,
    presets,
    rows,
  };
}

function loadLocalCollections() {
  try {
    const parsed = JSON.parse(localStorage.getItem(localCollectionsKey) ?? '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalCollections(collections) {
  localStorage.setItem(localCollectionsKey, JSON.stringify(collections));
}

function loadFavoriteKeys() {
  try {
    const parsed = JSON.parse(localStorage.getItem(favoritePresetsKey) ?? '[]');
    return Array.isArray(parsed) ? parsed.filter((key) => typeof key === 'string') : [];
  } catch {
    return [];
  }
}

function saveFavoriteKeys() {
  localStorage.setItem(favoritePresetsKey, JSON.stringify([...state.favoriteKeys]));
}

function presetKey(applicationId, presetValue) {
  return `${applicationId}::${presetValue}`;
}

function keyForPreset(preset) {
  return presetKey(preset.applicationId, preset.presetValue);
}

function isFavoritePreset(preset) {
  return state.favoriteKeys.has(keyForPreset(preset));
}

function favoritePresets() {
  return reference.presets.filter((preset) => isFavoritePreset(preset));
}

function pruneFavoriteKeys() {
  const existingKeys = new Set(reference.presets.map((preset) => keyForPreset(preset)));
  const nextKeys = new Set([...state.favoriteKeys].filter((key) => existingKeys.has(key)));
  if (nextKeys.size !== state.favoriteKeys.size) {
    state.favoriteKeys = nextKeys;
    saveFavoriteKeys();
  }
}

function toggleFavoritePreset(applicationId, presetValue) {
  const key = presetKey(applicationId, presetValue);
  if (state.favoriteKeys.has(key)) {
    state.favoriteKeys.delete(key);
  } else {
    state.favoriteKeys.add(key);
  }
  saveFavoriteKeys();
  renderPresetList();
  renderPreviewFavoriteButton();
}

function getRowsForPreset(preset) {
  return reference.rows.filter(
    (row) => row.applicationId === preset.applicationId && row.presetValue === preset.presetValue
  );
}

function findPreset(applicationId, value) {
  return reference.presets.find(
    (preset) => preset.applicationId === applicationId && preset.presetValue === value
  );
}

function filteredPresets() {
  const search = normalizeText(state.presetSearch);
  return reference.presets.filter((preset) => {
    const applicationMatches =
      state.applicationFilter === 'All' || preset.applicationId === state.applicationFilter;
    const typeMatches =
      state.typeFilter === 'All' ||
      (state.typeFilter === 'Favorites' && isFavoritePreset(preset)) ||
      preset.type === state.typeFilter;
    const searchMatches =
      !search ||
      normalizeText(preset.applicationName).includes(search) ||
      normalizeText(preset.label).includes(search) ||
      normalizeText(preset.presetValue).includes(search);
    return applicationMatches && typeMatches && searchMatches;
  });
}

function cssVarsForPresetButton(preset) {
  const variables = preset.variables;
  const entries = {
    '--preview-bg': variables['--background'] ?? variables['--card'] ?? 'var(--app-panel)',
    '--preview-fg': variables['--foreground'] ?? variables['--card-foreground'] ?? 'var(--app-ink)',
    '--preview-muted':
      variables['--muted-foreground'] ??
      variables['--foreground-secondary'] ??
      variables['--foreground-muted'] ??
      'var(--app-muted)',
    '--preview-border': variables['--border'] ?? variables['--sidebar-border'] ?? 'var(--app-border)',
    '--preview-accent': variables['--primary'] ?? variables['--accent'] ?? preset.iconColor,
    '--preview-card': variables['--card'] ?? variables['--popover'] ?? variables['--background'],
    '--preview-brand': variables['--brand-500'] ?? variables['--primary'] ?? preset.iconColor,
    '--preview-status': variables['--status-success'] ?? variables['--chart-2'] ?? preset.iconColor,
  };

  return Object.entries(entries)
    .map(([variable, value]) => `${variable}: ${value}`)
    .join('; ');
}

function renderPresetCards(presets) {
  return presets
    .map((preset) => {
      const isSelected =
        preset.applicationId === state.selectedPreset.applicationId &&
        preset.presetValue === state.selectedPreset.presetValue;
      return `
        <div class="preset-row ${isSelected ? 'is-selected' : ''}" style="${escapeHtml(
          cssVarsForPresetButton(preset)
        )}">
          <button class="preset-item themed-preset" type="button" data-application="${escapeHtml(
            preset.applicationId
          )}" data-preset="${escapeHtml(preset.presetValue)}">
            <span class="preset-preview" aria-hidden="true">
              <span class="preset-dot"></span>
              <span class="preset-mini-bars">
                <span></span>
                <span></span>
                <span></span>
              </span>
            </span>
            <span class="preset-copy">
              <strong>${escapeHtml(preset.label)}</strong>
              <span>${escapeHtml(preset.applicationName)} / ${escapeHtml(preset.type)} / ${
                preset.variableCount
              } variables</span>
            </span>
          </button>
        </div>
      `;
    })
    .join('');
}

function renderPreviewFavoriteButton() {
  if (!state.selectedPreset || !els.previewFavoriteToggle) {
    return;
  }
  const isFavorite = isFavoritePreset(state.selectedPreset);
  els.previewFavoriteToggle.classList.toggle('is-favorite', isFavorite);
  els.previewFavoriteToggle.setAttribute('aria-pressed', String(isFavorite));
  els.previewFavoriteToggle.setAttribute(
    'aria-label',
    isFavorite
      ? `Remove ${state.selectedPreset.label} from favorites`
      : `Add ${state.selectedPreset.label} to favorites`
  );
  els.previewFavoriteToggle.title = isFavorite ? 'Remove favorite' : 'Add favorite';
  els.previewFavoriteToggle.textContent = isFavorite ? '★' : '☆';
}

function renderPresetList() {
  const presets = filteredPresets();
  const favorites = favoritePresets();
  const listPresets = presets;
  if (state.typeFilter === 'Favorites') {
    els.presetSummary.textContent = `${favorites.length} favorite${favorites.length === 1 ? '' : 's'}`;
  } else if (state.typeFilter === 'All' && state.applicationFilter === 'All' && !state.presetSearch) {
    els.presetSummary.textContent = `${reference.metadata.applicationCount ?? 1} apps, ${
      reference.metadata.presetCount
    } presets`;
  } else {
    els.presetSummary.textContent = `${listPresets.length} preset${listPresets.length === 1 ? '' : 's'} shown`;
  }

  if (!listPresets.length) {
    els.presetList.innerHTML =
      state.typeFilter === 'Favorites'
        ? '<p class="empty-state">No favorites yet. Use the star button on a design to pin it here.</p>'
        : '<p class="empty-state">No preset matches the current filters.</p>';
    return;
  }

  els.presetList.innerHTML = renderPresetCards(listPresets);
}

function setUtilityPanel(panelName) {
  const isKnownPanel = Object.hasOwn(panelLabels, panelName);
  state.activePanel = isKnownPanel ? panelName : null;
  const isOpen = Boolean(state.activePanel);

  els.utilityDrawer.dataset.open = String(isOpen);
  els.utilityDrawer.setAttribute('aria-hidden', String(!isOpen));

  if (isOpen) {
    els.drawerTitle.textContent = panelLabels[state.activePanel];
  }

  els.presetSummary.hidden = state.activePanel !== 'library';

  for (const button of els.panelButtons) {
    const isActive = button.dataset.panelTarget === state.activePanel;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-expanded', String(isActive));
  }

  els.previewOpenVariables.classList.toggle('is-active', state.activePanel === 'variables');
  els.previewOpenVariables.setAttribute('aria-expanded', String(state.activePanel === 'variables'));
  els.previewExportPackage.classList.toggle('is-active', state.activePanel === 'package');
  els.previewExportPackage.setAttribute('aria-expanded', String(state.activePanel === 'package'));

  for (const panel of els.modulePanels) {
    panel.classList.toggle('is-active', panel.dataset.modulePanel === state.activePanel);
  }
}

function closeUtilityPanel() {
  setUtilityPanel(null);
}

function renderSwatches(preset) {
  if (!els.swatchGrid) {
    return;
  }

  els.swatchGrid.innerHTML = swatchVariables
    .filter((variable) => preset.variables[variable])
    .map((variable) => {
      const value = preset.variables[variable];
      return `
        <div class="swatch">
          <div class="swatch-color" style="--swatch: ${
            cssValueLooksPaintable(value) ? escapeHtml(value) : 'transparent'
          }"></div>
          <p>${escapeHtml(variable)}</p>
          <strong>${escapeHtml(value)}</strong>
        </div>
      `;
    })
    .join('');
}

function applyPresetToPreview(preset) {
  els.previewSurface.removeAttribute('style');
  els.previewSurface.dataset.profile = preset.componentProfile?.profileId ?? 'generic-product-ui';
  for (const [variable, value] of Object.entries(preset.variables)) {
    els.previewSurface.style.setProperty(variable, value);
  }
}

function tokenEntriesForPreset(preset) {
  return Object.entries(preset.variables).sort(([left], [right]) => left.localeCompare(right));
}

function analyzeTokenCoverage(preset) {
  const rows = getRowsForPreset(preset);
  const categories = {};
  for (const row of rows) {
    categories[row.category] = (categories[row.category] ?? 0) + 1;
  }

  const requiredForProductUi = [
    '--background',
    '--foreground',
    '--card',
    '--card-foreground',
    '--popover',
    '--popover-foreground',
    '--primary',
    '--primary-foreground',
    '--secondary',
    '--muted',
    '--muted-foreground',
    '--accent',
    '--accent-foreground',
    '--border',
    '--input',
    '--ring',
    '--brand-500',
    '--action-view',
    '--action-view-hover',
    '--action-verify',
    '--action-verify-hover',
  ];

  return {
    total: preset.variableCount,
    categories,
    requiredForProductUi: {
      present: requiredForProductUi.filter((variable) => preset.variables[variable]),
      missing: requiredForProductUi.filter((variable) => !preset.variables[variable]),
    },
  };
}

function analyzeTypography(preset) {
  const fontTokens = tokenEntriesForPreset(preset)
    .filter(([variable]) => variable.startsWith('--font'))
    .map(([variable, value]) => ({ variable, value }));
  const isAutomaker = preset.applicationId === 'automaker';
  const uiFallback = isAutomaker ? '"Geist Sans", Inter, system-ui, sans-serif' : 'Inter, ui-sans-serif, system-ui, sans-serif';
  const monoFallback = isAutomaker
    ? '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
    : 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

  return {
    source: fontTokens.length ? 'theme-css' : 'application-settings-default',
    defaultUiFont: {
      variable: '--font-sans',
      value: preset.variables['--font-sans'] ?? uiFallback,
      note: fontTokens.length
        ? 'Theme CSS defines font tokens. Export keeps those values.'
        : 'No explicit UI font token was found. Export includes a product UI fallback stack.',
    },
    defaultCodeFont: {
      variable: '--font-mono',
      value: preset.variables['--font-mono'] ?? monoFallback,
      note: fontTokens.length
        ? 'Theme CSS defines mono font tokens. Export keeps those values.'
        : 'No explicit mono font token was found. Export includes a product UI fallback stack.',
    },
    discoveredFontTokens: fontTokens,
    importRequirements: [
      'Load the selected UI and mono font families in the target app before this package CSS.',
      isAutomaker
        ? 'If using Automaker defaults, provide Geist Sans and Geist Mono or keep the fallback stacks.'
        : 'If the source app references hosted fonts, load them separately before this package CSS.',
    ],
  };
}

function automakerComponentRecipes() {
  return [
    {
      id: 'app-shell',
      label: 'Application shell',
      purpose: 'Base surface and text color for the app.',
      selectors: ['.dp-shell'],
      sourcePattern: ['body: bg-background text-foreground'],
      cssProperties: {
        background: 'var(--background)',
        color: 'var(--foreground)',
        fontFamily: 'var(--font-sans)',
      },
    },
    {
      id: 'settings-card',
      label: 'Settings card',
      purpose: 'Automaker settings panels use softened card gradients, not raw card color.',
      selectors: ['.dp-settings-card'],
      sourcePattern: ['from-card/90', 'via-card/70', 'to-card/80', 'border-border/50', 'backdrop-blur-xl'],
      cssProperties: {
        background:
          'linear-gradient(135deg, color-mix(in oklch, var(--card) 90%, transparent), color-mix(in oklch, var(--card) 70%, transparent) 45%, color-mix(in oklch, var(--card) 80%, transparent))',
        borderColor: 'color-mix(in oklch, var(--border) 50%, transparent)',
        backdropFilter: 'blur(24px)',
        borderRadius: '1rem',
      },
    },
    {
      id: 'settings-card-header',
      label: 'Settings card header',
      purpose: 'Subtle accent wash used behind section headers.',
      selectors: ['.dp-settings-card-header'],
      sourcePattern: ['from-transparent', 'via-accent/5', 'to-transparent', 'border-border/50'],
      cssProperties: {
        background:
          'linear-gradient(90deg, transparent, color-mix(in oklch, var(--accent) 5%, transparent), transparent)',
        borderColor: 'color-mix(in oklch, var(--border) 50%, transparent)',
      },
    },
    {
      id: 'theme-tab-active',
      label: 'Active tab',
      purpose: 'Dark/Light active segmented control.',
      selectors: ['.dp-tab.is-active'],
      sourcePattern: ['bg-brand-500', 'text-white', 'shadow-sm'],
      cssProperties: {
        background: 'var(--brand-500)',
        color: 'white',
        boxShadow: '0 1px 2px color-mix(in oklch, black 8%, transparent)',
      },
    },
    {
      id: 'theme-option-active',
      label: 'Active theme option',
      purpose: 'Selected theme tile with brand-tinted gradient and soft border.',
      selectors: ['.dp-theme-option.is-active'],
      sourcePattern: ['from-brand-500/15', 'to-brand-600/10', 'border-brand-500/40', 'shadow-brand-500/10'],
      cssProperties: {
        background:
          'linear-gradient(135deg, color-mix(in oklch, var(--brand-500) 15%, transparent), color-mix(in oklch, var(--brand-600, var(--brand-500)) 10%, transparent))',
        borderColor: 'color-mix(in oklch, var(--brand-500) 40%, transparent)',
        color: 'var(--foreground)',
        boxShadow: '0 8px 18px color-mix(in oklch, var(--brand-500) 10%, transparent)',
      },
    },
    {
      id: 'theme-option-default',
      label: 'Default theme option',
      purpose: 'Unselected theme tile with accent tint and hover state.',
      selectors: ['.dp-theme-option', '.dp-theme-option:hover'],
      sourcePattern: ['bg-accent/30', 'hover:bg-accent/50', 'border-border/50', 'text-muted-foreground'],
      cssProperties: {
        background: 'color-mix(in oklch, var(--accent) 30%, transparent)',
        hoverBackground: 'color-mix(in oklch, var(--accent) 50%, transparent)',
        borderColor: 'color-mix(in oklch, var(--border) 50%, transparent)',
        color: 'var(--muted-foreground)',
        hoverColor: 'var(--foreground)',
      },
    },
    {
      id: 'action-buttons',
      label: 'Action buttons',
      purpose: 'Semantic action colors and hover colors.',
      selectors: ['.dp-action-view', '.dp-action-verify', '.dp-action-followup', '.dp-action-commit'],
      sourcePattern: ['bg-action-*', 'hover:bg-action-*-hover'],
      cssProperties: {
        view: 'var(--action-view)',
        viewHover: 'var(--action-view-hover)',
        verify: 'var(--action-verify)',
        verifyHover: 'var(--action-verify-hover)',
        followup: 'var(--action-followup)',
        followupHover: 'var(--action-followup-hover)',
        commit: 'var(--action-commit)',
        commitHover: 'var(--action-commit-hover)',
      },
    },
    {
      id: 'form-controls',
      label: 'Form controls',
      purpose: 'Inputs and focus rings.',
      selectors: ['.dp-input', '.dp-input:focus-visible'],
      sourcePattern: ['bg-background/50', 'hover:bg-background/80', 'outline-ring/50'],
      cssProperties: {
        background: 'color-mix(in oklch, var(--background) 50%, transparent)',
        hoverBackground: 'color-mix(in oklch, var(--background) 80%, transparent)',
        borderColor: 'var(--border)',
        focusOutline: 'color-mix(in oklch, var(--ring) 50%, transparent)',
      },
    },
  ];
}

function buildDesignPackageCss(preset, typography = analyzeTypography(preset)) {
  const selector = `.theme-${preset.presetValue}, [data-theme="${preset.presetValue}"]`;
  const variables = tokenEntriesForPreset(preset)
    .map(([variable, value]) => `  ${variable}: ${value};`)
    .join('\n');

  return `/* Design Package: ${preset.applicationName} / ${preset.label}
   Source selector: ${preset.sourceSelector}
   Import this CSS after fonts are loaded.
*/

:root,
${selector} {
${variables}
  ${typography.defaultUiFont.variable}: ${typography.defaultUiFont.value};
  ${typography.defaultCodeFont.variable}: ${typography.defaultCodeFont.value};
}

.dp-shell {
  min-height: 100vh;
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
}

.dp-code,
.dp-mono {
  font-family: var(--font-mono);
}

.dp-settings-card {
  color: var(--card-foreground);
  border: 1px solid color-mix(in oklch, var(--border) 50%, transparent);
  border-radius: 1rem;
  overflow: hidden;
  background: linear-gradient(
    135deg,
    color-mix(in oklch, var(--card) 90%, transparent),
    color-mix(in oklch, var(--card) 70%, transparent) 45%,
    color-mix(in oklch, var(--card) 80%, transparent)
  );
  backdrop-filter: blur(24px);
  box-shadow: 0 1px 2px color-mix(in oklch, black 5%, transparent);
}

.dp-settings-card-header {
  border-bottom: 1px solid color-mix(in oklch, var(--border) 50%, transparent);
  background: linear-gradient(
    90deg,
    transparent,
    color-mix(in oklch, var(--accent) 5%, transparent),
    transparent
  );
}

.dp-icon-tile {
  border: 1px solid color-mix(in oklch, var(--brand-500) 20%, transparent);
  border-radius: 0.75rem;
  background: linear-gradient(
    135deg,
    color-mix(in oklch, var(--brand-500) 20%, transparent),
    color-mix(in oklch, var(--brand-600, var(--brand-500)) 10%, transparent)
  );
  color: var(--brand-500);
}

.dp-tabs {
  display: inline-flex;
  gap: 0.25rem;
  padding: 0.25rem;
  border-radius: 0.5rem;
  background: color-mix(in oklch, var(--accent) 30%, transparent);
}

.dp-tab {
  border: 0;
  border-radius: 0.375rem;
  background: transparent;
  color: var(--muted-foreground);
}

.dp-tab:hover {
  color: var(--foreground);
}

.dp-tab.is-active {
  background: var(--brand-500);
  color: white;
  box-shadow: 0 1px 2px color-mix(in oklch, black 8%, transparent);
}

.dp-theme-option {
  border: 1px solid color-mix(in oklch, var(--border) 50%, transparent);
  border-radius: 0.75rem;
  background: color-mix(in oklch, var(--accent) 30%, transparent);
  color: var(--muted-foreground);
  transition:
    background-color 200ms ease,
    border-color 200ms ease,
    color 200ms ease,
    box-shadow 200ms ease,
    transform 200ms ease;
}

.dp-theme-option:hover {
  background: color-mix(in oklch, var(--accent) 50%, transparent);
  border-color: var(--border);
  color: var(--foreground);
  transform: scale(1.02);
}

.dp-theme-option:active {
  transform: scale(0.98);
}

.dp-theme-option.is-active {
  border: 2px solid color-mix(in oklch, var(--brand-500) 40%, transparent);
  background: linear-gradient(
    135deg,
    color-mix(in oklch, var(--brand-500) 15%, transparent),
    color-mix(in oklch, var(--brand-600, var(--brand-500)) 10%, transparent)
  );
  color: var(--foreground);
  box-shadow: 0 8px 18px color-mix(in oklch, var(--brand-500) 10%, transparent);
}

.dp-input {
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  background: color-mix(in oklch, var(--background) 50%, transparent);
  color: var(--foreground);
}

.dp-input:hover {
  background: color-mix(in oklch, var(--background) 80%, transparent);
}

.dp-input:focus-visible {
  outline: 2px solid color-mix(in oklch, var(--ring) 50%, transparent);
  outline-offset: 2px;
}

.dp-muted-text {
  color: color-mix(in oklch, var(--muted-foreground) 80%, transparent);
}

.dp-action-view {
  background: var(--action-view);
  color: var(--primary-foreground);
}

.dp-action-view:hover {
  background: var(--action-view-hover);
}

.dp-action-verify {
  background: var(--action-verify);
  color: var(--primary-foreground);
}

.dp-action-verify:hover {
  background: var(--action-verify-hover);
}

.dp-running-indicator {
  border-color: var(--running-indicator);
  background: color-mix(in oklch, var(--running-indicator) 20%, transparent);
  color: var(--running-indicator-text);
}`;
}

function buildDesignPackage(preset) {
  const typography = analyzeTypography(preset);
  const tokenCoverage = analyzeTokenCoverage(preset);
  const hasExtractedRecipes = Array.isArray(preset.componentRecipes) && preset.componentRecipes.length > 0;
  const recipes = preset.applicationId === 'automaker' || !hasExtractedRecipes
    ? automakerComponentRecipes()
    : preset.componentRecipes;
  const layoutRecipes = Array.isArray(preset.layoutRecipes) ? preset.layoutRecipes : [];
  const profile = preset.componentProfile?.profileId ??
    (preset.applicationId === 'automaker' ? 'automaker-settings-appearance' : 'generic-product-ui');
  const css = buildDesignPackageCss(preset, typography);

  return {
    schemaVersion: 'design-package.v1',
    generatedAt: new Date().toISOString(),
    source: {
      applicationId: preset.applicationId,
      applicationName: preset.applicationName,
      presetValue: preset.presetValue,
      presetLabel: preset.label,
      presetType: preset.type,
      sourceFile: preset.sourceFile,
      sourceSelector: preset.sourceSelector,
      testId: preset.testId,
      rawVariableCount: preset.rawVariableCount ?? preset.variableCount,
      normalizedAliases: preset.normalizedAliases ?? {},
    },
    tokens: {
      format: 'css-custom-properties',
      variables: Object.fromEntries(tokenEntriesForPreset(preset)),
      coverage: tokenCoverage,
    },
    typography,
    componentRecipes: {
      profile,
      fidelity: hasExtractedRecipes || preset.applicationId === 'automaker' ? 'source-informed' : 'inferred',
      recipes,
      layoutRecipes,
      roleCounts: preset.componentProfile?.roleCounts ?? {},
      evidence: preset.applicationId === 'automaker'
        ? automakerRecipeEvidence
        : recipes.flatMap((recipe) => recipe.selectors ?? []).slice(0, 16),
    },
    exports: {
      cssFileName: `${preset.applicationId}-${preset.presetValue}-design-package.css`,
      jsonFileName: `${preset.applicationId}-${preset.presetValue}-design-package.json`,
      css,
    },
    fidelityNotes: [
      'CSS variables reproduce tokens. Component recipes reproduce how those tokens are consumed.',
      'Scanned sources are normalized into common product UI tokens when their original CSS uses names such as bg-primary, text-primary, surface, accent, success, or error.',
      'Theme overrides are composed with the nearest base theme so light/dark variants inherit shared variables.',
      'Exact visual reproduction still requires the target app to use these recipes or equivalent component classes.',
      'Fonts are exported from discovered font tokens when present, otherwise the package includes product UI fallbacks.',
    ],
  };
}

function renderDesignPackageSummary(preset) {
  const designPackage = buildDesignPackage(preset);
  const missingRequired = designPackage.tokens.coverage.requiredForProductUi.missing;
  const recipeNames = designPackage.componentRecipes.recipes.map((recipe) => recipe.label);
  const fontSource = designPackage.typography.source;
  const aliasCount = Object.keys(designPackage.source.normalizedAliases).length;
  const fidelityScore = preset.componentProfile?.fidelityScore ?? null;
  const missingSignals = preset.componentProfile?.missingSignals ?? [];
  const primaryAdvice =
    'Use Download Package for a new app. Use Download CSS only when the target already has matching components.';

  els.designPackageSummary.innerHTML = `
    <section class="package-status-grid" aria-label="Package contents">
      <div>
        <span>Tokens</span>
        <strong>${designPackage.tokens.coverage.total}</strong>
        <p>${aliasCount ? `${aliasCount} normalized` : 'CSS variables'}</p>
      </div>
      <div>
        <span>Recipes</span>
        <strong>${recipeNames.length}</strong>
        <p>${fidelityScore ? `${fidelityScore}/100 fidelity` : 'UI states'}</p>
      </div>
      <div>
        <span>Fonts</span>
        <strong>${fontSource === 'theme-css' ? 'CSS' : 'Default'}</strong>
        <p>Typography profile</p>
      </div>
    </section>

    <section class="package-guidance">
      <h3>Best export for visual fidelity</h3>
      <p>${escapeHtml(primaryAdvice)}</p>
      <p>${escapeHtml(designPackage.componentRecipes.fidelity)} profile: ${escapeHtml(
        designPackage.componentRecipes.profile
      )}</p>
    </section>

    <details class="package-details">
      <summary>Technical details</summary>
      <div class="package-detail-body">
        <section>
          <h3>Coverage</h3>
          <p>${
            missingRequired.length
              ? `${missingRequired.length} required tokens missing.`
              : 'All required product UI tokens are present.'
          }</p>
          ${
            missingSignals.length
              ? `<p>${missingSignals.length} component signals missing: ${escapeHtml(missingSignals.join(', '))}.</p>`
              : '<p>Required component signals are present.</p>'
          }
          ${
            missingRequired.length
              ? `<div class="package-code">${escapeHtml(missingRequired.join('\n'))}</div>`
              : ''
          }
        </section>
        ${
          aliasCount
            ? `<section>
                <h3>Normalized aliases</h3>
                <div class="package-code">${escapeHtml(
                  Object.entries(designPackage.source.normalizedAliases)
                    .map(([target, source]) => `${target} <= ${source}`)
                    .join('\n')
                )}</div>
              </section>`
            : ''
        }
        <section>
          <h3>Files</h3>
          <p>${escapeHtml(designPackage.exports.jsonFileName)}</p>
          <p>${escapeHtml(designPackage.exports.cssFileName)}</p>
        </section>
        <section>
          <h3>Notes</h3>
          <ul>
            ${designPackage.fidelityNotes.map((note) => `<li>${escapeHtml(note)}</li>`).join('')}
          </ul>
        </section>
      </div>
    </details>
  `;
}

function renderPreviewTokenRows(preset) {
  els.previewTokenRows.innerHTML = previewVariables
    .filter(([variable]) => preset.variables[variable])
    .map(
      ([variable, role]) => `
        <tr>
          <td>${escapeHtml(variable)}</td>
          <td>${escapeHtml(role)}</td>
          <td>${escapeHtml(preset.variables[variable])}</td>
        </tr>
      `
    )
    .join('');
}

function renderRecipePreview(preset) {
  if (!els.recipePreview) {
    return;
  }

  const recipes = Array.isArray(preset.componentRecipes) ? preset.componentRecipes : [];
  const profile = preset.componentProfile;
  if (!recipes.length || !profile) {
    els.recipePreview.hidden = true;
    els.recipePreview.innerHTML = '';
    return;
  }

  els.recipePreview.hidden = false;
  const roleEntries = Object.entries(profile.roleCounts ?? {}).sort((a, b) => b[1] - a[1]);

  if (profile.profileId === 'supervisor-dashboard') {
    els.recipePreview.innerHTML = `
      <section class="recipe-monitor" aria-label="Source-informed supervisor preview">
        <div class="recipe-monitor-strip">
          <strong>3 supervised listeners</strong>
          <span>source CSS recipes: ${recipes.length}</span>
          <button class="recipe-refresh" type="button">Refresh</button>
        </div>
        <article class="recipe-monitor-card">
          <div class="recipe-port">
            <strong>9999</strong>
            <span>node · PID 63895</span>
            <em>2j 3h</em>
            <button class="recipe-kill" type="button">Kill</button>
          </div>
          <div class="recipe-process">
            <code>node server.js</code>
            <dl>
              <div><dt>Bind address</dt><dd>*</dd></div>
              <div><dt>Uptime</dt><dd>2j 3h</dd></div>
              <div><dt>Working directory</dt><dd>/Users/admin/mekko/workshop/localhost-supervisor</dd></div>
            </dl>
          </div>
          <div class="recipe-browser-preview">
            <span></span>
            <button type="button">Agrandir</button>
          </div>
        </article>
      </section>
    `;
    return;
  }

  els.recipePreview.innerHTML = `
    <section class="recipe-summary" aria-label="Detected component recipes">
      <div>
        <strong>${escapeHtml(profile.profileId)}</strong>
        <span>${escapeHtml(profile.confidence)} confidence · ${escapeHtml(profile.density)} density</span>
      </div>
      <div class="recipe-role-list">
        ${roleEntries
          .slice(0, 6)
          .map(([role, count]) => `<span>${escapeHtml(role)} <b>${count}</b></span>`)
          .join('')}
      </div>
    </section>
  `;
}

function filteredVariableRows(preset) {
  const search = normalizeText(state.variableSearch);
  return getRowsForPreset(preset).filter((row) => {
    const categoryMatches = state.categoryFilter === 'All' || row.category === state.categoryFilter;
    const searchMatches =
      !search ||
      normalizeText(row.variable).includes(search) ||
      normalizeText(row.cssValue).includes(search) ||
      normalizeText(row.category).includes(search);
    return categoryMatches && searchMatches;
  });
}

function renderVariableTable(preset) {
  const rows = filteredVariableRows(preset);
  els.variableSummary.textContent = `${rows.length} of ${preset.variableCount} variables shown`;

  if (!rows.length) {
    els.variableRows.innerHTML =
      '<tr><td class="empty-state" colspan="3">No variable matches the current filters.</td></tr>';
    return;
  }

  els.variableRows.innerHTML = rows
    .map((row) => {
      const chip = cssValueLooksPaintable(row.cssValue) ? row.cssValue : 'transparent';
      return `
        <tr>
          <td><span class="var-name">${escapeHtml(row.variable)}</span></td>
          <td>${escapeHtml(row.category)}</td>
          <td>
            <span class="var-value">
              <span class="value-chip" style="--chip: ${escapeHtml(chip)}"></span>
              <span class="value-text">${escapeHtml(row.cssValue)}</span>
            </span>
          </td>
        </tr>
      `;
    })
    .join('');
}

function renderSelectedPreset() {
  const preset = state.selectedPreset;
  const rows = getRowsForPreset(preset);

  els.selectedType.textContent = `${preset.applicationName} / ${preset.type} preset / ${preset.presetValue}`;
  els.selectedLabel.textContent = preset.label;
  if (els.metricVariables) {
    els.metricVariables.textContent = preset.variableCount;
  }
  if (els.metricRows) {
    els.metricRows.textContent = rows.length;
  }
  if (els.metricUnique) {
    els.metricUnique.textContent = reference.metadata.uniqueVariableCount;
  }

  renderSwatches(preset);
  applyPresetToPreview(preset);
  renderRecipePreview(preset);
  renderPreviewTokenRows(preset);
  renderVariableTable(preset);
  renderDesignPackageSummary(preset);
  renderPresetList();
  renderPreviewFavoriteButton();
}

function populateApplicationFilter() {
  const options = [
    '<option value="All">All applications</option>',
    ...reference.applications.map((app) => {
      const count = app.metadata?.presetCount ?? 0;
      return `<option value="${escapeHtml(app.id)}">${escapeHtml(app.name)} (${count})</option>`;
    }),
  ];
  els.applicationFilter.innerHTML = options.join('');
  els.applicationFilter.value = state.applicationFilter;
}

function populateCategoryFilter() {
  const options = ['All', ...reference.categories];
  els.categoryFilter.innerHTML = options
    .map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`)
    .join('');
  els.categoryFilter.value = state.categoryFilter;
}

function refreshReference(selectApplicationId = null) {
  reference = mergeReferences(baseReference, loadLocalCollections());
  pruneFavoriteKeys();
  if (selectApplicationId) {
    state.applicationFilter = selectApplicationId;
  }
  populateApplicationFilter();
  populateCategoryFilter();
  const presets = filteredPresets();
  if (!state.selectedPreset || !findPreset(state.selectedPreset.applicationId, state.selectedPreset.presetValue)) {
    state.selectedPreset = presets[0] ?? reference.presets[0];
  } else if (presets.length && !presets.includes(state.selectedPreset)) {
    state.selectedPreset = presets[0];
  }
  renderSelectedPreset();
}

function setTypeFilter(type) {
  state.typeFilter = type;
  for (const button of els.typeButtons) {
    button.classList.toggle('is-active', button.dataset.typeFilter === type);
  }
  renderPresetList();
}

async function copyPresetVariables() {
  const preset = state.selectedPreset;
  const css = [
    `${preset.sourceSelector} {`,
    ...Object.entries(preset.variables).map(([variable, value]) => `  ${variable}: ${value};`),
    '}',
  ].join('\n');

  try {
    await navigator.clipboard.writeText(css);
    els.copyPresetVars.textContent = 'Copied';
  } catch {
    const textArea = document.createElement('textarea');
    textArea.value = css;
    document.body.append(textArea);
    textArea.select();
    document.execCommand('copy');
    textArea.remove();
    els.copyPresetVars.textContent = 'Copied';
  }

  window.setTimeout(() => {
    els.copyPresetVars.textContent = 'Copy variables';
  }, 1200);
}

function downloadTextFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function exportDesignPackageJson() {
  const designPackage = buildDesignPackage(state.selectedPreset);
  downloadTextFile(
    designPackage.exports.jsonFileName,
    JSON.stringify(designPackage, null, 2),
    'application/json'
  );
}

function exportDesignPackageCss() {
  const designPackage = buildDesignPackage(state.selectedPreset);
  downloadTextFile(designPackage.exports.cssFileName, designPackage.exports.css, 'text/css');
}

function buildCollection({ appId, appName, sources }) {
  const presets = [];
  const rows = [];
  const sourceLabels = [];
  const recipeModel = buildRecipeModel(sources);

  for (const source of sources) {
    sourceLabels.push(source.sourceLabel);
    const blocks = composeThemeBlocks(extractRuleBlocks(source.css));

    for (const [index, block] of blocks.entries()) {
      const type = inferType(block.variables);
      const fallback = selectorIsBaseTheme(block.selector) && type !== 'Unknown' ? `Default ${type}` : `${appId}-${presets.length + 1}`;
      const label = labelFromSelector(block.selector, fallback);
      let presetValue = slugify(label) || fallback;
      while (presets.some((preset) => preset.presetValue === presetValue)) {
        presetValue = `${presetValue}-${presets.length + 1}`;
      }
      const variableEntries = Object.entries(block.variables);
      const preset = {
        applicationId: appId,
        applicationName: appName,
        presetValue,
        label,
        testId: `${presetValue}-theme`,
        type,
        iconColor: firstPaintValue(block.variables),
        sourceFile: source.sourceLabel,
        sourceSelector: block.selector,
        variableCount: variableEntries.length,
        variables: block.variables,
        rawVariableCount: Object.keys(block.rawVariables ?? block.variables).length,
        normalizedAliases: block.normalizedAliases ?? {},
        componentProfile: recipeModel.profile,
        componentRecipes: recipeModel.recipes,
        layoutRecipes: recipeModel.layoutRecipes,
      };
      presets.push(preset);

      for (const [variable, cssValue] of variableEntries) {
        rows.push({
          applicationId: appId,
          applicationName: appName,
          presetValue,
          label,
          testId: preset.testId,
          type,
          iconColor: preset.iconColor,
          variable,
          cssValue,
          category: categoryForVariable(variable),
          sourceFile: source.sourceLabel,
          sourceSelector: block.selector,
          sourceOrder: index,
          normalizedFrom: block.normalizedAliases?.[variable] ?? null,
        });
      }
    }
  }

  const variables = [...new Set(rows.map((row) => row.variable))]
    .sort()
    .map((variable) => ({
      variable,
      category: categoryForVariable(variable),
      presetCount: rows.filter((row) => row.variable === variable).length,
    }));

  return {
    schemaVersion: 1,
    application: {
      id: appId,
      name: appName,
      kind: 'css-source',
      sourceLabel: sourceLabels.join(', '),
      description: `CSS variable themes scanned from ${sourceLabels.join(', ')}.`,
      analyzedAt: new Date().toISOString(),
      origin: 'browser-scan',
      componentProfile: recipeModel.profile,
    },
    componentProfile: recipeModel.profile,
    componentRecipes: recipeModel.recipes,
    layoutRecipes: recipeModel.layoutRecipes,
    metadata: {
      presetCount: presets.length,
      darkPresetCount: presets.filter((preset) => preset.type === 'Dark').length,
      lightPresetCount: presets.filter((preset) => preset.type === 'Light').length,
      uniqueVariableCount: variables.length,
      rowCount: rows.length,
      recipeCount: recipeModel.recipes.length,
      layoutRecipeCount: recipeModel.layoutRecipes.length,
    },
    categories: [...new Set(rows.map((row) => row.category))].sort(),
    variables,
    presets,
    rows,
  };
}

function status(message, tone = 'neutral') {
  els.scannerStatus.textContent = message;
  els.scannerStatus.dataset.tone = tone;
}

async function sourcesFromUrl(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const text = await response.text();
  const contentType = response.headers.get('content-type') ?? '';
  if (contentType.includes('text/css') || new URL(url).pathname.endsWith('.css')) {
    return [{ sourceLabel: url, css: text }];
  }

  const documentFromUrl = new DOMParser().parseFromString(text, 'text/html');
  const inlineSources = inlineCssSourcesFromHtml(text, url);
  const stylesheetUrls = [...documentFromUrl.querySelectorAll('link[rel~="stylesheet"][href]')]
    .map((link) => new URL(link.getAttribute('href'), url).toString())
    .slice(0, 12);

  const cssSources = [...inlineSources];
  for (const stylesheetUrl of stylesheetUrls) {
    const cssResponse = await fetch(stylesheetUrl);
    if (cssResponse.ok) {
      cssSources.push({
        sourceLabel: stylesheetUrl,
        css: await cssResponse.text(),
      });
    }
  }
  return cssSources;
}

async function sourcesFromFileInput(fileInput) {
  const files = [...fileInput.files].filter(
    (file) =>
      file.type === 'text/css' ||
      file.name.toLowerCase().endsWith('.css') ||
      file.name.toLowerCase().endsWith('.html') ||
      file.name.toLowerCase().endsWith('.htm')
  );
  return Promise.all(
    files.flatMap(async (file) => {
      const sourceLabel = file.webkitRelativePath || file.name;
      const text = await file.text();
      if (file.name.toLowerCase().endsWith('.html') || file.name.toLowerCase().endsWith('.htm')) {
        return inlineCssSourcesFromHtml(text, sourceLabel);
      }
      return [{ sourceLabel, css: text }];
    })
  ).then((groups) => groups.flat());
}

async function scanThemeSource() {
  const appName = els.scannerAppName.value.trim() || 'Scanned App';
  const appId = slugify(els.scannerAppId.value || appName);
  const sources = [];

  if (!appId) {
    status('Add an app name or app id before scanning.', 'error');
    return;
  }

  if (els.scannerCss.value.trim()) {
    sources.push({
      sourceLabel: 'pasted-css',
      css: els.scannerCss.value,
    });
  }

  sources.push(...(await sourcesFromFileInput(els.scannerFiles)));
  sources.push(...(await sourcesFromFileInput(els.scannerDirectory)));

  const url = els.scannerUrl.value.trim();
  if (url) {
    status('Fetching URL stylesheets...', 'neutral');
    try {
      sources.push(...(await sourcesFromUrl(url)));
    } catch (error) {
      status(
        `URL scan failed: ${error.message}. Paste CSS or upload files if the site blocks browser fetches.`,
        'error'
      );
      return;
    }
  }

  if (!sources.length) {
    status('Paste CSS, upload CSS files, or enter a CSS/site URL.', 'error');
    return;
  }

  const collection = buildCollection({ appId, appName, sources });
  if (!collection.presets.length) {
    status('No CSS custom-property theme blocks were found in those sources.', 'error');
    return;
  }

  const collections = loadLocalCollections().filter((item) => item.application?.id !== appId);
  collections.push(collection);
  saveLocalCollections(collections);
  state.selectedPreset = collection.presets[0];
  refreshReference(appId);
  setUtilityPanel('library');
  status(
    `Scanned ${collection.metadata.presetCount} presets and ${collection.metadata.uniqueVariableCount} variables. Saved locally in this browser.`,
    'success'
  );
}

function clearLocalScans() {
  localStorage.removeItem(localCollectionsKey);
  state.applicationFilter = 'All';
  state.selectedPreset = null;
  refreshReference();
  status('Browser scans cleared. Permanent collections in collections/* were not changed.', 'success');
}

function bindEvents() {
  const handlePresetListClick = (event) => {
    const button = event.target.closest('[data-preset]');
    if (!button) return;
    state.selectedPreset = findPreset(button.dataset.application, button.dataset.preset);
    renderSelectedPreset();
  };

  els.presetList.addEventListener('click', handlePresetListClick);

  els.applicationFilter.addEventListener('change', (event) => {
    state.applicationFilter = event.target.value;
    const presets = filteredPresets();
    if (presets.length && !presets.includes(state.selectedPreset)) {
      state.selectedPreset = presets[0];
      renderSelectedPreset();
      return;
    }
    renderPresetList();
  });

  els.presetSearch.addEventListener('input', (event) => {
    state.presetSearch = event.target.value;
    renderPresetList();
  });

  for (const button of els.typeButtons) {
    button.addEventListener('click', () => setTypeFilter(button.dataset.typeFilter));
  }

  els.variableSearch.addEventListener('input', (event) => {
    state.variableSearch = event.target.value;
    renderVariableTable(state.selectedPreset);
  });

  els.categoryFilter.addEventListener('change', (event) => {
    state.categoryFilter = event.target.value;
    renderVariableTable(state.selectedPreset);
  });

  els.copyPresetVars.addEventListener('click', copyPresetVariables);
  els.drawerExportDesignPackage.addEventListener('click', exportDesignPackageJson);
  els.drawerExportDesignCss.addEventListener('click', exportDesignPackageCss);
  els.previewExportPackage.addEventListener('click', () => setUtilityPanel('package'));
  els.previewOpenVariables.addEventListener('click', () => setUtilityPanel('variables'));
  els.previewFavoriteToggle.addEventListener('click', () => {
    toggleFavoritePreset(state.selectedPreset.applicationId, state.selectedPreset.presetValue);
  });
  els.scanThemeSource.addEventListener('click', scanThemeSource);
  els.clearLocalScans.addEventListener('click', clearLocalScans);
  els.closeUtilityPanel.addEventListener('click', closeUtilityPanel);

  for (const button of els.panelButtons) {
    button.setAttribute('aria-controls', 'utilityDrawer');
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => {
      const panelName = button.dataset.panelTarget;
      setUtilityPanel(state.activePanel === panelName ? null : panelName);
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.activePanel) {
      closeUtilityPanel();
    }
  });
}

function initialPresetFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const applicationId = params.get('app');
  const presetValue = params.get('preset');
  if (!applicationId && !presetValue) {
    return null;
  }
  return (
    reference.presets.find(
      (preset) =>
        (!applicationId || preset.applicationId === applicationId) &&
        (!presetValue || preset.presetValue === presetValue)
    ) ?? null
  );
}

function init() {
  if (!reference || !reference.presets?.length) {
    document.body.innerHTML =
      '<main class="empty-state">No theme library data found. Run scripts/generate-theme-library.mjs.</main>';
    return;
  }

  const urlPreset = initialPresetFromUrl();
  state.selectedPreset = urlPreset ?? reference.presets[0];
  if (urlPreset) {
    state.applicationFilter = urlPreset.applicationId;
  }
  populateApplicationFilter();
  populateCategoryFilter();
  bindEvents();
  setUtilityPanel(null);
  renderSelectedPreset();
}

init();

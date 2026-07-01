import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDir, '..');
const collectionsDir = path.join(projectRoot, 'collections');

const args = process.argv.slice(2);

const designTokenAliases = {
  '--background': ['--bg-primary', '--bg', '--body-bg', '--page-bg', '--app-bg', '--canvas', '--surface-ground', '--color-background', '--color-bg'],
  '--foreground': ['--text-primary', '--text', '--text-color', '--body-color', '--fg', '--ink', '--color-text', '--color-foreground'],
  '--foreground-secondary': ['--text-secondary', '--text-muted', '--text-dim', '--muted-text', '--color-text-muted'],
  '--foreground-muted': ['--text-muted', '--text-tertiary', '--text-dim', '--color-text-subtle'],
  '--card': ['--bg-card', '--card-bg', '--panel', '--panel-bg', '--surface', '--surface-primary', '--surface-card', '--color-surface'],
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

function usage() {
  console.log(`Usage:
node scripts/import-css-theme-library.mjs --app-id <id> --app-name <name> --input <file-or-url> [--input <file-or-url> ...]

Examples:
node scripts/import-css-theme-library.mjs --app-id my-app --app-name "My App" --input ./theme.css
node scripts/import-css-theme-library.mjs --app-id site --app-name "Site" --input https://example.com/styles.css`);
}

function readOption(name) {
  const index = args.indexOf(name);
  if (index === -1) return null;
  return args[index + 1] ?? null;
}

function readRepeatedOption(name) {
  const values = [];
  for (let index = 0; index < args.length; index += 1) {
    if (args[index] === name && args[index + 1]) {
      values.push(args[index + 1]);
      index += 1;
    }
  }
  return values;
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
    const composedRaw = { ...baseVariables, ...block.variables };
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
  if (variable.startsWith('--background') || variable.startsWith('--bg-') || variable.endsWith('-bg')) return 'Background';
  if (variable.startsWith('--foreground') || variable.startsWith('--text') || variable === '--ink') return 'Text';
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
  const background = variables['--background'] ?? variables['--bg-primary'] ?? '';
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

async function readInput(input) {
  if (/^https?:\/\//.test(input)) {
    const response = await fetch(input);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${input}: ${response.status} ${response.statusText}`);
    }
    const text = await response.text();
    return {
      sourceLabel: input,
      css: input.toLowerCase().endsWith('.html') || response.headers.get('content-type')?.includes('text/html')
        ? inlineCssFromHtml(text)
        : text,
    };
  }

  const filePath = path.resolve(process.cwd(), input);
  const text = fs.readFileSync(filePath, 'utf8');
  return {
    sourceLabel: path.relative(projectRoot, filePath),
    css: /\.(html|htm)$/i.test(filePath) ? inlineCssFromHtml(text) : text,
  };
}

function inlineCssFromHtml(html) {
  return [...String(html).matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)]
    .map((match) => match[1].trim())
    .filter(Boolean)
    .join('\n\n');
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
    Object.entries(cssProperties).filter(([property, value]) => value && property !== 'transition')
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

  return {
    schemaVersion: 'recipe-scan.v1',
    generatedAt: new Date().toISOString(),
    profile: inferComponentProfile(recipes, layoutRecipes),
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

async function main() {
  const appId = slugify(readOption('--app-id') ?? '');
  const appName = readOption('--app-name');
  const inputs = readRepeatedOption('--input');

  if (!appId || !appName || !inputs.length) {
    usage();
    process.exitCode = 1;
    return;
  }

  const presets = [];
  const rows = [];
  const sourceLabels = [];
  const inputSources = [];

  for (const input of inputs) {
    const { sourceLabel, css } = await readInput(input);
    sourceLabels.push(sourceLabel);
    inputSources.push({ sourceLabel, css });
    const blocks = composeThemeBlocks(extractRuleBlocks(css));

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
        sourceFile: sourceLabel,
        sourceSelector: block.selector,
        variableCount: variableEntries.length,
        variables: block.variables,
        rawVariableCount: Object.keys(block.rawVariables ?? block.variables).length,
        normalizedAliases: block.normalizedAliases ?? {},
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
          sourceFile: sourceLabel,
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
  const recipeModel = buildRecipeModel(inputSources);

  for (const preset of presets) {
    preset.componentProfile = recipeModel.profile;
    preset.componentRecipes = recipeModel.recipes;
    preset.layoutRecipes = recipeModel.layoutRecipes;
  }

  const collection = {
    schemaVersion: 1,
    application: {
      id: appId,
      name: appName,
      kind: 'css-source',
      sourceLabel: sourceLabels.join(', '),
      description: `CSS variable themes imported from ${sourceLabels.join(', ')}.`,
      analyzedAt: new Date().toISOString(),
      origin: inputs.some((input) => /^https?:\/\//.test(input)) ? 'url-import' : 'local-import',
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

  const outputDir = path.join(collectionsDir, appId);
  fs.mkdirSync(outputDir, { recursive: true });
  const outputPath = path.join(outputDir, 'theme-library.json');
  fs.writeFileSync(outputPath, JSON.stringify(collection, null, 2));

  console.log(
    JSON.stringify(
      {
        outputPath: path.relative(projectRoot, outputPath),
        presets: collection.metadata.presetCount,
        rows: collection.metadata.rowCount,
        variables: collection.metadata.uniqueVariableCount,
      },
      null,
      2
    )
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});

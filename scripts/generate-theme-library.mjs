import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDir, '..');
const collectionsDir = path.join(projectRoot, 'collections');
const docsDir = path.join(projectRoot, 'docs');
const dataDir = path.join(projectRoot, 'data');

const dataPath = path.join(dataDir, 'theme-reference.js');
const markdownPath = path.join(docsDir, 'theme-library-reference.md');
const csvPath = path.join(docsDir, 'theme-library-reference.csv');
const legacyMarkdownPath = path.join(docsDir, 'appearance-css-variables-reference.md');
const legacyCsvPath = path.join(docsDir, 'appearance-css-variables-reference.csv');

fs.mkdirSync(docsDir, { recursive: true });
fs.mkdirSync(dataDir, { recursive: true });

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function categoryForVariable(variable) {
  if (variable.startsWith('--background')) return 'Background';
  if (variable.startsWith('--foreground')) return 'Text';
  if (variable.startsWith('--card') || variable.startsWith('--popover')) return 'Surface';
  if (variable.startsWith('--primary') || variable.startsWith('--brand')) return 'Brand';
  if (
    variable.startsWith('--secondary') ||
    variable.startsWith('--muted') ||
    variable.startsWith('--accent')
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
  if (variable.startsWith('--shadow')) return 'Shadow';
  if (variable.startsWith('--font')) return 'Font';
  if (variable === '--destructive') return 'Destructive';
  return 'Other';
}

function markdownEscape(value) {
  return String(value ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
}

function csvEscape(value) {
  return `"${String(value ?? '').replace(/"/g, '""')}"`;
}

function getCollectionFiles() {
  if (!fs.existsSync(collectionsDir)) {
    return [];
  }

  return fs
    .readdirSync(collectionsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(collectionsDir, entry.name, 'theme-library.json'))
    .filter((filePath) => fs.existsSync(filePath))
    .sort();
}

function normalizeCollection(collection, filePath) {
  const app = collection.application;
  if (!app?.id || !app?.name) {
    throw new Error(`${filePath} must define application.id and application.name`);
  }

  const componentProfile = collection.componentProfile ?? app.componentProfile ?? null;
  const componentRecipes = collection.componentRecipes ?? [];
  const layoutRecipes = collection.layoutRecipes ?? [];

  const presets = (collection.presets ?? []).map((preset) => ({
    ...preset,
    applicationId: app.id,
    applicationName: app.name,
    componentProfile: preset.componentProfile ?? componentProfile,
    componentRecipes: preset.componentRecipes ?? componentRecipes,
    layoutRecipes: preset.layoutRecipes ?? layoutRecipes,
  }));

  const rows = (collection.rows ?? []).map((row) => ({
    ...row,
    applicationId: app.id,
    applicationName: app.name,
  }));

  const variablesByName = new Map();
  for (const variable of collection.variables ?? []) {
    variablesByName.set(variable.variable, {
      ...variable,
      category: variable.category ?? categoryForVariable(variable.variable),
    });
  }
  for (const row of rows) {
    if (!variablesByName.has(row.variable)) {
      variablesByName.set(row.variable, {
        variable: row.variable,
        category: row.category ?? categoryForVariable(row.variable),
        presetCount: 0,
      });
    }
  }

  const variables = [...variablesByName.values()]
    .map((variable) => ({
      ...variable,
      presetCount: rows.filter((row) => row.variable === variable.variable).length,
    }))
    .sort((a, b) => a.variable.localeCompare(b.variable));

  const categories = [...new Set(rows.map((row) => row.category ?? categoryForVariable(row.variable)))]
    .filter(Boolean)
    .sort();

  const metadata = {
    presetCount: presets.length,
    darkPresetCount: presets.filter((preset) => preset.type === 'Dark').length,
    lightPresetCount: presets.filter((preset) => preset.type === 'Light').length,
    uniqueVariableCount: variables.length,
    rowCount: rows.length,
    recipeCount: componentRecipes.length,
    layoutRecipeCount: layoutRecipes.length,
  };

  return {
    schemaVersion: collection.schemaVersion ?? 1,
    application: {
      ...app,
      componentProfile,
    },
    componentProfile,
    componentRecipes,
    layoutRecipes,
    metadata,
    categories,
    variables,
    presets,
    rows,
  };
}

const applications = getCollectionFiles().map((filePath) => normalizeCollection(readJson(filePath), filePath));

if (!applications.length) {
  throw new Error('No theme collections found in collections/*/theme-library.json');
}

const presets = applications.flatMap((collection) => collection.presets);
const rows = applications.flatMap((collection) => collection.rows);
const categories = [...new Set(applications.flatMap((collection) => collection.categories))].sort();
const variables = [...new Set(rows.map((row) => row.variable))]
  .sort()
  .map((variable) => ({
    variable,
    category: categoryForVariable(variable),
    presetCount: rows.filter((row) => row.variable === variable).length,
    applicationCount: new Set(rows.filter((row) => row.variable === variable).map((row) => row.applicationId))
      .size,
  }));

const metadata = {
  source: 'Theme Selector Library',
  applicationCount: applications.length,
  presetCount: presets.length,
  darkPresetCount: presets.filter((preset) => preset.type === 'Dark').length,
  lightPresetCount: presets.filter((preset) => preset.type === 'Light').length,
  uniqueVariableCount: variables.length,
  rowCount: rows.length,
};

const library = {
  schemaVersion: 2,
  metadata,
  applications: applications.map((collection) => ({
    ...collection.application,
    metadata: collection.metadata,
  })),
  collections: applications,
  presets,
  variables,
  categories,
  rows,
};

let markdown = '';
markdown += '# Theme Selector Library Reference\n\n';
markdown +=
  'Autonomous theme preset library generated from `collections/*/theme-library.json`. Each collection is grouped by analyzed application or site.\n\n';

markdown += '## Coverage\n\n';
markdown += '| Item | Count |\n|---|---:|\n';
markdown += `| Applications | ${metadata.applicationCount} |\n`;
markdown += `| Presets | ${metadata.presetCount} |\n`;
markdown += `| Dark presets | ${metadata.darkPresetCount} |\n`;
markdown += `| Light presets | ${metadata.lightPresetCount} |\n`;
markdown += `| Unique CSS variables | ${metadata.uniqueVariableCount} |\n`;
markdown += `| Preset-variable rows | ${metadata.rowCount} |\n\n`;

markdown += '## Applications\n\n';
markdown += '| Application | ID | Kind | Source | Profile | Presets | Variables | Recipes | Rows |\n';
markdown += '|---|---|---|---|---|---:|---:|---:|---:|\n';
for (const collection of applications) {
  markdown += `| ${markdownEscape(collection.application.name)} | \`${collection.application.id}\` | ${markdownEscape(collection.application.kind ?? '')} | ${markdownEscape(collection.application.sourceLabel ?? '')} | ${markdownEscape(collection.componentProfile?.profileId ?? '')} | ${collection.metadata.presetCount} | ${collection.metadata.uniqueVariableCount} | ${collection.metadata.recipeCount ?? 0} | ${collection.metadata.rowCount} |\n`;
}

markdown += '\n## Preset Index\n\n';
markdown +=
  '| Application | Type | Preset value | Label | Source selector | Source file | Variables |\n';
markdown += '|---|---|---|---|---|---|---:|\n';
for (const preset of presets) {
  markdown += `| ${markdownEscape(preset.applicationName)} | ${preset.type} | \`${preset.presetValue}\` | ${markdownEscape(preset.label)} | \`${preset.sourceSelector ?? ''}\` | \`${preset.sourceFile ?? ''}\` | ${preset.variableCount} |\n`;
}

markdown += '\n## CSS Variable Inventory\n\n';
markdown += '| Variable | Category | Presets defining it | Applications |\n';
markdown += '|---|---|---:|---:|\n';
for (const variable of variables) {
  markdown += `| \`${variable.variable}\` | ${variable.category} | ${variable.presetCount} | ${variable.applicationCount} |\n`;
}

markdown += '\n## Preset Variables\n\n';
markdown += '| Application | Preset value | Label | Type | Category | CSS variable | Value | Source selector |\n';
markdown += '|---|---|---|---|---|---|---|---|\n';
for (const row of rows) {
  markdown += `| ${markdownEscape(row.applicationName)} | \`${row.presetValue}\` | ${markdownEscape(row.label)} | ${row.type} | ${row.category} | \`${row.variable}\` | \`${markdownEscape(row.cssValue)}\` | \`${row.sourceSelector ?? ''}\` |\n`;
}

let csv =
  'application_id,application_name,type,preset_value,label,test_id,icon_color,category,css_variable,css_value,source_selector,source_file\n';
for (const row of rows) {
  csv +=
    [
      row.applicationId,
      row.applicationName,
      row.type,
      row.presetValue,
      row.label,
      row.testId,
      row.iconColor,
      row.category,
      row.variable,
      row.cssValue,
      row.sourceSelector,
      row.sourceFile,
    ]
      .map(csvEscape)
      .join(',') + '\n';
}

fs.writeFileSync(dataPath, `window.THEME_LIBRARY = ${JSON.stringify(library)};\nwindow.THEME_REFERENCE = window.THEME_LIBRARY;\n`);
fs.writeFileSync(markdownPath, markdown);
fs.writeFileSync(csvPath, csv);
fs.writeFileSync(legacyMarkdownPath, markdown);
fs.writeFileSync(legacyCsvPath, csv);

console.log(
  JSON.stringify(
    {
      dataPath: path.relative(projectRoot, dataPath),
      markdownPath: path.relative(projectRoot, markdownPath),
      csvPath: path.relative(projectRoot, csvPath),
      applications: metadata.applicationCount,
      presets: metadata.presetCount,
      rows: metadata.rowCount,
      uniqueVariables: metadata.uniqueVariableCount,
    },
    null,
    2
  )
);

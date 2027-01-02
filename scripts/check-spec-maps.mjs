#!/usr/bin/env node
/**
 * Skill-map drift gate for viraui-skills (T089).
 *
 * Compares skill id maps against the generated `index.yaml` from an installed
 * or locally built `@viraui/react` / `@viraui/charts` package so drift fails
 * here even when this repo is cloned alone.
 *
 * Usage:
 *   node scripts/check-spec-maps.mjs
 *   node scripts/check-spec-maps.mjs --react-index <path/to/index.yaml> [--charts-index <path>]
 */
import { access, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const pathExists = async (path) => {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
};

const parseArgs = (argv) => {
  const options = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--react-index') options.reactIndex = argv[++i];
    else if (arg === '--charts-index') options.chartsIndex = argv[++i];
    else if (arg === '--help' || arg === '-h') options.help = true;
    else throw new Error(`Unknown argument: ${arg}`);
  }
  return options;
};

/** Parse the compact generated index.yaml entry list without external deps. */
const parseIndexEntries = (yaml) => {
  const entries = [];
  let current;
  let inExports = false;
  for (const rawLine of yaml.split(/\r?\n/)) {
    const indent = rawLine.match(/^ */)[0].length;
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    if (indent === 2 && line.startsWith('- id:')) {
      current = {
        id: line
          .slice('- id:'.length)
          .trim()
          .replace(/^['"]|['"]$/g, ''),
        exports: [],
        doc: undefined,
      };
      entries.push(current);
      inExports = false;
      continue;
    }
    if (!current) continue;
    if (indent === 4 && line === 'exports:') {
      inExports = true;
      continue;
    }
    if (indent === 6 && inExports && line.startsWith('- ')) {
      current.exports.push(
        line
          .slice(2)
          .trim()
          .replace(/^['"]|['"]$/g, ''),
      );
      continue;
    }
    if (indent <= 4) inExports = false;
    if (indent === 4 && line.startsWith('doc:')) {
      current.doc = line
        .slice('doc:'.length)
        .trim()
        .replace(/^['"]|['"]$/g, '');
    }
  }
  return entries;
};

const parsePipeCells = (line) => {
  const trimmed = line.trim();
  if (!trimmed.startsWith('|')) return undefined;
  return trimmed
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
};

const isSeparatorRow = (cells) =>
  cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell.replace(/\s+/g, '')));

const normalizeHeader = (cell) => cell.replace(/`/g, '').replace(/\s+/g, ' ').trim().toLowerCase();

const extractCodeTokens = (cell) => [...cell.matchAll(/`([^`]+)`/g)].map((match) => match[1].trim()).filter(Boolean);

const extractLeadingId = (cell) => {
  const trimmed = cell.trim();
  const code = /^`([^`]+)`/.exec(trimmed)?.[1]?.trim();
  if (code) return code;
  return /^([a-z0-9][a-z0-9-]*)(?:\b|$)/.exec(trimmed)?.[1];
};

const parseSpecsIdTable = (markdown, sourceName) => {
  const ids = new Set();
  let activeColumn;
  for (const line of markdown.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (!trimmed.startsWith('|')) {
      activeColumn = undefined;
      continue;
    }
    const cells = parsePipeCells(trimmed);
    if (!cells || isSeparatorRow(cells)) continue;
    const headerIndex = cells.findIndex((cell) => normalizeHeader(cell) === 'specs id');
    if (headerIndex !== -1) {
      activeColumn = headerIndex;
      continue;
    }
    if (activeColumn === undefined) continue;
    const cell = cells[activeColumn];
    if (cell === undefined) continue;
    const id = extractLeadingId(cell);
    if (!id) throw new Error(`Cannot extract Specs id from ${sourceName}: ${trimmed}`);
    ids.add(id);
  }
  return ids;
};

const parseViraMap = (markdown) => {
  const surfaceKeys = new Set();
  const headingKeys = new Set();
  const folderIds = new Set();
  let activeColumn;
  for (const line of markdown.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const heading = /^(#{1,6})\s+(.+?)\s*$/.exec(trimmed);
    if (heading) {
      activeColumn = undefined;
      const text = heading[2].trim();
      const tokens = extractCodeTokens(text);
      if (tokens.length > 0) tokens.forEach((token) => surfaceKeys.add(token));
      else if (/^[a-z0-9][a-z0-9-]*$/.test(text)) folderIds.add(text);
      else headingKeys.add(text);
      continue;
    }
    if (!trimmed.startsWith('|')) {
      activeColumn = undefined;
      for (const match of trimmed.matchAll(/components\/([a-z0-9][a-z0-9-]*)\//g)) {
        folderIds.add(match[1]);
      }
      continue;
    }
    const cells = parsePipeCells(trimmed);
    if (!cells || isSeparatorRow(cells)) continue;
    const headerIndex = cells.findIndex((cell) =>
      ['vira', 'component', 'component id'].includes(normalizeHeader(cell)),
    );
    if (headerIndex !== -1) {
      activeColumn = headerIndex;
      continue;
    }
    if (activeColumn === undefined) continue;
    const cell = cells[activeColumn];
    if (cell === undefined) throw new Error(`Cannot read Vira surface key from vira-map.md: ${trimmed}`);
    extractCodeTokens(cell).forEach((token) => surfaceKeys.add(token));
  }
  for (const match of markdown.matchAll(/components\/([a-z0-9][a-z0-9-]*)\//g)) {
    folderIds.add(match[1]);
  }
  return { surfaceKeys, headingKeys, folderIds };
};

const resolveViraMapIds = (markdown, componentEntries) => {
  const { surfaceKeys, headingKeys, folderIds } = parseViraMap(markdown);
  const indexIds = new Set(componentEntries.map((entry) => entry.id));
  const exportToFolder = new Map();
  for (const entry of componentEntries) {
    for (const exportName of entry.exports ?? []) exportToFolder.set(exportName, entry.id);
  }
  const resolved = new Set(folderIds);
  for (const key of surfaceKeys) {
    if (indexIds.has(key)) resolved.add(key);
    else if (exportToFolder.has(key)) resolved.add(exportToFolder.get(key));
    else resolved.add(key);
  }
  for (const key of headingKeys) {
    if (indexIds.has(key)) resolved.add(key);
    else if (exportToFolder.has(key)) resolved.add(exportToFolder.get(key));
  }
  for (const match of markdown.matchAll(/`([^`]+)`/g)) {
    const token = match[1].trim();
    if (indexIds.has(token)) resolved.add(token);
    else if (exportToFolder.has(token)) resolved.add(exportToFolder.get(token));
  }
  return resolved;
};

const parseChartsDomains = (markdown) => {
  const ids = new Set();
  let activeColumn;
  let inDomainList = false;
  for (const line of markdown.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const heading = /^(#{1,6})\s+(.+?)\s*$/.exec(trimmed);
    if (heading) {
      activeColumn = undefined;
      inDomainList = /\bdomains?\b/i.test(heading[2]);
      continue;
    }
    const inlineDomains = /^domains?\s*:\s*(.+)$/i.exec(trimmed);
    if (inlineDomains) {
      extractCodeTokens(inlineDomains[1]).forEach((token) => {
        if (/^[a-z0-9][a-z0-9-]*$/.test(token)) ids.add(token);
      });
      continue;
    }
    if (inDomainList && /^(?:[-*]|\d+\.)\s+/.test(trimmed)) {
      const token = extractLeadingId(trimmed.replace(/^(?:[-*]|\d+\.)\s+/, ''));
      if (token && /^[a-z0-9][a-z0-9-]*$/.test(token)) ids.add(token);
      continue;
    }
    if (!trimmed.startsWith('|')) {
      activeColumn = undefined;
      continue;
    }
    const cells = parsePipeCells(trimmed);
    if (!cells || isSeparatorRow(cells)) continue;
    const headerIndex = cells.findIndex((cell) =>
      /^(?:domain|domains|domain id|domain ids|specs id)$/i.test(normalizeHeader(cell)),
    );
    if (headerIndex !== -1) {
      activeColumn = headerIndex;
      continue;
    }
    if (activeColumn === undefined) continue;
    const id = extractLeadingId(cells[activeColumn] ?? '');
    if (id && /^[a-z0-9][a-z0-9-]*$/.test(id)) ids.add(id);
  }
  return ids;
};

const compareIds = (mapName, indexIds, mapIds) => {
  const missing = [...indexIds].filter((id) => !mapIds.has(id)).sort();
  const extra = [...mapIds].filter((id) => !indexIds.has(id)).sort();
  if (missing.length === 0 && extra.length === 0) return undefined;
  const parts = [];
  if (missing.length > 0) parts.push(`missing from ${mapName}: ${missing.join(', ')}`);
  if (extra.length > 0) parts.push(`not in index: ${extra.join(', ')}`);
  return `${mapName}: ${parts.join('; ')}`;
};

const componentEntriesOf = (entries) =>
  entries.filter((entry) => typeof entry.doc === 'string' && /^components\/[^/]+\//.test(entry.doc));

const resolveIndexPath = async (explicit, envName, candidates) => {
  if (explicit) {
    const path = resolve(process.cwd(), explicit);
    if (!(await pathExists(path))) throw new Error(`Index not found: ${path}`);
    return path;
  }
  if (process.env[envName]) {
    const path = resolve(process.cwd(), process.env[envName]);
    if (!(await pathExists(path))) throw new Error(`Index not found: ${path}`);
    return path;
  }
  for (const candidate of candidates) {
    if (await pathExists(candidate)) return candidate;
  }
  return undefined;
};

const checkReact = async (indexPath, errors, checked) => {
  const entries = parseIndexEntries(await readFile(indexPath, 'utf8'));
  const components = componentEntriesOf(entries);
  const indexIds = new Set(components.map((entry) => entry.id));
  const matrixPath = resolve(repoRoot, 'skills/viraui-design/component-matrix.md');
  const matrixIds = parseSpecsIdTable(await readFile(matrixPath, 'utf8'), 'component-matrix.md');
  const matrixError = compareIds('component-matrix.md', indexIds, matrixIds);
  if (matrixError) errors.push(matrixError);
  else checked.push('component-matrix.md');

  const viraMapPath = resolve(repoRoot, 'skills/viraui-a11y/vira-map.md');
  const viraMapIds = resolveViraMapIds(await readFile(viraMapPath, 'utf8'), components);
  const viraMapError = compareIds('vira-map.md', indexIds, viraMapIds);
  if (viraMapError) errors.push(viraMapError);
  else checked.push('vira-map.md');
};

const checkCharts = async (indexPath, errors, checked) => {
  const chartsRouterPath = resolve(repoRoot, 'skills/viraui-design/charts.md');
  const markdown = await readFile(chartsRouterPath, 'utf8');
  const routerIds = parseChartsDomains(markdown);
  if (routerIds.size === 0) {
    console.log('skill-map: skipped charts.md (no chart domains listed)');
    return;
  }
  const entries = componentEntriesOf(parseIndexEntries(await readFile(indexPath, 'utf8')));
  const indexIds = new Set(entries.map((entry) => entry.id));
  const error = compareIds('charts.md', indexIds, routerIds);
  if (error) errors.push(error);
  else checked.push('charts.md');
};

const main = async () => {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    console.log('Usage: node scripts/check-spec-maps.mjs [--react-index <path>] [--charts-index <path>]');
    return;
  }
  const reactCandidates = [
    resolve(repoRoot, 'node_modules/@viraui/react/dist/specs/index.yaml'),
    // Submodule checkout: vira-ui/packages/viraui-skills → sibling packages/react
    resolve(repoRoot, '../react/dist/specs/index.yaml'),
    // Standalone clone beside the monorepo
    resolve(repoRoot, '../vira-ui/packages/react/dist/specs/index.yaml'),
  ];
  const chartsCandidates = [
    resolve(repoRoot, 'node_modules/@viraui/charts/dist/specs/index.yaml'),
    resolve(repoRoot, '../charts/dist/specs/index.yaml'),
    resolve(repoRoot, '../vira-ui/packages/charts/dist/specs/index.yaml'),
  ];
  const reactIndex = await resolveIndexPath(options.reactIndex, 'VIRAUI_REACT_INDEX', reactCandidates);
  const chartsIndex = await resolveIndexPath(options.chartsIndex, 'VIRAUI_CHARTS_INDEX', chartsCandidates);

  const errors = [];
  const checked = [];
  if (reactIndex) {
    await checkReact(reactIndex, errors, checked);
  } else {
    console.log('skill-map: skipped @viraui/react (index.yaml not found)');
  }
  if (chartsIndex) {
    await checkCharts(chartsIndex, errors, checked);
  } else {
    console.log('skill-map: skipped @viraui/charts (index.yaml not found)');
  }

  if (errors.length > 0) {
    throw new Error(`Skill-map drift:\n${errors.map((line) => `- ${line}`).join('\n')}`);
  }
  if (checked.length > 0) {
    console.log(`skill-map: maps match index.yaml (${checked.join(', ')})`);
  }
};

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});

import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { sortRegistryInstallFiles } from '../src/lib/registry/registry-format.mjs';
import { coerceRegistryPath } from '../src/lib/registry/registry-paths.mjs';

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---/;

export function titleFromSlug(name) {
  return name
    .split('-')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ');
}

export function libraryComponentPaths(name) {
  return {
    folderEntry: `src/components/library/${name}/index.tsx`,
    folderDir: `src/components/library/${name}`,
    exampleDemo: `src/components/library/${name}/examples/demo.tsx`,
    docs: `content/docs/components/${name}.mdx`,
    meta: 'content/docs/components/meta.json',
  };
}

export function parseFrontmatter(source) {
  const match = FRONTMATTER.exec(source);
  if (!match) return {};
  const fields = {};
  for (const line of match[1].split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colon = trimmed.indexOf(':');
    if (colon === -1) continue;
    const key = trimmed.slice(0, colon).trim();
    let value = trimmed.slice(colon + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    fields[key] = value;
  }
  return fields;
}

export async function listComponentMdxSlugs(root) {
  const dir = path.join(root, 'content/docs/components');
  const entries = await readdir(dir, { withFileTypes: true }).catch((error) => {
    if (error.code === 'ENOENT') return [];
    throw error;
  });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.mdx'))
    .map((entry) => entry.name.replace(/\.mdx$/, ''));
}

export async function readComponentsMeta(root) {
  const metaPath = path.join(root, 'content/docs/components/meta.json');
  return JSON.parse(await readFile(metaPath, 'utf8'));
}

export async function listLibraryFolderSources(root, name) {
  const dir = path.join(root, libraryComponentPaths(name).folderDir);
  if (
    !(await stat(dir)
      .then((info) => info.isDirectory())
      .catch(() => false))
  )
    return [];
  const entries = await readdir(dir, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && /\.[cm]?tsx$/.test(entry.name))
    .map((entry) =>
      path.join('src/components/library', name, entry.name).split(path.sep).join('/'),
    );
}

export function collectDocsSyncIssues({
  registry,
  meta,
  mdxSlugs,
  docsWithoutRegistry = new Set(),
  rootIssues = [],
}) {
  const errors = [...rootIssues];
  const registryNames = new Set(registry.items.map((item) => item.name));
  const metaPages = new Set(meta.pages ?? []);
  const mdxSet = new Set(mdxSlugs);

  for (const slug of mdxSet) {
    if (slug === 'index') continue;
    if (docsWithoutRegistry.has(slug)) continue;
    if (!registryNames.has(slug)) {
      errors.push(
        `Docs page "${slug}" has no registry item (set "registry: false" in frontmatter for recipe-only pages).`,
      );
    }
    if (!metaPages.has(slug)) {
      errors.push(`Docs page "${slug}" is missing from content/docs/components/meta.json.`);
    }
  }

  for (const name of registryNames) {
    const docPath = `content/docs/components/${name}.mdx`;
    if (mdxSet.has(name) && !metaPages.has(name)) {
      errors.push(`Registry item "${name}" is documented but missing from meta.json.`);
    }
    if (metaPages.has(name) && !mdxSet.has(name) && name !== 'index') {
      errors.push(`meta.json references "${name}" but ${docPath} does not exist.`);
    }
  }

  for (const page of metaPages) {
    if (page === 'index') continue;
    if (!mdxSet.has(page)) {
      errors.push(`meta.json references "${page}" without a matching MDX file.`);
    }
  }

  return errors;
}

export function buildMetaPages(meta, registry, mdxSlugs) {
  const mdxSet = new Set(mdxSlugs);
  const documented = new Set(
    registry.items.map((item) => item.name).filter((name) => name !== 'index' && mdxSet.has(name)),
  );
  const next = [];
  const seen = new Set();

  for (const page of meta.pages ?? []) {
    if (seen.has(page)) continue;
    if (page === 'index' || mdxSet.has(page)) {
      next.push(page);
      seen.add(page);
    }
  }

  for (const page of [...documented].sort()) {
    if (!seen.has(page)) {
      next.push(page);
      seen.add(page);
    }
  }

  const hasIndex = seen.has('index');
  const sorted = next.filter((page) => page !== 'index').sort((a, b) => a.localeCompare(b));
  return hasIndex ? ['index', ...sorted] : sorted;
}

export function mergeRegistryFolderFiles(item, folderSources) {
  const paths = new Set((item.files ?? []).map(coerceRegistryPath));
  let changed = false;

  for (const sourcePath of folderSources) {
    if (paths.has(sourcePath)) continue;
    paths.add(sourcePath);
    changed = true;
  }

  if (!changed) return null;
  return sortRegistryInstallFiles(item, [...paths]);
}

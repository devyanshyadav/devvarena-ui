import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildMetaPages,
  listComponentMdxSlugs,
  listLibraryFolderSources,
  mergeRegistryFolderFiles,
  readComponentsMeta,
} from './project-docs.mjs';
import { compactRegistryItem, syncRegistryDependencies } from './registry-imports.mjs';
import { projectRoot, validateRegistry } from './registry-validate.mjs';

const formatJson = (value) => `${JSON.stringify(value, null, 2)}\n`;

export async function syncMeta({ root = projectRoot, dryRun = false } = {}) {
  const registry = JSON.parse(await readFile(path.join(root, 'registry.json'), 'utf8'));
  const meta = await readComponentsMeta(root);
  const mdxSlugs = await listComponentMdxSlugs(root);
  const nextPages = buildMetaPages(meta, registry, mdxSlugs);
  const changed = JSON.stringify(meta.pages) !== JSON.stringify(nextPages);
  if (!changed) return { changed: false, pages: nextPages };
  meta.pages = nextPages;
  if (!dryRun) {
    await writeFile(path.join(root, 'content/docs/components/meta.json'), formatJson(meta));
  }
  return { changed: true, pages: nextPages, dryRun };
}

export async function syncRegistryFiles({
  root = projectRoot,
  dryRun = false,
  withDeps = false,
} = {}) {
  const registryPath = path.join(root, 'registry.json');
  const raw = await readFile(registryPath, 'utf8').catch((error) => {
    if (error.code === 'ENOENT') throw new Error('Missing registry.json.');
    throw error;
  });
  if (!raw.trim()) {
    throw new Error(
      'registry.json is empty. Restore it from git (`git checkout HEAD -- registry.json`) then run `bun run registry:sync`.',
    );
  }
  const registry = JSON.parse(raw);
  if (!Array.isArray(registry.items) || registry.items.length === 0) {
    throw new Error(
      'registry.json has no items. registry:sync only adds co-located source files to existing items—it does not rebuild the full catalog from disk.',
    );
  }

  const updates = [];

  for (const item of registry.items) {
    const folderSources = await listLibraryFolderSources(root, item.name);
    if (!folderSources.length) continue;
    const nextFiles = mergeRegistryFolderFiles(item, folderSources);
    if (!nextFiles) continue;
    item.files = nextFiles;
    updates.push(item.name);
  }

  if (withDeps) {
    const packageJson = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
    const depUpdates = await syncRegistryDependencies({ root, registry, packageJson });
    for (const name of depUpdates) {
      if (!updates.includes(name)) updates.push(name);
    }
  }

  let compacted = false;
  for (const item of registry.items) {
    const before = JSON.stringify(item);
    compactRegistryItem(item);
    if (JSON.stringify(item) !== before) compacted = true;
  }
  if (compacted && !updates.includes('__compact__')) updates.push('__compact__');

  if (!updates.length) return { changed: false, items: [] };
  if (!dryRun) await writeFile(registryPath, formatJson(registry));
  return { changed: true, items: updates, dryRun };
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('--help') || args.includes('-h')) {
    console.log(`Usage:
  bun run meta:sync [--dry-run] [--check]
  bun run registry:sync [--dry-run]

  meta:sync      Append missing component docs to meta.json (keeps existing order).
  registry:sync  Sync co-located source files per item (not a full rebuild).
  --deps         Prune foreign bundles, append imported registry hooks to files[], and compact items.
  --check        With meta:sync, fail when meta.json would change (CI-friendly).
`);
    return;
  }

  const dryRun = args.includes('--dry-run');
  const check = args.includes('--check');
  const registryFiles = args.includes('--registry-files');
  const withDeps = args.includes('--deps');

  if (registryFiles) {
    const result = await syncRegistryFiles({ dryRun, withDeps });
    if (!result.changed) {
      console.log('Registry file lists are up to date.');
      return;
    }
    console.log(
      `${dryRun ? 'Would update' : 'Updated'} registry files for ${result.items.join(', ')}.`,
    );
    if (!dryRun) await validateRegistry();
    return;
  }

  const result = await syncMeta({ dryRun });
  if (!result.changed) {
    console.log('meta.json is up to date.');
    return;
  }
  if (check) {
    console.error('meta.json is out of sync. Run `bun run meta:sync` to fix.');
    process.exitCode = 1;
    return;
  }
  console.log(
    `${dryRun ? 'Would update' : 'Updated'} meta.json pages:\n${result.pages.map((page) => `  ${page}`).join('\n')}`,
  );
  if (!dryRun) await validateRegistry();
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

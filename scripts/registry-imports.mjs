import { fileURLToPath } from 'node:url';
import {
  compactRegistryItem as compactRegistryShape,
  inferNpmDependenciesForItem,
  sortRegistryInstallFiles,
} from '../src/lib/registry/registry-format.mjs';
import { analyzeItemImports } from '../src/lib/registry/registry-infer.mjs';
import { coerceRegistryPath } from '../src/lib/registry/registry-paths.mjs';

export const projectRoot = fileURLToPath(new URL('../', import.meta.url));

/** Other components belong in registryDependencies, not duplicated in files[]. */
export function pruneForeignLibraryFiles(item) {
  const files = (item.files ?? []).map(coerceRegistryPath);
  const next = files.filter((filePath) => {
    const match = filePath.match(/^src\/components\/library\/([^/]+)\/index\.tsx$/);
    if (!match) return true;
    return match[1] === item.name;
  });
  const changed = next.length !== files.length;
  if (changed) item.files = next;
  return changed;
}

/** Append catalogued src files referenced by @/ imports in this item. */
export async function mergeRegistryImportedFiles({ root = projectRoot, registry, packageJson }) {
  const updated = [];

  for (const item of registry.items) {
    const { importedRegisteredPaths } = await analyzeItemImports(root, item, {
      registry,
      packageJson,
    });
    const paths = new Set((item.files ?? []).map(coerceRegistryPath));
    let changed = false;

    for (const filePath of importedRegisteredPaths) {
      if (paths.has(filePath)) continue;
      paths.add(filePath);
      changed = true;
    }

    if (!changed) continue;
    item.files = sortRegistryInstallFiles(item, [...paths]);
    updated.push(item.name);
  }

  return updated;
}

async function syncRegistryNpmDependencies({ root, registry, packageJson }) {
  const updated = [];
  for (const item of registry.items) {
    const next = await inferNpmDependenciesForItem(root, item, registry, packageJson);
    const prev = item.dependencies ?? [];
    if (JSON.stringify(prev) === JSON.stringify(next)) continue;
    if (next.length) item.dependencies = next;
    else delete item.dependencies;
    updated.push(item.name);
  }
  return updated;
}

export async function syncRegistryDependencies({ root = projectRoot, registry, packageJson }) {
  const updated = [];
  for (const item of registry.items) {
    const pruned = pruneForeignLibraryFiles(item);
    if (pruned) updated.push(item.name);
  }
  const merged = await mergeRegistryImportedFiles({ root, registry, packageJson });
  for (const name of merged) {
    if (!updated.includes(name)) updated.push(name);
  }
  const npm = await syncRegistryNpmDependencies({ root, registry, packageJson });
  for (const name of npm) {
    if (!updated.includes(name)) updated.push(name);
  }
  return updated;
}

export function compactRegistryItem(item) {
  if (item.files?.some((file) => typeof file !== 'string')) {
    throw new Error(`${item.name}: registry files must be path strings.`);
  }
  delete item.registryDependencies;
  const next = compactRegistryShape(item);
  for (const key of Object.keys(item)) {
    if (!(key in next)) delete item[key];
  }
  Object.assign(item, next);
}

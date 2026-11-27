import { analyzeItemImports, normalizeNpmDependencyList } from './registry-infer.mjs';
import { coerceRegistryPath } from './registry-paths.mjs';

export function titleFromSlug(name) {
  return name
    .split('-')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ');
}

function inferRegistryFileType(relativePath) {
  if (relativePath.startsWith('src/hooks/')) return 'registry:hook';
  if (relativePath.startsWith('src/lib/')) return 'registry:lib';
  return 'registry:ui';
}

const REGISTRY_COMPONENT_FOLDER = 'devvarena-ui';

export function inferRegistryFileTarget(relativePath) {
  if (relativePath.startsWith('src/components/library/')) {
    const sub = relativePath.slice('src/components/library/'.length);
    const flattened = sub.replace(/\/index(\.(?:tsx?|jsx?))$/, '$1');
    return `@components/${REGISTRY_COMPONENT_FOLDER}/${flattened}`;
  }
  if (relativePath.startsWith('src/hooks/')) {
    return `@hooks/${relativePath.slice('src/hooks/'.length)}`;
  }
  if (relativePath.startsWith('src/lib/')) {
    return `@lib/${relativePath.slice('src/lib/'.length)}`;
  }
  return `@components/${REGISTRY_COMPONENT_FOLDER}/${relativePath}`;
}

export function expandRegistryFile(relativePath) {
  return {
    path: relativePath,
    type: inferRegistryFileType(relativePath),
    target: inferRegistryFileTarget(relativePath),
  };
}

/** Install / manual docs order: this item's entry first, then its other sources, then bundled deps. */
export function sortRegistryInstallFiles(item, filePaths) {
  const paths = [...new Set((filePaths ?? []).map(coerceRegistryPath))];
  const primaryComponent = `src/components/library/${item.name}/index.tsx`;
  const primaryHook = `src/hooks/${item.name}.ts`;
  const primaryLib = `src/lib/${item.name}.ts`;
  const rank = (filePath) => {
    if (filePath === primaryComponent || filePath === primaryHook || filePath === primaryLib) {
      return [0, filePath];
    }
    if (filePath.startsWith(`src/components/library/${item.name}/`)) return [1, filePath];
    if (filePath.startsWith(`src/hooks/`) && item.name.startsWith('use-')) return [1, filePath];
    if (filePath.startsWith(`src/lib/`) && item.type === 'registry:lib') return [1, filePath];
    return [2, filePath];
  };
  return paths.sort((a, b) => {
    const [ra, pa] = rank(a);
    const [rb, pb] = rank(b);
    return ra - rb || pa.localeCompare(pb);
  });
}

export function defaultItemType(item) {
  if (item.type) return item.type;
  const files = (item.files ?? []).map(coerceRegistryPath);
  if (files.length && files.every((file) => file.startsWith('src/hooks/'))) {
    return 'registry:hook';
  }
  if (files.length && files.every((file) => file.startsWith('src/lib/'))) {
    return 'registry:lib';
  }
  return 'registry:ui';
}

export function compactRegistryItem(item) {
  const files = sortRegistryInstallFiles(item, item.files ?? []);
  const external = [...new Set(item.external ?? [])].filter(
    (entry) => typeof entry === 'string' && entry.startsWith('http'),
  );
  const dependencies = normalizeNpmDependencyList([
    ...new Set((item.dependencies ?? []).filter((entry) => typeof entry === 'string')),
  ]);
  return {
    name: item.name,
    ...(item.description ? { description: item.description } : {}),
    ...(defaultItemType(item) !== 'registry:ui' ? { type: defaultItemType(item) } : {}),
    files,
    ...(dependencies?.length ? { dependencies } : {}),
    ...(external.length ? { external: external.sort() } : {}),
  };
}

export async function inferNpmDependenciesForItem(root, item, registry, packageJson) {
  const { npmDeps } = await analyzeItemImports(root, item, { registry, packageJson });
  const normalized = normalizeNpmDependencyList([...npmDeps]);
  return normalized?.length ? normalized : [];
}

function mergeRegistryDependencyList(registryLibraryDeps, item) {
  const external = [...new Set(item.external ?? [])].filter((entry) => entry.startsWith('http'));
  return [...registryLibraryDeps, ...external].sort((a, b) => {
    const aUrl = a.startsWith('http');
    const bUrl = b.startsWith('http');
    if (aUrl !== bUrl) return aUrl ? 1 : -1;
    return a.localeCompare(b);
  });
}

export async function inferRegistryDependenciesForItem(root, item, registry, packageJson) {
  const { registryLibraryDeps } = await analyzeItemImports(root, item, { registry, packageJson });
  return mergeRegistryDependencyList([...registryLibraryDeps], item);
}

export async function expandRegistryItemForInstall(root, item, { registry, packageJson }) {
  const files = sortRegistryInstallFiles(item, item.files ?? []).map((file) =>
    expandRegistryFile(coerceRegistryPath(file)),
  );
  const [{ registryLibraryDeps }, storedDeps, inferredDeps] = await Promise.all([
    analyzeItemImports(root, item, { registry, packageJson }),
    Promise.resolve(
      item.dependencies?.length ? normalizeNpmDependencyList([...item.dependencies]) : undefined,
    ),
    inferNpmDependenciesForItem(root, item, registry, packageJson),
  ]);
  const npmDependencies = storedDeps?.length ? storedDeps : inferredDeps;
  const registryDependencies = mergeRegistryDependencyList([...registryLibraryDeps], item);
  return {
    name: item.name,
    type: defaultItemType(item),
    title: titleFromSlug(item.name),
    ...(item.description ? { description: item.description } : {}),
    ...(npmDependencies?.length ? { dependencies: npmDependencies } : {}),
    registryDependencies,
    files,
  };
}

export function expandRegistryForSchema(registry) {
  return {
    ...registry,
    items: (registry.items ?? []).map((item) => ({
      ...compactRegistryItem(item),
      type: defaultItemType(item),
      title: titleFromSlug(item.name),
      files: (item.files ?? []).map((file) => expandRegistryFile(coerceRegistryPath(file))),
      registryDependencies: item.external ?? [],
    })),
  };
}

import 'server-only';

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import registryManifest from '../../../registry.json';
import { resolveRegistryDependencies } from './registry-dependencies.mjs';
import { expandRegistryItemForInstall, titleFromSlug } from './registry-format.mjs';

const DEFAULT_SITE_URL = 'https://ui.devvarena.com';

function resolveSiteUrl(value: string | undefined): URL {
  try {
    return new URL(value || DEFAULT_SITE_URL);
  } catch {
    return new URL(DEFAULT_SITE_URL);
  }
}

export const siteUrl = resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

type RegistryManifest = typeof registryManifest;

async function loadRegistry(): Promise<RegistryManifest> {
  const text = await readFile(path.join(process.cwd(), 'registry.json'), 'utf8');
  return JSON.parse(text) as RegistryManifest;
}

let packageJsonPromise: Promise<Record<string, unknown>> | null = null;
function getPackageJson() {
  packageJsonPromise ??= readFile(path.join(process.cwd(), 'package.json'), 'utf8').then((text) =>
    JSON.parse(text),
  );
  return packageJsonPromise;
}

export function getRegistryCatalog(origin = siteUrl.origin) {
  return {
    ...registryManifest,
    homepage: origin,
    items: registryManifest.items.map((item) => ({
      name: item.name,
      title: titleFromSlug(item.name),
      description: item.description,
      type: item.type,
    })),
  };
}

export async function getRegistryItem(name: string, origin = siteUrl.origin) {
  const registry = await loadRegistry();
  const item = registry.items.find((entry) => entry.name === name);
  if (!item) return null;

  const localNames = new Set(registry.items.map((entry) => entry.name));
  const expanded = await expandRegistryItemForInstall(process.cwd(), item, {
    registry,
    packageJson: await getPackageJson(),
  });

  const files = await Promise.all(
    expanded.files.map(async (file: { path: string; type: string; target: string }) => ({
      ...file,
      content: (await readFile(path.join(process.cwd(), file.path), 'utf8')).replaceAll(
        '@/components/library/',
        '@/components/devvarena-ui/',
      ),
    })),
  );

  return {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    ...expanded,
    registryDependencies: resolveRegistryDependencies(
      expanded.registryDependencies,
      localNames,
      origin,
    ),
    files,
  };
}

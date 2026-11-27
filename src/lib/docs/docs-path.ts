const REGISTRY_DOCS_SECTION = {
  'soft-icons': 'icons',
  'soft-illustrations': 'illustrations',
} as const satisfies Record<string, 'icons' | 'illustrations'>;

export const docsShowcaseRoots = new Set(['components', 'icons', 'illustrations']);

export function getRegistryDocsSlugs(name: string): string[] {
  const section = REGISTRY_DOCS_SECTION[name as keyof typeof REGISTRY_DOCS_SECTION] ?? 'components';
  return [section, name];
}

export function registryDocsHref(name: string): string {
  return `/docs/${getRegistryDocsSlugs(name).join('/')}`;
}

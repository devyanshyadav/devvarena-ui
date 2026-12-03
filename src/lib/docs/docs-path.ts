const REGISTRY_DOCS_SECTION = {
  'api-webhook-request-studio': 'blocks',
  'voice-notes-desk': 'blocks',
  'dv-icons': 'icons',
  'dv-illustrations': 'illustrations',
} as const satisfies Record<string, 'blocks' | 'icons' | 'illustrations'>;

export const docsShowcaseRoots = new Set(['components', 'blocks', 'icons', 'illustrations']);

export function getRegistryDocsSlugs(name: string): string[] {
  const section = REGISTRY_DOCS_SECTION[name as keyof typeof REGISTRY_DOCS_SECTION] ?? 'components';
  return [section, name];
}

export function registryDocsHref(name: string): string {
  return `/docs/${getRegistryDocsSlugs(name).join('/')}`;
}

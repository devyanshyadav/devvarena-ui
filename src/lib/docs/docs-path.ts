import registry from '../../../registry.json';

const blockNames = new Set(
  registry.items.filter((item) => item.type === 'registry:block').map((item) => item.name),
);

const assetSections = new Map([
  ['dv-icons', 'icons'],
  ['dv-illustrations', 'illustrations'],
]);

export const docsShowcaseRoots = new Set(['components', 'blocks', 'icons', 'illustrations']);

export function getRegistryDocsSlugs(name: string): string[] {
  const section = blockNames.has(name) ? 'blocks' : (assetSections.get(name) ?? 'components');
  return [section, name];
}

export function registryDocsHref(name: string): string {
  return `/docs/${getRegistryDocsSlugs(name).join('/')}`;
}

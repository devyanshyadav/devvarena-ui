import registry from '../../../registry.json';
import { source } from './source';

const blockNames = new Set(
  registry.items.filter((item) => item.type === 'registry:block').map((item) => item.name),
);

const assetSections = new Map([
  ['dv-icons', 'icons'],
  ['dv-illustrations', 'illustrations'],
]);

export const docsShowcaseRoots = new Set([
  'components',
  'blocks',
  'templates',
  'charts',
  'icons',
  'illustrations',
]);

export function getRegistryDocsSlugs(name: string): string[] {
  if (source.getPage(['templates', name])) return ['templates', name];
  if (blockNames.has(name)) return ['blocks', name];
  if (source.getPage(['charts', name])) return ['charts', name];
  const section = assetSections.get(name) ?? 'components';
  return [section, name];
}

export function registryDocsHref(name: string): string {
  return `/docs/${getRegistryDocsSlugs(name).join('/')}`;
}

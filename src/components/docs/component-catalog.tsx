import Link from 'next/link';
import { getComponentIcon } from '@/lib/docs/component-icons';
import { getRegistryDocsSlugs, registryDocsHref } from '@/lib/docs/docs-path';
import { source } from '@/lib/docs/source';
import { getRegistryCatalog } from '@/lib/registry/registry';

const bevelIconBox =
  'inline-flex size-12 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-gradient-to-b from-background to-muted/80 text-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.85),0_2px_4px_rgb(0_0_0/0.08)] dark:border-white/12 dark:from-white/[0.08] dark:to-white/[0.02] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_2px_4px_rgb(0_0_0/0.45)] [&_svg]:size-6';

type CatalogItem = ReturnType<typeof getRegistryCatalog>['items'][number];

type CatalogCard = {
  title: string;
  description?: string;
  href: string;
  iconName?: string;
};

function toRegistryCards(items: CatalogItem[]): CatalogCard[] {
  return items.map((item) => ({
    title: item.title,
    description: item.description,
    href: registryDocsHref(item.name),
    iconName: item.name,
  }));
}

function CatalogGrid({ items }: { items: CatalogCard[] }) {
  return (
    <div className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] gap-3">
      {items.map((item) => {
        const Icon = item.iconName ? getComponentIcon(item.iconName) : undefined;
        return (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
            className="not-prose flex min-w-0 items-start gap-3.5 rounded-xl border bg-fd-card p-4 text-fd-card-foreground shadow-sm transition-colors hover:bg-fd-accent/80"
          >
            {Icon && (
              <span className={bevelIconBox}>
                <Icon aria-hidden="true" />
              </span>
            )}
            <div className="min-w-0 flex-1 wrap-anywhere">
              <h3 className="mb-1 text-sm font-medium">{item.title}</h3>
              {item.description && (
                <p className="m-0 text-sm text-fd-muted-foreground">{item.description}</p>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function ComponentCatalog() {
  const components = getRegistryCatalog()
    .items.filter(
      (item) =>
        getRegistryDocsSlugs(item.name)[0] === 'components' &&
        item.type !== 'registry:hook' &&
        !item.name.startsWith('use-'),
    )
    .sort((a, b) => a.title.localeCompare(b.title));

  return <CatalogGrid items={toRegistryCards(components)} />;
}

function DocsCatalog({ section }: { section: 'blocks' | 'charts' | 'templates' }) {
  const pages = source
    .getPages()
    .filter((page) => page.slugs.length === 2 && page.slugs[0] === section)
    .map((page) => ({
      title: page.data.title,
      description: page.data.description,
      href: page.url,
    }))
    .sort((a, b) => a.title.localeCompare(b.title));

  if (pages.length > 0) return <CatalogGrid items={pages} />;
  return section === 'templates' ? <p>No templates available yet.</p> : null;
}

export function BlockCatalog() {
  return <DocsCatalog section="blocks" />;
}

export function TemplateCatalog() {
  return <DocsCatalog section="templates" />;
}

export function ChartCatalog() {
  return <DocsCatalog section="charts" />;
}

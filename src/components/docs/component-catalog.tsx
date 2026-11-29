import Link from 'next/link';
import { getComponentIcon } from '@/lib/docs/component-icons';
import { getRegistryDocsSlugs, registryDocsHref } from '@/lib/docs/docs-path';
import { getRegistryCatalog } from '@/lib/registry/registry';

const bevelIconBox =
  'inline-flex size-12 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-gradient-to-b from-background to-muted/80 text-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.85),0_2px_4px_rgb(0_0_0/0.08)] dark:border-white/12 dark:from-white/[0.08] dark:to-white/[0.02] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_2px_4px_rgb(0_0_0/0.45)] [&_svg]:size-6';

type CatalogItem = ReturnType<typeof getRegistryCatalog>['items'][number];

function CatalogGrid({ items }: { items: CatalogItem[] }) {
  return (
    <div className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] gap-3">
      {items.map((item) => {
        const Icon = getComponentIcon(item.name);
        return (
          <Link
            key={item.name}
            href={registryDocsHref(item.name)}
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

const byTitle = (a: CatalogItem, b: CatalogItem) => a.title.localeCompare(b.title);

export function ComponentCatalog() {
  const items = getRegistryCatalog().items;
  const components: CatalogItem[] = [];
  const hooks: CatalogItem[] = [];
  const assets: CatalogItem[] = [];

  for (const item of items) {
    if (getRegistryDocsSlugs(item.name)[0] !== 'components') {
      assets.push(item);
    } else if (item.type === 'registry:hook' || item.name.startsWith('use-')) {
      hooks.push(item);
    } else {
      components.push(item);
    }
  }

  components.sort(byTitle);
  hooks.sort(byTitle);
  assets.sort(byTitle);

  return (
    <div className="space-y-8">
      <CatalogGrid items={components} />

      {hooks.length > 0 && (
        <section>
          <h2 id="hooks">Hooks</h2>
          <CatalogGrid items={hooks} />
        </section>
      )}

      {assets.length > 0 && (
        <section>
          <h2 id="icons-and-illustrations">Icons &amp; Illustrations</h2>
          <CatalogGrid items={assets} />
        </section>
      )}
    </div>
  );
}

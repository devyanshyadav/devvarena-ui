import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getRegistryDocsSlugs, registryDocsHref } from '@/lib/docs/docs-path';
import { source } from '@/lib/docs/source';
import { getRegistryCatalog, getRegistryItem } from '@/lib/registry/registry';

export function generateStaticParams() {
  return getRegistryCatalog().items.map(({ name }) => ({ name }));
}

export async function generateMetadata({ params }: PageProps<'/source/[name]'>): Promise<Metadata> {
  const { name } = await params;
  const item = getRegistryCatalog().items.find((entry) => entry.name === name);
  if (!item) return { title: 'Source not found' };
  return {
    title: `${item.title ?? name} source`,
    robots: { index: false, follow: false },
  };
}

export default async function SourcePage({ params }: PageProps<'/source/[name]'>) {
  const { name } = await params;
  const item = await getRegistryItem(name);
  if (!item) notFound();

  const docsPage = source.getPage(getRegistryDocsSlugs(name));

  return (
    <main className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8">
      <Link
        href={docsPage ? registryDocsHref(name) : '/docs/components'}
        prefetch={false}
        className="text-sm underline underline-offset-4"
      >
        {docsPage ? 'Back to component docs' : 'Back to components'}
      </Link>
      <h1 className="text-2xl font-semibold">{item.title ?? name} source</h1>
      <p className="text-sm text-muted-foreground">
        Copy these files to their registry targets, or use the install command in the documentation.
      </p>
      {item.files.map((file) => (
        <ServerCodeBlock
          engine="oniguruma"
          key={file.path}
          lang="tsx"
          codeblock={{ title: file.path }}
          code={file.content}
        />
      ))}
    </main>
  );
}

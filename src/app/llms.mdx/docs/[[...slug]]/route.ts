import { notFound } from 'next/navigation';
import { getPageMarkdownUrl } from '@/lib/docs/shared';
import { docsLlms, source } from '@/lib/docs/source';

export const revalidate = false;

function pageSlugsFromRoute(slug: string[] | undefined) {
  const slugs = slug?.slice(0, -1) ?? [];
  if (slugs.at(-1) === 'index') slugs.pop();
  return slugs;
}

export async function GET(_req: Request, { params }: RouteContext<'/llms.mdx/docs/[[...slug]]'>) {
  const { slug } = await params;
  const page = source.getPage(pageSlugsFromRoute(slug));
  if (!page) notFound();

  return new Response(await docsLlms.page(page), {
    headers: { 'Content-Type': 'text/markdown' },
  });
}

export function generateStaticParams() {
  return source.generateParams().map((item) => ({
    ...item,
    slug: getPageMarkdownUrl({ slugs: item.slug, locale: item.lang }).segments,
  }));
}

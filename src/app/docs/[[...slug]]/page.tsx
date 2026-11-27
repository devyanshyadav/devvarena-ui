import { findNeighbour } from 'fumadocs-core/page-tree';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/spacious/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ComponentDocsPage } from '@/components/docs/component-docs-page';
import { getMDXComponents } from '@/components/docs/mdx';
import { Button, buttonVariants } from '@/components/library/button';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import { ArrowLeftIcon, ArrowRightIcon } from '@/components/library/soft-icons';
import { docsShowcaseRoots } from '@/lib/docs/docs-path';
import { appName, getPageImageUrl, getPageMarkdownUrl } from '@/lib/docs/shared';
import { source } from '@/lib/docs/source';
import { siteUrl } from '@/lib/registry/registry';

function docsGithubUrl(path: string | undefined) {
  const base = process.env.NEXT_PUBLIC_DOCS_GITHUB_URL;
  if (!base || !path) return undefined;
  return `${base.replace(/\/$/, '')}/${path}`;
}

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const { body: MDX, toc } = await page.data.load();
  const isComponent = docsShowcaseRoots.has(page.slugs[0] ?? '') && page.slugs.length > 1;
  const contentPath = 'path' in page.data ? String(page.data.path) : undefined;
  const markdownUrl = getPageMarkdownUrl(page).url;
  const { previous, next } = findNeighbour(source.getPageTree(), page.url);

  const PageLayout = isComponent ? ComponentDocsPage : DocsPage;
  const pageUrl = new URL(page.url, siteUrl).toString();
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: appName, item: siteUrl.origin },
    { '@type': 'ListItem', position: 2, name: 'Docs', item: new URL('/docs', siteUrl).toString() },
    ...(isComponent
      ? [
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Components',
            item: new URL('/docs/components', siteUrl).toString(),
          },
          { '@type': 'ListItem', position: 4, name: page.data.title, item: pageUrl },
        ]
      : page.slugs.length > 0
        ? [{ '@type': 'ListItem', position: 3, name: page.data.title, item: pageUrl }]
        : []),
  ];
  const docsJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: page.data.title,
        description: page.data.description,
        url: pageUrl,
        image: new URL(getPageImageUrl(page).url, siteUrl).toString(),
        publisher: { '@type': 'Organization', name: appName, url: siteUrl.origin },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems,
      },
    ],
  }).replace(/</g, '\\u003c');

  return (
    <PageLayout
      key={page.url}
      toc={toc}
      full={page.data.full}
      tableOfContent={{ style: 'clerk' }}
      tableOfContentPopover={{ enabled: true }}
      breadcrumb={{ includePage: true }}
      footer={{ enabled: false }}
    >
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Static JSON-LD structured data with `<` escaped.
        dangerouslySetInnerHTML={{ __html: docsJsonLd }}
      />
      <div className="flex items-start justify-between gap-4">
        <DocsTitle className="min-w-0">{page.data.title}</DocsTitle>
        {(previous || next) && (
          <InputGroup aria-label="Page navigation" className="shrink-0">
            <InputGroupItem>
              {previous ? (
                <Link
                  href={previous.url}
                  aria-label={`Previous page: ${previous.name}`}
                  title={typeof previous.name === 'string' ? previous.name : undefined}
                  className={buttonVariants({ variant: 'outline', size: 'icon-sm' })}
                >
                  <ArrowLeftIcon aria-hidden="true" />
                </Link>
              ) : (
                <Button variant="outline" size="icon-sm" disabled aria-label="No previous page">
                  <ArrowLeftIcon aria-hidden="true" />
                </Button>
              )}
            </InputGroupItem>
            <InputGroupItem>
              {next ? (
                <Link
                  href={next.url}
                  aria-label={`Next page: ${next.name}`}
                  title={typeof next.name === 'string' ? next.name : undefined}
                  className={buttonVariants({ variant: 'outline', size: 'icon-sm' })}
                >
                  <ArrowRightIcon aria-hidden="true" />
                </Link>
              ) : (
                <Button variant="outline" size="icon-sm" disabled aria-label="No next page">
                  <ArrowRightIcon aria-hidden="true" />
                </Button>
              )}
            </InputGroupItem>
          </InputGroup>
        )}
      </div>
      <DocsDescription>{page.data.description}</DocsDescription>
      {!isComponent && (
        <div className="flex flex-row flex-wrap items-center gap-2 border-b border-fd-border pb-4 pt-2">
          <MarkdownCopyButton markdownUrl={markdownUrl} />
          <ViewOptionsPopover markdownUrl={markdownUrl} githubUrl={docsGithubUrl(contentPath)} />
        </div>
      )}
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
      </DocsBody>
    </PageLayout>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/docs/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const imageUrl = getPageImageUrl(page).url;
  const title = page.data.title;
  const description = page.data.description;

  return {
    title,
    description,
    alternates: { canonical: page.url },
    openGraph: {
      type: 'article',
      url: page.url,
      siteName: appName,
      title,
      description,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}

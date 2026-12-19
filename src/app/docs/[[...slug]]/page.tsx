import { findNeighbour } from 'fumadocs-core/page-tree';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/spacious/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChangelogLink } from '@/components/docs/changelog-timeline';
import { ComponentDocsPage } from '@/components/docs/component-docs-page';
import { CopyAgentGuidance } from '@/components/docs/copy-agent-guidance';
import { getMDXComponents } from '@/components/docs/mdx';
import { Button, buttonVariants } from '@/components/library/button';
import { DvArrowLeft, DvArrowRight } from '@/components/library/dv-icons';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import { docsShowcaseRoots } from '@/lib/docs/docs-path';
import { getPageActions } from '@/lib/docs/page-actions';
import { appName, getPageImageUrl } from '@/lib/docs/shared';
import { source } from '@/lib/docs/source';
import { siteUrl } from '@/lib/registry/registry';

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const { body: MDX, toc } = await page.data.load();
  const isComponent = docsShowcaseRoots.has(page.slugs[0] ?? '') && page.slugs.length > 1;
  const { pageMarkdown, agentPrompt } = await getPageActions(page);
  const { previous, next } = findNeighbour(source.getPageTree(), page.url);

  const PageLayout = isComponent ? ComponentDocsPage : DocsPage;
  const pageUrl = new URL(page.url, siteUrl).toString();
  const category = page.slugs[0] ?? 'components';
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: appName, item: siteUrl.origin },
    { '@type': 'ListItem', position: 2, name: 'Docs', item: new URL('/docs', siteUrl).toString() },
    ...(isComponent
      ? [
          {
            '@type': 'ListItem',
            position: 3,
            name: category.charAt(0).toUpperCase() + category.slice(1),
            item: new URL(`/docs/${category}`, siteUrl).toString(),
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
      {...(isComponent ? { showComponentToc: category === 'components' } : {})}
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
      <div className="flex flex-wrap items-start justify-between gap-4">
        <DocsTitle className="min-w-0">{page.data.title}</DocsTitle>
        <div className="ms-auto flex flex-wrap items-center justify-end gap-2">
          <CopyAgentGuidance key={page.url} markdown={pageMarkdown} agentPrompt={agentPrompt} />
          {(previous || next) && (
            <InputGroup aria-label="Page navigation" className="shrink-0">
              <InputGroupItem>
                {previous ? (
                  <Link
                    href={previous.url}
                    prefetch={false}
                    aria-label={`Previous page: ${previous.name}`}
                    title={typeof previous.name === 'string' ? previous.name : undefined}
                    className={buttonVariants({ variant: 'outline', size: 'icon-sm' })}
                  >
                    <DvArrowLeft aria-hidden="true" />
                  </Link>
                ) : (
                  <Button variant="outline" size="icon-sm" disabled aria-label="No previous page">
                    <DvArrowLeft aria-hidden="true" />
                  </Button>
                )}
              </InputGroupItem>
              <InputGroupItem>
                {next ? (
                  <Link
                    href={next.url}
                    prefetch={false}
                    aria-label={`Next page: ${next.name}`}
                    title={typeof next.name === 'string' ? next.name : undefined}
                    className={buttonVariants({ variant: 'outline', size: 'icon-sm' })}
                  >
                    <DvArrowRight aria-hidden="true" />
                  </Link>
                ) : (
                  <Button variant="outline" size="icon-sm" disabled aria-label="No next page">
                    <DvArrowRight aria-hidden="true" />
                  </Button>
                )}
              </InputGroupItem>
            </InputGroup>
          )}
        </div>
      </div>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a:
              page.slugs.length === 1 && page.slugs[0] === 'changelog'
                ? ChangelogLink
                : createRelativeLink(source, page),
          })}
        />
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

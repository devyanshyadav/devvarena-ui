import type { Folder, Node, Root } from 'fumadocs-core/page-tree';
import { DocsLayout } from 'fumadocs-ui/layouts/spacious';
import { createElement } from 'react';
import { DocsHeaderActions } from '@/components/docs/docs-header-actions';
import { Badge } from '@/components/library/badge';
import { iconRegistry } from '@/components/library/dv-icons/registry';
import { illustrationRegistry } from '@/components/library/dv-illustrations/registry';
import { getComponentIcon } from '@/lib/docs/component-icons';
import { baseOptions } from '@/lib/docs/layout.shared';
import { source } from '@/lib/docs/source';

function isBlocksUrl(url?: string) {
  return url === '/docs/blocks' || url?.startsWith('/docs/blocks/');
}

function iconForUrl(url?: string) {
  if (!url) return undefined;
  const slug =
    url
      .replace(/^\/docs\/?/, '')
      .split('/')
      .filter(Boolean)
      .at(-1) ?? 'docs';
  const Icon = getComponentIcon(slug);
  return Icon ? createElement(Icon, { 'aria-hidden': true }) : undefined;
}

function attachIcons(nodes: Node[]): Node[] {
  return nodes.map((node) => {
    if (node.type === 'page') {
      if (isBlocksUrl(node.url)) return { ...node, icon: undefined };
      return node.icon ? node : { ...node, icon: iconForUrl(node.url) };
    }
    if (node.type === 'folder') {
      const folder: Folder = {
        ...node,
        icon: isBlocksUrl(node.index?.url) ? undefined : (node.icon ?? iconForUrl(node.index?.url)),
        children: attachIcons(node.children),
      };
      return folder;
    }
    return node;
  });
}

function countPages(nodes: Node[], overviewUrl: string): number {
  return nodes.reduce((count, node) => {
    if (node.type === 'page') return count + Number(node.url !== overviewUrl);
    if (node.type === 'folder')
      return count + Number(Boolean(node.index)) + countPages(node.children, overviewUrl);
    return count;
  }, 0);
}

function categoryCount(folder: Folder) {
  const { name } = folder;
  if (typeof name !== 'string') return;

  switch (name) {
    case 'Components':
    case 'Charts':
    case 'Blocks':
    case 'Templates':
      return countPages(folder.children, `/docs/${name.toLowerCase()}`);
    case 'Icons':
      return Object.keys(iconRegistry).length;
    case 'Illustrations':
      return Object.keys(illustrationRegistry).length;
  }
}

function withSidebarDetails(tree: Root): Root {
  const children = attachIcons(tree.children).map((node) => {
    if (node.type !== 'folder') return node;
    const count = categoryCount(node);
    if (count === undefined) return node;
    return {
      ...node,
      name: (
        <span className="flex min-w-0 flex-1 items-center justify-between gap-2">
          <span className="min-w-0 truncate">{node.name}</span>
          <Badge size="xs" className="shrink-0 tabular-nums">
            <span aria-hidden="true">{count}</span>
            <span className="sr-only">{count} items</span>
          </Badge>
        </span>
      ),
    };
  });

  return { ...tree, children };
}

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <DocsLayout
      {...baseOptions()}
      links={[]}
      slots={{ actions: DocsHeaderActions }}
      tree={withSidebarDetails(source.getPageTree())}
      sidebar={{ defaultOpenLevel: 2, prefetch: false }}
      tabs={false}
    >
      {children}
    </DocsLayout>
  );
}

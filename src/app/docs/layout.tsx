import type { Folder, Node, Root } from 'fumadocs-core/page-tree';
import { DocsLayout } from 'fumadocs-ui/layouts/spacious';
import { createElement } from 'react';
import { DocsHeaderActions } from '@/components/docs/docs-header-actions';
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

function withSidebarIcons(tree: Root): Root {
  return { ...tree, children: attachIcons(tree.children) };
}

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <DocsLayout
      {...baseOptions()}
      links={[]}
      slots={{ actions: DocsHeaderActions }}
      tree={withSidebarIcons(source.getPageTree())}
      sidebar={{ defaultOpenLevel: 2, prefetch: false }}
      tabs={false}
    >
      {children}
    </DocsLayout>
  );
}

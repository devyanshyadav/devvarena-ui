'use client';

import {
  Tree,
  TreeGroup,
  TreeItem,
  TreeItemIndicator,
  TreeItemLabel,
} from '@/components/library/tree';

export function TreeLinksDemo() {
  return (
    <Tree
      aria-label="Documentation navigation"
      mode="none"
      current="tree"
      className="w-full max-w-xs"
    >
      <TreeItem value="components">
        <TreeItemLabel>
          <TreeItemIndicator />
          Components
        </TreeItemLabel>
        <TreeGroup>
          <TreeItem value="tree">
            <TreeItemLabel render={<a href="/docs/components/tree" />}>Tree</TreeItemLabel>
          </TreeItem>
          <TreeItem value="accordion">
            <TreeItemLabel render={<a href="/docs/components/accordion" />}>
              Accordion
            </TreeItemLabel>
          </TreeItem>
        </TreeGroup>
      </TreeItem>
      <TreeItem value="getting-started">
        <TreeItemLabel render={<a href="/docs/getting-started" />}>Getting started</TreeItemLabel>
      </TreeItem>
    </Tree>
  );
}

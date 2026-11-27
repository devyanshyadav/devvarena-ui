'use client';

import { FileTextIcon, FolderIcon } from '@/components/library/soft-icons';
import {
  Tree,
  TreeGroup,
  TreeItem,
  TreeItemIndicator,
  TreeItemLabel,
} from '@/components/library/tree';

export function TreeDemo() {
  return (
    <Tree
      aria-label="Project files"
      className="w-full max-w-xs"
      defaultExpanded={['src']}
      defaultValue="src/index.ts"
    >
      <TreeItem value="src">
        <TreeItemLabel>
          <TreeItemIndicator />
          <FolderIcon aria-hidden="true" />
          src
        </TreeItemLabel>
        <TreeGroup>
          <TreeItem value="src/index.ts">
            <TreeItemLabel>
              <FileTextIcon aria-hidden="true" />
              index.ts
            </TreeItemLabel>
          </TreeItem>
          <TreeItem value="src/components">
            <TreeItemLabel>
              <TreeItemIndicator />
              <FolderIcon aria-hidden="true" />
              components
            </TreeItemLabel>
            <TreeGroup>
              <TreeItem value="src/components/button.tsx">
                <TreeItemLabel>
                  <FileTextIcon aria-hidden="true" />
                  button.tsx
                </TreeItemLabel>
              </TreeItem>
            </TreeGroup>
          </TreeItem>
        </TreeGroup>
      </TreeItem>
      <TreeItem value="README.md">
        <TreeItemLabel>
          <FileTextIcon aria-hidden="true" />
          README.md
        </TreeItemLabel>
      </TreeItem>
    </Tree>
  );
}

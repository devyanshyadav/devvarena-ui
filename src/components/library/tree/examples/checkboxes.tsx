'use client';

import {
  Tree,
  TreeGroup,
  TreeItem,
  TreeItemCheckbox,
  type TreeItemData,
  TreeItemIndicator,
  TreeItemLabel,
} from '@/components/library/tree';

const items: TreeItemData[] = [
  {
    value: 'reports',
    label: 'Reports',
    children: [
      { value: 'weekly', label: 'Weekly summary' },
      { value: 'monthly', label: 'Monthly report' },
    ],
  },
  { value: 'announcements', label: 'Announcements' },
];

export function TreeCheckboxesDemo() {
  return (
    <Tree
      aria-label="Notifications to receive"
      className="w-full max-w-xs"
      mode="none"
      checkable
      items={items}
      defaultExpanded={['reports']}
      defaultChecked={['weekly']}
    >
      <TreeItem value="reports">
        <TreeItemLabel>
          <TreeItemIndicator />
          <TreeItemCheckbox />
          Reports
        </TreeItemLabel>
        <TreeGroup>
          <TreeItem value="weekly">
            <TreeItemLabel>
              <TreeItemCheckbox />
              Weekly summary
            </TreeItemLabel>
          </TreeItem>
          <TreeItem value="monthly">
            <TreeItemLabel>
              <TreeItemCheckbox />
              Monthly report
            </TreeItemLabel>
          </TreeItem>
        </TreeGroup>
      </TreeItem>
      <TreeItem value="announcements">
        <TreeItemLabel>
          <TreeItemCheckbox />
          Announcements
        </TreeItemLabel>
      </TreeItem>
    </Tree>
  );
}

'use client';

import { useState } from 'react';
import { Tree, type TreeItemData } from '@/components/library/tree';

const items: TreeItemData[] = [
  {
    value: 'plans',
    label: 'Plans',
    children: [
      { value: 'roadmap', label: 'Roadmap' },
      { value: 'milestones', label: 'Milestones' },
    ],
  },
  { value: 'notes', label: 'Meeting notes' },
  { value: 'archive', label: 'Archive', disabled: true },
];

export function TreeSelectionDemo() {
  const [selection, setSelection] = useState<string[]>([]);
  return (
    <div className="w-full max-w-xs">
      <Tree
        aria-label="Project documents"
        mode="multiple"
        items={items}
        defaultExpanded={['plans']}
        value={selection}
        onValueChange={setSelection}
      />
      <p className="mt-2 text-sm text-muted-foreground">{selection.length} selected</p>
    </div>
  );
}

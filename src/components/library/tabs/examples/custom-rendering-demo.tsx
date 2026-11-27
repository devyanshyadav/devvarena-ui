'use client';

import { FolderIcon } from '@/components/library/soft-icons';
import {
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
  TabsTabIcon,
} from '@/components/library/tabs';

const folders = [
  { value: 'inbox', label: 'Inbox', count: 12, summary: '12 conversations, including 3 unread.' },
  {
    value: 'unread',
    label: 'Unread',
    count: 3,
    summary: 'Three conversations are waiting for a reply.',
  },
  {
    value: 'archive',
    label: 'Archive',
    count: 0,
    summary: 'Archived conversations stay searchable.',
  },
];

function TabsCustomRenderingDemo() {
  return (
    <Tabs defaultValue="inbox" className="w-full max-w-md gap-4">
      <TabsList aria-label="Mail folders" indicator={false}>
        {folders.map(({ value, label, count }) => (
          <TabsTab key={value} value={value}>
            {({ selected }) => (
              <>
                {value === 'inbox' && (
                  <TabsTabIcon>
                    <FolderIcon />
                  </TabsTabIcon>
                )}
                {label}
                {count > 0 && (
                  <span
                    className={
                      selected
                        ? 'rounded-full bg-primary/10 px-1.5 text-xs text-primary'
                        : 'rounded-full bg-background px-1.5 text-xs'
                    }
                  >
                    {count}
                  </span>
                )}
              </>
            )}
          </TabsTab>
        ))}
        <TabsIndicator className="bg-card shadow-sm" />
      </TabsList>
      {folders.map(({ value, summary }) => (
        <TabsPanel key={value} value={value} render={<section />} className="text-muted-foreground">
          {summary}
        </TabsPanel>
      ))}
    </Tabs>
  );
}

export { TabsCustomRenderingDemo };

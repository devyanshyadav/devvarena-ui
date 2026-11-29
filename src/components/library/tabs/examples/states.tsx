'use client';

import { useId, useState } from 'react';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/library/tabs';

function TabsStatesDemo() {
  const fieldId = useId();
  const [value, setValue] = useState<string | null>('draft');

  return (
    <Tabs
      value={value}
      onValueChange={setValue}
      activation="manual"
      loop={false}
      hiddenUntilFound
      className="w-full max-w-md"
    >
      <TabsList aria-label="Release notes">
        <TabsTab value="draft">Draft</TabsTab>
        <TabsTab value="review">Review</TabsTab>
        <TabsTab value="publish" disabled>
          Publish
        </TabsTab>
      </TabsList>
      <TabsPanel value="draft" keepMounted>
        <div className="relative grid w-full min-w-0 gap-2">
          <Label htmlFor={`${fieldId}-1`}>{'Release title'}</Label>
          <Input id={`${fieldId}-1`} placeholder="Enter a title…" />
        </div>
      </TabsPanel>
      <TabsPanel value="review">
        Review the release notes and changelog before publishing.
      </TabsPanel>
      <TabsPanel value="publish">Publishing is unavailable until the draft is approved.</TabsPanel>
    </Tabs>
  );
}

export { TabsStatesDemo };

'use client';

import { useState } from 'react';
import { Tabs, TabsList, TabsPanel, type TabsSize, TabsTab } from '@/components/library/tabs';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';

function TabsSizesDemo() {
  const [size, setSize] = useState<TabsSize>('md');

  return (
    <ExampleSizeLayout label="Tabs size" size={size} onSizeChange={setSize}>
      <Tabs defaultValue="discover">
        <TabsList size={size} aria-label="Project views">
          <TabsTab value="discover">Discover</TabsTab>
          <TabsTab value="projects">Projects</TabsTab>
        </TabsList>
        <TabsPanel value="discover">Browse project templates.</TabsPanel>
        <TabsPanel value="projects">Find your saved projects.</TabsPanel>
      </Tabs>
    </ExampleSizeLayout>
  );
}

export { TabsSizesDemo };

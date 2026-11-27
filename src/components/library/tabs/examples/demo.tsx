'use client';

import { DvFolder, DvGlobe, DvSparkle, DvUsers } from '@/components/library/dv-icons';
import { Separator } from '@/components/library/separator';
import { Tabs, TabsList, TabsPanel, TabsTab, TabsViewport } from '@/components/library/tabs';

function TabsDemo() {
  return (
    <Tabs defaultValue="discover" className="w-full max-w-xl">
      <TabsList aria-label="Explore resources" className="w-full">
        <TabsTab value="discover">
          <DvGlobe aria-hidden="true" />
          Discover
        </TabsTab>
        <TabsTab value="projects">
          <DvFolder aria-hidden="true" />
          Projects
        </TabsTab>
        <TabsTab value="people">
          <DvUsers aria-hidden="true" />
          People
        </TabsTab>
        <Separator orientation="vertical" className="mx-1 h-5 self-center" />
        <TabsTab value="labs" disabled>
          <DvSparkle aria-hidden="true" />
          Labs
        </TabsTab>
      </TabsList>
      <TabsViewport slide>
        <TabsPanel value="discover" className="min-h-28 p-5 text-muted-foreground">
          Explore resources selected for your workspace.
        </TabsPanel>
        <TabsPanel value="projects" className="min-h-28 p-5 text-muted-foreground">
          Your shared projects and recent work live here.
        </TabsPanel>
        <TabsPanel value="people" className="min-h-28 p-5 text-muted-foreground">
          Find people and teams in your workspace.
        </TabsPanel>
      </TabsViewport>
    </Tabs>
  );
}

export { TabsDemo };

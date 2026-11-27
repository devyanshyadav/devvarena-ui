'use client';

import { Separator } from '@/components/library/separator';
import { FolderIcon, GlobeIcon, SparkleIcon, UsersIcon } from '@/components/library/soft-icons';
import { Tabs, TabsList, TabsPanel, TabsTab, TabsViewport } from '@/components/library/tabs';

function TabsDemo() {
  return (
    <Tabs defaultValue="discover" className="w-full max-w-xl">
      <TabsList aria-label="Explore resources" className="w-full">
        <TabsTab value="discover">
          <GlobeIcon aria-hidden="true" />
          Discover
        </TabsTab>
        <TabsTab value="projects">
          <FolderIcon aria-hidden="true" />
          Projects
        </TabsTab>
        <TabsTab value="people">
          <UsersIcon aria-hidden="true" />
          People
        </TabsTab>
        <Separator orientation="vertical" className="mx-1 h-5 self-center" />
        <TabsTab value="labs" disabled>
          <SparkleIcon aria-hidden="true" />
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

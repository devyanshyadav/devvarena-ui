'use client';

import { FolderIcon, SparkleIcon, UsersIcon } from '@/components/library/soft-icons';
import { Tabs, TabsList, TabsPanel, TabsTab, TabsViewport } from '@/components/library/tabs';

function TabsControlledDemo() {
  return (
    <div className="w-full max-w-lg mx-auto">
      <Tabs orientation="vertical" defaultValue="projects">
        <TabsList aria-label="Workspace content">
          <TabsTab value="projects">
            <FolderIcon aria-hidden="true" />
            Projects
          </TabsTab>
          <TabsTab value="team">
            <UsersIcon aria-hidden="true" />
            Team
          </TabsTab>
          <TabsTab value="activity">
            <SparkleIcon aria-hidden="true" />
            Activity
          </TabsTab>
        </TabsList>
        <TabsViewport slide>
          <TabsPanel value="projects" className="min-h-28 p-5 text-muted-foreground">
            Pick up where you left off with your recent projects.
          </TabsPanel>
          <TabsPanel value="team" className="min-h-28 p-5 text-muted-foreground">
            Manage team members and shared access.
          </TabsPanel>
          <TabsPanel value="activity" className="min-h-28 p-5 text-muted-foreground">
            See the latest changes across your workspace.
          </TabsPanel>
        </TabsViewport>
      </Tabs>
      <br />
      <Tabs
        orientation="vertical"
        defaultValue="projects"
        className="w-full max-w-lg gap-0 overflow-hidden rounded-lg border border-border"
      >
        <TabsList
          variant="connected"
          aria-label="Workspace content"
          className="w-40 rounded-none border-0"
        >
          <TabsTab value="projects">
            <FolderIcon aria-hidden="true" />
            Projects
          </TabsTab>
          <TabsTab value="team">
            <UsersIcon aria-hidden="true" />
            Team
          </TabsTab>
          <TabsTab value="activity">
            <SparkleIcon aria-hidden="true" />
            Activity
          </TabsTab>
        </TabsList>
        <TabsViewport className="bg-popover" slide>
          <TabsPanel value="projects" className="min-h-28 p-5 text-muted-foreground">
            Pick up where you left off with your recent projects.
          </TabsPanel>
          <TabsPanel value="team" className="min-h-28 p-5 text-muted-foreground">
            Manage team members and shared access.
          </TabsPanel>
          <TabsPanel value="activity" className="min-h-28 p-5 text-muted-foreground">
            See the latest changes across your workspace.
          </TabsPanel>
        </TabsViewport>
      </Tabs>
    </div>
  );
}

export { TabsControlledDemo };

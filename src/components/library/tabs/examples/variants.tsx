'use client';

import { Fragment } from 'react';
import { Separator } from '@/components/library/separator';
import {
  CalendarIcon,
  FolderIcon,
  SendIcon,
  SparkleIcon,
  SummaryIcon,
  UsersIcon,
} from '@/components/library/soft-icons';
import {
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  TabsTabIcon,
  TabsTabLabel,
  TabsViewport,
} from '@/components/library/tabs';

const compactViews = [
  { value: 'home', label: 'Home', Icon: SummaryIcon, content: 'See what’s new in your workspace.' },
  {
    value: 'messages',
    label: 'Messages',
    Icon: SendIcon,
    content: 'Catch up on recent conversations.',
  },
  { value: 'calendar', label: 'Calendar', Icon: CalendarIcon, content: 'Review upcoming events.' },
] as const;

const workspaceSections = [
  {
    value: 'projects',
    label: 'Projects',
    Icon: FolderIcon,
    content: 'Pick up where you left off with your recent projects.',
  },
  {
    value: 'team',
    label: 'Team',
    Icon: UsersIcon,
    content: 'Manage team members and shared access.',
  },
  {
    value: 'activity',
    label: 'Activity',
    Icon: SparkleIcon,
    content: 'See the latest changes across your workspace.',
  },
] as const;

function TabsVariantsDemo() {
  return (
    <div className="grid w-full max-w-lg gap-10 py-10">
      <div className="grid gap-2">
        <span className="text-xs font-medium text-muted-foreground">Compact</span>
        <Tabs defaultValue="home" className="gap-3">
          <TabsList variant="compact" aria-label="Compact workspace views">
            {compactViews.map(({ value, label, Icon }) => (
              <TabsTab key={value} value={value}>
                <TabsTabIcon>
                  <Icon />
                </TabsTabIcon>
                <TabsTabLabel>{label}</TabsTabLabel>
              </TabsTab>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <Separator />

      <div className="grid gap-2">
        <span className="text-xs font-medium text-muted-foreground">Connected</span>
        <Tabs
          defaultValue="projects"
          className="w-full gap-0 overflow-hidden rounded-xl border border-border"
        >
          <TabsList
            variant="connected"
            aria-label="Connected workspace content"
            className="w-full rounded-none border-0"
          >
            {workspaceSections.map(({ value, label, Icon }) => (
              <TabsTab key={value} value={value}>
                <Icon aria-hidden="true" />
                {label}
              </TabsTab>
            ))}
          </TabsList>
          <TabsViewport className="bg-popover" slide>
            {workspaceSections.map(({ value, content }) => (
              <TabsPanel key={value} value={value} className="min-h-20 p-4 text-muted-foreground">
                {content}
              </TabsPanel>
            ))}
          </TabsViewport>
        </Tabs>
      </div>

      {(['underline', 'outline'] as const).map((variant) => (
        <Fragment key={variant}>
          <Separator />
          <div className="grid gap-2">
            <span className="text-xs font-medium capitalize text-muted-foreground">{variant}</span>
            <Tabs defaultValue="projects" className="gap-3">
              <TabsList variant={variant} aria-label={`${variant} workspace sections`}>
                {workspaceSections.map(({ value, label }) => (
                  <TabsTab key={value} value={value}>
                    {label}
                  </TabsTab>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

export { TabsVariantsDemo };

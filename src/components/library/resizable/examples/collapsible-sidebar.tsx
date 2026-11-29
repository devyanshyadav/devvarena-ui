'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { DvFolder, DvSearch, DvSettings } from '@/components/library/dv-icons';
import { Resizable, ResizableHandle, ResizablePanel } from '@/components/library/resizable';
import { cn } from '@/lib/utils';

const navItems = [
  { id: 'files', label: 'Files', icon: DvFolder },
  { id: 'search', label: 'Search', icon: DvSearch },
  { id: 'settings', label: 'Settings', icon: DvSettings },
] as const;

function ResizableCollapsibleSidebarDemo() {
  const [active, setActive] = useState<(typeof navItems)[number]['id']>('files');

  return (
    <div className="h-64 w-full max-w-2xl">
      <Resizable>
        <ResizablePanel
          id="nav"
          defaultSize="180px"
          minSize="140px"
          maxSize="240px"
          collapsible
          collapsedSize="52px"
        >
          {({ collapsed }) => (
            <nav
              aria-label="Workspace navigation"
              className={cn('flex h-full flex-col gap-1 p-2', collapsed && 'items-center')}
            >
              {navItems.map(({ id, label, icon: Icon }) => (
                <Button
                  key={id}
                  variant={active === id ? 'secondary' : 'ghost'}
                  size={collapsed ? 'icon-sm' : 'sm'}
                  aria-label={collapsed ? label : undefined}
                  aria-current={active === id ? 'page' : undefined}
                  title={collapsed ? label : undefined}
                  className={cn(!collapsed && 'w-full justify-start gap-2.5')}
                  onClick={() => setActive(id)}
                >
                  <Icon aria-hidden="true" className="size-4 shrink-0" />
                  {!collapsed && <span className="truncate">{label}</span>}
                </Button>
              ))}
            </nav>
          )}
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize navigation sidebar" />
        <ResizablePanel id="editor" minSize="40%">
          <div className="flex h-full flex-col gap-1 p-5">
            <h3 className="m-0 text-base font-semibold text-foreground">README.md</h3>
            <p className="m-0 text-sm text-muted-foreground">Edited by Inès Moreau</p>
          </div>
        </ResizablePanel>
      </Resizable>
    </div>
  );
}

export { ResizableCollapsibleSidebarDemo };

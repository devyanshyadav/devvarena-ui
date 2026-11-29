'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  createMenubarController,
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from '@/components/library/menubar';

import { ValueTransition } from '@/hooks/use-value-transition';

const folders = ['Inbox', 'Drafts', 'Archive'] as const;
const folderActions = [
  { value: 'open', label: 'Open folder' },
  { value: 'filter', label: 'Show unread' },
];

function MenubarVerticalDemo() {
  const [controller] = useState(() => createMenubarController());
  const [folder, setFolder] = useState<string>('Inbox');

  return (
    <div className="flex flex-wrap items-start gap-4">
      <Menubar
        aria-label="Mail folders"
        orientation="vertical"
        loop={false}
        controller={controller}
      >
        {folders.map((name) => (
          <MenubarMenu
            key={name}
            items={folderActions}
            onAction={(action) => setFolder(action === 'filter' ? `Unread in ${name}` : name)}
          >
            <MenubarTrigger disabled={name === 'Archive'}>{name}</MenubarTrigger>
            <MenubarContent>
              {folderActions.map(({ value, label }) => (
                <MenubarItem key={value} value={value}>
                  {label}
                </MenubarItem>
              ))}
            </MenubarContent>
          </MenubarMenu>
        ))}
      </Menubar>
      <div className="grid justify-items-start gap-3">
        <Button variant="secondary" onClick={() => controller.focus()}>
          Focus mail folders
        </Button>
        <p role="status" className="m-0 text-sm text-muted-foreground">
          <ValueTransition value={folder} />
        </p>
      </div>
    </div>
  );
}

export { MenubarVerticalDemo };

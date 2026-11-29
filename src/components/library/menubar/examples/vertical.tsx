'use client';

import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from '@/components/library/menubar';


const folders = ['Inbox', 'Drafts', 'Archive'] as const;
const folderActions = [
  { value: 'open', label: 'Open folder' },
  { value: 'filter', label: 'Show unread' },
];

function MenubarVerticalDemo() {

  return (
    <div className="flex flex-wrap items-start gap-4">
      <Menubar
        aria-label="Mail folders"
        orientation="vertical"
        loop={false}
      >
        {folders.map((name) => (
          <MenubarMenu
            presentation='auto'
            key={name}
            items={folderActions}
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

    </div>
  );
}

export { MenubarVerticalDemo };

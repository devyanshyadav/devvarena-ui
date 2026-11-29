'use client';

import { useState } from 'react';
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarItemIndicator,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from '@/components/library/menubar';

import { ValueTransition } from '@/hooks/use-value-transition';

function MenubarDemo() {
  const [status, setStatus] = useState('Editing Release notes');

  return (
    <div className="grid justify-items-start gap-3">
      <Menubar aria-label="Document editor">
        <MenubarMenu onAction={(action) => setStatus(action)}>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem value="Created a draft" shortcut="mod+shift+n">
              New draft <MenubarShortcut />
            </MenubarItem>
            <MenubarSeparator />
            <MenubarSub>
              <MenubarSubTrigger>Export as</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem value="Exported as PDF">PDF</MenubarItem>
                <MenubarItem value="Exported as Markdown">Markdown</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu onAction={(action) => setStatus(action)}>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem disabled>Undo</MenubarItem>
            <MenubarItem value="Duplicated the document">Duplicate</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu
          onCheckedChange={(checked) => setStatus(checked ? 'Outline shown' : 'Outline hidden')}
          onValueChange={(value) => setStatus(`Layout: ${value}`)}
        >
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarCheckboxItem value="outline" defaultChecked>
              <MenubarItemIndicator />
              Show outline
            </MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarRadioGroup defaultValue="Page">
              <MenubarLabel>Layout</MenubarLabel>
              <MenubarRadioItem value="Page">
                <MenubarItemIndicator />
                Page
              </MenubarRadioItem>
              <MenubarRadioItem value="Continuous">
                <MenubarItemIndicator />
                Continuous
              </MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p role="status" className="m-0 text-sm text-muted-foreground">
        <ValueTransition value={status} />
      </p>
    </div>
  );
}

export { MenubarDemo };

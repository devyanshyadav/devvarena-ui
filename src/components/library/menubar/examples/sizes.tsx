'use client';

import { useState } from 'react';
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from '@/components/library/menubar';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';

const menus = [
  { name: 'Projects', actions: ['All projects', 'Starred projects'] },
  { name: 'Reports', actions: ['Weekly summary', 'Monthly report'] },
];

function MenubarSizesDemo() {
  const [size, setSize] = useState<'xs' | 'sm' | 'md' | 'lg'>('md');

  return (
    <ExampleSizeLayout label="Menu Bar size" size={size} onSizeChange={setSize}>
      <Menubar size={size} aria-label="Workspace menus">
        {menus.map(({ name, actions }) => (
          <MenubarMenu key={name} size={size}>
            <MenubarTrigger>{name}</MenubarTrigger>
            <MenubarContent>
              {actions.map((action) => (
                <MenubarItem key={action} value={action}>
                  {action}
                </MenubarItem>
              ))}
            </MenubarContent>
          </MenubarMenu>
        ))}
      </Menubar>
    </ExampleSizeLayout>
  );
}

export { MenubarSizesDemo };

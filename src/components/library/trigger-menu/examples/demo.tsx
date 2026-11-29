'use client';

import { useId } from 'react';
import { Label } from '@/components/library/label';
import {
  type TriggerDefinition,
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuInput,
  TriggerMenuList,
  TriggerMenuStatus,
} from '@/components/library/trigger-menu';

const triggers: TriggerDefinition[] = [
  {
    char: '@',
    items: [
      { value: 'alex', label: 'Alex Morgan', keywords: ['design'] },
      { value: 'ines', label: 'Inès Moreau', keywords: ['engineering'] },
      { value: 'kofi', label: 'Kofi Mensah', keywords: ['support'] },
    ],
    insert: (item) => `@${item.value} `,
  },
  {
    char: '#',
    items: ['design', 'engineering', 'launches'],
  },
];

function TriggerMenuDemo() {
  const id = useId();

  return (
    <div className="grid w-full max-w-md gap-2">
      <TriggerMenu triggers={triggers} autoHighlight>
        <Label htmlFor={id} className="text-sm font-medium">
          Project update
        </Label>
        <TriggerMenuInput id={id} rows={3} placeholder="Type @ for people or # for channels…" />
        <TriggerMenuStatus />
        <TriggerMenuContent>
          <TriggerMenuEmpty>No suggestions found.</TriggerMenuEmpty>
          <TriggerMenuList />
        </TriggerMenuContent>
      </TriggerMenu>
    </div>
  );
}

export { TriggerMenuDemo };

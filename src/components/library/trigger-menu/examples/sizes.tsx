'use client';

import { useState } from 'react';
import {
  type TriggerDefinition,
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuInput,
  type TriggerMenuInputProps,
  TriggerMenuList,
  TriggerMenuStatus,
} from '@/components/library/trigger-menu';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';

const triggers: TriggerDefinition[] = [
  { char: '@', items: ['Alex Morgan', 'Inès Moreau', 'Kofi Mensah'] },
];

function TriggerMenuSizesDemo() {
  const [size, setSize] = useState<NonNullable<TriggerMenuInputProps['size']>>('md');

  return (
    <ExampleSizeLayout label="Trigger Menu size" size={size} onSizeChange={setSize}>
      <div className="w-full max-w-md">
        <TriggerMenu triggers={triggers} autoHighlight={false} loop={false}>
          <TriggerMenuInput
            aria-label="Assignee"
            render={<input />}
            placeholder="Type @ to assign someone…"
            size={size}
          />
          <TriggerMenuStatus />
          <TriggerMenuContent>
            <TriggerMenuList />
          </TriggerMenuContent>
        </TriggerMenu>
      </div>
    </ExampleSizeLayout>
  );
}

export { TriggerMenuSizesDemo };

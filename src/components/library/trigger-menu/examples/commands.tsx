'use client';

import {
  type TriggerDefinition,
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuHint,
  TriggerMenuInput,
  TriggerMenuList,
  TriggerMenuStatus,
} from '@/components/library/trigger-menu';

const commands: TriggerDefinition[] = [
  {
    char: '/',
    boundary: 'start',
    items: [
      {
        value: 'status',
        label: 'status',
        arguments: [{ name: 'availability', required: true, items: ['available', 'busy', 'away'] }],
      },
      {
        value: 'remind',
        label: 'remind',
        arguments: [{ name: 'time', required: true, items: ['30m', '1h', 'tomorrow'] }],
      },
    ],
  },
];

function TriggerMenuCommandsDemo() {
  return (
    <div className="relative w-full max-w-md">
      <TriggerMenu triggers={commands} autoHighlight>
        <TriggerMenuInput
          aria-label="Workspace command"
          placeholder="Type / to set a status or reminder…"
          rows={2}
        />
        <TriggerMenuHint />
        <TriggerMenuStatus />
        <TriggerMenuContent>
          <TriggerMenuEmpty>No matching command or argument.</TriggerMenuEmpty>
          <TriggerMenuList />
        </TriggerMenuContent>
      </TriggerMenu>
    </div>
  );
}

export { TriggerMenuCommandsDemo };

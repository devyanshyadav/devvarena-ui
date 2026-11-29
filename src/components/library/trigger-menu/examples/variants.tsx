'use client';

import {
  type TriggerDefinition,
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuInput,
  type TriggerMenuInputProps,
  TriggerMenuList,
  TriggerMenuStatus,
} from '@/components/library/trigger-menu';

const variants = [
  'filled',
  'outline',
  'ghost',
  'underline',
] as const satisfies readonly NonNullable<TriggerMenuInputProps['variant']>[];

const triggers: TriggerDefinition[] = [
  { char: '@', items: ['Alex Morgan', 'Inès Moreau', 'Kofi Mensah'] },
];

function TriggerMenuVariantsDemo() {
  return (
    <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
      {variants.map((variant) => (
        <div key={variant} className="grid gap-2">
          <span className="text-sm font-medium capitalize">{variant}</span>
          <TriggerMenu triggers={triggers}>
            <TriggerMenuInput
              variant={variant}
              aria-label={`${variant} draft`}
              placeholder="Type @ to mention someone…"
              rows={2}
            />
            <TriggerMenuStatus />
            <TriggerMenuContent>
              <TriggerMenuList />
            </TriggerMenuContent>
          </TriggerMenu>
        </div>
      ))}
    </div>
  );
}

export { TriggerMenuVariantsDemo };

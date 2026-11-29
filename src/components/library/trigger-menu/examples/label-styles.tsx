'use client';

import {
  type TriggerDefinition,
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuInput,
  TriggerMenuList,
  TriggerMenuStatus,
} from '@/components/library/trigger-menu';

const labels = ['standard', 'floating', 'wave'] as const;
const triggers: TriggerDefinition[] = [{ char: '@', items: ['Alex Morgan', 'Inès Moreau'] }];

function TriggerMenuLabelStylesDemo() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      {labels.map((labelVariant) => (
        <TriggerMenu key={labelVariant} triggers={triggers}>
          <TriggerMenuInput
            label={`Draft · ${labelVariant}`}
            labelVariant={labelVariant}
            placeholder="Type @ to mention someone…"
            rows={2}
          />
          <TriggerMenuStatus />
          <TriggerMenuContent>
            <TriggerMenuList />
          </TriggerMenuContent>
        </TriggerMenu>
      ))}
    </div>
  );
}

export { TriggerMenuLabelStylesDemo };

'use client';

import { useId } from 'react';
import { Label } from '@/components/library/label';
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
  const fieldId = useId();
  return (
    <div className="grid w-full max-w-sm gap-5">
      {labels.map((labelVariant) => (
        <TriggerMenu key={labelVariant} triggers={triggers}>
          <div className="relative grid w-full min-w-0 gap-2">
            <Label
              htmlFor={`${fieldId}-1-${labelVariant}`}
              variant={labelVariant}
            >{`Draft · ${labelVariant}`}</Label>
            <TriggerMenuInput
              id={`${fieldId}-1-${labelVariant}`}
              placeholder="Type @ to mention someone…"
              rows={2}
            />
          </div>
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

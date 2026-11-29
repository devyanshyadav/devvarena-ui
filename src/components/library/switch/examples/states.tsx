'use client';

import { useId } from 'react';
import { Label } from '@/components/library/label';

import { Switch, SwitchThumb } from '@/components/library/switch';

function SwitchStatesDemo() {
  const id = useId();
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Label
        htmlFor={`${id}-off`}
        className="flex min-h-10 items-center gap-3 text-sm text-muted-foreground"
      >
        <Switch id={`${id}-off`} disabled>
          <SwitchThumb />
        </Switch>{' '}
        Disabled
      </Label>
      <Label
        htmlFor={`${id}-on`}
        className="flex min-h-10 items-center gap-3 text-sm text-muted-foreground"
      >
        <Switch id={`${id}-on`} disabled defaultChecked>
          <SwitchThumb />
        </Switch>{' '}
        Disabled on
      </Label>
    </div>
  );
}

export { SwitchStatesDemo };

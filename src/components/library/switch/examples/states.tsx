'use client';

import { useId } from 'react';

import { Switch, SwitchThumb } from '@/components/library/switch';

function SwitchStatesDemo() {
  const id = useId();
  return (
    <div className="flex flex-wrap items-center gap-6">
      <label
        htmlFor={`${id}-off`}
        className="flex min-h-10 items-center gap-3 text-sm text-muted-foreground"
      >
        <Switch id={`${id}-off`} disabled>
          <SwitchThumb />
        </Switch>{' '}
        Disabled
      </label>
      <label
        htmlFor={`${id}-on`}
        className="flex min-h-10 items-center gap-3 text-sm text-muted-foreground"
      >
        <Switch id={`${id}-on`} disabled defaultChecked>
          <SwitchThumb />
        </Switch>{' '}
        Disabled on
      </label>
    </div>
  );
}

export { SwitchStatesDemo };

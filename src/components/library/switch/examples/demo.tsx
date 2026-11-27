'use client';

import { useId } from 'react';

import { Switch, SwitchThumb } from '@/components/library/switch';

function SwitchDemo() {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className="inline-flex min-h-10 cursor-pointer items-center gap-3 text-sm font-medium"
    >
      <Switch id={id} defaultChecked name="notifications">
        <SwitchThumb />
      </Switch>
      Notifications
    </label>
  );
}

export { SwitchDemo };

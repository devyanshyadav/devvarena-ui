'use client';

import { useId, useState } from 'react';
import { Label } from '@/components/library/label';

import { Switch, SwitchThumb } from '@/components/library/switch';

function SwitchControlledDemo() {
  const [checked, setChecked] = useState(false);
  const descriptionId = useId();
  const id = useId();
  return (
    <div className="w-full max-w-xs space-y-2">
      <Label
        htmlFor={id}
        className="flex min-h-10 cursor-pointer items-center justify-between gap-4 text-sm font-medium"
      >
        Automatic backups
        <Switch
          id={id}
          checked={checked}
          onCheckedChange={setChecked}
          aria-describedby={descriptionId}
          name="backups"
        >
          <SwitchThumb />
        </Switch>
      </Label>
      <p id={descriptionId} className="text-sm text-muted-foreground">
        {checked ? 'Your changes are backed up automatically.' : 'Backups are currently paused.'}
      </p>
    </div>
  );
}

export { SwitchControlledDemo };

'use client';

import { useId, useState } from 'react';
import { Checkbox, CheckboxIndicator, type CheckedState } from '@/components/library/checkbox';

function CheckboxStatesDemo() {
  const id = useId();
  const [checked, setChecked] = useState<CheckedState>('indeterminate');

  return (
    <div className="grid gap-5 text-sm">
      <div className="grid gap-3">
        <label htmlFor={`${id}-mixed`} className="flex cursor-pointer items-center gap-2">
          <Checkbox id={`${id}-mixed`} checked={checked} onCheckedChange={setChecked}>
            <CheckboxIndicator keepMounted animated={false} />
          </Checkbox>
          Partial selection
        </label>
        <label htmlFor={`${id}-readonly`} className="flex items-center gap-2 text-muted-foreground">
          <Checkbox id={`${id}-readonly`} defaultChecked readOnly>
            <CheckboxIndicator />
          </Checkbox>
          Inherited permission
        </label>
        <label htmlFor={`${id}-disabled`} className="flex items-center gap-2 text-muted-foreground">
          <Checkbox id={`${id}-disabled`} disabled>
            <CheckboxIndicator />
          </Checkbox>
          Admin access
        </label>
      </div>
    </div>
  );
}

export { CheckboxStatesDemo };

'use client';

import { useId, useState } from 'react';
import { Checkbox, CheckboxIndicator, type CheckedState } from '@/components/library/checkbox';
import { Label } from '@/components/library/label';

function CheckboxStatesDemo() {
  const id = useId();
  const [checked, setChecked] = useState<CheckedState>('indeterminate');

  return (
    <div className="grid gap-5 text-sm">
      <div className="grid gap-3">
        <Label htmlFor={`${id}-mixed`} className="flex cursor-pointer items-center gap-2">
          <Checkbox id={`${id}-mixed`} checked={checked} onCheckedChange={setChecked}>
            <CheckboxIndicator keepMounted animated={false} />
          </Checkbox>
          Partial selection
        </Label>
        <Label htmlFor={`${id}-readonly`} className="flex items-center gap-2 text-muted-foreground">
          <Checkbox id={`${id}-readonly`} defaultChecked readOnly>
            <CheckboxIndicator />
          </Checkbox>
          Inherited permission
        </Label>
        <Label htmlFor={`${id}-disabled`} className="flex items-center gap-2 text-muted-foreground">
          <Checkbox id={`${id}-disabled`} disabled>
            <CheckboxIndicator />
          </Checkbox>
          Admin access
        </Label>
      </div>
    </div>
  );
}

export { CheckboxStatesDemo };

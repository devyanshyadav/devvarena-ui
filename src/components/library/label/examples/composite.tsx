'use client';

import { useId } from 'react';
import { Label } from '@/components/library/label';
import { Radio, RadioGroup } from '@/components/library/radio';

function LabelCompositeDemo() {
  const groupId = useId();

  return (
    <div className="grid gap-2">
      <Label htmlFor={groupId} className="text-sm font-medium">
        Shipping speed
      </Label>
      <RadioGroup id={groupId} defaultValue="standard" className="grid gap-3">
        <Label className="flex items-center gap-2 text-sm">
          <Radio value="standard" />
          Standard delivery
        </Label>
        <Label className="flex items-center gap-2 text-sm">
          <Radio value="express" />
          Express delivery
        </Label>
      </RadioGroup>
    </div>
  );
}

export { LabelCompositeDemo };

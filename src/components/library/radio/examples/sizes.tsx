'use client';

import { useId, useState } from 'react';
import { Label } from '@/components/library/label';
import { Radio, RadioGroup } from '@/components/library/radio';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/devvarena-ui';

function RadioSizesDemo() {
  const id = useId();
  const [size, setSize] = useState<StandardControlSize>('sm');

  return (
    <ExampleSizeLayout label="Radio size" size={size} onSizeChange={setSize}>
      <RadioGroup
        size={size}
        defaultValue="weekly"
        aria-label="Digest frequency"
        className="grid gap-3"
      >
        <Label htmlFor={`${id}-weekly`} className="flex items-center gap-3 text-sm">
          <Radio id={`${id}-weekly`} value="weekly" />
          Weekly digest
        </Label>
        <Label htmlFor={`${id}-monthly`} className="flex items-center gap-3 text-sm">
          <Radio id={`${id}-monthly`} value="monthly" />
          Monthly digest
        </Label>
      </RadioGroup>
    </ExampleSizeLayout>
  );
}

export { RadioSizesDemo };

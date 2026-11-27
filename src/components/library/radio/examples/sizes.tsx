'use client';

import { useId, useState } from 'react';
import { Radio, RadioGroup } from '@/components/library/radio';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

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
        <label htmlFor={`${id}-weekly`} className="flex items-center gap-3 text-sm">
          <Radio id={`${id}-weekly`} value="weekly" />
          Weekly digest
        </label>
        <label htmlFor={`${id}-monthly`} className="flex items-center gap-3 text-sm">
          <Radio id={`${id}-monthly`} value="monthly" />
          Monthly digest
        </label>
      </RadioGroup>
    </ExampleSizeLayout>
  );
}

export { RadioSizesDemo };

'use client';

import { useId, useState } from 'react';
import { Checkbox } from '@/components/library/checkbox';
import { Label } from '@/components/library/label';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/devvarena-ui';

function CheckboxSizesDemo() {
  const id = useId();
  const [size, setSize] = useState<StandardControlSize>('sm');

  return (
    <ExampleSizeLayout label="Checkbox size" size={size} onSizeChange={setSize}>
      <Label htmlFor={id} className="inline-flex items-center gap-3 text-sm">
        <Checkbox id={id} size={size} defaultChecked />
        Email me when a report is ready
      </Label>
    </ExampleSizeLayout>
  );
}

export { CheckboxSizesDemo };

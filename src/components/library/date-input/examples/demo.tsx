'use client';

import { useState } from 'react';
import { DateInput } from '@/components/library/date-input';
import { DvCalendar } from '@/components/library/dv-icons';
import { Label } from '@/components/library/label';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/devvarena-ui';

function DateInputDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');
  const [value, setValue] = useState<string | null>('2026-11-02');

  return (
    <ExampleSizeLayout label="DateInput size" size={size} onSizeChange={setSize}>
      <div className="grid justify-items-start gap-2">
        <Label htmlFor="date-input-demo">Start date</Label>
        <DateInput
          id="date-input-demo"
          size={size}
          icon={<DvCalendar />}
          value={value}
          onValueChange={setValue}
        />
        <p className="m-0 text-xs text-muted-foreground">Value: {value ?? 'incomplete'}</p>
      </div>
    </ExampleSizeLayout>
  );
}

export { DateInputDemo };

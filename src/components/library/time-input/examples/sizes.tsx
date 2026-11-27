'use client';

import { useState } from 'react';
import { TimeInput } from '@/components/library/time-input';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function TimeInputSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Time input size" size={size} onSizeChange={setSize}>
      <TimeInput size={size} aria-label="Meeting time" defaultValue="09:30" />
    </ExampleSizeLayout>
  );
}

export { TimeInputSizesDemo };

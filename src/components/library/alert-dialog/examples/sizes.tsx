'use client';

import { useState } from 'react';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';
import { AlertDialogDemo } from './demo';

function AlertDialogSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');
  return (
    <ExampleSizeLayout label="Alert dialog size" size={size} onSizeChange={setSize}>
      <AlertDialogDemo size={size} />
    </ExampleSizeLayout>
  );
}

export { AlertDialogSizesDemo };

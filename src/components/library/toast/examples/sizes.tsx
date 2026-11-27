'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { createToaster, ToastRegion } from '@/components/library/toast';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function ToastSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');
  const [queue] = useState(() => createToaster());

  return (
    <ExampleSizeLayout label="Toast size" size={size} onSizeChange={setSize}>
      <Button
        onClick={() =>
          queue.info('Workspace updated', {
            description: 'Your settings are ready to use.',
          })
        }
      >
        Show toast
      </Button>
      <ToastRegion size={size} toaster={queue} />
    </ExampleSizeLayout>
  );
}

export { ToastSizesDemo };

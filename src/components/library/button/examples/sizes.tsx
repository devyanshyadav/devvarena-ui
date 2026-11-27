'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { PlusIcon } from '@/components/library/soft-icons';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function ButtonSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');
  const iconSize = size === 'md' ? 'icon' : (`icon-${size}` as const);

  return (
    <ExampleSizeLayout label="Button size" size={size} onSizeChange={setSize}>
      <div className="flex items-center gap-3">
        <Button size={size}>Create project</Button>
        <Button size={iconSize} variant="secondary" aria-label="Add item">
          <PlusIcon aria-hidden="true" />
        </Button>
      </div>
    </ExampleSizeLayout>
  );
}

export { ButtonSizesDemo };

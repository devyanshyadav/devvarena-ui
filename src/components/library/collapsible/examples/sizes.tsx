'use client';

import { useState } from 'react';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/components/library/collapsible';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function CollapsibleSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Collapsible size" size={size} onSizeChange={setSize}>
      <Collapsible size={size} variant="card" defaultOpen className="w-full max-w-sm">
        <CollapsibleTrigger>Delivery details</CollapsibleTrigger>
        <CollapsiblePanel separator>
          Standard delivery takes three to five business days.
        </CollapsiblePanel>
      </Collapsible>
    </ExampleSizeLayout>
  );
}

export { CollapsibleSizesDemo };

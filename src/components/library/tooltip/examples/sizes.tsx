'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from '@/components/library/tooltip';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function TooltipSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Tooltip size" size={size} onSizeChange={setSize}>
      <Tooltip size={size} defaultOpen>
        <TooltipTrigger render={<Button variant="outline" />}>Storage limit</TooltipTrigger>
        <TooltipContent>
          This workspace includes 10 GB of storage.
          <TooltipArrow />
        </TooltipContent>
      </Tooltip>
    </ExampleSizeLayout>
  );
}

export { TooltipSizesDemo };

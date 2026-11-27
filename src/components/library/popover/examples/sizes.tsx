'use client';

import { useState } from 'react';
import {
  Popover,
  PopoverBody,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/library/popover';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function PopoverSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Popover size" size={size} onSizeChange={setSize}>
      <Popover size={size}>
        <PopoverTrigger>Workspace details</PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Workspace details</PopoverTitle>
            <PopoverClose />
            <PopoverDescription>Manage access to this workspace.</PopoverDescription>
          </PopoverHeader>
          <PopoverBody>Members can invite teammates and share projects.</PopoverBody>
          <PopoverFooter className="justify-end">
            <PopoverClose variant="tertiary" size="sm">
              Done
            </PopoverClose>
          </PopoverFooter>
        </PopoverContent>
      </Popover>
    </ExampleSizeLayout>
  );
}

export { PopoverSizesDemo };

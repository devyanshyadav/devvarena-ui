'use client';

import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/library/dropdown-menu';
import { CaretDownIcon } from '@/components/library/soft-icons';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

const actions = ['Rename', 'Duplicate', 'Archive'];

function DropdownMenuSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Dropdown menu size" size={size} onSizeChange={setSize}>
      <DropdownMenu size={size}>
        <DropdownMenuTrigger>
          Project actions <CaretDownIcon aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {actions.map((label) => (
            <DropdownMenuItem key={label}>{label}</DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </ExampleSizeLayout>
  );
}

export { DropdownMenuSizesDemo };

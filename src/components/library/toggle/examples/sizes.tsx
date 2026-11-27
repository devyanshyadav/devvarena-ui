'use client';

import { useState } from 'react';
import { Toggle, ToggleGroup } from '@/components/library/toggle';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function ToggleSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Toggle size" size={size} onSizeChange={setSize}>
      <ToggleGroup size={size} defaultValue={['grid']} aria-label="Project layout">
        <Toggle value="list">List</Toggle>
        <Toggle value="grid">Grid</Toggle>
      </ToggleGroup>
    </ExampleSizeLayout>
  );
}

export { ToggleSizesDemo };

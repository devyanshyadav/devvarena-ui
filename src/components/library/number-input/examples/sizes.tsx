'use client';

import { useState } from 'react';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from '@/components/library/number-input';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function NumberInputSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');
  return (
    <ExampleSizeLayout label="Number input size" size={size} onSizeChange={setSize}>
      <NumberInput size={size} defaultValue={4} min={0} max={20}>
        <NumberInputGroup>
          <NumberInputDecrement />
          <NumberInputControl aria-label="Seats" />
          <NumberInputIncrement />
        </NumberInputGroup>
      </NumberInput>
    </ExampleSizeLayout>
  );
}

export { NumberInputSizesDemo };

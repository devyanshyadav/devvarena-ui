'use client';

import { useState } from 'react';
import { Slider } from '@/components/library/slider';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function SliderSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Slider size" size={size} onSizeChange={setSize}>
      <div className="w-full max-w-xl space-y-4">
        <Slider
          variant="pill"
          label={`Pill · ${size}`}
          size={size}
          defaultValue={50}
          marks={[10, 20, 30, 40, 50, 60, 70, 80, 90]}
        />
        <Slider
          variant="cell"
          label={`Cell · ${size}`}
          size={size}
          defaultValue={68}
          format={(v) => `${v}%`}
        />
      </div>
    </ExampleSizeLayout>
  );
}

export { SliderSizesDemo };

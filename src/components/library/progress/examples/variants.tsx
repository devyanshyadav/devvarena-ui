'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  Progress,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
  type ProgressVariant,
} from '@/components/library/progress';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

const variants = [
  { variant: 'segmented', label: 'Files migrated' },
  { variant: 'circular', label: 'Migration progress' },
  { variant: 'linear', label: 'Upload progress' },
] satisfies { variant: ProgressVariant; label: string }[];

function ProgressVariantsDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');
  const [value, setValue] = useState(50);

  return (
    <ExampleSizeLayout label="Progress size" size={size} onSizeChange={setSize}>
      <div className="grid w-full max-w-sm gap-5">
        <div className="flex flex-col items-center justify-center divide-y *:py-5">
          {variants.map(({ variant, label }) => (
            <Progress
              key={variant}
              variant={variant}
              size={size}
              aria-label={label}
              value={value}
              showValueMarker
            >
              <ProgressLabel>{label}</ProgressLabel>
              <ProgressValue />

              <ProgressTrack />
            </Progress>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            disabled={value === 100}
            onClick={() => setValue((current) => Math.min(100, current + 10))}
          >
            Advance
          </Button>
          <Button size="sm" variant="secondary" onClick={() => setValue(0)}>
            Reset
          </Button>
        </div>
      </div>
    </ExampleSizeLayout>
  );
}

export { ProgressVariantsDemo };

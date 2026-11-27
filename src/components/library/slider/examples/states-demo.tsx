'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { createSliderController, Slider } from '@/components/library/slider';

const thresholdController = createSliderController<number>();

export function SliderStatesDemo() {
  const [threshold, setThreshold] = useState(85);
  const invalid = threshold > 80;

  return (
    <div className="grid w-full max-w-lg gap-4">
      <Slider variant="pill" label="Disabled (pill)" defaultValue={40} disabled />
      <Slider variant="cell" label="Disabled (cell)" defaultValue={40} disabled />
      <Slider variant="pill" label="Read-only" defaultValue={65} readOnly />
      <div className="space-y-1.5">
        <Slider
          variant="pill"
          controller={thresholdController}
          label="CPU alert threshold"
          value={threshold}
          onValueChange={setThreshold}
          aria-invalid={invalid || undefined}
          format={(v) => `${v}%`}
        />
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className={invalid ? 'text-destructive' : 'text-muted-foreground'}>
            {invalid ? 'Threshold must be 80% or lower.' : 'Threshold is within safe limits.'}
          </span>
          <Button variant="outline" size="xs" onClick={() => thresholdController.focus()}>
            Focus slider
          </Button>
        </div>
      </div>
    </div>
  );
}

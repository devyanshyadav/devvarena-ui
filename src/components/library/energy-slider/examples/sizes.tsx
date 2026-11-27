'use client';

import { useState } from 'react';
import {
  EnergySlider,
  EnergySliderControl,
  EnergySliderHeader,
  EnergySliderIndicator,
  EnergySliderLabel,
  EnergySliderThumb,
  EnergySliderTrack,
  EnergySliderValue,
} from '@/components/library/energy-slider';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

const steps = [
  { label: 'Eco', color: '#34d399' },
  { label: 'Balanced', color: '#38bdf8' },
  { label: 'Turbo', color: '#f97316' },
];

export function EnergySliderSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Energy slider size" size={size} onSizeChange={setSize}>
      <div className="w-full max-w-md rounded-lg border border-border bg-card p-6 shadow-sm">
        <EnergySlider steps={steps} defaultValue={1} size={size} name={`energy-${size}`}>
          <EnergySliderHeader>
            <EnergySliderLabel>Performance mode</EnergySliderLabel>
            <EnergySliderValue />
          </EnergySliderHeader>
          <EnergySliderControl>
            <EnergySliderTrack>
              <EnergySliderIndicator />
              <EnergySliderThumb />
            </EnergySliderTrack>
          </EnergySliderControl>
        </EnergySlider>
      </div>
    </ExampleSizeLayout>
  );
}

'use client';
import { useId, useState } from 'react';
import { Button } from '@/components/library/button';
import { DvBolt } from '@/components/library/dv-icons';
import {
  EnergySlider,
  EnergySliderControl,
  EnergySliderDescription,
  EnergySliderHeader,
  EnergySliderIndicator,
  EnergySliderLabel,
  EnergySliderThumb,
  EnergySliderTrack,
  EnergySliderValue,
} from '@/components/library/energy-slider';

export function EnergySliderControlledDemo() {
  const id = useId();
  const [value, setValue] = useState(0);
  return (
    <div className="w-full max-w-sm space-y-6">
      <EnergySlider
        value={value}
        onValueChange={setValue}
        steps={[
          { label: 'Eco', color: '#99ff9b' },
          { label: 'Standard', color: '#99ff9b' },
          { label: 'Turbo', color: '#99ff9b' },
        ]}
        name="power"
      >
        <EnergySliderHeader>
          <EnergySliderLabel>Render power</EnergySliderLabel>
          <EnergySliderValue />
        </EnergySliderHeader>
        <EnergySliderControl>
          <EnergySliderTrack>
            <EnergySliderIndicator />
            <EnergySliderThumb aria-describedby={id}>
              <DvBolt />
            </EnergySliderThumb>
          </EnergySliderTrack>
        </EnergySliderControl>
        <EnergySliderDescription id={id}>
          A custom three-step scale with a consistent mint palette.
        </EnergySliderDescription>
      </EnergySlider>
      <Button variant="outline" onClick={() => setValue(0)}>
        Reset power
      </Button>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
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

const steps = [{ label: 'Light' }, { label: 'Balanced' }, { label: 'Deep' }];

export function EnergySliderFormDemo() {
  const [saved, setSaved] = useState<string | null>(null);

  return (
    <form
      className="grid w-full max-w-sm gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const effort = new FormData(event.currentTarget).get('effort');
        if (typeof effort === 'string') setSaved(effort);
      }}
    >
      <EnergySlider name="effort" steps={steps} defaultValue={1}>
        <EnergySliderHeader>
          <EnergySliderLabel>Processing effort</EnergySliderLabel>
          <EnergySliderValue />
        </EnergySliderHeader>
        <EnergySliderControl>
          <EnergySliderTrack>
            <EnergySliderIndicator />
            <EnergySliderThumb />
          </EnergySliderTrack>
        </EnergySliderControl>
      </EnergySlider>
      <div className="flex items-center gap-2">
        <Button type="submit">Save effort</Button>
        <Button type="reset" variant="outline">
          Reset
        </Button>
        {saved !== null && (
          <output className="text-sm text-muted-foreground">Saved index {saved}</output>
        )}
      </div>
    </form>
  );
}

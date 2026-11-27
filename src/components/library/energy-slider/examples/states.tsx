'use client';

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

const steps = [
  { label: 'Low', color: '#34d399' },
  { label: 'Medium', color: '#38bdf8' },
  { label: 'High', color: '#f59e0b' },
];

export function EnergySliderStatesDemo() {
  return (
    <div className="w-full max-w-md space-y-6">
      <EnergySlider steps={steps} defaultValue={1} disabled>
        <EnergySliderHeader>
          <EnergySliderLabel>Disabled</EnergySliderLabel>
          <EnergySliderValue />
        </EnergySliderHeader>
        <EnergySliderControl>
          <EnergySliderTrack>
            <EnergySliderIndicator />
            <EnergySliderThumb />
          </EnergySliderTrack>
        </EnergySliderControl>
        <EnergySliderDescription>
          Managed by workspace policy while battery saver is active.
        </EnergySliderDescription>
      </EnergySlider>

      <EnergySlider steps={steps} defaultValue={2} readOnly>
        <EnergySliderHeader>
          <EnergySliderLabel>Read-only</EnergySliderLabel>
          <EnergySliderValue />
        </EnergySliderHeader>
        <EnergySliderControl>
          <EnergySliderTrack>
            <EnergySliderIndicator />
            <EnergySliderThumb />
          </EnergySliderTrack>
        </EnergySliderControl>
        <EnergySliderDescription>
          Focusable for inspection, but value cannot be modified.
        </EnergySliderDescription>
      </EnergySlider>
    </div>
  );
}

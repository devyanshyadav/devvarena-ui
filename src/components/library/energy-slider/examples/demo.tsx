import {
  EnergySlider,
  EnergySliderControl,
  EnergySliderHeader,
  EnergySliderIndicator,
  EnergySliderLabel,
  EnergySliderScale,
  EnergySliderThumb,
  EnergySliderTrack,
  EnergySliderValue,
} from '@/components/library/energy-slider';

export function EnergySliderDemo() {
  return (
    <EnergySlider
      steps={[
        { label: 'Light', color: '#e8a4be' },
        { label: 'Balanced', color: '#f394c5' },
        { label: 'Focused', color: '#e67cdb' },
        { label: 'Deep', color: '#c38df5' },
        { label: 'Maximum', color: '#9b85ff' },
      ]}
      defaultValue={1}
      name="effort"
      className="w-full max-w-sm rounded-xl border border-border/30 bg-card p-4 md:p-6"
    >
      <EnergySliderHeader>
        <EnergySliderLabel>Effort</EnergySliderLabel>
        <EnergySliderValue />
      </EnergySliderHeader>
      <EnergySliderScale>
        <span>Faster</span>
        <span>More thorough</span>
      </EnergySliderScale>
      <EnergySliderControl>
        <EnergySliderTrack>
          <EnergySliderIndicator />
          <EnergySliderThumb />
        </EnergySliderTrack>
      </EnergySliderControl>
    </EnergySlider>
  );
}

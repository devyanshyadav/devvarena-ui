'use client';

import {
  Meter,
  MeterBreakdown,
  MeterLabel,
  MeterSegment,
  MeterTrack,
  MeterValue,
} from '@/components/library/meter';

function MeterSegmentedDemo() {
  return (
    <Meter value={65} aria-label="Storage used" className="w-full max-w-sm">
      <MeterLabel>Storage used</MeterLabel>
      <MeterValue />
      <MeterTrack className="h-3">
        <MeterBreakdown>
          <MeterSegment value={30} className="bg-chart-1" aria-label="Documents: 30%" />
          <MeterSegment value={20} className="bg-chart-2" aria-label="Images: 20%" />
          <MeterSegment value={15} className="bg-chart-3" aria-label="Other files: 15%" />
        </MeterBreakdown>
      </MeterTrack>
    </Meter>
  );
}

export { MeterSegmentedDemo };

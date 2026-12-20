'use client';

import { Heatmap } from '@/components/library/heatmap';

const teamSize = 6;
const columns = [
  { label: 'Monday', shortLabel: 'Mon' },
  { label: 'Tuesday', shortLabel: 'Tue' },
  { label: 'Wednesday', shortLabel: 'Wed' },
  { label: 'Thursday', shortLabel: 'Thu' },
  { label: 'Friday', shortLabel: 'Fri' },
];
const rows = [
  { label: '9 AM', values: [1, 2, 3, 2, 0] },
  { label: '10 AM', values: [3, 5, 6, 4, 2] },
  { label: '11 AM', values: [4, 6, 5, 6, 3] },
  { label: '1 PM', values: [2, 3, 4, 4, 1] },
  { label: '2 PM', values: [4, 5, 6, 4, null] },
  { label: '3 PM', values: [2, 4, 5, 3, null] },
];

function HeatmapAvailabilityDemo() {
  return (
    <Heatmap
      label="Design team availability (UTC)"
      valueLabel="Available"
      columns={columns}
      rows={rows}
      max={teamSize}
      formatValue={(value) => `${value} of ${teamSize}`}
      color="var(--chart-2)"
      className="w-full max-w-72"
    />
  );
}

export { HeatmapAvailabilityDemo };

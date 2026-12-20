'use client';

import { Heatmap } from '@/components/library/heatmap';

const columns = ['Build', 'Staging', 'Canary', 'Production'].map((label) => ({
  label,
  shortLabel: label === 'Production' ? 'Prod' : label,
}));
const rows = [
  { label: 'Checkout', values: [0, 0.4, 1.8, 2.4] },
  { label: 'Search', values: [0.1, 0.2, 0.3, 0.4] },
  { label: 'Accounts', values: [0, 0.3, 0.5, 0.5] },
  { label: 'Exports', values: [0.2, 0.8, 1.2, null] },
  { label: 'Billing', values: [0, 0.1, 0.2, 0.3] },
];

function HeatmapServiceHealthDemo() {
  return (
    <Heatmap
      label="Failed checks by service and rollout stage"
      valueLabel="Failure rate"
      columns={columns}
      rows={rows}
      max={2}
      formatValue={(value) => `${value}%`}
      color="var(--chart-3)"
      className="w-full max-w-80 [--heatmap-cell-width:2.75rem]"
    />
  );
}

export { HeatmapServiceHealthDemo };

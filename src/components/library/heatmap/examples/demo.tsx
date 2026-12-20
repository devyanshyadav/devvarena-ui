'use client';

import { Heatmap } from '@/components/library/heatmap';

const year = 2025;
const first = new Date(Date.UTC(year, 0, 1));
const start = 1 - first.getUTCDay();
const weeks = Math.ceil((365 + first.getUTCDay()) / 7);
const dateLabel = new Intl.DateTimeFormat('en-US', { dateStyle: 'full', timeZone: 'UTC' });
const monthLabel = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });
const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const columns = Array.from({ length: weeks }, (_, week) => {
  const sunday = new Date(Date.UTC(year, 0, start + week * 7));
  const saturday = new Date(Date.UTC(year, 0, start + week * 7 + 6));
  return {
    label: `Week of ${dateLabel.format(sunday)}`,
    shortLabel: sunday.getUTCMonth() !== saturday.getUTCMonth() ? monthLabel.format(saturday) : '',
  };
});
const rows = weekdays.map((label, day) => ({
  label,
  values: columns.map((_, week) => {
    const date = new Date(Date.UTC(year, 0, start + week * 7 + day));
    if (date.getUTCFullYear() !== year) return null;
    return {
      label: dateLabel.format(date),
      value: day === 0 || day === 6 ? (week + day) % 3 : (week * 7 + day * 3) % 13,
    };
  }),
}));

function HeatmapDemo() {
  return (
    <Heatmap
      label="Contributions in 2025"
      valueLabel="Contributions"
      columns={columns}
      rows={rows}
      max={12}
      className="w-full [--heatmap-cell-width:1rem]"
    />
  );
}

export { HeatmapDemo };

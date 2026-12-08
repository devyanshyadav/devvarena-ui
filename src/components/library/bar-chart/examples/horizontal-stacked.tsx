'use client';

import { BarChart } from '@/components/library/bar-chart';

const data = [
  { team: 'Platform', open: 14, inProgress: 12, resolved: 20 },
  { team: 'Identity', open: 8, inProgress: 10, resolved: 17 },
  { team: 'Growth', open: 7, inProgress: 6, resolved: 14 },
  { team: 'Billing', open: 4, inProgress: 5, resolved: 9 },
];

function BarChartHorizontalStackedDemo() {
  return (
    <BarChart
      label="Issue status by team"
      categoryKey="team"
      data={data}
      className="max-w-2xl"
      orientation="horizontal"
      mode="stacked"
      series={[
        { dataKey: 'open', label: 'Open' },
        { dataKey: 'inProgress', label: 'In progress' },
        { dataKey: 'resolved', label: 'Resolved' },
      ]}
    />
  );
}

export { BarChartHorizontalStackedDemo };

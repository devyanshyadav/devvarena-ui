'use client';

import { BarChart } from '@/components/library/bar-chart';

const data = [
  { category: 'Mon', low: 13, medium: 7, high: 3 },
  { category: 'Tue', low: 19, medium: 10, high: 2 },
  { category: 'Wed', low: 16, medium: 8, high: 5 },
  { category: 'Thu', low: 21, medium: 7, high: 4 },
];

function BarChartStackedDemo() {
  return (
    <BarChart
      label="Tickets by priority"
      categoryKey="category"
      data={data}
      className="max-w-2xl"
      mode="stacked"
      series={[
        { dataKey: 'low', label: 'Low' },
        { dataKey: 'medium', label: 'Medium' },
        { dataKey: 'high', label: 'High' },
      ]}
    />
  );
}

export { BarChartStackedDemo };

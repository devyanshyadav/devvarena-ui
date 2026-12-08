'use client';

import { BarChart } from '@/components/library/bar-chart';

const data = [
  { category: 'Jan', online: 52, retail: 31 },
  { category: 'Feb', online: 68, retail: 38 },
  { category: 'Mar', online: 60, retail: 43 },
  { category: 'Apr', online: 82, retail: 49 },
];

function BarChartGroupedDemo() {
  return (
    <BarChart
      label="Orders by channel"
      categoryKey="category"
      data={data}
      className="max-w-2xl"
      series={[
        { dataKey: 'online', label: 'Online' },
        { dataKey: 'retail', label: 'Retail' },
      ]}
    />
  );
}

export { BarChartGroupedDemo };

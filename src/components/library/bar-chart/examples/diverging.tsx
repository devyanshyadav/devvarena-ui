'use client';

import { BarChart } from '@/components/library/bar-chart';

const data = [
  { category: 'Jan', online: 18, retail: -8 },
  { category: 'Feb', online: -12, retail: 11 },
  { category: 'Mar', online: 23, retail: -7 },
  { category: 'Apr', online: -5, retail: 16 },
];

function BarChartDivergingDemo() {
  return (
    <BarChart
      label="Net change by channel"
      categoryKey="category"
      data={data}
      className="max-w-2xl"
      mode="stacked"
      referenceValue={0}
      series={[
        { dataKey: 'online', label: 'Online' },
        { dataKey: 'retail', label: 'Retail' },
      ]}
    />
  );
}

export { BarChartDivergingDemo };

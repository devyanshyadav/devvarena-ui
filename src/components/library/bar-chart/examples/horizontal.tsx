'use client';

import { BarChart } from '@/components/library/bar-chart';

const data = [
  { category: 'Platform', issues: 46 },
  { category: 'Identity', issues: 35 },
  { category: 'Growth', issues: 27 },
  { category: 'Billing', issues: 18 },
];

function BarChartHorizontalDemo() {
  return (
    <BarChart
      label="Issues by team"
      categoryKey="category"
      data={data}
      className="max-w-2xl"
      orientation="horizontal"
      showValues
      series={[{ dataKey: 'issues', label: 'Issues' }]}
    />
  );
}

export { BarChartHorizontalDemo };

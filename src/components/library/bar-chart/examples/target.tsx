'use client';

import { ReferenceLine } from 'recharts';
import { BarChart } from '@/components/library/bar-chart';

const data = [
  { category: 'Jan', revenue: 8 },
  { category: 'Feb', revenue: 11 },
  { category: 'Mar', revenue: 9 },
  { category: 'Apr', revenue: 14 },
  { category: 'May', revenue: 13 },
  { category: 'Jun', revenue: 16 },
];

function BarChartTargetDemo() {
  return (
    <BarChart
      label="Revenue against a $12,000 target"
      categoryKey="category"
      data={data}
      className="max-w-2xl"
      formatValue={(value) => `$${value}k`}
      series={[{ dataKey: 'revenue', label: 'Revenue' }]}
    >
      <ReferenceLine y={12} stroke="var(--muted-foreground)" strokeDasharray="5 4" />
      <ReferenceLine x="Apr" stroke="var(--muted-foreground)" strokeDasharray="5 4" />
    </BarChart>
  );
}

export { BarChartTargetDemo };

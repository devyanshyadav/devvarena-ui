'use client';

import { ReferenceLine } from 'recharts';
import { Bar, BarChart } from '@/components/library/bar-chart';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';

const data = [
  { category: 'Jan', revenue: 8 },
  { category: 'Feb', revenue: 11 },
  { category: 'Mar', revenue: 9 },
  { category: 'Apr', revenue: 14 },
  { category: 'May', revenue: 13 },
  { category: 'Jun', revenue: 16 },
];

const chartConfig = {
  revenue: { label: 'Revenue' },
} satisfies ChartConfig;

function BarChartTargetDemo() {
  return (
    <ChartContainer
      config={chartConfig}
      formatValue={(value) => `$${value}k`}
      className="max-w-2xl"
    >
      <BarChart data={data} categoryKey="category" label="Revenue against a $12,000 target">
        <ChartTooltip />
        <ChartLegend />
        <ReferenceLine y={12} stroke="var(--muted-foreground)" strokeDasharray="5 4" />
        <ReferenceLine x="Apr" stroke="var(--muted-foreground)" strokeDasharray="5 4" />
        <Bar dataKey="revenue" />
      </BarChart>
    </ChartContainer>
  );
}

export { BarChartTargetDemo };

'use client';

import { Bar, BarChart } from '@/components/library/bar-chart';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';

const data = [
  { category: 'Jan', online: 52, retail: 31 },
  { category: 'Feb', online: 68, retail: 38 },
  { category: 'Mar', online: 60, retail: 43 },
  { category: 'Apr', online: 82, retail: 49 },
];

const chartConfig = {
  online: { label: 'Online' },
  retail: { label: 'Retail' },
} satisfies ChartConfig;

function BarChartGroupedDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-2xl">
      <BarChart data={data} categoryKey="category" label="Orders by channel">
        <ChartTooltip />
        <ChartLegend />
        <Bar dataKey="online" />
        <Bar dataKey="retail" />
      </BarChart>
    </ChartContainer>
  );
}

export { BarChartGroupedDemo };

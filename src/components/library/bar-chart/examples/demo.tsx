'use client';

import { Bar, BarChart } from '@/components/library/bar-chart';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';

const data = [
  { category: 'Jan', orders: 84 },
  { category: 'Feb', orders: 106 },
  { category: 'Mar', orders: 91 },
  { category: 'Apr', orders: 132 },
  { category: 'May', orders: 119 },
  { category: 'Jun', orders: 146 },
];

const chartConfig = {
  orders: { label: 'Orders' },
} satisfies ChartConfig;

function BarChartDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-2xl">
      <BarChart data={data} categoryKey="category" label="Monthly orders">
        <ChartTooltip />
        <ChartLegend />
        <Bar dataKey="orders" />
      </BarChart>
    </ChartContainer>
  );
}

export { BarChartDemo };

'use client';

import { Bar, BarChart } from '@/components/library/bar-chart';
import {
  ChartBrush,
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
  { category: 'Jul', orders: 140 },
  { category: 'Aug', orders: 178 },
  { category: 'Sep', orders: 152 },
  { category: 'Oct', orders: 191 },
  { category: 'Nov', orders: 169 },
  { category: 'Dec', orders: 208 },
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
        <ChartBrush dataKey="category" overviewKey="orders" ariaLabel="Select order date range" />
      </BarChart>
    </ChartContainer>
  );
}

export { BarChartDemo };

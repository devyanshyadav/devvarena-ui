'use client';

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';
import { Line, LineChart } from '@/components/library/line-chart';

const data = [
  { month: 'Jan', desktop: 186, mobile: 112 },
  { month: 'Feb', desktop: 245, mobile: 164 },
  { month: 'Mar', desktop: 221, mobile: 190 },
  { month: 'Apr', desktop: 278, mobile: 225 },
  { month: 'May', desktop: 264, mobile: 248 },
  { month: 'Jun', desktop: 312, mobile: 290 },
];

const chartConfig = {
  desktop: { label: 'Desktop' },
  mobile: { label: 'Mobile' },
} satisfies ChartConfig;

function LineChartMultipleDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-2xl">
      <LineChart data={data} categoryKey="month" label="Desktop vs mobile sessions">
        <ChartTooltip />
        <ChartLegend />
        <Line dataKey="desktop" />
        <Line dataKey="mobile" />
      </LineChart>
    </ChartContainer>
  );
}

export { LineChartMultipleDemo };

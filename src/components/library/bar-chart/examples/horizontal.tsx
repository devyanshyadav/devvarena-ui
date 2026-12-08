'use client';

import { Bar, BarChart } from '@/components/library/bar-chart';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';

const data = [
  { category: 'Platform', issues: 46 },
  { category: 'Identity', issues: 35 },
  { category: 'Growth', issues: 27 },
  { category: 'Billing', issues: 18 },
];

const chartConfig = {
  issues: { label: 'Issues' },
} satisfies ChartConfig;

function BarChartHorizontalDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-2xl">
      <BarChart
        data={data}
        categoryKey="category"
        label="Issues by team"
        orientation="horizontal"
        showValues
      >
        <ChartTooltip />
        <ChartLegend />
        <Bar dataKey="issues" />
      </BarChart>
    </ChartContainer>
  );
}

export { BarChartHorizontalDemo };

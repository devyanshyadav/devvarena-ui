'use client';

import { Bar, BarChart, BarStack } from '@/components/library/bar-chart';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';

const data = [
  { category: 'Mon', low: 13, medium: 7, high: 3 },
  { category: 'Tue', low: 19, medium: 10, high: 2 },
  { category: 'Wed', low: 16, medium: 8, high: 5 },
  { category: 'Thu', low: 21, medium: 7, high: 4 },
];

const chartConfig = {
  low: { label: 'Low' },
  medium: { label: 'Medium' },
  high: { label: 'High' },
} satisfies ChartConfig;

function BarChartStackedDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-2xl">
      <BarChart data={data} categoryKey="category" label="Tickets by priority" mode="stacked">
        <ChartTooltip />
        <ChartLegend />
        <BarStack>
          <Bar dataKey="low" />
          <Bar dataKey="medium" />
          <Bar dataKey="high" />
        </BarStack>
      </BarChart>
    </ChartContainer>
  );
}

export { BarChartStackedDemo };

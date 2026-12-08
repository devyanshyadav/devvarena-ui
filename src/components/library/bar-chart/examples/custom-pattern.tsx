'use client';

import { pattern, patterns, ReferenceArea } from 'recharts';
import { Bar, BarChart } from '@/components/library/bar-chart';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';

const actual = pattern({ ...patterns.diagonal, color: 'var(--background)' });

const data = [
  { team: 'Platform', budget: 72, actual: 68 },
  { team: 'Growth', budget: 79, actual: 84 },
  { team: 'Support', budget: 54, actual: 58 },
  { team: 'Design', budget: 65, actual: 62 },
];

const chartConfig = {
  budget: { label: 'Budget' },
  actual: { label: 'Actual' },
} satisfies ChartConfig;

function BarChartCustomPatternDemo() {
  return (
    <ChartContainer config={chartConfig} formatValue={(value) => `${value}%`} className="max-w-2xl">
      <BarChart
        data={data}
        categoryKey="team"
        label="Budget utilization by team"
        orientation="horizontal"
      >
        <ChartTooltip />
        <ChartLegend />
        <ReferenceArea x1={60} x2={75} fill="var(--chart-2)" fillOpacity={0.1} stroke="none" />
        <Bar dataKey="budget" />
        <Bar dataKey="actual" fill={{ definition: actual }} />
      </BarChart>
    </ChartContainer>
  );
}

export { BarChartCustomPatternDemo };

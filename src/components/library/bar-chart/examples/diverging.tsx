'use client';

import { ReferenceLine } from 'recharts';
import { Bar, BarChart, BarStack } from '@/components/library/bar-chart';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';

const data = [
  { category: 'Jan', online: 18, retail: -8 },
  { category: 'Feb', online: -12, retail: 11 },
  { category: 'Mar', online: 23, retail: -7 },
  { category: 'Apr', online: -5, retail: 16 },
];

const chartConfig = {
  online: { label: 'Online' },
  retail: { label: 'Retail' },
} satisfies ChartConfig;

function BarChartDivergingDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-2xl">
      <BarChart data={data} categoryKey="category" label="Net change by channel" mode="stacked">
        <ChartTooltip />
        <ChartLegend />
        <ReferenceLine y={0} stroke="var(--muted-foreground)" strokeDasharray="5 4" />
        <BarStack>
          <Bar dataKey="online" />
          <Bar dataKey="retail" />
        </BarStack>
      </BarChart>
    </ChartContainer>
  );
}

export { BarChartDivergingDemo };

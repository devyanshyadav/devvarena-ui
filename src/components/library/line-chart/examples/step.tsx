'use client';

import { ReferenceLine } from 'recharts';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';
import { Line, LineChart } from '@/components/library/line-chart';

const data = [
  { month: 'Jan', uptime: 99.4 },
  { month: 'Feb', uptime: 99.7 },
  { month: 'Mar', uptime: 99.2 },
  { month: 'Apr', uptime: 99.8 },
  { month: 'May', uptime: 99.9 },
];

const chartConfig = {
  uptime: { label: 'Uptime', color: 'var(--chart-1)' },
} satisfies ChartConfig;

function LineChartStepDemo() {
  return (
    <ChartContainer config={chartConfig} formatValue={(value) => `${value}%`} className="max-w-2xl">
      <LineChart
        data={data}
        categoryKey="month"
        label="Monthly service uptime"
        yAxisProps={{ domain: [99, 100] }}
      >
        <ChartTooltip />
        <ChartLegend />
        <ReferenceLine y={99.5} stroke="var(--muted-foreground)" strokeDasharray="5 4" />
        <Line dataKey="uptime" type="step" />
      </LineChart>
    </ChartContainer>
  );
}

export { LineChartStepDemo };

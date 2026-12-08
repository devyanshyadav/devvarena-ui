'use client';

import { Area, AreaChart } from '@/components/library/area-chart';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';

const data = [
  { day: 'Mon', latency: 42 },
  { day: 'Tue', latency: 58 },
  { day: 'Wed', latency: 39 },
  { day: 'Thu', latency: 64 },
  { day: 'Fri', latency: 47 },
  { day: 'Sat', latency: 35 },
];

const chartConfig = {
  latency: { label: 'P95 Latency', color: 'var(--chart-2)' },
} satisfies ChartConfig;

function AreaChartStepDemo() {
  return (
    <ChartContainer
      config={chartConfig}
      formatValue={(value) => `${value}ms`}
      className="max-w-2xl"
    >
      <AreaChart data={data} categoryKey="day" label="API latency over the week">
        <ChartTooltip />
        <ChartLegend />
        <Area dataKey="latency" type="step" />
      </AreaChart>
    </ChartContainer>
  );
}

export { AreaChartStepDemo };

'use client';

import { Area, AreaChart } from '@/components/library/area-chart';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';

const data = [
  { month: 'Jan', visitors: 186 },
  { month: 'Feb', visitors: 305 },
  { month: 'Mar', visitors: 237 },
  { month: 'Apr', visitors: 273 },
  { month: 'May', visitors: 349 },
  { month: 'Jun', visitors: 412 },
];

const chartConfig = {
  visitors: { label: 'Visitors' },
} satisfies ChartConfig;

function AreaChartDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-2xl">
      <AreaChart data={data} categoryKey="month" label="Monthly visitors">
        <ChartTooltip />
        <ChartLegend />
        <Area dataKey="visitors" />
      </AreaChart>
    </ChartContainer>
  );
}

export { AreaChartDemo };

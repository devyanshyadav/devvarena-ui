'use client';

import { Area, AreaChart } from '@/components/library/area-chart';
import {
  ChartBrush,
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
  { month: 'Jul', visitors: 372 },
  { month: 'Aug', visitors: 430 },
  { month: 'Sep', visitors: 395 },
  { month: 'Oct', visitors: 462 },
  { month: 'Nov', visitors: 445 },
  { month: 'Dec', visitors: 510 },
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
        <ChartBrush dataKey="month" overviewKey="visitors" ariaLabel="Select visitor date range" />
      </AreaChart>
    </ChartContainer>
  );
}

export { AreaChartDemo };

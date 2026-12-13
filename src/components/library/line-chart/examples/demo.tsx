'use client';

import {
  ChartBrush,
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';
import { Line, LineChart } from '@/components/library/line-chart';

const data = [
  { month: 'Jan', signups: 124 },
  { month: 'Feb', signups: 168 },
  { month: 'Mar', signups: 152 },
  { month: 'Apr', signups: 218 },
  { month: 'May', signups: 254 },
  { month: 'Jun', signups: 296 },
  { month: 'Jul', signups: 282 },
  { month: 'Aug', signups: 324 },
  { month: 'Sep', signups: 306 },
  { month: 'Oct', signups: 358 },
  { month: 'Nov', signups: 337 },
  { month: 'Dec', signups: 381 },
];

const chartConfig = {
  signups: { label: 'Signups' },
} satisfies ChartConfig;

function LineChartDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-2xl">
      <LineChart data={data} categoryKey="month" label="Monthly signups">
        <ChartTooltip />
        <ChartLegend />
        <Line dataKey="signups" />
        <ChartBrush dataKey="month" overviewKey="signups" ariaLabel="Select signup date range" />
      </LineChart>
    </ChartContainer>
  );
}

export { LineChartDemo };

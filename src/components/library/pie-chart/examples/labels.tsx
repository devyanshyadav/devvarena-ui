'use client';

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';
import { Pie, PieChart } from '@/components/library/pie-chart';

const data = [
  { plan: 'enterprise', revenue: 48 },
  { plan: 'pro', revenue: 32 },
  { plan: 'starter', revenue: 20 },
];

const chartConfig = {
  enterprise: { label: 'Enterprise' },
  pro: { label: 'Pro' },
  starter: { label: 'Starter' },
} satisfies ChartConfig;

function PieChartLabelsDemo() {
  return (
    <ChartContainer config={chartConfig} formatValue={(value) => `${value}%`} className="max-w-md">
      <PieChart label="Revenue share by plan" data={data}>
        <ChartTooltip />
        <ChartLegend />
        <Pie
          data={data}
          dataKey="revenue"
          nameKey="plan"
          outerRadius="70%"
          label={({ name, value }) =>
            `${chartConfig[name as keyof typeof chartConfig]?.label ?? name}: ${value}%`
          }
          labelLine={false}
        />
      </PieChart>
    </ChartContainer>
  );
}

export { PieChartLabelsDemo };

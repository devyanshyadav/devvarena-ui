'use client';

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';
import { Pie, PieCenterLabel, PieChart } from '@/components/library/pie-chart';

const data = [
  { channel: 'organic', users: 420 },
  { channel: 'direct', users: 310 },
  { channel: 'referral', users: 245 },
  { channel: 'social', users: 150 },
];

const totalUsers = data.reduce((sum, item) => sum + item.users, 0);

const chartConfig = {
  organic: { label: 'Organic' },
  direct: { label: 'Direct' },
  referral: { label: 'Referral' },
  social: { label: 'Social' },
} satisfies ChartConfig;

function PieChartDonutDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-md">
      <PieChart label="Users by acquisition channel" data={data}>
        <ChartTooltip />
        <ChartLegend />
        <Pie data={data} dataKey="users" nameKey="channel" variant="donut">
          <PieCenterLabel value={totalUsers.toLocaleString()} label="Users" />
        </Pie>
      </PieChart>
    </ChartContainer>
  );
}

export { PieChartDonutDemo };

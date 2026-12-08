'use client';

import { Area, AreaChart } from '@/components/library/area-chart';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';

const data = [
  { month: 'Jan', desktop: 186, mobile: 120, tablet: 45 },
  { month: 'Feb', desktop: 305, mobile: 200, tablet: 65 },
  { month: 'Mar', desktop: 237, mobile: 170, tablet: 52 },
  { month: 'Apr', desktop: 273, mobile: 210, tablet: 70 },
];

const chartConfig = {
  desktop: { label: 'Desktop' },
  mobile: { label: 'Mobile' },
  tablet: { label: 'Tablet' },
} satisfies ChartConfig;

function AreaChartPercentDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-2xl">
      <AreaChart data={data} categoryKey="month" label="Traffic share by device" mode="percent">
        <ChartTooltip />
        <ChartLegend />
        <Area dataKey="desktop" />
        <Area dataKey="mobile" />
        <Area dataKey="tablet" />
      </AreaChart>
    </ChartContainer>
  );
}

export { AreaChartPercentDemo };

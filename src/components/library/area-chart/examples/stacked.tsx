'use client';

import { Area, AreaChart } from '@/components/library/area-chart';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';

const data = [
  { month: 'Jan', desktop: 186, mobile: 80 },
  { month: 'Feb', desktop: 305, mobile: 200 },
  { month: 'Mar', desktop: 237, mobile: 120 },
  { month: 'Apr', desktop: 273, mobile: 190 },
  { month: 'May', desktop: 209, mobile: 130 },
  { month: 'Jun', desktop: 314, mobile: 210 },
];

const chartConfig = {
  desktop: { label: 'Desktop' },
  mobile: { label: 'Mobile' },
} satisfies ChartConfig;

function AreaChartStackedDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-2xl">
      <AreaChart data={data} categoryKey="month" label="Stacked traffic by device" mode="stacked">
        <ChartTooltip />
        <ChartLegend />
        <Area dataKey="desktop" />
        <Area dataKey="mobile" />
      </AreaChart>
    </ChartContainer>
  );
}

export { AreaChartStackedDemo };

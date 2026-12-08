'use client';

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';
import { Pie, PieCenterLabel, PieChart } from '@/components/library/pie-chart';

const sliceColors = {
  desktop: 'var(--chart-1)',
  mobile: 'var(--chart-2)',
  tablet: 'var(--chart-3)',
  other: 'var(--chart-4)',
} as const;

const data = [
  { device: 'desktop', visitors: 480, fill: 'url(#pie-grad-desktop)' },
  { device: 'mobile', visitors: 360, fill: 'url(#pie-grad-mobile)' },
  { device: 'tablet', visitors: 190, fill: 'url(#pie-grad-tablet)' },
  { device: 'other', visitors: 95, fill: 'url(#pie-grad-other)' },
];

const totalVisitors = data.reduce((sum, item) => sum + item.visitors, 0);

const chartConfig = {
  desktop: { label: 'Desktop', color: sliceColors.desktop },
  mobile: { label: 'Mobile', color: sliceColors.mobile },
  tablet: { label: 'Tablet', color: sliceColors.tablet },
  other: { label: 'Other', color: sliceColors.other },
} satisfies ChartConfig;

function PieChartCustomGradientsDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-md">
      <PieChart label="Visitors by device with custom gradients" data={data}>
        <defs>
          {Object.entries(sliceColors).map(([key, color]) => (
            <linearGradient key={key} id={`pie-grad-${key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={`oklch(from ${color} calc(l + 0.14) calc(c * 1.1) h)`} />
              <stop offset="50%" stopColor={`oklch(from ${color} l calc(c * 1.25) h)`} />
              <stop
                offset="100%"
                stopColor={`oklch(from ${color} calc(l - 0.16) calc(c * 1.2) h)`}
              />
            </linearGradient>
          ))}
        </defs>
        <ChartTooltip />
        <ChartLegend />
        <Pie data={data} dataKey="visitors" nameKey="device" variant="donut">
          <PieCenterLabel value={totalVisitors.toLocaleString()} label="Visitors" />
        </Pie>
      </PieChart>
    </ChartContainer>
  );
}

export { PieChartCustomGradientsDemo };

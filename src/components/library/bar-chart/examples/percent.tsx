'use client';

import { Bar, BarChart, BarStack } from '@/components/library/bar-chart';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';

const data = [
  { category: 'Jan', mobile: 64, desktop: 31, tablet: 5 },
  { category: 'Feb', mobile: 78, desktop: 41, tablet: 9 },
  { category: 'Mar', mobile: 83, desktop: 53, tablet: 12 },
  { category: 'Apr', mobile: 109, desktop: 44, tablet: 8 },
];

const chartConfig = {
  mobile: { label: 'Mobile' },
  desktop: { label: 'Desktop' },
  tablet: { label: 'Tablet' },
} satisfies ChartConfig;

function BarChartPercentDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-2xl">
      <BarChart data={data} categoryKey="category" label="Traffic by device" mode="percent">
        <ChartTooltip />
        <ChartLegend />
        <BarStack>
          <Bar dataKey="mobile" />
          <Bar dataKey="desktop" />
          <Bar dataKey="tablet" />
        </BarStack>
      </BarChart>
    </ChartContainer>
  );
}

export { BarChartPercentDemo };

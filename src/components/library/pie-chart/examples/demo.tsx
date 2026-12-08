'use client';

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';
import { Pie, PieChart } from '@/components/library/pie-chart';

const data = [
  { browser: 'chrome', visitors: 275 },
  { browser: 'safari', visitors: 200 },
  { browser: 'firefox', visitors: 187 },
  { browser: 'edge', visitors: 173 },
  { browser: 'other', visitors: 90 },
];

const chartConfig = {
  chrome: { label: 'Chrome' },
  safari: { label: 'Safari' },
  firefox: { label: 'Firefox' },
  edge: { label: 'Edge' },
  other: { label: 'Other' },
} satisfies ChartConfig;

function PieChartDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-md">
      <PieChart label="Visitors by browser" data={data}>
        <ChartTooltip />
        <ChartLegend />
        <Pie data={data} dataKey="visitors" nameKey="browser" />
      </PieChart>
    </ChartContainer>
  );
}

export { PieChartDemo };

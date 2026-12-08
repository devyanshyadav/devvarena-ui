'use client';

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';
import { Pie, PieChart } from '@/components/library/pie-chart';

const desktopData = [
  { browser: 'chrome', visitors: 275 },
  { browser: 'safari', visitors: 200 },
  { browser: 'firefox', visitors: 187 },
];

const mobileData = [
  { browser: 'chrome', visitors: 190 },
  { browser: 'safari', visitors: 240 },
  { browser: 'firefox', visitors: 95 },
];

const chartConfig = {
  chrome: { label: 'Chrome' },
  safari: { label: 'Safari' },
  firefox: { label: 'Firefox' },
} satisfies ChartConfig;

function PieChartStackedDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-md">
      <PieChart label="Desktop and mobile browser share" data={desktopData}>
        <ChartTooltip />
        <ChartLegend />
        <Pie data={desktopData} dataKey="visitors" nameKey="browser" outerRadius="52%" />
        <Pie
          data={mobileData}
          dataKey="visitors"
          nameKey="browser"
          innerRadius="62%"
          outerRadius="84%"
          paddingAngle={2}
        />
      </PieChart>
    </ChartContainer>
  );
}

export { PieChartStackedDemo };

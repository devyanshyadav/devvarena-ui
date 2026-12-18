'use client';

import { type ChartConfig, ChartContainer, ChartLegend } from '@/components/library/chart';
import { RadialBar, RadialChart, RadialTooltip } from '@/components/library/radial-chart';

const data = [{ period: 'This sprint', planned: 92, reviewed: 76, shipped: 58 }];
const config = {
  planned: { label: 'Planned' },
  reviewed: { label: 'Reviewed' },
  shipped: { label: 'Shipped' },
} satisfies ChartConfig;

function RadialChartComparisonDemo() {
  return (
    <ChartContainer config={config} formatValue={(value) => `${value}%`} className="h-80 max-w-lg">
      <RadialChart
        data={data}
        categoryKey="period"
        label="Sprint targets, planned 92 percent, reviewed 76 percent, shipped 58 percent"
        angleAxisProps={{ domain: [0, 100] }}
        barGap={6}
        innerRadius="28%"
        outerRadius="94%"
      >
        <RadialTooltip />
        <ChartLegend />
        <RadialBar dataKey="planned" />
        <RadialBar dataKey="reviewed" />
        <RadialBar dataKey="shipped" />
      </RadialChart>
    </ChartContainer>
  );
}

export { RadialChartComparisonDemo };

'use client';

import { type ChartConfig, ChartContainer } from '@/components/library/chart';
import { RadialBar, RadialChart, RadialTooltip } from '@/components/library/radial-chart';

import { ValueTransition } from '@/hooks/use-value-transition';

const data = [{ metric: 'Storage', used: 72 }];
const config = { used: { label: 'Storage used' } } satisfies ChartConfig;

function RadialChartDemo() {
  return (
    <ChartContainer config={config} formatValue={(value) => `${value}%`} className="max-w-sm">
      <RadialChart
        data={data}
        categoryKey="metric"
        label="Workspace storage, 72 percent used"
        angleAxisProps={{ domain: [0, 100] }}
        innerRadius="65%"
      >
        <RadialTooltip />
        <RadialBar dataKey="used" />
      </RadialChart>
      <div className="pointer-events-none absolute inset-0 grid place-content-center gap-1 text-center">
        <ValueTransition
          value={`${data[0].used}%`}
          animateOnMount
          className="font-semibold text-3xl"
        />
        <span className="text-muted-foreground">Storage used</span>
      </div>
    </ChartContainer>
  );
}

export { RadialChartDemo };

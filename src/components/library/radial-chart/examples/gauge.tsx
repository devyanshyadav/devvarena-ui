'use client';

import { type ChartConfig, ChartContainer } from '@/components/library/chart';
import { RadialBar, RadialChart, RadialTooltip } from '@/components/library/radial-chart';

import { ValueTransition } from '@/hooks/use-value-transition';

const data = [{ metric: 'Daily build minutes', consumed: 426 }];
const config = {
  consumed: { label: 'Build minutes used', color: 'var(--chart-2)' },
} satisfies ChartConfig;
const budget = 600;

function RadialChartGaugeDemo() {
  return (
    <ChartContainer
      config={config}
      formatValue={(value) => `${value} min`}
      className="h-52 max-w-sm"
    >
      <RadialChart
        data={data}
        categoryKey="metric"
        label="Daily build minutes, 426 of 600 used"
        angleAxisProps={{ domain: [0, budget] }}
        startAngle={180}
        endAngle={0}
        cy="78%"
        innerRadius="82%"
        outerRadius="125%"
      >
        <RadialTooltip />
        <RadialBar dataKey="consumed" />
      </RadialChart>
      <div className="pointer-events-none absolute inset-x-0 top-[78%] -translate-y-full space-y-1 text-center">
        <p className="font-semibold text-2xl">
          <ValueTransition value={data[0].consumed} animateOnMount /> min
        </p>
        <p className="text-muted-foreground">of {budget} min today</p>
      </div>
    </ChartContainer>
  );
}

export { RadialChartGaugeDemo };

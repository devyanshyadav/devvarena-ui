'use client';

import type { TooltipContentProps } from 'recharts';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
  useChart,
} from '@/components/library/chart';
import { Pie, PieChart } from '@/components/library/pie-chart';

const data = [
  { region: 'americas', share: 44 },
  { region: 'europe', share: 31 },
  { region: 'apac', share: 25 },
];

const chartConfig = {
  americas: { label: 'Americas' },
  europe: { label: 'Europe' },
  apac: { label: 'APAC' },
} satisfies ChartConfig;

function RegionTooltipCard({ active, payload }: Partial<TooltipContentProps>) {
  const { config } = useChart();
  if (!active || !payload?.length) return null;

  const entry = payload[0];
  const key = typeof entry?.name === 'string' ? entry.name : '';
  const item = config[key];

  return (
    <div
      role="status"
      className="grid min-w-36 gap-1.5 rounded-lg border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-sm"
    >
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="size-2.5 shrink-0 rounded-xs"
          style={{ backgroundColor: item?.resolvedColor }}
        />
        <span className="font-semibold">{item?.label ?? key}</span>
      </div>
      <div className="flex items-center justify-between text-muted-foreground">
        <span>Revenue share</span>
        <span className="font-medium text-popover-foreground tabular-nums">{entry?.value}%</span>
      </div>
    </div>
  );
}

function PieChartCustomTooltipDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-md">
      <PieChart label="Regional revenue share" data={data}>
        <ChartTooltip content={(props) => <RegionTooltipCard {...props} />} />
        <ChartLegend />
        <Pie data={data} dataKey="share" nameKey="region" variant="donut" />
      </PieChart>
    </ChartContainer>
  );
}

export { PieChartCustomTooltipDemo };

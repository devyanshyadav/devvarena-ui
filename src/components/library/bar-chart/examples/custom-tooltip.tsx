'use client';

import type { TooltipContentProps } from 'recharts';
import { Bar, BarChart } from '@/components/library/bar-chart';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
  useChart,
} from '@/components/library/chart';

const data = [
  { month: 'Jan', desktop: 186, mobile: 80 },
  { month: 'Feb', desktop: 305, mobile: 200 },
  { month: 'Mar', desktop: 237, mobile: 120 },
  { month: 'Apr', desktop: 273, mobile: 190 },
];

const chartConfig = {
  desktop: { label: 'Desktop', color: 'var(--chart-1)' },
  mobile: { label: 'Mobile', color: 'var(--chart-2)' },
} satisfies ChartConfig;

function RevenueTooltipCard({ active, label, payload }: Partial<TooltipContentProps>) {
  const { config } = useChart();

  if (!active || !payload?.length) return null;

  const total = payload.reduce(
    (sum, item) => sum + (typeof item.value === 'number' ? item.value : 0),
    0,
  );

  return (
    <div
      role="status"
      className="grid min-w-44 gap-2 rounded-lg border border-border bg-popover p-3 text-xs text-popover-foreground shadow-sm"
    >
      <div className="flex items-center justify-between gap-4 border-b border-border pb-1.5">
        <span className="font-semibold">{label}</span>
        <span className="text-muted-foreground">Traffic split</span>
      </div>
      <ul className="m-0 grid list-none gap-1.5 p-0">
        {payload.map(({ dataKey, name, value }) => {
          if (typeof dataKey !== 'string' || typeof value !== 'number') return null;
          const item = config[dataKey];
          const share = total > 0 ? Math.round((value / total) * 100) : 0;
          return (
            <li key={dataKey} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-2.5 shrink-0 rounded-xs"
                style={{ backgroundColor: item?.resolvedColor }}
              />
              <span className="text-muted-foreground">{item?.label ?? name}</span>
              <span className="ms-auto font-medium tabular-nums">
                {value}k <span className="text-muted-foreground">({share}%)</span>
              </span>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-between border-t border-border pt-1.5 font-semibold">
        <span>Total</span>
        <span className="tabular-nums">{total}k</span>
      </div>
    </div>
  );
}

function BarChartCustomTooltipDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-2xl">
      <BarChart data={data} categoryKey="month" label="Monthly traffic with custom tooltip">
        <ChartTooltip content={(props) => <RevenueTooltipCard {...props} />} />
        <ChartLegend />
        <Bar dataKey="desktop" />
        <Bar dataKey="mobile" />
      </BarChart>
    </ChartContainer>
  );
}

export { BarChartCustomTooltipDemo };

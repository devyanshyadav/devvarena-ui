'use client';

import type { TooltipContentProps } from 'recharts';
import { Area, AreaChart } from '@/components/library/area-chart';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
  useChart,
} from '@/components/library/chart';

const data = [
  { month: 'Jan', revenue: 42, target: 38 },
  { month: 'Feb', revenue: 51, target: 44 },
  { month: 'Mar', revenue: 48, target: 49 },
  { month: 'Apr', revenue: 63, target: 55 },
  { month: 'May', revenue: 72, target: 60 },
];

const chartConfig = {
  revenue: { label: 'Revenue', color: 'var(--chart-1)' },
  target: { label: 'Target', color: 'var(--chart-3)' },
} satisfies ChartConfig;

function RevenueAreaTooltip({ active, label, payload }: Partial<TooltipContentProps>) {
  const { config } = useChart();
  if (!active || !payload?.length) return null;

  return (
    <div
      role="status"
      className="grid min-w-40 gap-1.5 rounded-lg border border-border bg-popover p-3 text-xs text-popover-foreground shadow-sm"
    >
      <p className="m-0 border-b border-border pb-1 font-semibold">{label}</p>
      <ul className="m-0 grid list-none gap-1 p-0">
        {payload.map(({ dataKey, name, value }) => {
          if (typeof dataKey !== 'string' || typeof value !== 'number') return null;
          const item = config[dataKey];
          return (
            <li key={dataKey} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-2.5 shrink-0 rounded-xs"
                style={{ backgroundColor: item?.resolvedColor }}
              />
              <span className="text-muted-foreground">{item?.label ?? name}</span>
              <span className="ms-auto font-medium tabular-nums">${value}k</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function AreaChartCustomTooltipDemo() {
  return (
    <ChartContainer
      config={chartConfig}
      formatValue={(value) => `$${value}k`}
      className="max-w-2xl"
    >
      <AreaChart data={data} categoryKey="month" label="Monthly revenue vs target">
        <ChartTooltip content={(props) => <RevenueAreaTooltip {...props} />} />
        <ChartLegend />
        <Area dataKey="revenue" />
        <Area dataKey="target" />
      </AreaChart>
    </ChartContainer>
  );
}

export { AreaChartCustomTooltipDemo };

'use client';

import type { TooltipContentProps } from 'recharts';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
  useChart,
} from '@/components/library/chart';
import { Line, LineChart } from '@/components/library/line-chart';

const data = [
  { month: 'Jan', actual: 42, forecast: 40 },
  { month: 'Feb', actual: 56, forecast: 48 },
  { month: 'Mar', actual: 51, forecast: 54 },
  { month: 'Apr', actual: 69, forecast: 62 },
  { month: 'May', actual: 78, forecast: 70 },
];

const chartConfig = {
  actual: { label: 'Actual', color: 'var(--chart-1)' },
  forecast: { label: 'Forecast', color: 'var(--chart-4)' },
} satisfies ChartConfig;

function ForecastLineTooltip({ active, label, payload }: Partial<TooltipContentProps>) {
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

function LineChartCustomTooltipDemo() {
  return (
    <ChartContainer
      config={chartConfig}
      formatValue={(value) => `$${value}k`}
      className="max-w-2xl"
    >
      <LineChart data={data} categoryKey="month" label="Actual vs forecast revenue">
        <ChartTooltip content={(props) => <ForecastLineTooltip {...props} />} />
        <ChartLegend />
        <Line dataKey="actual" />
        <Line dataKey="forecast" strokeDasharray="4 4" />
      </LineChart>
    </ChartContainer>
  );
}

export { LineChartCustomTooltipDemo };

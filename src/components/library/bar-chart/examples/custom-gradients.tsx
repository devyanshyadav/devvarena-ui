'use client';

import { linearGradient } from 'recharts';
import { Bar, BarChart } from '@/components/library/bar-chart';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';

const data = [
  { month: 'Jan', actual: 58, forecast: 64 },
  { month: 'Feb', actual: 72, forecast: 77 },
  { month: 'Mar', actual: 88, forecast: 81 },
  { month: 'Apr', actual: 96, forecast: 89 },
];

const actualColor = 'var(--chart-1)';
const forecastColor = 'var(--chart-4)';

function revenueGradient(color: string) {
  return linearGradient({
    stops: [
      {
        offset: 0,
        color: `oklch(from ${color} calc(l + 0.16) calc(c * 1.10) h)`,
      },
      {
        offset: 0.15,
        color: `oklch(from ${color} calc(l + 0.07) calc(c * 1.25) h)`,
      },
      {
        offset: 0.45,
        color: `oklch(from ${color} calc(l - 0.03) calc(c * 1.35) h)`,
      },
      {
        offset: 1,
        color: `oklch(from ${color} calc(l - 0.18) calc(c * 1.25) h)`,
      },
    ],
  });
}

const actualFill = revenueGradient(actualColor);
const forecastFill = revenueGradient(forecastColor);

const chartConfig = {
  actual: { label: 'Actual', color: actualColor },
  forecast: { label: 'Forecast', color: forecastColor },
} satisfies ChartConfig;

function BarChartCustomGradientsDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-2xl">
      <BarChart data={data} categoryKey="month" label="Actual and forecast revenue">
        <ChartTooltip />
        <ChartLegend />
        <Bar dataKey="actual" fill={{ color: actualColor, definition: actualFill }} />
        <Bar dataKey="forecast" fill={{ color: forecastColor, definition: forecastFill }} />
      </BarChart>
    </ChartContainer>
  );
}

export { BarChartCustomGradientsDemo };

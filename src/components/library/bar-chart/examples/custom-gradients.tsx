'use client';

import { linearGradient } from 'recharts';
import { BarChart } from '@/components/library/bar-chart';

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

function BarChartCustomGradientsDemo() {
  return (
    <BarChart
      label="Actual and forecast revenue"
      categoryKey="month"
      data={data}
      className="max-w-2xl"
      series={[
        {
          dataKey: 'actual',
          label: 'Actual',
          fill: { color: actualColor, definition: actualFill },
        },
        {
          dataKey: 'forecast',
          label: 'Forecast',
          fill: { color: forecastColor, definition: forecastFill },
        },
      ]}
    />
  );
}

export { BarChartCustomGradientsDemo };
'use client';

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';
import { Line, LineChart } from '@/components/library/line-chart';

const data = [
  { week: 'W1', score: 78 },
  { week: 'W2', score: 82 },
  { week: 'W3', score: 81 },
  { week: 'W4', score: 89 },
  { week: 'W5', score: 93 },
];

const chartConfig = {
  score: { label: 'Satisfaction', color: 'var(--chart-2)' },
} satisfies ChartConfig;

function LineChartDotsDemo() {
  return (
    <ChartContainer config={chartConfig} formatValue={(value) => `${value}%`} className="max-w-2xl">
      <LineChart data={data} categoryKey="week" label="Weekly customer satisfaction">
        <ChartTooltip />
        <ChartLegend />
        <Line
          dataKey="score"
          dot={{ r: 4, fill: 'var(--color-score)', stroke: 'var(--background)', strokeWidth: 2 }}
        />
      </LineChart>
    </ChartContainer>
  );
}

export { LineChartDotsDemo };

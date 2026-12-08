'use client';

import { Bar, BarChart, BarStack } from '@/components/library/bar-chart';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';

const data = [
  { team: 'Platform', open: 14, inProgress: 12, resolved: 20 },
  { team: 'Identity', open: 8, inProgress: 10, resolved: 17 },
  { team: 'Growth', open: 7, inProgress: 6, resolved: 14 },
  { team: 'Billing', open: 4, inProgress: 5, resolved: 9 },
];

const chartConfig = {
  open: { label: 'Open' },
  inProgress: { label: 'In progress' },
  resolved: { label: 'Resolved' },
} satisfies ChartConfig;

function BarChartHorizontalStackedDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-2xl">
      <BarChart
        data={data}
        categoryKey="team"
        label="Issue status by team"
        orientation="horizontal"
        mode="stacked"
      >
        <ChartTooltip />
        <ChartLegend />
        <BarStack>
          <Bar dataKey="open" />
          <Bar dataKey="inProgress" />
          <Bar dataKey="resolved" />
        </BarStack>
      </BarChart>
    </ChartContainer>
  );
}

export { BarChartHorizontalStackedDemo };

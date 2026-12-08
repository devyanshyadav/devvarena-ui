'use client';

import { type BarShapeProps, Rectangle } from 'recharts';
import { Bar, BarChart } from '@/components/library/bar-chart';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';

const data = [
  { week: 'Week 1', planned: 20, completed: 18 },
  { week: 'Week 2', planned: 24, completed: 22 },
  { week: 'Week 3', planned: 26, completed: 25 },
  { week: 'Week 4', planned: 29, completed: 28 },
];

function CapsuleBar(props: BarShapeProps) {
  return <Rectangle {...props} radius={Math.min(props.width, Math.abs(props.height)) / 2} />;
}

const chartConfig = {
  planned: { label: 'Planned' },
  completed: { label: 'Completed' },
} satisfies ChartConfig;

function BarChartCustomShapesDemo() {
  return (
    <ChartContainer config={chartConfig} className="max-w-2xl">
      <BarChart data={data} categoryKey="week" label="Planned and completed tasks">
        <ChartTooltip />
        <ChartLegend />
        <Bar dataKey="planned" shape={CapsuleBar} />
        <Bar dataKey="completed" shape={CapsuleBar} />
      </BarChart>
    </ChartContainer>
  );
}

export { BarChartCustomShapesDemo };

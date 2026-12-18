'use client';

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';
import { Radar, RadarChart } from '@/components/library/radar-chart';

const data = [
  { dimension: 'Speed', score: 86 },
  { dimension: 'Stability', score: 94 },
  { dimension: 'Coverage', score: 78 },
  { dimension: 'Clarity', score: 89 },
  { dimension: 'Support', score: 72 },
  { dimension: 'Adoption', score: 82 },
];

const config = { score: { label: 'Readiness score' } } satisfies ChartConfig;

function RadarChartDemo() {
  return (
    <ChartContainer config={config} className="h-80 max-w-lg">
      <RadarChart
        data={data}
        categoryKey="dimension"
        label="Release readiness by dimension"
        radiusAxisProps={{ domain: [0, 100] }}
      >
        <ChartTooltip cursor={false} />
        <ChartLegend />
        <Radar dataKey="score" />
      </RadarChart>
    </ChartContainer>
  );
}

export { RadarChartDemo };

'use client';

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';
import { Radar, RadarChart } from '@/components/library/radar-chart';

const data = [
  { dimension: 'Speed', current: 88, previous: 70 },
  { dimension: 'Stability', current: 92, previous: 81 },
  { dimension: 'Coverage', current: 76, previous: 65 },
  { dimension: 'Clarity', current: 84, previous: 79 },
  { dimension: 'Support', current: 80, previous: 84 },
  { dimension: 'Adoption', current: 90, previous: 73 },
];

const config = {
  current: { label: 'Current release' },
  previous: { label: 'Previous release' },
} satisfies ChartConfig;

function RadarChartComparisonDemo() {
  return (
    <ChartContainer config={config} className="h-80 max-w-lg">
      <RadarChart
        data={data}
        categoryKey="dimension"
        label="Readiness scores for the current and previous releases"
        radiusAxisProps={{ domain: [0, 100] }}
      >
        <ChartTooltip cursor={false} />
        <ChartLegend />
        <Radar dataKey="current" />
        <Radar dataKey="previous" fillOpacity={0.55} strokeDasharray="4 3" />
      </RadarChart>
    </ChartContainer>
  );
}

export { RadarChartComparisonDemo };

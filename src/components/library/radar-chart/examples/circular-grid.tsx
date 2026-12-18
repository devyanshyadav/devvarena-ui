'use client';

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';
import { Radar, RadarChart } from '@/components/library/radar-chart';

const data = [
  { dimension: 'Depth', score: 4 },
  { dimension: 'Reach', score: 5 },
  { dimension: 'Trust', score: 3 },
  { dimension: 'Recall', score: 4 },
  { dimension: 'Clarity', score: 3 },
];

const config = { score: { label: 'Campaign rating' } } satisfies ChartConfig;

function formatRating(value: number) {
  return `${value} / 5`;
}

function RadarChartCircularGridDemo() {
  return (
    <ChartContainer config={config} formatValue={formatRating} className="h-80 max-w-lg">
      <RadarChart
        data={data}
        categoryKey="dimension"
        label="Campaign ratings on a five-point scale"
        gridProps={{ gridType: 'circle', radialLines: false }}
        radiusAxisProps={{ domain: [0, 5], ticks: [1, 2, 3, 4, 5] }}
      >
        <ChartTooltip cursor={false} />
        <ChartLegend />
        <Radar dataKey="score" fillOpacity={0.65} dot={{ r: 3 }} />
      </RadarChart>
    </ChartContainer>
  );
}

export { RadarChartCircularGridDemo };

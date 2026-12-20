'use client';

import { type ChartConfig, ChartContainer, ChartLegend } from '@/components/library/chart';
import { Scatter, ScatterChart, ScatterTooltip } from '@/components/library/scatter-chart';

const organic = [
  { period: 'Organic · Week 1', orderValue: 84, conversion: 2.9 },
  { period: 'Organic · Week 2', orderValue: 91, conversion: 3.2 },
  { period: 'Organic · Week 3', orderValue: 72, conversion: 2.7 },
  { period: 'Organic · Week 4', orderValue: 97, conversion: 3.7 },
];
const paid = [
  { period: 'Paid · Week 1', orderValue: 112, conversion: 1.8 },
  { period: 'Paid · Week 2', orderValue: 105, conversion: 2.2 },
  { period: 'Paid · Week 3', orderValue: 128, conversion: 2.1 },
  { period: 'Paid · Week 4', orderValue: 116, conversion: 2.6 },
];
const config = {
  organic: { label: 'Organic search' },
  paid: { label: 'Paid search' },
} satisfies ChartConfig;

function ScatterChartComparisonDemo() {
  return (
    <ChartContainer config={config} className="h-80 max-w-2xl">
      <ScatterChart
        label="Conversion rate versus average order value by traffic source"
        xAxisProps={{ dataKey: 'orderValue', name: 'Order value', unit: ' USD', domain: [60, 140] }}
        yAxisProps={{ dataKey: 'conversion', name: 'Conversion rate', unit: '%', domain: [1, 5] }}
      >
        <ScatterTooltip labelKey="period" />
        <ChartLegend />
        <Scatter seriesKey="organic" data={organic} />
        <Scatter seriesKey="paid" data={paid} />
      </ScatterChart>
    </ChartContainer>
  );
}

export { ScatterChartComparisonDemo };

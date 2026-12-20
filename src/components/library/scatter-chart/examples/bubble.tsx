'use client';

import { type ChartConfig, ChartContainer } from '@/components/library/chart';
import { Scatter, ScatterChart, ScatterTooltip } from '@/components/library/scatter-chart';

const data = [
  { channel: 'Email', orderValue: 78, conversion: 4.1, sessions: 7200 },
  { channel: 'Direct', orderValue: 96, conversion: 3.6, sessions: 15800 },
  { channel: 'Organic search', orderValue: 88, conversion: 2.9, sessions: 23000 },
  { channel: 'Paid search', orderValue: 122, conversion: 2.4, sessions: 11400 },
  { channel: 'Referral', orderValue: 108, conversion: 3.2, sessions: 4100 },
  { channel: 'Social', orderValue: 68, conversion: 1.8, sessions: 8300 },
];
const config = {
  channels: { label: 'Traffic channels', color: 'var(--chart-2)' },
} satisfies ChartConfig;

function ScatterChartBubbleDemo() {
  return (
    <ChartContainer config={config} className="h-72 max-w-2xl">
      <ScatterChart
        label="Conversion rate versus average order value, with bubble area showing traffic volume"
        xAxisProps={{ dataKey: 'orderValue', name: 'Order value', unit: ' USD', domain: [50, 140] }}
        yAxisProps={{ dataKey: 'conversion', name: 'Conversion rate', unit: '%', domain: [1, 5] }}
        zAxisProps={{
          dataKey: 'sessions',
          name: 'Sessions',
          domain: [0, 'dataMax'],
          range: [0, 900],
        }}
      >
        <ScatterTooltip labelKey="channel" />
        <Scatter seriesKey="channels" data={data} />
      </ScatterChart>
    </ChartContainer>
  );
}

export { ScatterChartBubbleDemo };

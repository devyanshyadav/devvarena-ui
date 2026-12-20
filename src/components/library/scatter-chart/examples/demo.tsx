'use client';

import { type ChartConfig, ChartContainer } from '@/components/library/chart';
import { Scatter, ScatterChart, ScatterTooltip } from '@/components/library/scatter-chart';

const endpoints = [
  { endpoint: '/health', size: 8, latency: 42 },
  { endpoint: '/users', size: 44, latency: 78 },
  { endpoint: '/orders', size: 83, latency: 115 },
  { endpoint: '/products', size: 128, latency: 142 },
  { endpoint: '/activity', size: 152, latency: 196 },
  { endpoint: '/search', size: 47, latency: 248 },
  { endpoint: '/reports', size: 224, latency: 208 },
  { endpoint: '/exports', size: 267, latency: 270 },
];

const config = { endpoints: { label: 'Endpoints' } } satisfies ChartConfig;

function ScatterChartDemo() {
  return (
    <ChartContainer config={config} className="h-72 max-w-2xl">
      <ScatterChart
        label="Median response time by endpoint payload size"
        xAxisProps={{ dataKey: 'size', name: 'Payload', unit: ' KB' }}
        yAxisProps={{ dataKey: 'latency', name: 'Response time', unit: ' ms' }}
      >
        <ScatterTooltip labelKey="endpoint" />
        <Scatter seriesKey="endpoints" data={endpoints} />
      </ScatterChart>
    </ChartContainer>
  );
}

export { ScatterChartDemo };

'use client';

import { useEffect, useState } from 'react';
import { Area, AreaChart } from '@/components/library/area-chart';
import { Button } from '@/components/library/button';
import { type ChartConfig, ChartContainer, ChartTooltip } from '@/components/library/chart';

const windowSize = 24;
const config = { requests: { label: 'Requests per second' } } satisfies ChartConfig;

function makeSample(second: number) {
  return {
    second,
    requests: Math.round(80 + 22 * Math.sin(second / 4) + 9 * Math.sin(second * 1.3)),
  };
}

const initialSamples = Array.from({ length: windowSize }, (_, second) => makeSample(second));

function AreaChartLiveDemo() {
  const [samples, setSamples] = useState(initialSamples);
  const [running, setRunning] = useState(true);
  const latest = samples[samples.length - 1];

  useEffect(() => {
    if (!running) return;

    const timer = window.setInterval(() => {
      setSamples((current) => [
        ...current.slice(1),
        makeSample(current[current.length - 1].second + 1),
      ]);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [running]);

  return (
    <div className="grid w-full max-w-2xl min-w-0 gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">Requests per second</p>
          <p className="text-2xl font-semibold tabular-nums">{latest.requests}</p>
        </div>
        <Button size="sm" variant="outline" onClick={() => setRunning(!running)}>
          {running ? 'Pause updates' : 'Resume updates'}
        </Button>
      </div>
      <ChartContainer config={config}>
        <AreaChart
          data={samples}
          categoryKey="second"
          label="Simulated request rate"
          xAxisProps={{ tickFormatter: (second: number) => `${second}s` }}
          yAxisProps={{ domain: [0, 120] }}
        >
          <ChartTooltip labelFormatter={(second) => `Sample time · ${second}s`} />
          <Area dataKey="requests" animationDuration={800} animationEasing="ease-in-out" />
        </AreaChart>
      </ChartContainer>
    </div>
  );
}

export { AreaChartLiveDemo };

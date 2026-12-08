'use client';

import type { BarShapeProps } from 'recharts';
import { Bar, BarChart } from '@/components/library/bar-chart';
import { type ChartConfig, ChartContainer, ChartTooltip } from '@/components/library/chart';

type ReturnRow = {
  asset: string;
  returnRate: number;
  highlight?: boolean;
};

const data: readonly ReturnRow[] = [
  { asset: 'Fixed Deposit', returnRate: 5.4 },
  { asset: 'Corporate Bonds', returnRate: 9.0 },
  { asset: 'Mutual Funds', returnRate: 11.0 },
  { asset: 'SuperInvest', returnRate: 21.0, highlight: true },
];

function IsometricPrismBar({ x, y, width, height, fillOpacity, payload }: BarShapeProps) {
  if (width <= 0 || height <= 0) return null;

  const row = payload as ReturnRow | undefined;
  const isHighlighted = Boolean(row?.highlight);

  const w = Math.min(width, 64);
  const left = x + (width - w) / 2;
  const right = left + w;
  const cx = left + w / 2;
  const depth = Math.min(w * 0.28, 16);
  const capBand = Math.min(6, height * 0.2);
  const topY = y + depth;
  const bottomY = y + height;

  const capBase = isHighlighted ? 'var(--chart-1)' : 'var(--foreground)';
  const capTop = isHighlighted
    ? `oklch(from ${capBase} calc(l + 0.04) c h)`
    : `oklch(from ${capBase} calc(l + 0.08) c h)`;
  const capLeft = capBase;
  const capRight = `oklch(from ${capBase} calc(l - 0.08) c h)`;
  const stroke = 'var(--foreground)';

  return (
    <g fillOpacity={fillOpacity} stroke={stroke} strokeWidth={1.25} strokeLinejoin="round">
      <polygon
        points={`${left},${topY + capBand} ${cx},${topY + depth + capBand} ${cx},${bottomY} ${left},${bottomY - depth}`}
        fill="var(--card)"
      />
      <polygon
        points={`${cx},${topY + depth + capBand} ${right},${topY + capBand} ${right},${bottomY - depth} ${cx},${bottomY}`}
        fill="var(--muted)"
      />
      <polygon
        points={`${left},${topY} ${cx},${topY + depth} ${cx},${topY + depth + capBand} ${left},${topY + capBand}`}
        fill={capLeft}
      />
      <polygon
        points={`${cx},${topY + depth} ${right},${topY} ${right},${topY + capBand} ${cx},${topY + depth + capBand}`}
        fill={capRight}
      />
      <polygon
        points={`${cx},${topY - depth} ${right},${topY} ${cx},${topY + depth} ${left},${topY}`}
        fill={capTop}
      />
    </g>
  );
}

const chartConfig = {
  returnRate: { label: 'Return', color: 'var(--chart-1)' },
} satisfies ChartConfig;

function BarChartCustomIsometricDemo() {
  return (
    <ChartContainer
      config={chartConfig}
      formatValue={(value) => `${value.toFixed(1)}%`}
      className="h-80 max-w-2xl"
    >
      <BarChart data={data} categoryKey="asset" label="Annualized return comparison" showValues>
        <ChartTooltip />
        <Bar dataKey="returnRate" shape={IsometricPrismBar} />
      </BarChart>
    </ChartContainer>
  );
}

export { BarChartCustomIsometricDemo };

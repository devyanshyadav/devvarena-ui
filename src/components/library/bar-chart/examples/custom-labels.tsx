'use client';

import { LabelList, type LabelProps } from 'recharts';
import { Bar, BarChart } from '@/components/library/bar-chart';
import { type ChartConfig, ChartContainer, ChartTooltip } from '@/components/library/chart';

type ChannelRow = {
  channel: string;
  conversion: number;
  delta: string;
};

const data: readonly ChannelRow[] = [
  { channel: 'Organic', conversion: 42, delta: '+4%' },
  { channel: 'Referral', conversion: 58, delta: '+9%' },
  { channel: 'Email', conversion: 74, delta: '+12%' },
  { channel: 'Direct', conversion: 63, delta: '+6%' },
];

const chartConfig = {
  conversion: { label: 'Conversion', color: 'var(--chart-1)' },
} satisfies ChartConfig;

function PillValueLabel({ x, y, width, value, index }: LabelProps) {
  const numX = Number(x ?? 0);
  const numY = Number(y ?? 0);
  const numW = Number(width ?? 0);
  const row = typeof index === 'number' ? data[index] : undefined;
  if (!numW || value == null) return null;

  const pillW = 54;
  const pillH = 20;
  const cx = numX + numW / 2;
  const top = numY - pillH - 6;

  return (
    <g pointerEvents="none">
      <rect
        x={cx - pillW / 2}
        y={top}
        width={pillW}
        height={pillH}
        rx={6}
        fill="var(--popover)"
        stroke="var(--border)"
      />
      <text
        x={cx}
        y={top + 13}
        textAnchor="middle"
        fill="var(--popover-foreground)"
        fontSize={11}
        fontWeight={600}
      >
        {value}% {row?.delta ?? ''}
      </text>
    </g>
  );
}

function CustomCategoryTick({
  x,
  y,
  payload,
}: {
  x?: number | string;
  y?: number | string;
  payload?: { value?: string };
}) {
  const row = data.find((item) => item.channel === payload?.value);
  return (
    <g transform={`translate(${Number(x ?? 0)},${Number(y ?? 0)})`}>
      <text
        x={0}
        y={14}
        textAnchor="middle"
        fill="var(--foreground)"
        fontSize={12}
        fontWeight={600}
      >
        {payload?.value}
      </text>
      <text x={0} y={29} textAnchor="middle" fill="var(--muted-foreground)" fontSize={11}>
        {row?.delta ?? ''}
      </text>
    </g>
  );
}

function BarChartCustomLabelsDemo() {
  return (
    <ChartContainer
      config={chartConfig}
      formatValue={(value) => `${value}%`}
      className="h-80 max-w-2xl"
    >
      <BarChart
        data={data}
        categoryKey="channel"
        label="Conversion rate by channel"
        xAxisProps={{
          height: 44,
          tick: (props) => <CustomCategoryTick {...props} />,
        }}
      >
        <ChartTooltip />
        <Bar dataKey="conversion">
          <LabelList dataKey="conversion" content={PillValueLabel} />
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}

export { BarChartCustomLabelsDemo };

'use client';

import { type ReactNode, useState } from 'react';
import {
  Bar,
  type BarProps,
  BarStack,
  CartesianGrid,
  LabelList,
  Legend,
  BarChart as RechartsBarChart,
  type RechartsFill,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  type TooltipContentProps,
  XAxis,
  YAxis,
} from 'recharts';
import { Button } from '@/components/library/button';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import { slidingHighlight } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

type NumericKey<Row> = {
  [Key in keyof Row]-?: Row[Key] extends number | null | undefined ? Key : never;
}[keyof Row] &
  string;

type BarChartSeries<Row> = {
  dataKey: NumericKey<Row>;
  label: string;
  /** A CSS color, including a theme variable such as var(--chart-3). */
  color?: string;
  fill?: RechartsFill;
  shape?: BarProps<Row>['shape'];
};

type BarChartProps<Row extends object> = {
  data: readonly Row[];
  categoryKey: Extract<keyof NoInfer<Row>, string>;
  series: readonly BarChartSeries<NoInfer<Row>>[];
  label: string;
  orientation?: 'vertical' | 'horizontal';
  mode?: 'grouped' | 'stacked' | 'percent';
  formatValue?: (value: number) => string;
  showLegend?: boolean;
  showValues?: boolean;
  referenceValue?: number;
  className?: string;
  children?: ReactNode;
};

const numberFormatter = new Intl.NumberFormat();
const percentFormatter = new Intl.NumberFormat(undefined, {
  style: 'percent',
  maximumFractionDigits: 0,
});

const seriesColors = [1, 2, 3, 4, 5].map(
  (index) =>
    `oklch(from var(--chart-${index}) calc(l - 0.055) calc(c * 1.35) h)`,
);

const axisStyle = {
  tickLine: false,
  axisLine: false,
  tick: { fill: 'var(--muted-foreground)', fontSize: 12 },
  tickMargin: 8,
} as const;

const barRadius = 4;
// Recharts supplies the active category geometry for both pointer and keyboard navigation.
function ChartCursor({
  x,
  y,
  width,
  height,
  payloadIndex,
}: {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  payloadIndex?: string | null;
}) {
  return (
    <rect
      data-slot="bar-chart-cursor"
      data-category-index={payloadIndex ?? ''}
      x={x}
      y={y}
      width={width}
      height={height}
      fill="none"
      stroke="none"
      pointerEvents="none"
    />
  );
}

function SeriesSwatch({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      className="size-2.5 shrink-0 rounded-[0.2rem]"
      style={{ backgroundColor: color }}
    />
  );
}

function BarChartLegend({
  series,
  selectedKey,
  onSelect,
}: {
  series: readonly { dataKey: string; label: string; color: string }[];
  selectedKey: string | null;
  onSelect: (key: string) => void;
}) {
  return (
    <ul
      aria-label="Chart legend"
      className="m-0 flex list-none flex-wrap justify-center gap-x-2 gap-y-1.5 px-1 pt-3"
    >
      {series.map(({ dataKey, label, color }) => (
        <li key={dataKey}>
          {series.length > 1 ? (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              aria-pressed={selectedKey === dataKey}
              className="gap-2 text-muted-foreground aria-pressed:bg-accent aria-pressed:text-accent-foreground"
              onClick={() => onSelect(dataKey)}
            >
              <SeriesSwatch color={color} />
              {label}
            </Button>
          ) : (
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <SeriesSwatch color={color} />
              {label}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

function BarChartTooltip({
  active,
  label,
  payload,
  formatValue,
}: Pick<TooltipContentProps, 'active' | 'label' | 'payload'> & {
  formatValue: (value: number) => string;
}) {
  if (!active || !payload.length) return null;

  return (
    <div
      role="status"
      className="grid min-w-28 gap-1.5 rounded-lg border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-sm"
    >
      {label != null && <p className="m-0 font-medium">{label}</p>}
      <ul className="m-0 grid list-none gap-1 p-0">
        {payload.map(({ dataKey, name, value, color }) =>
          typeof dataKey === 'string' && typeof value === 'number' ? (
            <li key={dataKey} className="flex items-center gap-2">
              <SeriesSwatch color={color ?? 'var(--muted-foreground)'} />
              <span>{name ?? dataKey}</span>
              <span className="ms-auto ps-2 font-medium tabular-nums">{formatValue(value)}</span>
            </li>
          ) : null,
        )}
      </ul>
    </div>
  );
}

function BarChart<Row extends object>({
  data,
  categoryKey,
  series,
  label,
  orientation = 'vertical',
  mode = 'grouped',
  formatValue = numberFormatter.format,
  showLegend = true,
  showValues = false,
  referenceValue,
  className,
  children,
}: BarChartProps<Row>) {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const activeKey =
    showLegend && series.length > 1 && series.some(({ dataKey }) => dataKey === selectedKey)
      ? selectedKey
      : null;
  const hasData = data.length > 0 && series.length > 0;
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: '[data-slot="bar-chart-cursor"]',
    activeAttribute: 'data-category-index',
    disabled: !hasData,
  });
  const chartSeries = series.map((item, index) => ({
    ...item,
    color: item.fill?.color ?? item.color ?? seriesColors[index % seriesColors.length],
  }));
  const horizontal = orientation === 'horizontal';
  const stacked = mode !== 'grouped';
  const percent = mode === 'percent';
  const formatAxis = percent ? percentFormatter.format : formatValue;
  const formatLabel = (value: unknown) => (typeof value === 'number' ? formatValue(value) : '');
  const categoryAxis = { ...axisStyle, dataKey: categoryKey, type: 'category' as const };
  const numberAxis = {
    ...axisStyle,
    type: 'number' as const,
    tickFormatter: formatAxis,
    domain: percent ? ([0, 1] as const) : undefined,
  };

  const bars = chartSeries.map(({ dataKey, label: seriesLabel, color, fill, shape }) => (
    <Bar
      key={dataKey}
      dataKey={dataKey}
      name={seriesLabel}
      fill={fill ? { ...fill, color } : color}
      shape={shape}
      fillOpacity={activeKey && activeKey !== dataKey ? 0.25 : 1}
      radius={stacked ? 0 : barRadius}
      maxBarSize={48}
      isAnimationActive={false}
    >
      {showValues && !stacked && (
        <LabelList
          position={horizontal ? 'right' : 'top'}
          formatter={formatLabel}
          fill="var(--foreground)"
          fontSize={12}
        />
      )}
    </Bar>
  ));

  return (
    <div
      ref={containerRef}
      data-slot="bar-chart"
      className={cn(
        'relative isolate h-64 w-full min-w-0 text-xs text-foreground [&_.recharts-surface]:focus:outline-none [&_.recharts-surface:focus-visible_.recharts-cartesian-axis-tick-value]:font-semibold',
        'motion-safe:[&_.recharts-bar-rectangle_path]:transition-[fill-opacity] motion-safe:[&_.recharts-bar-rectangle_path]:duration-200 motion-safe:[&_.recharts-bar-rectangle_path]:ease-out',
        className,
      )}
    >
      {hasData && (
        <span
          aria-hidden="true"
          data-slot="bar-chart-highlight"
          className={cn(slidingHighlight, 'border-0 bg-muted [clip-path:none]')}
          style={{ ...highlightStyle, borderRadius: barRadius }}
        />
      )}
      {!hasData ? (
        <p
          role="status"
          className="m-0 grid h-full place-items-center text-sm text-muted-foreground"
        >
          No data to display.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <RechartsBarChart
            data={data}
            layout={horizontal ? 'vertical' : 'horizontal'}
            stackOffset={percent ? 'expand' : stacked ? 'sign' : undefined}
            accessibilityLayer
            aria-label={label}
            margin={{
              top: showValues && !stacked ? 20 : 8,
              right: horizontal ? 24 : 12,
              bottom: 4,
              left: 4,
            }}
          >
            <CartesianGrid
              stroke="var(--border)"
              strokeDasharray="3 4"
              horizontal={!horizontal}
              vertical={horizontal}
            />
            {horizontal ? (
              <>
                <XAxis {...numberAxis} />
                <YAxis {...categoryAxis} width="auto" />
              </>
            ) : (
              <>
                <XAxis {...categoryAxis} minTickGap={12} />
                <YAxis {...numberAxis} width="auto" />
              </>
            )}
            <Tooltip
              cursor={<ChartCursor />}
              content={(props) => <BarChartTooltip {...props} formatValue={formatValue} />}
              isAnimationActive={false}
            />
            {showLegend && (
              <Legend
                align="center"
                verticalAlign="bottom"
                content={
                  <BarChartLegend
                    series={chartSeries}
                    selectedKey={activeKey}
                    onSelect={(key) => setSelectedKey((current) => (current === key ? null : key))}
                  />
                }
              />
            )}
            {referenceValue !== undefined && (
              <ReferenceLine
                x={horizontal ? referenceValue : undefined}
                y={horizontal ? undefined : referenceValue}
                stroke="var(--muted-foreground)"
                strokeDasharray="5 4"
              />
            )}
            {stacked ? <BarStack radius={barRadius}>{bars}</BarStack> : bars}
            {children}
          </RechartsBarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export { BarChart, type BarChartProps, type BarChartSeries };

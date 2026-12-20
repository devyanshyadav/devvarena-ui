'use client';

import type { ComponentProps, ReactNode } from 'react';
import {
  CartesianGrid,
  Scatter as RechartsScatter,
  ScatterChart as RechartsScatterChart,
  type ScatterProps as RechartsScatterProps,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts';
import {
  ChartTooltip,
  ChartTooltipContent,
  chartAxisStyle,
  useChart,
} from '@/components/library/chart';

type ScatterChartProps = Pick<
  ComponentProps<typeof RechartsScatterChart>,
  'className' | 'margin'
> & {
  label: string;
  xAxisProps: ComponentProps<typeof XAxis>;
  yAxisProps: ComponentProps<typeof YAxis>;
  zAxisProps?: ComponentProps<typeof ZAxis>;
  showGrid?: boolean;
  children?: ReactNode;
};

type ScatterProps = Omit<
  RechartsScatterProps,
  'data' | 'fillOpacity' | 'strokeOpacity' | 'isAnimationActive'
> & {
  animate?: boolean;
  seriesKey: string;
  data: readonly object[];
  fillOpacity?: number;
  strokeOpacity?: number;
};

type ScatterTooltipProps = ComponentProps<typeof ChartTooltip> & {
  labelKey?: string;
};

function ScatterChart({
  label,
  xAxisProps,
  yAxisProps,
  zAxisProps,
  showGrid = true,
  margin = { top: 16, right: 20, bottom: 8, left: 4 },
  children,
  ...props
}: ScatterChartProps) {
  const { formatValue } = useChart();

  return (
    <RechartsScatterChart accessibilityLayer aria-label={label} margin={margin} {...props}>
      {showGrid && <CartesianGrid stroke="var(--border)" strokeDasharray="3 4" />}
      <XAxis
        {...chartAxisStyle}
        type="number"
        minTickGap={12}
        tickFormatter={formatValue}
        {...xAxisProps}
      />
      <YAxis
        {...chartAxisStyle}
        type="number"
        width="auto"
        tickFormatter={formatValue}
        {...yAxisProps}
      />
      {zAxisProps && <ZAxis {...zAxisProps} />}
      {children}
    </RechartsScatterChart>
  );
}

function Scatter({
  seriesKey,
  data,
  name,
  fill,
  fillOpacity = 1,
  strokeOpacity = 1,
  animate = true,
  onMouseEnter,
  onMouseLeave,
  ...props
}: ScatterProps) {
  const { config, activeKey, onHoverKey, fillFor } = useChart();
  const series = config[seriesKey];
  const emphasis = activeKey && activeKey !== seriesKey ? 0.25 : 1;

  return (
    <RechartsScatter
      {...props}
      data={data}
      name={name ?? (typeof series?.label === 'string' ? series.label : seriesKey)}
      fill={fill ?? fillFor(seriesKey)}
      fillOpacity={fillOpacity * emphasis}
      strokeOpacity={strokeOpacity * emphasis}
      isAnimationActive={animate ? 'auto' : false}
      onMouseEnter={
        onHoverKey
          ? (...args) => {
              onHoverKey(seriesKey);
              onMouseEnter?.(...args);
            }
          : onMouseEnter
      }
      onMouseLeave={
        onHoverKey
          ? (...args) => {
              onHoverKey(null);
              onMouseLeave?.(...args);
            }
          : onMouseLeave
      }
    />
  );
}

function ScatterTooltip({ labelKey, ...props }: ScatterTooltipProps) {
  const { config, fillFor, surface } = useChart();
  return (
    <ChartTooltip
      shared={false}
      cursor={false}
      content={(tooltip) => {
        const point = labelKey ? tooltip.payload[0]?.payload?.[labelKey] : undefined;
        const label = typeof point === 'string' || typeof point === 'number' ? point : undefined;
        // Tooltip swatches use CSS colors, while the plotted markers use SVG paint servers.
        const paint = tooltip.payload[0]?.color;
        const seriesKey =
          surface === 'bevel' && paint?.startsWith('url(')
            ? Object.keys(config).find((key) => fillFor(key) === paint)
            : undefined;
        const payload = seriesKey
          ? tooltip.payload.map((entry) =>
              entry.color === paint ? { ...entry, color: config[seriesKey].resolvedColor } : entry,
            )
          : tooltip.payload;
        return <ChartTooltipContent {...tooltip} payload={payload} label={label} showUnits />;
      }}
      {...props}
    />
  );
}

export {
  Scatter,
  ScatterChart,
  type ScatterChartProps,
  type ScatterProps,
  ScatterTooltip,
  type ScatterTooltipProps,
};

'use client';

import { type ComponentProps, type ReactNode, useId } from 'react';
import {
  CartesianGrid,
  Line as RechartsLine,
  LineChart as RechartsLineChart,
  type LineProps as RechartsLineProps,
  XAxis,
  YAxis,
} from 'recharts';
import { ChartSeriesGradients, chartAxisStyle, useChart } from '@/components/library/chart';

type LineChartProps<Row extends object> = {
  data: readonly Row[];
  categoryKey: Extract<keyof NoInfer<Row>, string>;
  label: string;
  formatValue?: (value: number) => string;
  showGrid?: boolean;
  margin?: ComponentProps<typeof RechartsLineChart>['margin'];
  xAxisProps?: ComponentProps<typeof XAxis>;
  yAxisProps?: ComponentProps<typeof YAxis>;
  className?: string;
  children?: ReactNode;
};

type CustomLineProps = Omit<
  RechartsLineProps<Record<string, unknown>, number>,
  'dataKey' | 'ref' | 'isAnimationActive'
> & {
  animate?: boolean;
  dataKey: string;
};

function LineChart<Row extends object>({
  data,
  categoryKey,
  label,
  formatValue,
  showGrid = true,
  margin,
  xAxisProps,
  yAxisProps,
  className,
  children,
}: LineChartProps<Row>) {
  const { formatValue: ctxFormatValue } = useChart();
  const resolvedFormatValue = formatValue ?? ctxFormatValue;

  if (data.length === 0) {
    return (
      <p role="status" className="m-0 grid h-full place-items-center text-sm text-muted-foreground">
        No data to display.
      </p>
    );
  }

  return (
    <RechartsLineChart
      data={data as Record<string, unknown>[]}
      accessibilityLayer
      aria-label={label}
      className={className}
      margin={margin ?? { top: 8, right: 12, bottom: 4, left: 4 }}
    >
      {showGrid && <CartesianGrid stroke="var(--border)" strokeDasharray="3 4" vertical={false} />}
      <XAxis
        {...chartAxisStyle}
        dataKey={categoryKey}
        type="category"
        minTickGap={12}
        {...xAxisProps}
      />
      <YAxis
        {...chartAxisStyle}
        type="number"
        tickFormatter={resolvedFormatValue}
        width="auto"
        {...yAxisProps}
      />
      {children}
    </RechartsLineChart>
  );
}

function Line({
  dataKey,
  name,
  type = 'monotone',
  stroke,
  strokeWidth = 2,
  strokeOpacity,
  dot = false,
  activeDot = { r: 5, strokeWidth: 2, stroke: 'var(--background)' },
  animate = true,
  animationDuration = 450,
  animationEasing = 'ease-out',
  onMouseEnter,
  onMouseLeave,
  ...props
}: CustomLineProps) {
  const { config, activeKey, onHoverKey, surface } = useChart();
  const rawId = useId();
  const gradId = `${rawId.replace(/:/g, '')}-line-${dataKey}`;
  const item = config[dataKey];
  const color = item?.resolvedColor ?? `var(--color-${dataKey})`;
  const dimmed = Boolean(activeKey && activeKey !== dataKey);

  return (
    <>
      {surface === 'bevel' && !stroke && <ChartSeriesGradients color={color} strokeId={gradId} />}
      <RechartsLine
        dataKey={dataKey}
        name={name ?? (typeof item?.label === 'string' ? item.label : dataKey)}
        type={type}
        stroke={stroke ?? (surface === 'bevel' ? `url(#${gradId})` : color)}
        strokeWidth={strokeWidth}
        strokeOpacity={strokeOpacity ?? (dimmed ? 0.25 : 1)}
        dot={dot}
        activeDot={activeDot}
        isAnimationActive={animate ? 'auto' : false}
        animationDuration={animationDuration}
        animationEasing={animationEasing}
        onMouseEnter={
          onHoverKey
            ? (...args) => {
                onHoverKey(dataKey);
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
        {...props}
      />
    </>
  );
}

export { type CustomLineProps as LineProps, Line, LineChart, type LineChartProps };

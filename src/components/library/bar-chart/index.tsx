'use client';

import { type ComponentProps, createContext, type ReactNode, useContext, useMemo } from 'react';
import {
  type BarProps,
  CartesianGrid,
  LabelList,
  Bar as RechartsBar,
  BarChart as RechartsBarChart,
  BarStack as RechartsBarStack,
  XAxis,
  YAxis,
} from 'recharts';
import {
  chartAxisStyle,
  chartNumberFormatter,
  chartPercentFormatter,
  useChart,
} from '@/components/library/chart';

type BarChartOrientation = 'vertical' | 'horizontal';
type BarChartMode = 'grouped' | 'stacked' | 'percent';

type BarChartContextValue = {
  orientation: BarChartOrientation;
  mode: BarChartMode;
  showValues: boolean;
  formatValue: (value: number) => string;
};

const BarChartContext = createContext<BarChartContextValue>({
  orientation: 'vertical',
  mode: 'grouped',
  showValues: false,
  formatValue: chartNumberFormatter.format,
});

function useBarChart() {
  return useContext(BarChartContext);
}

type BarChartProps<Row extends object> = {
  data: readonly Row[];
  categoryKey: Extract<keyof NoInfer<Row>, string>;
  label: string;
  orientation?: BarChartOrientation;
  mode?: BarChartMode;
  formatValue?: (value: number) => string;
  showValues?: boolean;
  showGrid?: boolean;
  margin?: ComponentProps<typeof RechartsBarChart>['margin'];
  xAxisProps?: ComponentProps<typeof XAxis>;
  yAxisProps?: ComponentProps<typeof YAxis>;
  className?: string;
  children?: ReactNode;
};

type CustomBarProps = Omit<
  BarProps<Record<string, unknown>>,
  'dataKey' | 'ref' | 'isAnimationActive'
> & {
  animate?: boolean;
  dataKey: string;
  showValues?: boolean;
};

function BarChart<Row extends object>({
  data,
  categoryKey,
  label,
  orientation = 'vertical',
  mode = 'grouped',
  formatValue,
  showValues = false,
  showGrid = true,
  margin,
  xAxisProps,
  yAxisProps,
  className,
  children,
}: BarChartProps<Row>) {
  const { formatValue: ctxFormatValue } = useChart();
  const resolvedFormatValue = formatValue ?? ctxFormatValue;
  const horizontal = orientation === 'horizontal';
  const stacked = mode !== 'grouped';
  const percent = mode === 'percent';
  const formatAxis = percent ? chartPercentFormatter.format : resolvedFormatValue;

  const contextValue = useMemo<BarChartContextValue>(
    () => ({ orientation, mode, showValues, formatValue: resolvedFormatValue }),
    [orientation, mode, showValues, resolvedFormatValue],
  );

  if (data.length === 0) {
    return (
      <p role="status" className="m-0 grid h-full place-items-center text-sm text-muted-foreground">
        No data to display.
      </p>
    );
  }

  return (
    <BarChartContext value={contextValue}>
      <RechartsBarChart
        data={data}
        layout={horizontal ? 'vertical' : 'horizontal'}
        stackOffset={percent ? 'expand' : stacked ? 'sign' : undefined}
        accessibilityLayer
        aria-label={label}
        className={className}
        margin={
          margin ?? {
            top: showValues && !stacked ? 20 : 8,
            right: horizontal ? (showValues ? 48 : 24) : 12,
            bottom: 4,
            left: 4,
          }
        }
      >
        {showGrid && (
          <CartesianGrid
            stroke="var(--border)"
            strokeDasharray="3 4"
            horizontal={!horizontal}
            vertical={horizontal}
          />
        )}
        {horizontal ? (
          <>
            <XAxis
              {...chartAxisStyle}
              type="number"
              tickFormatter={formatAxis}
              domain={percent ? ([0, 1] as const) : undefined}
              {...xAxisProps}
            />
            <YAxis
              {...chartAxisStyle}
              dataKey={categoryKey}
              type="category"
              width="auto"
              {...yAxisProps}
            />
          </>
        ) : (
          <>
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
              tickFormatter={formatAxis}
              domain={percent ? ([0, 1] as const) : undefined}
              width="auto"
              {...yAxisProps}
            />
          </>
        )}
        {children}
      </RechartsBarChart>
    </BarChartContext>
  );
}

function Bar({
  dataKey,
  name,
  fill,
  radius,
  maxBarSize = 48,
  animate = true,
  animationDuration = 450,
  animationEasing = 'ease-out',
  stackId,
  showValues,
  children,
  onMouseEnter,
  onMouseLeave,
  ...props
}: CustomBarProps) {
  const { config, activeKey, onHoverKey, fillFor, cornerRadius } = useChart();
  const { orientation, mode, showValues: ctxShowValues, formatValue } = useBarChart();
  const item = config[dataKey];
  const stacked = mode !== 'grouped';
  const horizontal = orientation === 'horizontal';
  const shouldShowValues = (showValues ?? ctxShowValues) && !stacked;
  const formatLabel = (value: unknown) => (typeof value === 'number' ? formatValue(value) : '');
  const resolvedFill =
    typeof fill === 'object' && fill !== null
      ? { color: item?.resolvedColor, ...fill }
      : (fill ?? fillFor(dataKey));

  return (
    <RechartsBar
      dataKey={dataKey}
      name={name ?? (typeof item?.label === 'string' ? item.label : dataKey)}
      fill={resolvedFill}
      fillOpacity={activeKey && activeKey !== dataKey ? 0.25 : 1}
      radius={radius ?? (stacked ? 0 : cornerRadius)}
      maxBarSize={maxBarSize}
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
      stackId={stackId ?? (stacked ? 'stack' : undefined)}
      {...props}
    >
      {shouldShowValues && (
        <LabelList
          position={horizontal ? 'right' : 'top'}
          formatter={formatLabel}
          fill="var(--foreground)"
          fontSize={12}
        />
      )}
      {children}
    </RechartsBar>
  );
}

function BarStack({ radius, ...props }: ComponentProps<typeof RechartsBarStack>) {
  const { cornerRadius } = useChart();
  return <RechartsBarStack radius={radius ?? cornerRadius} {...props} />;
}

export { Bar, BarChart, type BarChartProps, BarStack, type CustomBarProps as BarProps };

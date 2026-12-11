'use client';

import {
  type ComponentProps,
  createContext,
  type ReactNode,
  useContext,
  useId,
  useMemo,
} from 'react';
import {
  CartesianGrid,
  Area as RechartsArea,
  AreaChart as RechartsAreaChart,
  type AreaProps as RechartsAreaProps,
  XAxis,
  YAxis,
} from 'recharts';
import {
  chartAxisStyle,
  chartNumberFormatter,
  chartPercentFormatter,
  useChart,
} from '@/components/library/chart';

type AreaChartMode = 'default' | 'stacked' | 'percent';

type AreaChartContextValue = {
  mode: AreaChartMode;
  formatValue: (value: number) => string;
};

const AreaChartContext = createContext<AreaChartContextValue>({
  mode: 'default',
  formatValue: chartNumberFormatter.format,
});

function useAreaChart() {
  return useContext(AreaChartContext);
}

type AreaChartProps<Row extends object> = {
  data: readonly Row[];
  categoryKey: Extract<keyof NoInfer<Row>, string>;
  label: string;
  mode?: AreaChartMode;
  formatValue?: (value: number) => string;
  showGrid?: boolean;
  margin?: ComponentProps<typeof RechartsAreaChart>['margin'];
  xAxisProps?: ComponentProps<typeof XAxis>;
  yAxisProps?: ComponentProps<typeof YAxis>;
  className?: string;
  children?: ReactNode;
};

type CustomAreaProps = Omit<
  RechartsAreaProps<Record<string, unknown>, number>,
  'dataKey' | 'ref'
> & {
  dataKey: string;
};

function AreaChart<Row extends object>({
  data,
  categoryKey,
  label,
  mode = 'default',
  formatValue,
  showGrid = true,
  margin,
  xAxisProps,
  yAxisProps,
  className,
  children,
}: AreaChartProps<Row>) {
  const { formatValue: ctxFormatValue } = useChart();
  const resolvedFormatValue = formatValue ?? ctxFormatValue;
  const percent = mode === 'percent';
  const formatAxis = percent ? chartPercentFormatter.format : resolvedFormatValue;

  const contextValue = useMemo<AreaChartContextValue>(
    () => ({ mode, formatValue: resolvedFormatValue }),
    [mode, resolvedFormatValue],
  );

  if (data.length === 0) {
    return (
      <p role="status" className="m-0 grid h-full place-items-center text-sm text-muted-foreground">
        No data to display.
      </p>
    );
  }

  return (
    <AreaChartContext value={contextValue}>
      <RechartsAreaChart
        data={data as Record<string, unknown>[]}
        stackOffset={percent ? 'expand' : undefined}
        accessibilityLayer
        aria-label={label}
        className={className}
        margin={margin ?? { top: 8, right: 12, bottom: 4, left: 4 }}
      >
        {showGrid && (
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 4" vertical={false} />
        )}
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
        {children}
      </RechartsAreaChart>
    </AreaChartContext>
  );
}

function Area({
  dataKey,
  name,
  type = 'monotone',
  stroke,
  strokeWidth = 2,
  fill,
  fillOpacity,
  strokeOpacity,
  stackId,
  isAnimationActive = 'auto',
  animationDuration = 450,
  animationEasing = 'ease-out',
  onMouseEnter,
  onMouseLeave,
  ...props
}: CustomAreaProps) {
  const { config, activeKey, onHoverKey, surface } = useChart();
  const { mode } = useAreaChart();
  const rawId = useId();
  const cleanId = rawId.replace(/:/g, '');
  const gradId = `${cleanId}-area-${dataKey}`;
  const strokeGradId = `${cleanId}-area-stroke-${dataKey}`;
  const item = config[dataKey];
  const color = item?.resolvedColor ?? `var(--color-${dataKey})`;
  const stacked = mode !== 'default';
  const dimmed = Boolean(activeKey && activeKey !== dataKey);

  return (
    <>
      {surface === 'bevel' && (!fill || !stroke) && (
        <defs>
          {!fill && (
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.42} />
              <stop offset="95%" stopColor={color} stopOpacity={0.04} />
            </linearGradient>
          )}
          {!stroke && (
            <linearGradient id={strokeGradId} x1="0" y1="0" x2="1" y2="0">
              <stop
                offset="0%"
                stopColor={`oklch(from ${color} calc(l + 0.18) calc(c * 1.05) h)`}
              />
              <stop offset="50%" stopColor={`oklch(from ${color} l calc(c * 1.25) h)`} />
              <stop
                offset="100%"
                stopColor={`oklch(from ${color} calc(l - 0.08) calc(c * 1.2) h)`}
              />
            </linearGradient>
          )}
        </defs>
      )}
      <RechartsArea
        dataKey={dataKey}
        name={name ?? (typeof item?.label === 'string' ? item.label : dataKey)}
        type={type}
        stroke={stroke ?? (surface === 'bevel' ? `url(#${strokeGradId})` : color)}
        strokeWidth={strokeWidth}
        strokeOpacity={strokeOpacity ?? (dimmed ? 0.25 : 1)}
        fill={fill ?? (surface === 'bevel' ? `url(#${gradId})` : color)}
        fillOpacity={fillOpacity ?? (dimmed ? 0.15 : surface === 'bevel' ? 1 : 0.22)}
        stackId={stackId ?? (stacked ? 'stack' : undefined)}
        isAnimationActive={isAnimationActive}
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

export { Area, AreaChart, type AreaChartProps, type CustomAreaProps as AreaProps };

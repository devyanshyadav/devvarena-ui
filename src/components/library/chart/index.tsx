'use client';

import {
  type ComponentProps,
  type ComponentType,
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useState,
} from 'react';
import { Legend, ResponsiveContainer, Tooltip, type TooltipContentProps } from 'recharts';
import { Button } from '@/components/library/button';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import { slidingHighlight } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

type ChartConfigItem = {
  label?: ReactNode;
  color?: string;
  icon?: ComponentType;
};

type ChartConfig = Record<string, ChartConfigItem>;

type ResolvedChartConfigItem = ChartConfigItem & {
  resolvedColor: string;
};

type ChartContextValue = {
  config: Record<string, ResolvedChartConfigItem>;
  activeKey: string | null;
  onSelectKey: (key: string) => void;
  formatValue: (value: number) => string;
};

const ChartContext = createContext<ChartContextValue | null>(null);

function useChart() {
  const context = useContext(ChartContext);
  if (!context) {
    throw new Error('useChart must be used within a <ChartContainer />');
  }
  return context;
}

type ChartContainerProps = Omit<ComponentProps<'div'>, 'children'> & {
  config: ChartConfig;
  formatValue?: (value: number) => string;
  hasData?: boolean;
  children: ComponentProps<typeof ResponsiveContainer>['children'];
};

type ChartTooltipContentProps = Partial<
  Pick<TooltipContentProps, 'active' | 'label' | 'payload'>
> & {
  formatValue?: (value: number) => string;
  hideLabel?: boolean;
  className?: string;
};

type ChartLegendContentProps = {
  className?: string;
};

const chartNumberFormatter = new Intl.NumberFormat();
const chartPercentFormatter = new Intl.NumberFormat(undefined, {
  style: 'percent',
  maximumFractionDigits: 0,
});

const chartSeriesColors = [1, 2, 3, 4, 5].map(
  (index) => `oklch(from var(--chart-${index}) calc(l - 0.055) calc(c * 1.35) h)`,
);

const chartAxisStyle = {
  tickLine: false,
  axisLine: false,
  tick: { fill: 'var(--muted-foreground)', fontSize: 12 },
  tickMargin: 8,
} as const;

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
      data-slot="chart-cursor"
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
      className="size-2.5 shrink-0 rounded-xs"
      style={{ backgroundColor: color }}
    />
  );
}

function ChartContainer({
  config,
  formatValue = chartNumberFormatter.format,
  hasData = true,
  className,
  style,
  children,
  ...props
}: ChartContainerProps) {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const resolvedConfig = useMemo(() => {
    const out: Record<string, ResolvedChartConfigItem> = {};
    let index = 0;
    for (const [key, item] of Object.entries(config)) {
      out[key] = {
        ...item,
        resolvedColor: item.color ?? chartSeriesColors[index % chartSeriesColors.length],
      };
      index += 1;
    }
    return out;
  }, [config]);

  const activeKey =
    Object.keys(resolvedConfig).length > 1 && selectedKey && selectedKey in resolvedConfig
      ? selectedKey
      : null;

  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: '[data-slot="chart-cursor"]',
    activeAttribute: 'data-category-index',
    disabled: !hasData,
  });

  const contextValue = useMemo<ChartContextValue>(
    () => ({
      config: resolvedConfig,
      activeKey,
      onSelectKey: (key) => setSelectedKey((current) => (current === key ? null : key)),
      formatValue,
    }),
    [resolvedConfig, activeKey, formatValue],
  );

  const colorVars = useMemo(() => {
    const vars: Record<string, string> = {};
    for (const [key, item] of Object.entries(resolvedConfig)) {
      vars[`--color-${key}`] = item.resolvedColor;
    }
    return vars;
  }, [resolvedConfig]);

  return (
    <ChartContext value={contextValue}>
      <div
        ref={containerRef}
        data-slot="chart-container"
        style={{ ...colorVars, ...style }}
        className={cn(
          'relative isolate h-72 w-full min-w-0 text-xs text-foreground [&_.recharts-surface]:focus:outline-none [&_.recharts-surface:focus-visible_.recharts-cartesian-axis-tick-value]:font-semibold',
          className,
        )}
        {...props}
      >
        {hasData && (
          <span
            aria-hidden="true"
            data-slot="chart-highlight"
            className={cn(slidingHighlight, 'rounded-sm border-0 bg-muted [clip-path:none]')}
            style={highlightStyle}
          />
        )}
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            {children}
          </ResponsiveContainer>
        ) : (
          <p
            role="status"
            className="m-0 grid h-full place-items-center text-sm text-muted-foreground"
          >
            No data to display.
          </p>
        )}
      </div>
    </ChartContext>
  );
}

function ChartTooltip({ content, ...props }: ComponentProps<typeof Tooltip>) {
  return (
    <Tooltip
      cursor={<ChartCursor />}
      isAnimationActive={false}
      content={content ?? ((tooltipProps) => <ChartTooltipContent {...tooltipProps} />)}
      {...props}
    />
  );
}

function ChartTooltipContent({
  active,
  label,
  payload,
  formatValue,
  hideLabel = false,
  className,
}: ChartTooltipContentProps) {
  const { config, formatValue: ctxFormatValue } = useChart();
  const format = formatValue ?? ctxFormatValue;

  if (!active || !payload?.length) return null;

  return (
    <div
      role="status"
      data-slot="chart-tooltip-content"
      className={cn(
        'grid min-w-28 gap-1.5 rounded-lg border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-sm',
        className,
      )}
    >
      {!hideLabel && label != null && <p className="m-0 font-medium">{label}</p>}
      <ul className="m-0 grid list-none gap-1 p-0">
        {payload.map(({ dataKey, name, value, color }) => {
          if (typeof dataKey !== 'string' || typeof value !== 'number') return null;
          const itemConfig = config[dataKey];
          const swatchColor = itemConfig?.resolvedColor ?? color ?? 'var(--muted-foreground)';
          return (
            <li key={dataKey} className="flex items-center gap-2">
              <SeriesSwatch color={swatchColor} />
              <span>{itemConfig?.label ?? name ?? dataKey}</span>
              <span className="ms-auto ps-2 font-medium tabular-nums">{format(value)}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ChartLegend({ content, ...props }: ComponentProps<typeof Legend>) {
  return (
    <Legend
      align="center"
      verticalAlign="bottom"
      content={content ?? <ChartLegendContent />}
      {...props}
    />
  );
}

function ChartLegendContent({ className }: ChartLegendContentProps) {
  const { config, activeKey, onSelectKey } = useChart();
  const items = Object.entries(config).map(([dataKey, item]) => ({
    dataKey,
    label: item.label ?? dataKey,
    color: item.resolvedColor,
  }));

  return (
    <ul
      aria-label="Chart legend"
      data-slot="chart-legend-content"
      className={cn(
        'm-0 flex list-none flex-wrap justify-center gap-x-2 gap-y-1.5 px-1 pt-3',
        className,
      )}
    >
      {items.map(({ dataKey, label, color }) => (
        <li key={dataKey}>
          {items.length > 1 ? (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              aria-pressed={activeKey === dataKey}
              className="gap-2 text-muted-foreground aria-pressed:bg-accent aria-pressed:text-accent-foreground"
              onClick={() => onSelectKey(dataKey)}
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

export {
  type ChartConfig,
  type ChartConfigItem,
  ChartContainer,
  type ChartContainerProps,
  ChartCursor,
  ChartLegend,
  ChartLegendContent,
  type ChartLegendContentProps,
  ChartTooltip,
  ChartTooltipContent,
  type ChartTooltipContentProps,
  chartAxisStyle,
  chartNumberFormatter,
  chartPercentFormatter,
  chartSeriesColors,
  useChart,
};

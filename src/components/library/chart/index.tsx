'use client';

import {
  type ComponentProps,
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useId,
  useMemo,
  useState,
} from 'react';
import {
  Legend,
  Brush as RechartsBrush,
  ResponsiveContainer,
  Tooltip,
  type TooltipContentProps,
} from 'recharts';
import { Button } from '@/components/library/button';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import { slidingHighlight } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

type ChartConfigItem = {
  label?: ReactNode;
  color?: string;
};

type ChartConfig = Record<string, ChartConfigItem>;

type ResolvedChartConfigItem = ChartConfigItem & {
  resolvedColor: string;
};

type ChartSurface = 'bevel' | 'plain';

type ChartContextValue = {
  cornerRadius: number;
  config: Record<string, ResolvedChartConfigItem>;
  activeKey: string | null;
  selectedKey: string | null;
  onHoverKey?: (key: string | null) => void;
  onSelectKey: (key: string) => void;
  formatValue: (value: number) => string;
  surface: ChartSurface;
  fillFor: (key: string, fallbackColor?: string) => string;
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
  surface?: ChartSurface;
  formatValue?: (value: number) => string;
  hasData?: boolean;
  highlightOnHover?: boolean;
  children: ComponentProps<typeof ResponsiveContainer>['children'];
};

type ChartBrushProps = ComponentProps<typeof RechartsBrush> & {
  overviewKey?: string;
};

const brushTraveller: NonNullable<ChartBrushProps['traveller']> = ({ x, y, width, height }) => (
  <g>
    <rect x={x} y={y} width={width} height={height} fill="transparent" />
    <rect
      x={x + (width - 4) / 2}
      y={y + height / 4}
      width={4}
      height={height / 2}
      rx={2}
      data-slot="chart-brush-grip"
      className="fill-muted-foreground"
    />
  </g>
);

// Recharts supplies the full dataset and brush bounds to its overview child.
function BrushOverview({
  dataKey,
  color,
  data = [],
  x = 0,
  y = 0,
  width = 0,
  height = 0,
}: {
  dataKey: string;
  color: string;
  data?: readonly Record<string, unknown>[];
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}) {
  const samples = data.flatMap((row, index) => {
    const value = row[dataKey];
    return typeof value === 'number' && Number.isFinite(value) ? [{ index, value }] : [];
  });

  if (!samples.length || width <= 0 || height <= 0) return null;

  let min = samples[0].value;
  let max = min;
  for (const { value } of samples) {
    min = Math.min(min, value);
    max = Math.max(max, value);
  }

  const points = samples.map(({ index, value }) => {
    const horizontal = data.length > 1 ? index / (data.length - 1) : 0.5;
    const vertical = max === min ? 0.5 : (max - value) / (max - min);
    return `${x + 2 + horizontal * Math.max(0, width - 4)},${y + 4 + vertical * Math.max(0, height - 8)}`;
  });

  return (
    <polyline
      pointerEvents="none"
      points={points.join(' ')}
      fill="none"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function ChartBrush({
  overviewKey,
  children,
  className,
  alwaysShowText = false,
  ...props
}: ChartBrushProps) {
  const { config } = useChart();
  const color = overviewKey ? config[overviewKey]?.resolvedColor : undefined;

  return (
    <RechartsBrush
      height={36}
      travellerWidth={18}
      traveller={brushTraveller}
      alwaysShowText={alwaysShowText}
      fill="var(--muted)"
      stroke="var(--muted-foreground)"
      className={cn(
        '[&>rect:first-of-type]:[rx:var(--radius-md)] [&>rect:first-of-type]:stroke-border [&_.recharts-brush-slide]:fill-foreground/8 [&_.recharts-brush-slide]:fill-opacity-100 [&_.recharts-brush-slide]:[rx:var(--radius-md)]',
        '[&_.recharts-brush-traveller:hover_[data-slot=chart-brush-grip]]:fill-foreground [&_.recharts-brush-traveller:focus-visible]:outline-none [&_.recharts-brush-traveller:focus-visible_[data-slot=chart-brush-grip]]:fill-ring [&_.recharts-brush-traveller:focus-visible_[data-slot=chart-brush-grip]]:stroke-ring',
        !alwaysShowText && '[&_.recharts-brush-texts]:hidden',
        className,
      )}
      {...props}
    >
      {children ??
        (overviewKey ? (
          <BrushOverview dataKey={overviewKey} color={color ?? 'var(--chart-1)'} />
        ) : undefined)}
    </RechartsBrush>
  );
}

type ChartTooltipContentProps = Partial<
  Pick<TooltipContentProps, 'active' | 'label' | 'payload'>
> & {
  formatValue?: (value: number) => string;
  hideLabel?: boolean;
  showUnits?: boolean;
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
  (index) => `oklch(from var(--chart-${index}) calc(l - 0.025) calc(c * 1.12) h)`,
);

const chartAxisStyle = {
  tickLine: false,
  axisLine: false,
  tick: { fill: 'var(--muted-foreground)', fontSize: 12 },
  tickMargin: 8,
} as const;

function ChartSeriesGradients({
  color,
  fillId,
  strokeId,
}: {
  color: string;
  fillId?: string;
  strokeId?: string;
}) {
  if (!fillId && !strokeId) return null;

  return (
    <defs>
      {fillId && (
        <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor={color} stopOpacity={0.42} />
          <stop offset="95%" stopColor={color} stopOpacity={0.04} />
        </linearGradient>
      )}
      {strokeId && (
        <linearGradient id={strokeId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={`oklch(from ${color} calc(l + 0.18) calc(c * 1.05) h)`} />
          <stop offset="50%" stopColor={`oklch(from ${color} l calc(c * 1.25) h)`} />
          <stop offset="100%" stopColor={`oklch(from ${color} calc(l - 0.08) calc(c * 1.2) h)`} />
        </linearGradient>
      )}
    </defs>
  );
}

// Recharts supplies band geometry on BarChart and `points` on AreaChart/LineChart.
function ChartCursor({
  x,
  y,
  width,
  height,
  top,
  points,
  payloadIndex,
}: {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  top?: number;
  points?: readonly { x: number; y: number }[];
  payloadIndex?: string | null;
}) {
  if (points?.length) {
    const px = points[0].x;
    const y1 = top ?? y ?? 0;
    const y2 = y1 + (height ?? 0);
    return (
      <line
        x1={px}
        y1={y1}
        x2={px}
        y2={y2}
        stroke="var(--border)"
        strokeWidth={1}
        strokeDasharray="3 4"
        pointerEvents="none"
      />
    );
  }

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

function SeriesSwatch({ color, gradient = false }: { color: string; gradient?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="size-2.5 shrink-0 rounded-md"
      style={
        gradient
          ? {
              backgroundImage: `linear-gradient(180deg, oklch(from ${color} calc(l + 0.22) calc(c * 1.05) h) 0%, oklch(from ${color} calc(l + 0.08) calc(c * 1.2) h) 22%, oklch(from ${color} l calc(c * 1.3) h) 60%, oklch(from ${color} calc(l - 0.09) calc(c * 1.25) h) 100%)`,
            }
          : { backgroundColor: color }
      }
    />
  );
}

function ChartContainer({
  config,
  surface = 'bevel',
  formatValue = chartNumberFormatter.format,
  hasData = true,
  highlightOnHover = true,
  className,
  style,
  children,
  ...props
}: ChartContainerProps) {
  const [cornerRadius, setCornerRadius] = useState(0);
  // Recharts needs pixels, so measure the local token after CSS resolves it.
  const measureRadius = useCallback((probe: HTMLSpanElement | null) => {
    if (!probe) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setCornerRadius(entry.contentRect.width);
    });
    observer.observe(probe);
    return () => observer.disconnect();
  }, []);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const rawId = useId();
  const chartId = rawId.replace(/:/g, '');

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

  const selection = selectedKey && Object.hasOwn(resolvedConfig, selectedKey) ? selectedKey : null;
  const activeKey = hasData ? ((highlightOnHover ? hoveredKey : null) ?? selection) : null;

  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: '[data-slot="chart-cursor"]',
    activeAttribute: 'data-category-index',
    disabled: !hasData,
  });

  const fillFor = useCallback(
    (key: string, fallbackColor?: string) => {
      if (surface === 'bevel' && key in resolvedConfig) {
        return `url(#${chartId}-grad-${key})`;
      }
      return key in resolvedConfig ? `var(--color-${key})` : (fallbackColor ?? 'var(--chart-1)');
    },
    [surface, resolvedConfig, chartId],
  );

  const contextValue = useMemo<ChartContextValue>(
    () => ({
      config: resolvedConfig,
      cornerRadius,
      activeKey,
      selectedKey: selection,
      onHoverKey: highlightOnHover && hasData ? setHoveredKey : undefined,
      onSelectKey: (key) => setSelectedKey((current) => (current === key ? null : key)),
      formatValue,
      surface,
      fillFor,
    }),
    [
      resolvedConfig,
      cornerRadius,
      activeKey,
      selection,
      highlightOnHover,
      hasData,
      formatValue,
      surface,
      fillFor,
    ],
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
        data-slot="chart-container"
        ref={containerRef}
        data-surface={surface}
        style={{ ...colorVars, ...style }}
        className={cn(
          'relative isolate w-full min-w-0 text-xs text-foreground',
          'h-72 [&_.recharts-sector]:focus:outline-none [&_.recharts-surface]:focus:outline-none [&_.recharts-surface:focus-visible_.recharts-cartesian-axis-tick-value]:font-semibold',
          'motion-safe:[&_:is(.recharts-area-area,.recharts-area-curve,.recharts-bar-rectangle_path,.recharts-line-curve,.recharts-pie-sector_path,.recharts-radar-polygon_path,.recharts-scatter-symbol_path)]:[transition:fill-opacity_200ms_ease-out,stroke-opacity_200ms_ease-out]',
          className,
        )}
        {...props}
      >
        {hasData && (
          <span
            ref={measureRadius}
            aria-hidden="true"
            className="pointer-events-none invisible absolute h-px w-[var(--radius-md)]"
          />
        )}
        {surface === 'bevel' && (
          <svg aria-hidden="true" className="pointer-events-none absolute size-0 overflow-hidden">
            <defs>
              {Object.entries(resolvedConfig).map(([key, item]) => (
                <linearGradient key={key} id={`${chartId}-grad-${key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor={`oklch(from ${item.resolvedColor} calc(l + 0.22) calc(c * 1.05) h)`}
                  />
                  <stop
                    offset="22%"
                    stopColor={`oklch(from ${item.resolvedColor} calc(l + 0.08) calc(c * 1.2) h)`}
                  />
                  <stop
                    offset="60%"
                    stopColor={`oklch(from ${item.resolvedColor} l calc(c * 1.3) h)`}
                  />
                  <stop
                    offset="100%"
                    stopColor={`oklch(from ${item.resolvedColor} calc(l - 0.09) calc(c * 1.25) h)`}
                  />
                </linearGradient>
              ))}
            </defs>
          </svg>
        )}

        {hasData && (
          <span
            aria-hidden="true"
            data-slot="chart-highlight"
            className={cn(slidingHighlight, 'rounded-md border-0 bg-muted')}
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

type ChartTooltipProps = Omit<ComponentProps<typeof Tooltip>, 'isAnimationActive'> & {
  animate?: boolean;
};

function ChartTooltip({
  content,
  animate = true,
  animationDuration = 180,
  animationEasing = 'ease-out',
  ...props
}: ChartTooltipProps) {
  return (
    <Tooltip
      cursor={<ChartCursor />}
      isAnimationActive={animate ? 'auto' : false}
      animationDuration={animationDuration}
      animationEasing={animationEasing}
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
  showUnits = false,
  className,
}: ChartTooltipContentProps) {
  const { config, formatValue: ctxFormatValue, surface } = useChart();
  const format = formatValue ?? ctxFormatValue;

  if (!active || !payload?.length) return null;

  return (
    <div
      role="status"
      data-slot="chart-tooltip-content"
      className={cn(
        'grid min-w-28 gap-1.5 rounded-md border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-sm',
        className,
      )}
    >
      {!hideLabel && label != null && <p className="m-0 font-medium">{label}</p>}
      <ul className="m-0 grid list-none gap-1 p-0">
        {payload.map(({ dataKey, name, value, color, unit }) => {
          if (typeof dataKey !== 'string' || typeof value !== 'number') return null;
          const configKey = typeof name === 'string' && name in config ? name : dataKey;
          const itemConfig = config[configKey];
          const swatchColor = itemConfig?.resolvedColor ?? color ?? 'var(--muted-foreground)';
          return (
            <li key={configKey} className="flex items-center gap-2">
              <SeriesSwatch color={swatchColor} gradient={surface === 'bevel'} />
              <span>{itemConfig?.label ?? name ?? dataKey}</span>
              <span className="ms-auto ps-2 font-medium tabular-nums">
                {format(value)}
                {showUnits && unit}
              </span>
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
  const { config, selectedKey, onSelectKey, surface } = useChart();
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
              aria-pressed={selectedKey === dataKey}
              className="gap-2 text-muted-foreground aria-pressed:bg-accent aria-pressed:text-accent-foreground"
              onClick={() => onSelectKey(dataKey)}
            >
              <SeriesSwatch color={color} gradient={surface === 'bevel'} />
              {label}
            </Button>
          ) : (
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <SeriesSwatch color={color} gradient={surface === 'bevel'} />
              {label}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export {
  ChartBrush,
  type ChartBrushProps,
  type ChartConfig,
  type ChartConfigItem,
  ChartContainer,
  type ChartContainerProps,
  ChartLegend,
  ChartLegendContent,
  type ChartLegendContentProps,
  ChartSeriesGradients,
  type ChartSurface,
  ChartTooltip,
  ChartTooltipContent,
  type ChartTooltipContentProps,
  chartAxisStyle,
  chartNumberFormatter,
  chartPercentFormatter,
  chartSeriesColors,
  useChart,
};

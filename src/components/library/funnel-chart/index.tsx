'use client';

import {
  type ComponentProps,
  type FocusEvent,
  type PointerEvent,
  type Ref,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Button } from '@/components/library/button';
import { Separator } from '@/components/library/separator';
import {
  createTooltipController,
  Tooltip,
  TooltipContent,
  type TooltipController,
  TooltipTrigger,
} from '@/components/library/tooltip';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import { slidingHighlight } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

type FunnelStage = {
  id: string;
  label: string;
  value: number | null;
  color?: string;
};

type FunnelChartProps = Omit<ComponentProps<'figure'>, 'children'> & {
  label: string;
  stages: readonly FunnelStage[];
  orientation?: 'horizontal' | 'vertical';
  surface?: 'bevel' | 'plain';
  edges?: 'curved' | 'straight';
  layers?: number;
  gap?: number;
  color?: string;
  formatValue?: (value: number) => string;
  animate?: boolean;
};

type FunnelTip = {
  label: string;
  count: string;
  conversion: string;
  color: string;
};

const NUMBER_FORMAT = new Intl.NumberFormat('en-US');
const PERCENT_FORMAT = new Intl.NumberFormat('en-US', {
  style: 'percent',
  maximumFractionDigits: 2,
});

const DEFAULT_COLOR = 'oklch(from var(--chart-1) calc(l - 0.025) calc(c * 1.12) h)';
const LAYER_SCALES = [1, 0.89, 0.78, 0.67, 0.56];
const STAGE_ANIMATE_CLASS =
  'motion-safe:transition-[opacity,scale] motion-safe:duration-300 motion-safe:ease-out motion-safe:starting:scale-95 motion-safe:starting:opacity-0';

function clamp(value: number, min: number, max: number, fallback: number, round = false) {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, round ? Math.round(value) : value));
}

function bevelStops(color: string) {
  return [
    ['0%', `oklch(from ${color} calc(l + 0.22) calc(c * 1.05) h)`],
    ['22%', `oklch(from ${color} calc(l + 0.08) calc(c * 1.2) h)`],
    ['60%', `oklch(from ${color} l calc(c * 1.3) h)`],
    ['100%', `oklch(from ${color} calc(l - 0.09) calc(c * 1.25) h)`],
  ] as const;
}

function FunnelSwatch({ color, surface }: { color: string; surface: FunnelChartProps['surface'] }) {
  return (
    <span
      aria-hidden="true"
      className="size-2.5 shrink-0 rounded-md"
      style={
        surface === 'bevel'
          ? {
              backgroundImage: `linear-gradient(180deg, ${bevelStops(color)
                .map(([offset, stopColor]) => `${stopColor} ${offset}`)
                .join(', ')})`,
            }
          : { backgroundColor: color }
      }
    />
  );
}

function readCount(value: number | null) {
  return value != null && Number.isFinite(value) && value >= 0 ? value : null;
}

function formatRate(value: number | null, baseline: number | null) {
  if (value == null || baseline == null || baseline === 0) return '—';
  const rate = value / baseline;
  return Number.isFinite(rate) ? PERCENT_FORMAT.format(rate) : '—';
}

function stagePath(value: number, next: number, edges: FunnelChartProps['edges']) {
  const from = 45 * value;
  const to = 45 * next;
  if (edges === 'straight') {
    return `M0,${50 - from} L100,${50 - to} V${50 + to} L0,${50 + from} Z`;
  }
  return `M0,${50 - from} C45,${50 - from} 55,${50 - to} 100,${50 - to} V${50 + to} C55,${50 + to} 45,${50 + from} 0,${50 + from} Z`;
}

type TooltipPoint = { x: number; y: number } | null;

function FunnelTooltip({
  ref,
  controller,
  surface,
}: {
  ref: Ref<(point: TooltipPoint) => void>;
  controller: TooltipController<FunnelTip>;
  surface: FunnelChartProps['surface'];
}) {
  const [pointer, setPointer] = useState<TooltipPoint>(null);

  useImperativeHandle(
    ref,
    () => (point) => {
      setPointer((current) =>
        current?.x === point?.x && current?.y === point?.y ? current : point,
      );
    },
    [],
  );

  return (
    <Tooltip controller={controller} delay={100} toggleable>
      <TooltipContent<FunnelTip>
        variant="flat"
        anchor={pointer}
        side="bottom"
        align={pointer ? 'start' : 'center'}
        alignOffset={pointer ? 12 : 0}
        sideOffset={12}
        className={cn(
          'grid min-w-36 gap-2 rounded-md border-border bg-popover px-3 py-2 text-xs text-popover-foreground',
          pointer && 'pointer-events-none! transition-[opacity,scale,filter]',
        )}
      >
        {({ payload }) =>
          payload && (
            <>
              <span className="flex items-center gap-2 font-medium">
                <FunnelSwatch color={payload.color} surface={surface} />
                {payload.label}
              </span>
              <dl className="m-0 grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 tabular-nums [&_dt]:text-muted-foreground [&_dd]:m-0 [&_dd]:text-end [&_dd]:font-medium">
                <dt>Count</dt>
                <dd>{payload.count}</dd>
                <dt>Conversion</dt>
                <dd>{payload.conversion}</dd>
              </dl>
            </>
          )
        }
      </TooltipContent>
    </Tooltip>
  );
}

function FunnelChart({
  label,
  stages,
  orientation = 'horizontal',
  surface = 'bevel',
  edges = 'curved',
  layers = 3,
  gap = 3,
  color = DEFAULT_COLOR,
  formatValue = NUMBER_FORMAT.format,
  animate = true,
  className,
  ...props
}: FunnelChartProps) {
  const gradientId = useId();
  const [controller] = useState(() => createTooltipController<FunnelTip>());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const tooltipPointer = useRef<((point: TooltipPoint) => void) | null>(null);
  const { containerRef, highlightStyle } = useSlidingHighlight({ disabled: stages.length === 0 });

  const vertical = orientation === 'vertical';
  const layerCount = clamp(layers, 1, 5, 3, true);
  const stageGap = clamp(gap, 0, 24, 3);

  const layerScales = LAYER_SCALES.slice(0, layerCount);

  const { counts, maximum, baseline, uniqueColors } = useMemo(() => {
    const nextCounts: (number | null)[] = [];
    const colorMap = new Map<string, string>();
    let max = 0;

    for (const stage of stages) {
      const count = readCount(stage.value);
      nextCounts.push(count);
      if (count != null && count > max) max = count;

      const stageColor = stage.color ?? color;
      if (!colorMap.has(stageColor)) {
        colorMap.set(stageColor, `${gradientId}-${colorMap.size}`);
      }
    }

    return {
      counts: nextCounts,
      maximum: max,
      baseline: nextCounts[0] ?? null,
      uniqueColors: colorMap,
    };
  }, [stages, color, gradientId]);

  const hasSelection = selectedId != null && stages.some(({ id }) => id === selectedId);

  const handlePointer = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'touch') {
      tooltipPointer.current?.({ x: event.clientX, y: event.clientY });
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === 'touch') tooltipPointer.current?.(null);
  };

  const handleFocus = (event: FocusEvent<HTMLButtonElement>) => {
    if (event.currentTarget.matches(':focus-visible')) tooltipPointer.current?.(null);
  };

  return (
    <figure
      {...props}
      data-slot="chart-container"
      data-chart="funnel"
      className={cn(
        'relative isolate m-0 flex h-90 w-full min-w-0 flex-col gap-3 text-xs text-foreground',
        className,
      )}
    >
      <figcaption className="shrink-0 text-sm font-medium">{label}</figcaption>

      {stages.length === 0 ? (
        <p role="status" className="m-0 text-muted-foreground">
          No data to display.
        </p>
      ) : (
        <>
          {surface === 'bevel' && (
            <svg aria-hidden="true" className="pointer-events-none absolute size-0 overflow-hidden">
              <defs>
                {Array.from(uniqueColors, ([stageColor, id]) => (
                  <linearGradient key={id} id={id} x2="0%" y2="100%">
                    {bevelStops(stageColor).map(([offset, stopColor]) => (
                      <stop key={offset} offset={offset} stopColor={stopColor} />
                    ))}
                  </linearGradient>
                ))}
              </defs>
            </svg>
          )}

          <div
            ref={containerRef}
            className="relative isolate min-h-0 min-w-0 flex-1 overflow-auto rounded-lg [--concentric-inset:0px]"
          >
            <span
              aria-hidden="true"
              data-slot="funnel-highlight"
              className={cn(slidingHighlight, 'border-0 rounded-sm bg-accent/55')}
              style={highlightStyle}
            />
            <ol
              className={cn(
                'm-0 grid h-full list-none p-0',
                vertical && 'auto-rows-fr',
                '[&:has(button:focus-visible)>li:not(:has(button:focus-visible))>button]:opacity-55',
                '[@media(hover:hover)]:[&:not(:has(button:focus-visible)):has(li:hover)>li:not(:hover)>button]:opacity-55',
              )}
              style={
                vertical
                  ? { rowGap: stageGap }
                  : {
                      columnGap: stageGap,
                      gridTemplateColumns: `repeat(${stages.length}, minmax(7rem, 1fr))`,
                      minWidth: `calc(${stages.length * 7}rem + ${stageGap * (stages.length - 1)}px)`,
                    }
              }
            >
              {stages.map((stage, index) => {
                const count = counts[index];
                const next = counts[index + 1] ?? count;
                const value = count == null ? 'No data' : formatValue(count);
                const conversion = formatRate(count, baseline);
                const stageColor = stage.color ?? color;
                const fill =
                  surface === 'bevel' ? `url(#${uniqueColors.get(stageColor)})` : stageColor;
                const normalized = maximum ? (count ?? 0) / maximum : 0;
                const nextNormalized = maximum ? (next ?? 0) / maximum : 0;

                return (
                  <li key={stage.id} className="relative min-w-0">
                    <TooltipTrigger
                      controller={controller}
                      payload={{
                        label: stage.label,
                        count: value,
                        conversion,
                        color: stageColor,
                      }}
                      type="button"
                      data-highlight-item=""
                      onPointerMove={handlePointer}
                      onPointerEnter={handlePointer}
                      onPointerDown={handlePointerDown}
                      onFocus={handleFocus}
                      aria-label={`${stage.label}, ${value}, ${conversion === '—' ? 'conversion unavailable' : `${conversion} of start`}`}
                      className={cn(
                        'grid size-full min-w-0 text-center focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring motion-safe:transition-opacity motion-safe:duration-200',
                        hasSelection &&
                          selectedId !== stage.id &&
                          'opacity-55 focus-visible:opacity-100 [@media(hover:hover)]:hover:opacity-100',
                      )}
                    >
                      <span
                        className={cn(
                          'relative grid min-h-0 min-w-0 self-stretch place-items-center',
                          animate && STAGE_ANIMATE_CLASS,
                        )}
                        style={
                          animate
                            ? { transitionDelay: `${Math.min(index * 45, 240)}ms` }
                            : undefined
                        }
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 100 100"
                          preserveAspectRatio="none"
                          className="absolute inset-0 block size-full overflow-hidden"
                        >
                          <g transform={vertical ? 'matrix(0 1 1 0 0 0)' : undefined}>
                            {count == null ? (
                              <line
                                x1={8}
                                y1={50}
                                x2={92}
                                y2={50}
                                stroke="var(--muted-foreground)"
                                strokeDasharray="3 4"
                                vectorEffect="non-scaling-stroke"
                              />
                            ) : (
                              layerScales.map((scale, layer) => (
                                <path
                                  key={scale}
                                  d={stagePath(normalized * scale, nextNormalized * scale, edges)}
                                  fill={fill}
                                  opacity={layer === layerCount - 1 ? undefined : 0.22}
                                />
                              ))
                            )}
                          </g>
                        </svg>
                        <span className="relative z-10 mx-1 line-clamp-2 wrap-anywhere px-2 font-medium text-white">
                          {stage.label}
                        </span>
                      </span>
                    </TooltipTrigger>

                    {stageGap > 0 && index < stages.length - 1 && (
                      <Separator
                        orientation={vertical ? 'horizontal' : 'vertical'}
                        className={cn(
                          'absolute [--separator-color:var(--background)]',
                          vertical ? 'inset-x-0' : 'inset-y-0 h-full',
                        )}
                        style={
                          vertical
                            ? { insetBlockEnd: -stageGap, height: stageGap }
                            : { insetInlineEnd: -stageGap, width: stageGap }
                        }
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          <ul
            aria-label="Chart legend"
            data-slot="chart-legend-content"
            className="m-0 flex shrink-0 list-none flex-wrap justify-center gap-x-2 gap-y-1.5 px-1"
          >
            {stages.map((stage) => {
              const stageColor = stage.color ?? color;
              const content = (
                <>
                  <FunnelSwatch color={stageColor} surface={surface} />
                  {stage.label}
                </>
              );

              return (
                <li key={stage.id}>
                  {stages.length > 1 ? (
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      aria-pressed={selectedId === stage.id}
                      className="gap-2 text-muted-foreground aria-pressed:bg-accent aria-pressed:text-accent-foreground"
                      onClick={() =>
                        setSelectedId((current) => (current === stage.id ? null : stage.id))
                      }
                    >
                      {content}
                    </Button>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-muted-foreground">
                      {content}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>

          <FunnelTooltip ref={tooltipPointer} controller={controller} surface={surface} />
        </>
      )}
    </figure>
  );
}

export { FunnelChart, type FunnelChartProps, type FunnelStage };

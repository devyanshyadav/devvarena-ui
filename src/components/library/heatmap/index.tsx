'use client';

import { type ComponentProps, type CSSProperties, useMemo, useState } from 'react';
import { Separator } from '@/components/library/separator';
import {
  createTooltipController,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/library/tooltip';
import { cn } from '@/lib/utils';

type HeatmapCell = number | { value: number; label: string } | null;
type HeatmapColumn = { label: string; shortLabel?: string };
type HeatmapRow = { label: string; values: readonly HeatmapCell[] };

type HeatmapProps = Omit<ComponentProps<'figure'>, 'children'> & {
  label: string;
  columns: readonly HeatmapColumn[];
  rows: readonly HeatmapRow[];
  /** Upper bound of the color scale. Defaults to the largest positive value. */
  max?: number;
  color?: string;
  valueLabel?: string;
  animate?: boolean;
  formatValue?: (value: number) => string;
};

type HeatmapTooltip = {
  label: string;
  value: string;
  levelIndex?: number;
  missing: boolean;
};

const NUMBER_FORMAT = new Intl.NumberFormat('en-US');
const LEVELS = [25, 45, 65, 85, 100] as const;

const TILE_BASE = 'block overflow-hidden rounded-[calc(var(--radius)-6px)] bg-clip-padding';
const TILE_EMPTY = 'border border-border bg-muted';
const TILE_MISSING =
  'border border-border bg-[repeating-linear-gradient(135deg,transparent_0_3px,var(--border)_3px_4px)]';

const ROW_ANIMATE_CLASS =
  'motion-safe:transition-[opacity,translate] motion-safe:duration-300 motion-safe:ease-out motion-safe:starting:translate-y-1 motion-safe:starting:opacity-0';

function createTilePaint(strength: number, color = 'var(--heatmap-color)'): CSSProperties {
  const base = `color-mix(in oklch, ${color} ${strength}%, var(--muted))`;
  return {
    backgroundColor: base,
    backgroundImage: `linear-gradient(165deg, color-mix(in oklch, ${base}, white 14%), ${base} 52%, color-mix(in oklch, ${base}, black 9%))`,
  };
}

// Precompute static styles for cells & legend to avoid per-cell object allocations
const LEVEL_PAINTS = LEVELS.map((strength) => createTilePaint(strength));

function readValue(cell: HeatmapCell | undefined): number | null {
  const value = typeof cell === 'object' ? cell?.value : cell;
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : null;
}

function getLevelIndex(value: number | null, scaleMax: number): number | undefined {
  if (value == null || value <= 0 || scaleMax <= 0) return undefined;
  return Math.min(LEVELS.length - 1, Math.ceil((value / scaleMax) * LEVELS.length) - 1);
}

function getTileStateClass(missing: boolean, hasLevel: boolean) {
  if (missing) return TILE_MISSING;
  return hasLevel ? undefined : TILE_EMPTY;
}

function Heatmap({
  label,
  columns,
  rows,
  max,
  color = 'var(--primary)',
  valueLabel = 'Value',
  animate = true,
  formatValue = NUMBER_FORMAT.format,
  className,
  style,
  ...props
}: HeatmapProps) {
  const [controller] = useState(() => createTooltipController<HeatmapTooltip>());

  const scaleMax = useMemo(() => {
    if (max != null && Number.isFinite(max) && max > 0) return max;
    let highest = 0;
    for (const row of rows) {
      for (const cell of row.values) {
        const value = readValue(cell);
        if (value != null && value > highest) highest = value;
      }
    }
    return highest;
  }, [max, rows]);

  const hasData = columns.length > 0 && rows.length > 0;

  return (
    <figure
      {...props}
      data-slot="chart-container"
      data-chart="heatmap"
      className={cn(
        'relative isolate m-0 grid w-full min-w-0 gap-2 text-xs text-foreground',
        className,
      )}
      style={{ '--heatmap-color': color, ...style } as CSSProperties}
    >
      <figcaption className="text-sm font-medium">{label}</figcaption>

      {hasData ? (
        <>
          <div className="overflow-x-auto p-0.5">
            <table
              aria-label={label}
              className="w-full table-fixed border-separate border-spacing-1 text-start"
              style={{
                minWidth: `calc(4rem + ${columns.length} * (var(--heatmap-cell-width, 1.75rem) + 0.25rem))`,
              }}
            >
              <thead>
                <tr>
                  <th scope="col" className="w-14">
                    <span className="sr-only">Group</span>
                  </th>
                  {columns.map((column, colIndex) => (
                    <th
                      scope="col"
                      key={`${column.label}-${colIndex}`}
                      className="overflow-visible whitespace-nowrap text-center text-xs font-normal text-muted-foreground"
                    >
                      <span className="sr-only">{column.label}</span>
                      <span aria-hidden="true">{column.shortLabel ?? column.label}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, rowIndex) => (
                  <tr
                    key={`${row.label}-${rowIndex}`}
                    className={animate ? ROW_ANIMATE_CLASS : undefined}
                    style={
                      animate ? { transitionDelay: `${Math.min(rowIndex * 24, 144)}ms` } : undefined
                    }
                  >
                    <th
                      scope="row"
                      className="pe-2 text-start whitespace-nowrap text-xs font-normal text-muted-foreground"
                    >
                      {row.label}
                    </th>
                    {columns.map((column, colIndex) => {
                      const cell = row.values[colIndex];
                      const value = readValue(cell);
                      const levelIndex = getLevelIndex(value, scaleMax);
                      const missing = value == null;
                      const text = missing ? 'No data' : formatValue(value);
                      const cellLabel =
                        typeof cell === 'object' && cell
                          ? cell.label
                          : `${row.label} · ${column.label}`;

                      return (
                        <td key={`${column.label}-${colIndex}`} className="p-0">
                          <TooltipTrigger
                            controller={controller}
                            payload={{ label: cellLabel, value: text, levelIndex, missing }}
                            render={<span />}
                            tabIndex={0}
                            className={cn(
                              TILE_BASE,
                              'aspect-square w-full outline-none hover:ring-1 hover:ring-inset hover:ring-foreground/25 focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-foreground/50',
                              getTileStateClass(missing, levelIndex != null),
                            )}
                            style={levelIndex != null ? LEVEL_PAINTS[levelIndex] : undefined}
                          >
                            <span className="sr-only">{text}</span>
                          </TooltipTrigger>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul
            aria-label="Chart legend"
            data-slot="chart-legend-content"
            className="m-0 flex list-none flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-1 text-muted-foreground"
          >
            <li className="inline-flex items-center gap-1">
              <span aria-hidden="true" className={cn(TILE_BASE, 'size-3', TILE_EMPTY)} />
              {formatValue(0)}
            </li>
            {scaleMax > 0 && (
              <li className="inline-flex items-center gap-0.5">
                <span className="sr-only">Positive values up to</span>
                {LEVELS.map((strength, i) => (
                  <span
                    key={strength}
                    aria-hidden="true"
                    className={cn(TILE_BASE, 'size-3')}
                    style={LEVEL_PAINTS[i]}
                  />
                ))}
                <span className="ms-1">{formatValue(scaleMax)}</span>
              </li>
            )}
            <li className="inline-flex items-center gap-1">
              <span aria-hidden="true" className={cn(TILE_BASE, 'size-3', TILE_MISSING)} />
              No data
            </li>
          </ul>

          <Tooltip controller={controller} delay={100}>
            <TooltipContent<HeatmapTooltip>
              variant="flat"
              className="grid min-w-40 gap-2 rounded-md border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-sm"
            >
              {({ payload }) =>
                payload && (
                  <>
                    <span className="font-medium">{payload.label}</span>
                    <Separator />
                    <span className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={cn(
                          TILE_BASE,
                          'size-2.5 shrink-0',
                          getTileStateClass(payload.missing, payload.levelIndex != null),
                        )}
                        style={
                          payload.levelIndex != null
                            ? createTilePaint(LEVELS[payload.levelIndex], color)
                            : undefined
                        }
                      />
                      <span className="text-muted-foreground">{valueLabel}</span>
                      <span className="ms-auto ps-2 font-semibold tabular-nums">
                        {payload.value}
                      </span>
                    </span>
                  </>
                )
              }
            </TooltipContent>
          </Tooltip>
        </>
      ) : (
        <p role="status" className="m-0 text-sm text-muted-foreground">
          No data to display.
        </p>
      )}
    </figure>
  );
}

export { Heatmap, type HeatmapCell, type HeatmapColumn, type HeatmapProps, type HeatmapRow };

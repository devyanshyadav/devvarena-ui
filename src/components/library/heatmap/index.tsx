'use client';

import { type ComponentProps, useState } from 'react';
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

type HeatmapTooltip = { label: string; value: string; level?: number; missing: boolean };

const numberFormat = new Intl.NumberFormat('en-US');
const levels = [25, 45, 65, 85, 100];

const tile = 'block overflow-hidden rounded-[calc(var(--radius)-6px)] bg-clip-padding';
const missingTile =
  'border border-border bg-[repeating-linear-gradient(135deg,transparent_0_3px,var(--border)_3px_4px)]';

function tilePaint(strength: number, color = 'var(--heatmap-color)') {
  const base = `color-mix(in oklch, ${color} ${strength}%, var(--muted))`;

  return {
    backgroundColor: base,
    backgroundImage: `linear-gradient(165deg, color-mix(in oklch, ${base}, white 14%), ${base} 52%, color-mix(in oklch, ${base}, black 9%))`,
  };
}

function readValue(cell: HeatmapCell | undefined) {
  const value = typeof cell === 'object' ? cell?.value : cell;
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : null;
}

function Heatmap({
  label,
  columns,
  rows,
  max,
  color = 'var(--primary)',
  valueLabel = 'Value',
  animate = true,
  formatValue = numberFormat.format,
  className,
  style,
  ...props
}: HeatmapProps) {
  const [controller] = useState(() => createTooltipController<HeatmapTooltip>());
  const scaleMax =
    max != null && Number.isFinite(max) && max > 0
      ? max
      : rows.reduce<number>(
          (current, row) =>
            row.values.reduce<number>(
              (bound, cell) => Math.max(bound, readValue(cell) ?? 0),
              current,
            ),
          0,
        );

  return (
    <figure
      {...props}
      data-slot="chart-container"
      data-chart="heatmap"
      className={cn(
        'relative isolate w-full min-w-0 text-xs text-foreground',
        'm-0 grid gap-2',
        className,
      )}
      style={{ '--heatmap-color': color, ...style } as ComponentProps<'figure'>['style']}
    >
      <figcaption className="font-medium text-sm">{label}</figcaption>
      {columns.length > 0 && rows.length > 0 ? (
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
                  {columns.map((column) => (
                    <th
                      scope="col"
                      key={column.label}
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
                    key={row.label}
                    className={
                      animate
                        ? 'motion-safe:transition-[opacity,translate] motion-safe:duration-300 motion-safe:ease-out motion-safe:starting:translate-y-1 motion-safe:starting:opacity-0'
                        : undefined
                    }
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
                    {columns.map((column, index) => {
                      const cell = row.values[index];
                      const value = readValue(cell);
                      const level =
                        value != null && value > 0 && scaleMax > 0
                          ? levels[
                              Math.min(
                                levels.length - 1,
                                Math.max(0, Math.ceil((value / scaleMax) * levels.length) - 1),
                              )
                            ]
                          : undefined;
                      const text = value == null ? 'No data' : formatValue(value);
                      const cellLabel =
                        typeof cell === 'object' && cell
                          ? cell.label
                          : `${row.label} · ${column.label}`;

                      return (
                        <td key={column.label} className="p-0">
                          <TooltipTrigger
                            controller={controller}
                            payload={{
                              label: cellLabel,
                              value: text,
                              level,
                              missing: value == null,
                            }}
                            render={<span />}
                            tabIndex={-1}
                            className={cn(
                              tile,
                              'aspect-square w-full hover:ring-1 hover:ring-inset hover:ring-foreground/25',
                              value == null
                                ? missingTile
                                : value === 0 && 'border border-border bg-muted',
                            )}
                            style={level == null ? undefined : tilePaint(level)}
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
            className={cn(
              'm-0 flex list-none flex-wrap justify-center gap-x-2 gap-y-1.5 px-1 pt-3',
              'items-center gap-x-3 pt-0 text-muted-foreground',
            )}
          >
            <li className="inline-flex items-center gap-1">
              <span
                aria-hidden="true"
                className={cn(tile, 'size-3 border border-border bg-muted')}
              />
              {formatValue(0)}
            </li>
            {scaleMax > 0 && (
              <li className="inline-flex items-center gap-0.5">
                <span className="sr-only">Positive values up to</span>
                {levels.map((level) => (
                  <span
                    key={level}
                    aria-hidden="true"
                    className={cn(tile, 'size-3')}
                    style={tilePaint(level)}
                  />
                ))}
                <span className="ms-1">{formatValue(scaleMax)}</span>
              </li>
            )}
            <li className="inline-flex items-center gap-1">
              <span aria-hidden="true" className={cn(tile, 'size-3', missingTile)} />
              No data
            </li>
          </ul>
          <Tooltip controller={controller} delay={100}>
            <TooltipContent<HeatmapTooltip>
              variant="flat"
              className={
                'grid min-w-40 gap-2 rounded-md border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-sm'
              }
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
                          tile,
                          'size-2.5 shrink-0',
                          payload.missing
                            ? missingTile
                            : payload.level == null && 'border border-border bg-muted',
                        )}
                        style={payload.level == null ? undefined : tilePaint(payload.level, color)}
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

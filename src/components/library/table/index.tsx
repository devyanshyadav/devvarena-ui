'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { type ComponentProps, type KeyboardEvent, type PointerEvent, useRef } from 'react';
import { DvTray } from '@/components/library/dv-illustrations';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  concentricRadius,
  controlTextSizes,
  focusRing,
  type StandardControlSize,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const tableContainerVariants = cva(
  'relative flex w-full min-w-0 flex-col overflow-hidden [--concentric-inset:0px]',
  {
    variants: {
      variant: {
        card: 'rounded-lg border border-border bg-card text-card-foreground shadow-sm',
        plain: 'bg-transparent text-foreground',
      },
    },
    defaultVariants: { variant: 'card' },
  },
);

const tableVariants = cva('w-full caption-bottom border-collapse text-start', {
  variants: {
    size: {
      xs: `${controlTextSizes.xs} [&_:is(th,td)]:px-2.5 [&_:is(th,td)]:py-1.5`,
      sm: `${controlTextSizes.sm} [&_:is(th,td)]:px-3 [&_:is(th,td)]:py-2`,
      md: `${controlTextSizes.md} [&_:is(th,td)]:px-4 [&_:is(th,td)]:py-2.5`,
      lg: `${controlTextSizes.lg} [&_:is(th,td)]:px-5 [&_:is(th,td)]:py-3`,
    } satisfies Record<StandardControlSize, string>,
    striped: {
      true: '[&_tbody_tr:nth-child(even)]:bg-muted/30',
    },
    bordered: {
      true: [
        '[&_:is(th,td):not(:last-child)]:border-e [&_:is(th,td):not(:last-child)]:border-border',
        '[&_:is(th,td)[data-resize-active]]:border-e-primary',
        '[&_:is(th,td)[data-resize-active]]:[box-shadow:inset_-2px_0_0_color-mix(in_oklab,var(--primary)_30%,transparent)]',
        '[&_:is(th,td)[data-resize-active]+:is(th,td)]:[box-shadow:inset_2px_0_0_color-mix(in_oklab,var(--primary)_30%,transparent)]',
        'rtl:[&_:is(th,td)[data-resize-active]]:[box-shadow:inset_2px_0_0_color-mix(in_oklab,var(--primary)_30%,transparent)]',
        'rtl:[&_:is(th,td)[data-resize-active]+:is(th,td)]:[box-shadow:inset_-2px_0_0_color-mix(in_oklab,var(--primary)_30%,transparent)]',
      ],
    },
  },
  defaultVariants: { size: 'md', striped: false, bordered: false },
});

const cellFocusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring';

const stickyCellClasses = {
  start: 'sticky start-0 z-10 bg-card shadow-[1px_0_0_var(--border)]',
  end: 'sticky end-0 z-10 bg-card shadow-[-1px_0_0_var(--border)]',
} as const;

const sortAriaMap = {
  asc: 'ascending',
  desc: 'descending',
} as const;

const NAV_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End']);

const INTERACTIVE_CONTROL_SELECTOR = [
  'button:not(:disabled)',
  'a[href]',
  '[role="checkbox"]:not([aria-disabled="true"])',
  '[role="switch"]:not([aria-disabled="true"])',
  '[role="button"]:not([aria-disabled="true"])',
  'input[type="checkbox"]:not(:disabled)',
  'input[type="radio"]:not(:disabled)',
].join(', ');

type StickySide = keyof typeof stickyCellClasses;
type SortDirection = 'asc' | 'desc' | false;

type DragState = {
  th: HTMLTableCellElement;
  startX: number;
  startWidth: number;
  minWidth: number;
  dir: 1 | -1;
};

type TableProps = ComponentProps<'table'> &
  VariantProps<typeof tableContainerVariants> &
  VariantProps<typeof tableVariants> & {
    containerProps?: Omit<ComponentProps<'div'>, 'children'>;
  };

type TableHeadProps = ComponentProps<'th'> & {
  sticky?: StickySide;
  sortDirection?: SortDirection;
  resizable?: boolean;
  minWidth?: number;
  defaultWidth?: number;
  onWidthChange?: (width: number) => void;
};

function getTextDirection(el: Element): 1 | -1 {
  return getComputedStyle(el).direction === 'rtl' ? -1 : 1;
}

function applyColumnWidth(th: HTMLTableCellElement, width: number, minWidth: number) {
  const clamped = Math.max(minWidth, Math.round(width));
  th.style.width = `${clamped}px`;
  th.style.minWidth = `${clamped}px`;
  return clamped;
}

function setTableColumnActive(table: HTMLTableElement, colIndex: number, active: boolean) {
  for (const cell of table.querySelectorAll<HTMLElement>(`tr > :nth-child(${colIndex + 1})`)) {
    cell.toggleAttribute('data-resize-active', active);
  }
}

function findResizableEdge(table: HTMLTableElement, clientX: number, target: EventTarget | null) {
  const cell = (target as HTMLElement | null)?.closest<HTMLTableCellElement>('td, th');
  const headerRow = table.tHead?.rows[0] ?? table.rows[0];
  if (!cell || !headerRow || !table.contains(cell)) return null;

  const rect = cell.getBoundingClientRect();
  const dir = getTextDirection(table);
  const trailDist = Math.abs(dir === 1 ? rect.right - clientX : clientX - rect.left);
  const leadDist = Math.abs(dir === 1 ? clientX - rect.left : rect.right - clientX);

  const checkCol = (idx: number) => {
    const th = headerRow.cells[idx] as HTMLTableCellElement | undefined;
    return th?.hasAttribute('data-resizable') ? { th, colIndex: idx, dir } : null;
  };

  if (trailDist <= 10) return checkCol(cell.cellIndex);
  if (leadDist <= 10 && cell.cellIndex > 0) return checkCol(cell.cellIndex - 1);
  return null;
}

function handleTableKeyDown(table: HTMLTableElement, event: KeyboardEvent<HTMLTableElement>) {
  const target = event.target as HTMLElement | null;
  if (
    !target ||
    target.closest('[data-slot="table-resize-handle"], input, textarea, select, [contenteditable]')
  ) {
    return;
  }

  const { key } = event;

  if (key === 'Enter' || (key === ' ' && target.matches('td, th'))) {
    const cellEl = target.closest<HTMLTableCellElement>('td, th');
    if (cellEl && target === cellEl) {
      const control = cellEl.querySelector<HTMLElement>(INTERACTIVE_CONTROL_SELECTOR);
      if (control) {
        event.preventDefault();
        control.focus();
        control.click();
        return;
      }
      const interactiveRow = cellEl.closest<HTMLTableRowElement>('tr[data-interactive]');
      if (interactiveRow && key === 'Enter') {
        event.preventDefault();
        interactiveRow.click();
      }
    }
    return;
  }

  if (!NAV_KEYS.has(key)) return;

  const rows = Array.from(table.querySelectorAll<HTMLTableRowElement>('[data-slot="table-row"]'));
  const row = target.closest<HTMLTableRowElement>('tr');
  const rowIdx = row ? rows.indexOf(row) : -1;
  if (rowIdx < 0) return;

  const cell = target.closest<HTMLTableCellElement>('td, th');
  const dir = getTextDirection(table);
  const colIdx = cell?.cellIndex ?? 0;
  const maxCol = rows[rowIdx].cells.length - 1;

  let nextRow = rowIdx;
  let nextCol = colIdx;

  switch (key) {
    case 'ArrowDown':
      nextRow = Math.min(rows.length - 1, rowIdx + 1);
      break;
    case 'ArrowUp':
      nextRow = Math.max(0, rowIdx - 1);
      break;
    case 'ArrowRight':
      nextCol = Math.max(0, Math.min(maxCol, colIdx + dir));
      break;
    case 'ArrowLeft':
      nextCol = Math.max(0, Math.min(maxCol, colIdx - dir));
      break;
    case 'Home':
      nextCol = 0;
      if (event.ctrlKey || event.metaKey) nextRow = 0;
      break;
    case 'End':
      if (event.ctrlKey || event.metaKey) nextRow = rows.length - 1;
      nextCol = rows[nextRow].cells.length - 1;
      break;
  }

  if (nextRow === rowIdx && nextCol === colIdx && cell) return;

  event.preventDefault();
  const targetRow = rows[nextRow];
  const nextCell = targetRow.cells[Math.min(nextCol, targetRow.cells.length - 1)] as
    | HTMLTableCellElement
    | undefined;
  if (!nextCell) return;
  if (!nextCell.hasAttribute('tabindex')) nextCell.setAttribute('tabindex', '-1');
  nextCell.focus();
}

function Table({
  variant = 'card',
  size = 'md',
  striped = false,
  bordered = false,
  containerProps,
  className,
  onPointerMove,
  onPointerDown,
  onPointerUp,
  onPointerCancel,
  onPointerLeave,
  onKeyDown,
  ...props
}: TableProps) {
  const activeColRef = useRef<number | null>(null);
  const bodyDragRef = useRef<DragState | null>(null);

  function updateActiveCol(table: HTMLTableElement, nextCol: number | null) {
    if (activeColRef.current === nextCol) return;
    if (activeColRef.current !== null) setTableColumnActive(table, activeColRef.current, false);
    if (nextCol !== null) setTableColumnActive(table, nextCol, true);
    activeColRef.current = nextCol;
    table.style.cursor = nextCol !== null ? 'col-resize' : '';
  }

  function endBodyDrag(event: PointerEvent<HTMLTableElement>) {
    if (!bodyDragRef.current) return;
    const table = event.currentTarget;
    bodyDragRef.current = null;
    updateActiveCol(table, null);
    if (table.hasPointerCapture(event.pointerId)) {
      table.releasePointerCapture(event.pointerId);
    }
  }

  return (
    <div
      {...containerProps}
      data-slot="table-container"
      data-variant={variant}
      data-size={size}
      className={cn(tableContainerVariants({ variant }), containerProps?.className)}
    >
      <div
        data-slot="table-scroll"
        className={cn(
          'scroll-fade-x min-h-0 w-full flex-1 overflow-auto overscroll-none [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]',
          concentricRadius,
        )}
      >
        {/* biome-ignore lint/a11y/noNoninteractiveElementInteractions: Table delegates grid keyboard navigation and bordered divider resizing. */}
        <table
          {...props}
          data-slot="table"
          data-variant={variant}
          data-size={size}
          data-bordered={bordered || undefined}
          onPointerMove={(event) => {
            onPointerMove?.(event);
            if (!bordered) return;
            const table = event.currentTarget;
            if (bodyDragRef.current) {
              const { th, startX, startWidth, minWidth, dir } = bodyDragRef.current;
              applyColumnWidth(th, startWidth + (event.clientX - startX) * dir, minWidth);
              return;
            }
            const edge = findResizableEdge(table, event.clientX, event.target);
            updateActiveCol(table, edge?.colIndex ?? null);
          }}
          onPointerDown={(event) => {
            onPointerDown?.(event);
            if (!bordered || event.button !== 0) return;
            const table = event.currentTarget;
            const edge = findResizableEdge(table, event.clientX, event.target);
            if (!edge) return;
            event.preventDefault();
            table.setPointerCapture(event.pointerId);
            bodyDragRef.current = {
              th: edge.th,
              startX: event.clientX,
              startWidth: edge.th.getBoundingClientRect().width,
              minWidth: Number(edge.th.dataset.minWidth || 80),
              dir: edge.dir,
            };
            updateActiveCol(table, edge.colIndex);
          }}
          onPointerUp={(event) => {
            onPointerUp?.(event);
            endBodyDrag(event);
          }}
          onPointerCancel={(event) => {
            onPointerCancel?.(event);
            endBodyDrag(event);
          }}
          onPointerLeave={(event) => {
            onPointerLeave?.(event);
            if (!bodyDragRef.current) updateActiveCol(event.currentTarget, null);
          }}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (!event.defaultPrevented) handleTableKeyDown(event.currentTarget, event);
          }}
          className={cn(tableVariants({ size, striped, bordered }), className)}
        />
      </div>
    </div>
  );
}

function TableHeader({
  sticky = false,
  className,
  ...props
}: ComponentProps<'thead'> & { sticky?: boolean }) {
  return (
    <thead
      {...props}
      data-slot="table-header"
      data-sticky={sticky || undefined}
      className={cn(
        'bg-muted/50 [&_tr]:border-b [&_tr]:border-border',
        sticky && 'sticky top-0 z-20 bg-card/95 backdrop-blur-xs',
        className,
      )}
    />
  );
}

function TableBody({ className, children, ...props }: ComponentProps<'tbody'>) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: '[data-slot="table-row"]',
  });

  return (
    <tbody
      {...props}
      ref={containerRef}
      data-slot="table-body"
      className={cn(
        'relative isolate [&_tr:last-child]:border-0 [&_tr:has(+[data-slot=table-empty])]:border-0',
        className,
      )}
    >
      <tr
        aria-hidden
        style={highlightStyle}
        className="z-[15] bg-foreground/[0.04] transition-all duration-150 motion-reduce:transition-none"
      />
      {children}
    </tbody>
  );
}

function TableFooter({
  sticky = false,
  className,
  ...props
}: ComponentProps<'tfoot'> & { sticky?: boolean }) {
  return (
    <tfoot
      {...props}
      data-slot="table-footer"
      data-sticky={sticky || undefined}
      className={cn(
        'border-t border-border bg-muted/50 font-medium [&>tr]:last:border-b-0',
        sticky && 'sticky bottom-0 z-20 bg-card/95 backdrop-blur-xs',
        className,
      )}
    />
  );
}

function TableRow({
  interactive = false,
  tabIndex,
  className,
  ...props
}: ComponentProps<'tr'> & { interactive?: boolean }) {
  return (
    <tr
      {...props}
      tabIndex={tabIndex ?? (interactive ? 0 : undefined)}
      data-slot="table-row"
      data-interactive={interactive || undefined}
      className={cn(
        'border-b border-border transition-colors duration-250 animate-in fade-in-0 slide-in-from-bottom-1 data-[state=selected]:bg-accent/50 motion-reduce:animate-none motion-reduce:transition-none',
        interactive && cn('cursor-pointer', cellFocusRing),
        className,
      )}
    />
  );
}

function TableHead({
  sticky,
  sortDirection,
  resizable = false,
  minWidth = 80,
  defaultWidth,
  onWidthChange,
  style,
  className,
  children,
  ...props
}: TableHeadProps) {
  const thRef = useRef<HTMLTableCellElement>(null);
  const dragRef = useRef<Omit<DragState, 'th' | 'minWidth'> | null>(null);

  function setWidth(next: number) {
    const th = thRef.current;
    if (th) onWidthChange?.(applyColumnWidth(th, next, minWidth));
  }

  function setColumnActive(active: boolean) {
    const th = thRef.current;
    const table = th?.closest('table');
    if (th && table) setTableColumnActive(table, th.cellIndex, active);
  }

  function handleDeactivate() {
    if (!dragRef.current) setColumnActive(false);
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    const th = thRef.current;
    if (!th) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.setAttribute('data-dragging', '');
    dragRef.current = {
      startX: event.clientX,
      startWidth: th.getBoundingClientRect().width,
      dir: getTextDirection(th),
    };
    setColumnActive(true);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragRef.current) return;
    const { startX, startWidth, dir } = dragRef.current;
    setWidth(startWidth + (event.clientX - startX) * dir);
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!dragRef.current) return;
    dragRef.current = null;
    event.currentTarget.removeAttribute('data-dragging');
    setColumnActive(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function resetWidth() {
    const th = thRef.current;
    if (!th) return;
    if (defaultWidth != null) {
      setWidth(defaultWidth);
    } else {
      th.style.width = '';
      th.style.minWidth = '';
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const th = thRef.current;
    if (!th) return;
    if (event.key === 'Home') {
      event.preventDefault();
      resetWidth();
      return;
    }
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const step = (event.shiftKey ? 40 : 16) * getTextDirection(th);
    const delta = event.key === 'ArrowRight' ? step : -step;
    setWidth(th.getBoundingClientRect().width + delta);
  }

  return (
    <th
      {...props}
      ref={thRef}
      data-slot="table-head"
      data-sticky={sticky}
      data-resizable={resizable || undefined}
      data-min-width={resizable ? minWidth : undefined}
      aria-sort={sortDirection ? sortAriaMap[sortDirection] : undefined}
      style={
        defaultWidth != null
          ? { width: `${defaultWidth}px`, minWidth: `${defaultWidth}px`, ...style }
          : style
      }
      className={cn(
        'text-start align-middle font-medium whitespace-nowrap text-muted-foreground [&:has([role=checkbox])]:pe-0',
        cellFocusRing,
        resizable && !sticky && 'relative',
        sticky && stickyCellClasses[sticky],
        className,
      )}
    >
      {children}
      {resizable && (
        // biome-ignore lint/a11y/useSemanticElements: Interactive ARIA splitter requires a focusable div rather than <hr>.
        <div
          role="separator"
          tabIndex={0}
          aria-orientation="vertical"
          aria-valuemin={minWidth}
          aria-valuenow={defaultWidth ?? minWidth}
          aria-label="Resize column"
          data-slot="table-resize-handle"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerEnter={() => setColumnActive(true)}
          onPointerLeave={handleDeactivate}
          onFocus={() => setColumnActive(true)}
          onBlur={handleDeactivate}
          onDoubleClick={resetWidth}
          onKeyDown={handleKeyDown}
          className={cn(
            'group/resize absolute inset-y-0 -end-2 z-10 flex w-4 cursor-col-resize touch-none select-none items-center justify-center rounded-xs',
            focusRing,
          )}
        >
          <span
            aria-hidden="true"
            className="h-[calc(100%-10px)] w-0.5 rounded-full bg-border transition-[height,background-color,box-shadow] duration-150 group-hover/resize:ring-2 group-focus-visible/resize:ring-2 group-data-dragging/resize:ring-2 ring-primary/30 group-hover/resize:h-full group-hover/resize:bg-primary group-data-dragging/resize:h-full group-data-dragging/resize:bg-primary in-data-bordered:hidden motion-reduce:transition-none"
          />
        </div>
      )}
    </th>
  );
}

function TableCell({
  sticky,
  tabIndex = -1,
  className,
  ...props
}: ComponentProps<'td'> & { sticky?: StickySide }) {
  return (
    <td
      {...props}
      tabIndex={tabIndex}
      data-slot="table-cell"
      data-sticky={sticky}
      className={cn(
        'align-middle [&:has([role=checkbox])]:pe-0',
        cellFocusRing,
        sticky && stickyCellClasses[sticky],
        className,
      )}
    />
  );
}

function TableCaption({ className, ...props }: ComponentProps<'p'>) {
  return (
    <p
      {...props}
      data-slot="table-caption"
      className={cn('mt-2.5 text-center text-xs text-muted-foreground', className)}
    />
  );
}

function TableEmpty({
  colSpan,
  className,
  children,
  ...props
}: ComponentProps<'tr'> & { colSpan?: number }) {
  return (
    <tr
      {...props}
      data-slot="table-empty"
      className="hidden [:not(:has([data-slot=table-row]))>&]:table-row"
    >
      <td
        colSpan={colSpan}
        className={cn('py-10 text-center text-sm text-muted-foreground', className)}
      >
        <div className="flex flex-col items-center justify-center gap-2">
          <DvTray className="size-26 text-muted-foreground/60" />
          <div>{children ?? 'No results.'}</div>
        </div>
      </td>
    </tr>
  );
}

export {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableEmpty,
  TableFooter,
  TableHead,
  TableHeader,
  type TableHeadProps,
  type TableProps,
  TableRow,
  tableVariants,
};

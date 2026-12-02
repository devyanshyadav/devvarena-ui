'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { DvTray } from '@/components/library/dv-illustrations';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  concentricRadius,
  controlTextSizes,
  type StandardControlSize,
  surfacePadding,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const tableContainerVariants = cva('relative flex w-full min-w-0 flex-col overflow-hidden', {
  variants: {
    variant: {
      card: cn(
        'rounded-lg border border-border bg-card text-card-foreground shadow-sm',
        surfacePadding,
      ),
      plain: 'bg-transparent text-foreground',
    },
  },
  defaultVariants: { variant: 'card' },
});

const tableVariants = cva('w-full caption-bottom border-collapse text-start', {
  variants: {
    size: {
      xs: `${controlTextSizes.xs} [&_th]:px-2.5 [&_th]:py-1.5 [&_td]:px-2.5 [&_td]:py-1.5`,
      sm: `${controlTextSizes.sm} [&_th]:px-3 [&_th]:py-2 [&_td]:px-3 [&_td]:py-2`,
      md: `${controlTextSizes.md} [&_th]:px-4 [&_th]:py-2.5 [&_td]:px-4 [&_td]:py-2.5`,
      lg: `${controlTextSizes.lg} [&_th]:px-5 [&_th]:py-3 [&_td]:px-5 [&_td]:py-3`,
    } satisfies Record<StandardControlSize, string>,
    striped: {
      true: '[&_tbody_tr:nth-child(even)]:bg-muted/30',
    },
    bordered: {
      true: '[&_th:not(:last-child)]:border-e [&_th:not(:last-child)]:border-border [&_td:not(:last-child)]:border-e [&_td:not(:last-child)]:border-border',
    },
  },
  defaultVariants: { size: 'md', striped: false, bordered: false },
});

type TableProps = ComponentProps<'table'> &
  VariantProps<typeof tableContainerVariants> &
  VariantProps<typeof tableVariants> & {
    containerProps?: Omit<ComponentProps<'div'>, 'children'>;
  };

function Table({
  variant = 'card',
  size = 'md',
  striped = false,
  bordered = false,
  containerProps,
  className,
  ...props
}: TableProps) {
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
          'scroll-fade scroll-fade-x min-h-0 w-full flex-1 overflow-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]',
          concentricRadius,
        )}
      >
        <table
          {...props}
          data-slot="table"
          data-variant={variant}
          data-size={size}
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
      className={cn('relative isolate [&_tr:last-child]:border-0', className)}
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
        interactive &&
          'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring',
        className,
      )}
    />
  );
}

const stickyCellClasses = {
  start: 'sticky start-0 z-10 bg-card shadow-[1px_0_0_var(--border)]',
  end: 'sticky end-0 z-10 bg-card shadow-[-1px_0_0_var(--border)]',
} as const;

type StickySide = keyof typeof stickyCellClasses;

type SortDirection = 'asc' | 'desc' | false;

function TableHead({
  sticky,
  sortDirection,
  className,
  ...props
}: ComponentProps<'th'> & { sticky?: StickySide; sortDirection?: SortDirection }) {
  return (
    <th
      {...props}
      data-slot="table-head"
      data-sticky={sticky}
      aria-sort={
        sortDirection === 'asc' ? 'ascending' : sortDirection === 'desc' ? 'descending' : undefined
      }
      className={cn(
        'text-start align-middle font-medium whitespace-nowrap text-muted-foreground [&:has([role=checkbox])]:pe-0',
        sticky && stickyCellClasses[sticky],
        className,
      )}
    />
  );
}

function TableCell({
  sticky,
  className,
  ...props
}: ComponentProps<'td'> & { sticky?: StickySide }) {
  return (
    <td
      {...props}
      data-slot="table-cell"
      data-sticky={sticky}
      className={cn(
        'align-middle [&:has([role=checkbox])]:pe-0',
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
          <DvTray className="size-12 text-muted-foreground/60" />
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
  type TableProps,
  TableRow,
  tableVariants,
};

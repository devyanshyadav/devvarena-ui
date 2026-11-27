'use client';

import {
  PaginationItem,
  Pagination as SDKPagination,
  PaginationEllipsis as SDKPaginationEllipsis,
  PaginationFirst as SDKPaginationFirst,
  PaginationLast as SDKPaginationLast,
  PaginationLink as SDKPaginationLink,
  PaginationList as SDKPaginationList,
  PaginationNext as SDKPaginationNext,
  PaginationPrevious as SDKPaginationPrevious,
} from '@ui-sdk/react/pagination';
import { mergeProps } from '@ui-sdk/react/primitive';
import { cva } from 'class-variance-authority';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { type ComponentProps, createContext, type ReactNode, useContext, useMemo } from 'react';
import { buttonSurfaces } from '@/components/library/button';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  controlMinHeights,
  controlTextSizes,
  focusRing,
  partClass,
  type StandardControlSize,
  slidingHighlight as slidingHighlightClass,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const SizeContext = createContext<StandardControlSize>('md');

const paginationControlSize = cva('', {
  variants: {
    size: {
      xs: `${controlMinHeights.xs} min-w-7`,
      sm: `${controlMinHeights.sm} min-w-8`,
      md: `${controlMinHeights.md} min-w-10`,
      lg: `${controlMinHeights.lg} min-w-12`,
    } satisfies Record<StandardControlSize, string>,
  },
});

const paginationHoverSelector =
  ':is([data-slot="pagination-link"], [data-slot="pagination-previous"], [data-slot="pagination-next"], [data-slot="pagination-first"], [data-slot="pagination-last"]):not([data-current], [data-disabled])';

const ghostPageSurface = cn(
  buttonSurfaces.ghost,
  'group-data-sliding-highlight/pagination-list:hover:bg-transparent',
);

const currentPageSurface = cn(
  buttonSurfaces.primary,
  'group-data-sliding-highlight/pagination-list:border-transparent group-data-sliding-highlight/pagination-list:bg-transparent group-data-sliding-highlight/pagination-list:bg-none group-data-sliding-highlight/pagination-list:shadow-none',
);

const controlClass =
  'inline-flex shrink-0 cursor-pointer touch-manipulation select-none items-center justify-center gap-1 rounded-lg border px-2 font-medium whitespace-nowrap tabular-nums no-underline transition-[background-color,border-color,box-shadow,translate] duration-150 data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none [&_svg]:size-4 [&_svg]:shrink-0';

type PaginationProps = ComponentProps<typeof SDKPagination> & { size?: StandardControlSize };

function Pagination({ size = 'md', className, ...props }: PaginationProps) {
  return (
    <SizeContext value={size}>
      <SDKPagination
        {...props}
        data-size={size}
        className={partClass('min-w-0', controlTextSizes[size], className)}
      />
    </SizeContext>
  );
}

type PaginationListProps = ComponentProps<typeof SDKPaginationList> & {
  slidingHighlight?: boolean;
};

function PaginationList({
  children,
  className,
  ref,
  slidingHighlight = true,
  ...props
}: PaginationListProps) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: paginationHoverSelector,
    disabled: !slidingHighlight,
  });
  const { containerRef: currentRef, highlightStyle: currentStyle } = useSlidingHighlight({
    itemSelector: '[data-slot="pagination-link"]',
    activeAttribute: 'data-current',
    disabled: !slidingHighlight,
  });
  const listRef = useMemo(() => {
    if (!slidingHighlight) return ref;
    return mergeProps({ ref: containerRef }, { ref: currentRef }, { ref }).ref;
  }, [containerRef, currentRef, ref, slidingHighlight]);

  return (
    <SDKPaginationList
      {...props}
      ref={listRef}
      data-sliding-highlight={slidingHighlight ? '' : undefined}
      className={partClass(
        'group/pagination-list relative isolate m-0 flex list-none flex-wrap items-center gap-1 p-0 [--concentric-inset:0px]',
        className,
      )}
    >
      {(state) => (
        <>
          {slidingHighlight && (
            <>
              <li
                aria-hidden="true"
                style={highlightStyle}
                className={cn(slidingHighlightClass, 'bg-accent')}
              />
              <li
                aria-hidden="true"
                style={currentStyle}
                className={cn(
                  slidingHighlightClass,
                  buttonSurfaces.primary,
                  'rounded-lg border [clip-path:none]',
                )}
              />
            </>
          )}
          {typeof children === 'function'
            ? children(state)
            : (children ?? (
                <>
                  <PaginationItem>
                    <PaginationPrevious />
                  </PaginationItem>
                  {state.items.map((item) => (
                    <PaginationItem key={item}>
                      {typeof item === 'number' ? (
                        <PaginationLink page={item} />
                      ) : (
                        <PaginationEllipsis />
                      )}
                    </PaginationItem>
                  ))}
                  <PaginationItem>
                    <PaginationNext />
                  </PaginationItem>
                </>
              ))}
        </>
      )}
    </SDKPaginationList>
  );
}

function PaginationLink({
  className,
  children,
  page,
  'aria-label': label,
  ...props
}: ComponentProps<typeof SDKPaginationLink>) {
  const size = useContext(SizeContext);
  return (
    <SDKPaginationLink
      {...props}
      page={page}
      data-size={size}
      aria-label={label ?? (children == null && !props.render ? `Page ${page}` : undefined)}
      className={partClass(
        controlClass,
        paginationControlSize({ size }),
        focusRing,
        (state) => (state.current ? currentPageSurface : ghostPageSurface),
        className,
      )}
    >
      {children}
    </SDKPaginationLink>
  );
}

type StepProps = ComponentProps<typeof SDKPaginationPrevious>;

function paginationStep(Step: typeof SDKPaginationPrevious, name: string, icon?: ReactNode) {
  return function PaginationStep({
    children,
    className,
    'aria-label': label,
    ...props
  }: StepProps) {
    const size = useContext(SizeContext);
    return (
      <Step
        {...props}
        data-size={size}
        aria-label={label ?? (children == null && !props.render ? name : undefined)}
        className={partClass(
          controlClass,
          paginationControlSize({ size }),
          ghostPageSurface,
          focusRing,
          'data-disabled:hover:bg-transparent',
          className,
        )}
      >
        {children ?? (props.render ? undefined : (icon ?? name))}
      </Step>
    );
  };
}

const PaginationPrevious = paginationStep(
  SDKPaginationPrevious,
  'Previous page',
  <ChevronLeft aria-hidden="true" className="rtl:rotate-180" />,
);
const PaginationNext = paginationStep(
  SDKPaginationNext,
  'Next page',
  <ChevronRight aria-hidden="true" className="rtl:rotate-180" />,
);
const PaginationFirst = paginationStep(SDKPaginationFirst, 'First');
const PaginationLast = paginationStep(SDKPaginationLast, 'Last');

function PaginationEllipsis({
  children,
  className,
  ...props
}: ComponentProps<typeof SDKPaginationEllipsis>) {
  const size = useContext(SizeContext);
  return (
    <SDKPaginationEllipsis
      {...props}
      className={partClass(
        'inline-grid place-items-center text-muted-foreground [&>svg]:size-4',
        paginationControlSize({ size }),
        className,
      )}
    >
      {children ?? <MoreHorizontal aria-hidden="true" />}
    </SDKPaginationEllipsis>
  );
}

export type {
  PaginationChangeOptions,
  PaginationController,
  PaginationOptions,
  PaginationPageChangeReason,
  PaginationRangeItem,
  PaginationState,
} from '@ui-sdk/react/pagination';
export {
  createPaginationController,
  PaginationItem,
  paginationRange,
} from '@ui-sdk/react/pagination';

export {
  Pagination,
  PaginationEllipsis,
  PaginationFirst,
  PaginationLast,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
  type PaginationProps,
};

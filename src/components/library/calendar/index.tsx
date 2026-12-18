'use client';

import {
  CalendarWeekdays,
  CalendarWeeks,
  createCalendarController,
  Calendar as SDKCalendar,
  CalendarDay as SDKCalendarDay,
  CalendarGrid as SDKCalendarGrid,
  CalendarHeading as SDKCalendarHeading,
  CalendarMonthSelect as SDKCalendarMonthSelect,
  CalendarNext as SDKCalendarNext,
  CalendarPrevious as SDKCalendarPrevious,
  CalendarWeekday as SDKCalendarWeekday,
  CalendarYearSelect as SDKCalendarYearSelect,
} from '@ui-sdk/react/calendar';
import { mergeProps } from '@ui-sdk/react/primitive';
import { cva } from 'class-variance-authority';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  type ComponentProps,
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  compactControlHeights,
  concentricRadius,
  controlTextSizes,
  focusRing,
  partClass,
  type StandardControlSize,
  slidingHighlight as slidingHighlightClass,
  surfacePadding,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

type CalendarSize = StandardControlSize;

const MonthsContext = createContext(1);

const calendarSizeVariants = cva('', {
  variants: {
    size: {
      xs: [controlTextSizes.xs, '[--day-size:1.75rem]'],
      sm: [controlTextSizes.sm, '[--day-size:2rem]'],
      md: [controlTextSizes.md, '[--day-size:2.3rem]'],
      lg: [controlTextSizes.lg, '[--day-size:2.5rem]'],
    },
  },
  defaultVariants: { size: 'md' },
});

const calendarDayFocus = cn(focusRing, 'focus-visible:ring-inset');

const selectClass = cn(
  compactControlHeights.md,
  controlTextSizes.xs,
  concentricRadius,
  focusRing,
  'border border-border bg-background px-2 font-medium text-foreground shadow-xs disabled:opacity-50',
);

const previousIcon = <ChevronLeft aria-hidden="true" className="rtl:rotate-180" />;
const nextIcon = <ChevronRight aria-hidden="true" className="rtl:rotate-180" />;

type CalendarNavigationProps = Pick<ButtonProps, 'variant' | 'size'>;

type CalendarProps = ComponentProps<typeof SDKCalendar> & {
  size?: CalendarSize;
};

/** Displays an inline month grid for selecting a single date, multiple dates, or a date range. */
function Calendar({
  size = 'md',
  months = 1,
  fixedWeeks = true,
  className,
  children,
  ...props
}: CalendarProps) {
  const monthCount = Number.isFinite(months) ? Math.max(1, Math.floor(months)) : 1;

  return (
    <MonthsContext value={monthCount}>
      <SDKCalendar
        {...props}
        months={monthCount}
        fixedWeeks={fixedWeeks}
        data-size={size}
        className={partClass(
          cn(
            calendarSizeVariants({ size }),
            'w-fit max-w-full space-y-2 rounded-lg border border-border bg-popover text-popover-foreground shadow-sm',
            surfacePadding,
          ),
          className,
        )}
      >
        {children === undefined ? (
          <>
            <div className="flex items-center justify-between gap-3">
              <CalendarPrevious />
              <CalendarHeading />
              <CalendarNext />
            </div>
            <CalendarGrids />
          </>
        ) : (
          children
        )}
      </SDKCalendar>
    </MonthsContext>
  );
}

/** Coordinates multi-month grid layout, sliding hover highlight, and month-change transitions. */
function CalendarGrids({ className, children, ref, ...props }: ComponentProps<'div'>) {
  const months = useContext(MonthsContext);
  const offsets = useMemo(() => Array.from({ length: months }, (_, offset) => offset), [months]);
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector:
      '[data-slot=calendar-day]:not([aria-disabled=true],[data-disabled],[data-unavailable],[data-selected],[data-today],[data-preview])',
  });

  const gridsRef = useMemo(
    () => (ref ? mergeProps({ ref: containerRef }, { ref }).ref : containerRef),
    [containerRef, ref],
  );

  return (
    <div
      data-slot="calendar-grids"
      {...props}
      ref={gridsRef}
      data-calendar-grids=""
      className={cn(
        'group/date-grid relative isolate flex w-full min-w-0 flex-wrap justify-center gap-3',
        className,
      )}
    >
      <span aria-hidden="true" style={highlightStyle} className={slidingHighlightClass} />
      {children ?? offsets.map((offset) => <CalendarGrid key={offset} offset={offset} />)}
    </div>
  );
}

function CalendarPrevious({
  variant = 'ghost',
  size = 'icon-xs',
  className,
  children,
  ...props
}: ComponentProps<typeof SDKCalendarPrevious> & CalendarNavigationProps) {
  return (
    <SDKCalendarPrevious
      {...props}
      data-variant={variant}
      data-size={size}
      className={partClass(buttonVariants({ variant, size }), concentricRadius, className)}
    >
      {children ?? previousIcon}
    </SDKCalendarPrevious>
  );
}

function CalendarNext({
  variant = 'ghost',
  size = 'icon-xs',
  className,
  children,
  ...props
}: ComponentProps<typeof SDKCalendarNext> & CalendarNavigationProps) {
  return (
    <SDKCalendarNext
      {...props}
      data-variant={variant}
      data-size={size}
      className={partClass(buttonVariants({ variant, size }), concentricRadius, className)}
    >
      {children ?? nextIcon}
    </SDKCalendarNext>
  );
}

function CalendarHeading({ className, ...props }: ComponentProps<typeof SDKCalendarHeading>) {
  return (
    <SDKCalendarHeading
      {...props}
      className={partClass('m-0 text-center text-sm font-semibold', className)}
    />
  );
}

function CalendarMonthSelect({
  className,
  ...props
}: ComponentProps<typeof SDKCalendarMonthSelect>) {
  return <SDKCalendarMonthSelect {...props} className={partClass(selectClass, className)} />;
}

function CalendarYearSelect({ className, ...props }: ComponentProps<typeof SDKCalendarYearSelect>) {
  return <SDKCalendarYearSelect {...props} className={partClass(selectClass, className)} />;
}

function CalendarWeekday({ className, ...props }: ComponentProps<typeof SDKCalendarWeekday>) {
  return (
    <SDKCalendarWeekday
      {...props}
      className={partClass('h-7 text-center text-xs font-medium text-muted-foreground', className)}
    />
  );
}

const calendarDayClass = cn(
  calendarDayFocus,
  `size-(--day-size) aspect-square cursor-default ${concentricRadius} text-center`,
  '[&:not([data-selected])]:hover:bg-accent group-hover/date-grid:[&:not([data-selected],[data-today],[data-preview],[data-disabled],[data-unavailable])]:hover:bg-transparent [&[data-outside]]:text-muted-foreground [&[data-disabled]]:opacity-40 [&[data-unavailable]]:line-through',
  '[&[data-today]]:isolate [&[data-today]]:font-semibold [&[data-today]]:before:pointer-events-none [&[data-today]]:before:absolute [&[data-today]]:before:inset-0 [&[data-today]]:before:-z-10 [&[data-today]]:before:rounded-[inherit] [&[data-today]:is(:not([data-selected]),[data-range-middle])]:before:bg-primary/20 [&[data-today]:is(:not([data-selected]),[data-range-middle])]:text-primary',
  '[&[data-selected]:not([data-range-middle])]:bg-primary [&[data-selected]:not([data-range-middle])]:text-primary-foreground',
  '[&[data-range-start]:not([data-range-end]):has(+[data-range-middle],+[data-range-end],+[data-preview])]:rounded-e-none [&[data-range-end]:not([data-range-start])]:rounded-s-none [:not([data-range-start],[data-range-middle],[data-preview])+&[data-range-end]]:rounded-s-(--concentric-radius) [&[data-range-end]:first-child]:rounded-s-(--concentric-radius) [&:is([data-range-middle],[data-preview]:not([data-selected]))]:rounded-none [&:is([data-range-middle],[data-preview]:not([data-selected])):first-child]:rounded-s-(--concentric-radius) [:not([data-range-start],[data-range-middle],[data-range-end],[data-preview])+&:is([data-range-middle],[data-preview]:not([data-selected]))]:rounded-s-(--concentric-radius) [&:is([data-range-middle],[data-preview]:not([data-selected])):last-child]:rounded-e-(--concentric-radius) [&:is([data-range-middle],[data-preview]:not([data-selected])):has(+:not([data-range-start],[data-range-middle],[data-range-end],[data-preview]))]:rounded-e-(--concentric-radius) [&[data-range-middle]]:bg-primary/15 [&[data-range-middle]]:text-foreground [&[data-preview]:not([data-selected])]:bg-accent',
  // A paint-only extension joins dates in the same week.
  'relative after:pointer-events-none after:absolute after:inset-y-0 after:start-full after:hidden after:w-(--calendar-day-gap)',
  '[&:is([data-range-start],[data-range-middle],[data-preview]):has(+:is([data-range-middle],[data-range-end],[data-preview]))]:after:block',
  '[&:is([data-range-start],[data-range-middle]):has(+:is([data-range-middle],[data-range-end]))]:after:bg-primary/15',
  '[&:is([data-range-start],[data-range-middle],[data-preview]):has(+[data-preview]:not([data-selected]))]:after:bg-accent',
);

function CalendarDay({ className, ...props }: ComponentProps<typeof SDKCalendarDay>) {
  return <SDKCalendarDay {...props} className={partClass(calendarDayClass, className)} />;
}

function CalendarMonthWeeks({ month, offset }: { month: string; offset: number }) {
  const ref = useRef<HTMLTableSectionElement>(null);
  const previousMonth = useRef(month);

  useLayoutEffect(() => {
    const previous = previousMonth.current;
    previousMonth.current = month;
    const weeks = ref.current;
    const grids = weeks?.closest<HTMLElement>('[data-calendar-grids]');
    // Keep the shared highlight and day cells in the same moving coordinate space.
    if (grids && offset !== 0) return;

    const surface = grids ?? weeks;
    if (
      previous === month ||
      !surface?.animate ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;

    const forward = month > previous;
    const rtl = getComputedStyle(surface).direction === 'rtl';
    const distance = forward !== rtl ? 16 : -16;
    const slide = surface.animate(
      [
        { transform: `translateX(${distance}px)`, opacity: 0 },
        { transform: 'translateX(0)', opacity: 1 },
      ],
      { duration: 200, easing: 'ease-out' },
    );
    return () => slide.cancel();
  }, [month, offset]);

  return <CalendarWeeks ref={ref}>{(cell) => <CalendarDay value={cell.date} />}</CalendarWeeks>;
}

function CalendarGrid({
  offset = 0,
  className,
  children,
  ...props
}: ComponentProps<typeof SDKCalendarGrid>) {
  return (
    <SDKCalendarGrid
      {...props}
      offset={offset}
      className={partClass(
        'mx-auto w-[calc(7*var(--day-size)+8*var(--calendar-day-gap))] table-fixed border-separate border-spacing-(--calendar-day-gap) [--calendar-day-gap:calc(var(--spacing)*0.5)] [&_tbody_tr]:h-(--day-size) [&_td]:p-0',
        className,
      )}
    >
      {children ??
        (({ month }) => (
          <>
            <CalendarWeekdays>{(index) => <CalendarWeekday index={index} />}</CalendarWeekdays>
            <CalendarMonthWeeks month={month} offset={offset} />
          </>
        ))}
    </SDKCalendarGrid>
  );
}

export type {
  CalendarAnchorChangeReason,
  CalendarApi,
  CalendarChangeOptions,
  CalendarController,
  CalendarDayProps,
  CalendarDayState,
  CalendarFocusedChangeReason,
  CalendarGridCell,
  CalendarGridProps,
  CalendarGridState,
  CalendarHeadingState,
  CalendarMode,
  CalendarMonthChangeReason,
  CalendarOptions,
  CalendarPrimitive,
  CalendarSelectOption,
  CalendarSelectState,
  CalendarState,
  CalendarStepState,
  CalendarValue,
  CalendarValueChangeReason,
  CalendarWeekdayProps,
  CalendarWeekdayState,
  DateMatcher,
  DateMatchers,
  ISOMonth,
} from '@ui-sdk/react/calendar';
export type { CalendarProps, CalendarSize };
export {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarGrids,
  CalendarHeading,
  CalendarMonthSelect,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  CalendarYearSelect,
  calendarSizeVariants,
  createCalendarController,
};

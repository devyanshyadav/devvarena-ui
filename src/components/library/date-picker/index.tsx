'use client';

import type { DatePickerController, DatePickerState } from '@ui-sdk/core/date-picker';
import { DateInput as SDKDateInput } from '@ui-sdk/react/date-input';
import {
  CalendarWeekdays,
  CalendarWeeks,
  createDatePickerController,
  CalendarDay as SDKCalendarDay,
  CalendarGrid as SDKCalendarGrid,
  CalendarHeading as SDKCalendarHeading,
  CalendarNext as SDKCalendarNext,
  CalendarPrevious as SDKCalendarPrevious,
  CalendarWeekday as SDKCalendarWeekday,
  DatePicker as SDKDatePicker,
  DatePickerClear as SDKDatePickerClear,
  DatePickerContent as SDKDatePickerContent,
  DatePickerHint as SDKDatePickerHint,
  DatePickerInput as SDKDatePickerInput,
  DatePickerPreset as SDKDatePickerPreset,
  DatePickerTrigger as SDKDatePickerTrigger,
} from '@ui-sdk/react/date-picker';
import { TimeInput as SDKTimeInput } from '@ui-sdk/react/time-input';
import { cva } from 'class-variance-authority';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Button, type ButtonProps, buttonVariants } from '@/components/library/button';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import { Separator } from '@/components/library/separator';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  concentricRadius,
  controlHeights,
  controlTextSizes,
  focusRing,
  partClass,
  type StandardControlSize,
  slidingHighlight as slidingHighlightClass,
  surfaceBodyPadding,
  surfaceFooterRadius,
  surfaceHeaderRadius,
  surfacePadding,
  surfaceRegionInset,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const segmentedInputSize = {
  xs: `${controlHeights.xs} ${controlTextSizes.xs}`,
  sm: `${controlHeights.sm} ${controlTextSizes.sm}`,
  md: `${controlHeights.md} ${controlTextSizes.md}`,
  lg: `${controlHeights.lg} ${controlTextSizes.lg}`,
} as const satisfies Record<StandardControlSize, string>;

const segmentedInputClasses = cn(
  'inline-flex min-w-0 items-center rounded-lg border border-input bg-card px-2.5 text-foreground shadow-sm',
  focusRing,
  '[&_[data-slot=date-input-segment]]:rounded-[max(0px,calc(var(--radius-lg,0.5rem)-var(--concentric-inset,0.25rem)))] [&_[data-slot=date-input-segment]]:text-center [&_[data-slot=date-input-segment]]:outline-none [&_[data-slot=date-input-segment]:focus]:bg-accent [&_[data-slot=date-input-segment]:focus]:text-accent-foreground [&_[data-slot=date-input-segment]]:selection:bg-accent [&_[data-slot=date-input-segment]]:selection:text-accent-foreground [&_[data-type=literal]]:text-muted-foreground [&_[data-empty]]:text-muted-foreground',
);

type DatePickerSize = StandardControlSize;
type DatePickerProps = ComponentProps<typeof SDKDatePicker> & {
  size?: DatePickerSize;
};

const calendarDayFocus = cn(focusRing, 'focus-visible:ring-inset');
const SizeContext = createContext<DatePickerSize>('md');
const MonthsContext = createContext(1);
type DatePickerFieldOptions = Pick<
  DatePickerProps,
  'locale' | 'min' | 'max' | 'unavailable' | 'required' | 'form'
>;

type DatePickerFieldContext = {
  state: DatePickerState;
  options: DatePickerFieldOptions;
  controller: DatePickerController;
  fieldId: string;
};

const FieldContext = createContext<DatePickerFieldContext | null>(null);

function DatePickerFieldProvider({
  state,
  options,
  controller,
  fieldId,
  children,
}: DatePickerFieldContext & { children: ReactNode }) {
  const value = useMemo(
    () => ({ state, options, controller, fieldId }),
    [state, options, controller, fieldId],
  );
  return <FieldContext value={value}>{children}</FieldContext>;
}

const iconSize = { xs: 'icon-xs', sm: 'icon-sm', md: 'icon', lg: 'icon-lg' } as const;

const sizeStyles = cva('', {
  variants: {
    size: {
      xs: [controlTextSizes.xs, '[--surface-padding:1.3rem] [--day-size:1.75rem]'],
      sm: [controlTextSizes.sm, '[--surface-padding:1.35rem] [--day-size:2rem]'],
      md: [controlTextSizes.md, '[--day-size:2.3rem]'],
      lg: [controlTextSizes.lg, '[--day-size:2.5rem] [--surface-padding:1.75rem]'],
    },
  },
  defaultVariants: { size: 'md' },
});
function DatePicker({
  size = 'md',
  months = 1,
  presentation = 'auto',
  controller: providedController,
  children,
  locale,
  min,
  max,
  unavailable,
  required,
  form,
  ...props
}: DatePickerProps) {
  const [localController] = useState(() => createDatePickerController());
  const fieldId = useId();
  const controller = providedController ?? localController;
  const options = useMemo(
    () => ({ locale, min, max, unavailable, required, form }),
    [locale, min, max, unavailable, required, form],
  );

  return (
    <SizeContext value={size}>
      <MonthsContext value={months}>
        <SDKDatePicker
          {...props}
          {...options}
          months={months}
          presentation={presentation}
          controller={controller}
        >
          {(state) => (
            <DatePickerFieldProvider
              state={state}
              options={options}
              controller={controller}
              fieldId={fieldId}
            >
              {typeof children === 'function'
                ? children(state)
                : (children ?? (
                    <>
                      <DatePickerField />
                      <DatePickerContent />
                    </>
                  ))}
            </DatePickerFieldProvider>
          )}
        </SDKDatePicker>
      </MonthsContext>
    </SizeContext>
  );
}

type DatePickerFieldProps = Omit<
  ComponentProps<typeof InputGroup>,
  'children' | 'ref' | 'orientation'
> & {
  startLabel?: string;
  endLabel?: string;
  triggerLabel?: string;
  timeInput?: ReactNode;
};

function DatePickerField({
  startLabel,
  endLabel = 'End date',
  triggerLabel,
  timeInput,
  ...props
}: DatePickerFieldProps) {
  const size = useContext(SizeContext);
  const field = useContext(FieldContext);
  const [draft, setDraft] = useState<[string | null, string | null] | null>(null);

  const hasCommittedRange = Array.isArray(field?.state.value);
  useLayoutEffect(() => {
    if (hasCommittedRange) setDraft(null);
  }, [hasCommittedRange]);

  if (!field) return null;
  const { state, options, controller, fieldId } = field;
  const isRange = state.mode === 'range';
  const dates = Array.isArray(state.value) ? state.value : (draft ?? [null, null]);
  const updateRange = (
    index: 0 | 1,
    value: string | null,
    details: Parameters<NonNullable<ComponentProps<typeof SDKDateInput>['onValueChange']>>[1],
  ) => {
    if (details.reason === 'reset') {
      setDraft(null);
      return;
    }
    const start = index === 0 ? value : dates[0];
    const end = index === 1 ? value : dates[1];

    if (start && end) {
      if (start === dates[0] && end === dates[1] && state.value !== null) return;
      if (controller.setValue([start, end], { reason: 'input-commit' })) setDraft(null);
      else details.cancel();
    } else if (state.value === null || controller.clear({ reason: 'input-commit' })) {
      setDraft([start, end]);
    } else {
      details.cancel();
    }
  };

  const startInput = (
    <DateInput
      {...options}
      aria-label={startLabel ?? (isRange ? 'Start date' : 'Date')}
      disabled={state.disabled}
      readOnly={state.readOnly}
      value={isRange ? dates[0] : typeof state.value === 'string' ? state.value : null}
      onValueChange={(next, details) => {
        if (isRange) updateRange(0, next, details);
        else if (
          details.reason !== 'reset' &&
          next !== state.value &&
          !controller.setValue(next, { reason: 'input-commit' })
        )
          details.cancel();
      }}
      className={
        isRange
          ? 'h-full rounded-none! border-0 bg-transparent shadow-none ring-0! has-[:focus-visible]:ring-0! focus-visible:ring-0! hover:brightness-100!'
          : 'rounded-e-none border-e-0'
      }
    />
  );

  return (
    <InputGroup
      {...props}
      data-date-picker-field={fieldId}
      data-size={size}
      className={cn('w-fit max-w-full', props.className)}
    >
      <InputGroupItem>
        {isRange ? (
          <div
            data-slot="date-picker-range"
            data-input-group-control=""
            className={cn(
              'flex min-w-0 items-center bg-transparent',
              focusRing,
              segmentedInputSize[size],
            )}
          >
            {startInput}
            <span aria-hidden="true" className="shrink-0 text-muted-foreground">
              –
            </span>
            <DateInput
              {...options}
              aria-label={endLabel}
              disabled={state.disabled}
              readOnly={state.readOnly}
              value={dates[1]}
              onValueChange={(next, details) => updateRange(1, next, details)}
              className="h-full rounded-none! border-0 bg-transparent shadow-none ring-0! has-[:focus-visible]:ring-0! focus-visible:ring-0! hover:brightness-100!"
            />
          </div>
        ) : (
          startInput
        )}
      </InputGroupItem>
      {timeInput && <InputGroupItem>{timeInput}</InputGroupItem>}
      <InputGroupItem>
        <DatePickerTrigger aria-label={triggerLabel} variant="secondary" size={iconSize[size]}>
          <Calendar aria-hidden="true" />
        </DatePickerTrigger>
      </InputGroupItem>
    </InputGroup>
  );
}

function DateInput({ className, ...props }: ComponentProps<typeof SDKDateInput>) {
  const size = useContext(SizeContext);
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: '[data-slot="date-input-segment"]:not([data-type="literal"])',
  });

  return (
    <div ref={containerRef} className="relative isolate inline-flex min-w-0">
      <span
        aria-hidden="true"
        data-slot="date-input-highlight"
        className={cn(slidingHighlightClass, 'z-10')}
        style={highlightStyle}
      />
      <SDKDateInput
        {...props}
        className={partClass(
          cn(
            segmentedInputClasses,
            '[&_[data-slot=date-input-segment]]:select-none [&_[data-slot=date-input-segment]:focus]:bg-transparent',
            segmentedInputSize[size],
          ),
          className,
        )}
      />
    </div>
  );
}

type TimeInputProps = ComponentProps<typeof SDKTimeInput>;

function TimeInput({ className, ...props }: TimeInputProps) {
  const rootSize = useContext(SizeContext);
  return (
    <SDKTimeInput
      {...props}
      className={partClass(cn(segmentedInputClasses, segmentedInputSize[rootSize]), className)}
    />
  );
}

type DatePickerInputProps = Omit<ComponentProps<typeof SDKDatePickerInput>, 'size'> & {
  size?: DatePickerSize | number;
};

function DatePickerInput({ size, className, ...props }: DatePickerInputProps) {
  const rootSize = useContext(SizeContext);
  const visualSize = typeof size === 'string' ? size : rootSize;
  return (
    <SDKDatePickerInput
      {...props}
      size={typeof size === 'number' ? size : undefined}
      className={partClass(
        cn(
          'w-full min-w-0 rounded-lg border border-input bg-card px-3 text-foreground shadow-sm transition-[border-color,box-shadow,filter] duration-200 disabled:opacity-50',
          focusRing,
          segmentedInputSize[visualSize],
        ),
        className,
      )}
    />
  );
}

type DatePickerTriggerProps = ComponentProps<typeof SDKDatePickerTrigger> & {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
};

function DatePickerTrigger({
  variant = 'secondary',
  size,
  className,
  children,
  ...props
}: DatePickerTriggerProps) {
  const contextSize = useContext(SizeContext);
  return (
    <SDKDatePickerTrigger
      {...props}
      data-size={size ?? contextSize}
      data-variant={variant}
      className={partClass(
        cn(
          buttonVariants({
            variant,
            size: size ?? contextSize,
          }),
          'shrink-0',
        ),
        className,
      )}
    >
      {children ?? (props.render == null ? <Calendar aria-hidden="true" /> : undefined)}
    </SDKDatePickerTrigger>
  );
}

type DatePickerContentProps = ComponentProps<typeof SDKDatePickerContent> & {
  size?: DatePickerSize;
};

function DatePickerContent({
  className,
  children,
  anchor,
  align = 'start',
  sideOffset = 6,
  size,
  ...props
}: DatePickerContentProps) {
  const rootSize = useContext(SizeContext);
  const fieldId = useContext(FieldContext)?.fieldId;
  const fieldAnchor = fieldId ? `[data-date-picker-field="${fieldId}"]` : undefined;
  return (
    <SDKDatePickerContent
      {...props}
      anchor={anchor === undefined ? fieldAnchor : anchor}
      align={align}
      data-size={size ?? rootSize}
      sideOffset={sideOffset}
      className={partClass(
        cn(
          'group/date-picker relative not-prose m-0 flex min-h-0 w-fit flex-col max-w-[min(var(--available-width,100vw),calc(100vw-1rem))] max-h-[var(--available-height,90dvh)] overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-sm outline-none origin-(--transform-origin)',
          'data-[presentation=popover]:transition-[opacity,scale,filter] data-[presentation=popover]:duration-200 data-[presentation=popover]:ease-out data-[presentation=popover]:data-starting-style:opacity-0 data-[presentation=popover]:data-ending-style:opacity-0 motion-safe:data-[presentation=popover]:data-starting-style:scale-95 motion-safe:data-[presentation=popover]:data-starting-style:blur-[3px] motion-safe:data-[presentation=popover]:data-ending-style:scale-[0.98] motion-safe:data-[presentation=popover]:data-ending-style:blur-[3px] motion-reduce:data-[presentation=popover]:transition-none',
          'data-[presentation=sheet]:w-full data-[presentation=sheet]:max-w-none data-[presentation=sheet]:max-h-[85dvh] data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:border-x-0 data-[presentation=sheet]:border-b-0 data-[presentation=sheet]:pb-[max(var(--surface-padding,1rem),env(safe-area-inset-bottom))]',
          surfacePadding,
          sizeStyles({ size: size ?? rootSize }),
        ),
        className,
      )}
    >
      {children ?? <DatePickerCalendar />}
    </SDKDatePickerContent>
  );
}

function DatePickerClose({
  children,
  onClick,
  'aria-label': label,
  ...props
}: ComponentProps<typeof Button>) {
  const controller = useContext(FieldContext)?.controller;
  const iconOnly = children == null;

  return (
    <Button
      variant="ghost"
      size={iconOnly ? 'icon-xs' : 'sm'}
      aria-label={label ?? (iconOnly ? 'Close calendar' : undefined)}
      {...props}
      onClick={(event, details) => {
        const result = onClick?.(event, details);
        if (!event.defaultPrevented)
          controller?.close({ reason: 'close-press', event: event.nativeEvent });
        return result;
      }}
    >
      {children ?? <X aria-hidden="true" />}
    </Button>
  );
}

function DatePickerHeader({
  children,
  className,
  showClose = true,
  closeLabel,
  separator = false,
  ...props
}: ComponentProps<'header'> & {
  showClose?: boolean;
  closeLabel?: string;
  separator?: boolean;
}) {
  return (
    <header
      {...props}
      data-slot="date-picker-header"
      className={cn(
        'relative grid shrink-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1',
        surfaceHeaderRadius,
        surfaceRegionInset,
        className,
      )}
    >
      {children}
      {showClose && (
        <DatePickerClose
          aria-label={closeLabel}
          className="absolute end-2.5 top-2.5 z-10 text-muted-foreground hover:text-foreground"
        />
      )}
      {separator ? <Separator className="absolute inset-x-0 bottom-0 w-auto" /> : null}
    </header>
  );
}

function DatePickerTitle({ className, ...props }: ComponentProps<'h2'>) {
  return (
    <h2 {...props} className={cn('m-0 flex items-center gap-2 text-sm font-semibold', className)} />
  );
}

function DatePickerDescription({ className, ...props }: ComponentProps<'p'>) {
  return (
    <p {...props} className={cn('col-span-full m-0 text-sm text-muted-foreground', className)} />
  );
}

function DatePickerLayout({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="date-picker-layout"
      className={cn(
        'flex min-h-0 min-w-0 flex-col gap-3 sm:flex-row group-data-[presentation=sheet]/date-picker:flex-col',
        surfaceRegionInset,
        surfaceBodyPadding,
        className,
      )}
    />
  );
}

function DatePickerViewport({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="date-picker-calendar"
      className={cn(
        'min-h-0 min-w-0 overflow-auto overscroll-contain scroll-fade scroll-fade-3 px-px',
        className,
      )}
    />
  );
}

function DatePickerSidebar({ children, className, ...props }: ComponentProps<'div'>) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector:
      '[data-slot=date-picker-preset]:not(:disabled,[aria-disabled=true],[data-disabled],[data-selected])',
  });
  return (
    <div
      {...props}
      data-slot="date-picker-sidebar"
      className={cn(
        'relative flex min-h-0 shrink-0 flex-col pe-0 sm:min-w-28 sm:pe-3 group-data-[presentation=sheet]/date-picker:max-h-28 group-data-[presentation=sheet]/date-picker:shrink group-data-[presentation=sheet]/date-picker:pe-0',
        className,
      )}
    >
      <div
        ref={containerRef}
        className="group/date-presets relative isolate flex min-h-0 flex-wrap gap-1 overflow-auto overscroll-contain scroll-fade scroll-fade-3 sm:flex-col sm:flex-nowrap group-data-[presentation=sheet]/date-picker:flex-row group-data-[presentation=sheet]/date-picker:flex-wrap"
      >
        <span aria-hidden="true" style={highlightStyle} className={slidingHighlightClass} />
        {children}
      </div>
      <Separator
        orientation="vertical"
        className="absolute inset-y-0 end-0 hidden sm:block group-data-[presentation=sheet]/date-picker:hidden"
      />
    </div>
  );
}

function DatePickerFooter({
  separator = true,
  children,
  className,
  ...props
}: ComponentProps<'footer'> & { separator?: boolean }) {
  return (
    <footer
      {...props}
      data-slot="date-picker-footer"
      className={cn(
        surfaceRegionInset,
        surfaceFooterRadius,
        'relative shrink-0 group-data-[presentation=sheet]/date-picker:rounded-b-none group-data-[presentation=sheet]/date-picker:pb-[max(0px,calc(env(safe-area-inset-bottom)-0.25rem))]',
        className,
      )}
    >
      {separator ? <Separator className="absolute inset-x-0 top-0 w-auto" /> : null}
      <div className="flex flex-wrap items-center justify-end gap-2">{children}</div>
    </footer>
  );
}

function DatePickerHint({ className, ...props }: ComponentProps<typeof SDKDatePickerHint>) {
  return (
    <SDKDatePickerHint
      {...props}
      className={partClass('text-xs text-muted-foreground', className)}
    />
  );
}

type DatePickerClearProps = ComponentProps<typeof SDKDatePickerClear> & {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
};

function DatePickerClear({
  children,
  variant = 'ghost',
  size = 'icon-xs',
  className,
  'aria-label': label,
  ...props
}: DatePickerClearProps) {
  const iconOnly = children == null && props.render == null;
  return (
    <SDKDatePickerClear
      {...props}
      aria-label={label ?? (iconOnly ? 'Clear date' : undefined)}
      data-size={size}
      data-variant={variant}
      className={partClass(buttonVariants({ variant, size }), className)}
    >
      {iconOnly ? <X aria-hidden="true" /> : children}
    </SDKDatePickerClear>
  );
}

function DatePickerPreset({ className, ...props }: ComponentProps<typeof SDKDatePickerPreset>) {
  return (
    <SDKDatePickerPreset
      {...props}
      className={partClass(
        `${concentricRadius} px-3 py-1.5 text-start outline-none hover:bg-accent focus-visible:bg-accent group-hover/date-presets:[&:not([data-selected])]:hover:bg-transparent group-focus-within/date-presets:[&:not([data-selected])]:focus-visible:bg-transparent [&[data-selected]]:bg-accent [&[data-selected]]:font-medium disabled:opacity-50`,
        className,
      )}
    />
  );
}

const navigationClass =
  'inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground outline-none hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent data-disabled:opacity-40 [&_svg]:size-4';

function CalendarPrevious({
  className,
  children,
  ...props
}: ComponentProps<typeof SDKCalendarPrevious>) {
  return (
    <SDKCalendarPrevious {...props} className={partClass(navigationClass, className)}>
      {children ?? <ChevronLeft aria-hidden="true" className="rtl:rotate-180" />}
    </SDKCalendarPrevious>
  );
}

function CalendarNext({ className, children, ...props }: ComponentProps<typeof SDKCalendarNext>) {
  return (
    <SDKCalendarNext {...props} className={partClass(navigationClass, className)}>
      {children ?? <ChevronRight aria-hidden="true" className="rtl:rotate-180" />}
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

function CalendarWeekday({ className, ...props }: ComponentProps<typeof SDKCalendarWeekday>) {
  return (
    <SDKCalendarWeekday
      {...props}
      className={partClass('h-7 text-center text-xs font-medium text-muted-foreground', className)}
    />
  );
}

function CalendarDay({ className, ...props }: ComponentProps<typeof SDKCalendarDay>) {
  return (
    <SDKCalendarDay
      {...props}
      className={partClass(
        cn(
          calendarDayFocus,
          `h-(--day-size) w-(--day-size) cursor-default ${concentricRadius} text-center outline-none [&:not([data-selected])]:hover:bg-accent group-hover/date-grid:[&:not([data-selected],[data-today],[data-preview],[data-disabled],[data-unavailable])]:hover:bg-transparent [&[data-outside]]:text-muted-foreground [&[data-disabled]]:opacity-40 [&[data-unavailable]]:line-through [&[data-today]]:relative [&[data-today]]:isolate [&[data-today]]:font-semibold [&[data-today]]:before:pointer-events-none [&[data-today]]:before:absolute [&[data-today]]:before:inset-0 [&[data-today]]:before:-z-10 [&[data-today]]:before:rounded-[inherit] [&[data-today]:is(:not([data-selected]),[data-range-middle])]:before:bg-primary/20 [&[data-today]:is(:not([data-selected]),[data-range-middle])]:text-primary [&[data-selected]:not([data-range-middle])]:bg-primary [&[data-selected]:not([data-range-middle])]:text-primary-foreground [&[data-range-start]:not([data-range-end])]:rounded-e-none [&[data-range-end]:not([data-range-start])]:rounded-s-none [&[data-range-middle]]:rounded-none [&[data-range-middle]]:bg-primary/15 [&[data-range-middle]]:text-foreground [&[data-preview]:not([data-selected])]:bg-accent`,
        ),
        className,
      )}
    />
  );
}

function CalendarMonthWeeks({ month, offset }: { month: string; offset: number }) {
  const ref = useRef<HTMLTableSectionElement>(null);
  const previousMonth = useRef(month);

  useLayoutEffect(() => {
    const previous = previousMonth.current;
    previousMonth.current = month;
    const weeks = ref.current;
    const grids = weeks?.closest<HTMLElement>('[data-slot="date-picker-grids"]');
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
      className={partClass('mx-auto table-fixed border-separate border-spacing-0.5', className)}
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

function DatePickerCalendar() {
  const offsets = Array.from({ length: useContext(MonthsContext) }, (_, offset) => offset);
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector:
      '[data-slot=calendar-day]:not([aria-disabled=true],[data-disabled],[data-unavailable],[data-selected],[data-today],[data-preview])',
  });
  return (
    <DatePickerViewport className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <CalendarPrevious />
        <CalendarHeading />
        <CalendarNext />
      </div>
      <div
        ref={containerRef}
        data-slot="date-picker-grids"
        className="group/date-grid relative isolate flex flex-wrap justify-center gap-3"
      >
        <span aria-hidden="true" style={highlightStyle} className={slidingHighlightClass} />
        {offsets.map((offset) => (
          <CalendarGrid key={offset} offset={offset} />
        ))}
      </div>
    </DatePickerViewport>
  );
}

export type { DatePickerOptions } from '@ui-sdk/core/date-picker';
export type {
  DatePickerController,
  DatePickerMode,
  DatePickerValue,
} from '@ui-sdk/react/date-picker';
export {
  CalendarMonthSelect,
  CalendarWeekdays,
  CalendarWeeks,
  CalendarYearSelect,
  createDatePickerController,
} from '@ui-sdk/react/date-picker';
export { createTimeInputController, TimeInputSegment } from '@ui-sdk/react/time-input';

export {
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  DateInput,
  DatePicker,
  DatePickerCalendar,
  DatePickerClear,
  DatePickerClose,
  DatePickerContent,
  DatePickerDescription,
  DatePickerField,
  DatePickerFooter,
  DatePickerHeader,
  DatePickerHint,
  DatePickerInput,
  DatePickerLayout,
  DatePickerPreset,
  DatePickerSidebar,
  type DatePickerSize,
  DatePickerTitle,
  DatePickerTrigger,
  DatePickerViewport,
  TimeInput,
};

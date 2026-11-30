'use client';

import type { SliderOptions } from '@ui-sdk/core/slider';
import {
  createSliderController,
  Slider as SDKSlider,
  SliderControl as SDKSliderControl,
  SliderIndicator as SDKSliderIndicator,
  SliderThumb as SDKSliderThumb,
  SliderTrack as SDKSliderTrack,
  SliderValue as SDKSliderValue,
} from '@ui-sdk/react/slider';
import { cva, type VariantProps } from 'class-variance-authority';
import {
  type ComponentProps,
  createContext,
  Fragment,
  type ReactNode,
  useContext,
  useId,
  useMemo,
} from 'react';
import { ValueTransition } from '@/hooks/use-value-transition';
import {
  compactControlHeights,
  controlHeights,
  controlTextSizes,
  focusRing,
  partClass,
  type StandardControlSize,
  trackHeights,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const SliderContext = createContext<{ pill: boolean; size: StandardControlSize }>({
  pill: true,
  size: 'md',
});

/** Unique, finite marks strictly inside (min, max). */
function resolveMarks(marks: readonly number[] | undefined, min: number, max: number) {
  if (!marks?.length || !Number.isFinite(min) || !Number.isFinite(max) || max <= min) return [];
  return [...new Set(marks)].filter((mark) => Number.isFinite(mark) && mark > min && mark < max);
}

// `variant` is declared after `size` so its overlay padding wins on conflicts.
const sliderVariants = cva(
  'group/control relative grid min-w-0 rounded-lg text-foreground not-data-[orientation=vertical]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-fit data-[orientation=vertical]:grid-rows-[minmax(0,1fr)_auto] data-[orientation=vertical]:justify-items-center',
  {
    variants: {
      size: {
        xs: `${controlTextSizes.xs} [&_[data-slot=slider-overlay]]:gap-1 [&_[data-slot=slider-overlay]]:px-2.5 [&_[data-slot=slider-thumb]:not([data-orientation=vertical])]:after:h-3 [&_[data-slot=slider-mark]]:size-0.5`,
        sm: `${controlTextSizes.sm} [&_[data-slot=slider-overlay]]:gap-1.5 [&_[data-slot=slider-overlay]]:px-3 [&_[data-slot=slider-thumb]:not([data-orientation=vertical])]:after:h-4 [&_[data-slot=slider-mark]]:size-0.5`,
        md: `${controlTextSizes.md} leading-5 [&_[data-slot=slider-overlay]]:gap-3 [&_[data-slot=slider-overlay]]:px-3.5 [&_[data-slot=slider-thumb]:not([data-orientation=vertical])]:after:h-5 [&_[data-slot=slider-mark]]:size-1`,
        lg: `${controlTextSizes.lg} leading-6 [&_[data-slot=slider-overlay]]:gap-3 [&_[data-slot=slider-overlay]]:px-4 [&_[data-slot=slider-thumb]:not([data-orientation=vertical])]:after:h-6 [&_[data-slot=slider-mark]]:size-1.5`,
      },
      variant: {
        cell: 'bg-muted',
        pill: 'gap-2 bg-transparent data-dragging:shadow-none [&_[data-slot=slider-overlay]]:px-0',
      },
    },
    defaultVariants: { size: 'md', variant: 'pill' },
  },
);

const controlBase =
  'relative flex w-full cursor-ew-resize touch-pan-y border border-border/50 transition-[box-shadow,border-color] duration-150 ease-out data-[orientation=vertical]:h-full data-[orientation=vertical]:cursor-ns-resize data-[orientation=vertical]:touch-pan-x data-disabled:cursor-not-allowed has-[[aria-readonly=true]]:cursor-default motion-reduce:transition-none';

const pillControl =
  'rounded-lg bg-muted data-[orientation=vertical]:h-full data-[orientation=vertical]:w-4 [@media(pointer:coarse)]:before:absolute [@media(pointer:coarse)]:before:inset-x-0 [@media(pointer:coarse)]:before:top-1/2 [@media(pointer:coarse)]:before:min-h-11 [@media(pointer:coarse)]:before:-translate-y-1/2';

const cellControl = 'rounded-[inherit] data-[orientation=vertical]:w-10';

const indicatorBase = 'not-data-[orientation=vertical]:h-full data-[orientation=vertical]:w-full';

const pillIndicator =
  'rounded-s-[inherit] rounded-e-none bg-primary data-[orientation=vertical]:rounded-b-[inherit] data-[orientation=vertical]:rounded-t-none';

const cellIndicator =
  'rounded-[inherit] bg-foreground/10 transition-colors duration-150 ease-out group-hover/control:bg-foreground/15 data-dragging:bg-foreground/20 group-data-disabled/control:bg-foreground/10 motion-reduce:transition-none';

const pillThumb =
  'not-data-[orientation=vertical]:h-[calc(100%+0.5rem)] data-[orientation=vertical]:w-[calc(100%+0.25rem)] aspect-square rounded-lg border-2 border-primary bg-background shadow-sm transition-shadow duration-150 has-focus:ring-5 has-focus:ring-primary/30 outline-none motion-reduce:transition-none';

const cellThumb =
  'flex h-full w-1 items-center justify-center outline-none before:absolute before:inset-y-0 before:-inset-x-3 data-[orientation=vertical]:before:inset-x-0 data-[orientation=vertical]:before:-inset-y-3 after:w-0.5 after:origin-center after:rounded-full after:bg-foreground/35 after:transition-[background-color,scale] after:duration-150 after:ease-[cubic-bezier(0.22,1,0.36,1)] data-[orientation=vertical]:h-1 data-[orientation=vertical]:w-full data-[orientation=vertical]:after:h-0.5 data-[orientation=vertical]:after:w-5 motion-safe:hover:not-data-disabled:not-data-readonly:not-data-dragging:after:scale-x-125 group-hover/control:after:bg-foreground/75 group-focus-within/control:after:bg-foreground motion-safe:data-dragging:after:scale-x-150 motion-safe:data-dragging:after:scale-y-110 data-dragging:after:bg-foreground group-data-disabled/control:after:bg-foreground/35 motion-reduce:after:transition-none';

function SliderControl({ className, ...props }: ComponentProps<typeof SDKSliderControl>) {
  const { pill, size } = useContext(SliderContext);
  return (
    <div
      className={cn(
        'col-start-1 flex w-full items-center justify-center rounded-[inherit] group-data-[orientation=vertical]/control:h-full',
        pill
          ? [
              'row-start-2 group-data-[orientation=vertical]/control:row-start-1 group-data-[orientation=vertical]/control:w-7',
              compactControlHeights[size],
            ]
          : 'row-start-1 group-data-[orientation=vertical]/control:w-auto',
      )}
    >
      <SDKSliderControl
        {...props}
        className={partClass(
          cn(
            controlBase,
            focusRing,
            pill ? [pillControl, trackHeights[size]] : [cellControl, controlHeights[size]],
          ),
          className,
        )}
      />
    </div>
  );
}

function SliderTrack({ className, ...props }: ComponentProps<typeof SDKSliderTrack>) {
  return (
    <SDKSliderTrack
      {...props}
      className={partClass('w-full self-stretch rounded-[inherit]', className)}
    />
  );
}

function SliderIndicator({ className, ...props }: ComponentProps<typeof SDKSliderIndicator>) {
  const { pill } = useContext(SliderContext);
  return (
    <SDKSliderIndicator
      {...props}
      className={partClass(cn(indicatorBase, pill ? pillIndicator : cellIndicator), className)}
    />
  );
}

function SliderThumb({
  index = 0,
  className,
  ...props
}: Omit<ComponentProps<typeof SDKSliderThumb>, 'index'> & { index?: number }) {
  const { pill, size } = useContext(SliderContext);
  return (
    <SDKSliderThumb
      {...props}
      index={index}
      className={partClass(
        pill ? cn(pillThumb, compactControlHeights[size]) : cellThumb,
        className,
      )}
    />
  );
}

function SliderValue({ className, children, ...props }: ComponentProps<typeof SDKSliderValue>) {
  return (
    <SDKSliderValue
      {...props}
      className={partClass(
        'max-w-1/2 shrink-0 break-words text-end font-medium tabular-nums text-foreground data-disabled:opacity-50',
        className,
      )}
    >
      {children ?? (({ text }) => <ValueTransition value={text} />)}
    </SDKSliderValue>
  );
}

type SliderProps<Value extends number | number[] = number> = ComponentProps<
  typeof SDKSlider<Value>
> &
  VariantProps<typeof sliderVariants> & {
    /** Visible label, also used as the accessible name of the slider. */
    label?: ReactNode;
    /** Optional decorative marks, expressed as values within min/max. */
    marks?: readonly number[];
    thumbLabels?: readonly string[];
  };

function Slider<Value extends number | number[] = number>({
  label,
  size: sizeProp,
  variant: variantProp,
  orientation = 'horizontal',
  marks,
  thumbLabels,
  className,
  children,
  min = 0,
  max = 100,
  ...props
}: SliderProps<Value>) {
  const labelId = useId();
  const size = sizeProp ?? 'md';
  const variant = variantProp ?? 'pill';
  const pill = variant === 'pill';
  const contextValue = useMemo(() => ({ pill, size }), [pill, size]);
  const validMarks = useMemo(() => resolveMarks(marks, min, max), [marks, min, max]);

  return (
    <SliderContext value={contextValue}>
      <SDKSlider<Value>
        {...props}
        min={min}
        max={max}
        orientation={orientation}
        data-size={size}
        data-variant={variant}
        className={partClass(sliderVariants({ size, variant }), className)}
      >
        {children ?? (
          <>
            <SliderControl>
              <SliderTrack>
                {({ value }) => {
                  const multiple = Array.isArray(value);
                  const values = ([] as number[]).concat(value);
                  const rangeStart = multiple ? values[0] : min;
                  const rangeEnd = values[values.length - 1];
                  const indicator = <SliderIndicator />;

                  return (
                    <>
                      {pill ? (
                        indicator
                      ) : (
                        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
                          {indicator}
                        </div>
                      )}
                      {validMarks.map((mark) => (
                        <span
                          key={mark}
                          aria-hidden="true"
                          data-slot="slider-mark"
                          className={cn(
                            'pointer-events-none absolute top-1/2 -translate-y-1/2 rounded-lg transition-colors duration-150 motion-reduce:transition-none',
                            pill && mark >= rangeStart && mark <= rangeEnd
                              ? 'bg-primary-foreground/40'
                              : 'bg-foreground/10 group-data-dragging/control:bg-foreground/20',
                          )}
                          style={{ insetInlineStart: `${((mark - min) / (max - min)) * 100}%` }}
                        />
                      ))}
                      {values.map((_, index) => {
                        const thumbId = `${labelId}-thumb-${index}`;
                        return (
                          <Fragment key={thumbId}>
                            {multiple && (
                              <span id={thumbId} className="sr-only">
                                {thumbLabels?.[index] ?? `Thumb ${index + 1}`}
                              </span>
                            )}
                            <SliderThumb
                              index={index}
                              aria-labelledby={
                                label ? (multiple ? `${labelId} ${thumbId}` : labelId) : undefined
                              }
                            />
                          </Fragment>
                        );
                      })}
                    </>
                  );
                }}
              </SliderTrack>
            </SliderControl>
            {label && (
              <div
                data-slot="slider-overlay"
                className="pointer-events-none relative col-start-1 row-start-1 flex min-w-0 items-center justify-between"
              >
                <span
                  id={labelId}
                  data-slot="slider-label"
                  className="min-w-0 break-words text-muted-foreground transition-colors duration-150 group-data-disabled/control:opacity-50 group-data-dragging/control:text-foreground/80 motion-reduce:transition-none"
                >
                  {label}
                </span>
                <SliderValue />
              </div>
            )}
          </>
        )}
      </SDKSlider>
    </SliderContext>
  );
}

export {
  createSliderController,
  Slider,
  SliderControl,
  SliderIndicator,
  type SliderOptions,
  SliderThumb,
  SliderTrack,
  SliderValue,
};

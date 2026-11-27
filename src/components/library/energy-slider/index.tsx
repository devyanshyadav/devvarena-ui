'use client';

import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from '@ui-sdk/react/slider';
import { cva, type VariantProps } from 'class-variance-authority';
import { Zap } from 'lucide-react';
import {
  type ComponentProps,
  type CSSProperties,
  createContext,
  useContext,
  useId,
  useMemo,
} from 'react';
import { ValueTransition } from '@/hooks/use-value-transition';
import { focusRing, type StandardControlSize } from '@/lib/surface-inset';
import { cn, partClass } from '@/lib/utils';

type EnergySliderStep = { label: string; color?: string };

const EnergySliderContext = createContext<{
  steps: readonly EnergySliderStep[];
  labelId: string;
} | null>(null);

function stepIndex(value: number | number[], steps: readonly EnergySliderStep[]) {
  return Math.min(steps.length - 1, Math.max(0, Math.round(Number(value))));
}
function useEnergySlider() {
  const context = useContext(EnergySliderContext);
  if (!context) throw new Error('EnergySlider parts require an EnergySlider.');
  return context;
}

const energySliderSizeVariants = cva('group/energy w-full min-w-0 data-disabled:opacity-45', {
  variants: {
    size: {
      xs: [
        '[&_[data-slot=energy-slider-header]]:mb-4 [&_[data-slot=energy-slider-header]]:gap-1.5 [&_[data-slot=energy-slider-header]]:text-xs',
        '[&_[data-slot=energy-slider-scale]]:mb-0.5 [&_[data-slot=energy-slider-scale]]:text-[0.6875rem]',
        '[&_[data-slot=energy-slider-description]]:text-[0.6875rem]',
        '[&_[data-slot=slider-control]]:h-7 [&_[data-slot=slider-control]]:px-4',
        '[&_[data-slot=slider-track]]:h-5 [&_[data-slot=slider-track]>span]:px-3 [&_[data-slot=slider-track]>span_span]:size-0.5',
        '[&_[data-slot=slider-thumb]]:h-6 [&_[data-slot=slider-thumb]]:w-8 [&_[data-slot=slider-thumb]]:before:-inset-1',
        '[&_[data-slot=slider-thumb]>[data-energy-thumb]]:h-6 [&_[data-slot=slider-thumb]>[data-energy-thumb]]:w-8 [&_[data-slot=slider-thumb]>[data-energy-thumb]]:[&>svg]:size-4',
      ].join(' '),
      sm: [
        '[&_[data-slot=energy-slider-header]]:mb-5 [&_[data-slot=energy-slider-header]]:gap-1.5 [&_[data-slot=energy-slider-header]]:text-xs',
        '[&_[data-slot=energy-slider-scale]]:mb-1 [&_[data-slot=energy-slider-scale]]:text-xs',
        '[&_[data-slot=energy-slider-description]]:text-xs',
        '[&_[data-slot=slider-control]]:h-8 [&_[data-slot=slider-control]]:px-4.5',
        '[&_[data-slot=slider-track]]:h-6 [&_[data-slot=slider-track]>span]:px-3.5',
        '[&_[data-slot=slider-thumb]]:h-7 [&_[data-slot=slider-thumb]]:w-9 [&_[data-slot=slider-thumb]]:before:-inset-1',
        '[&_[data-slot=slider-thumb]>[data-energy-thumb]]:h-7 [&_[data-slot=slider-thumb]>[data-energy-thumb]]:w-9 [&_[data-slot=slider-thumb]>[data-energy-thumb]]:[&>svg]:size-4',
      ].join(' '),
      md: [
        '[&_[data-slot=energy-slider-header]]:mb-6 [&_[data-slot=energy-slider-header]]:gap-2 [&_[data-slot=energy-slider-header]]:text-sm',
        '[&_[data-slot=energy-slider-scale]]:mb-1 [&_[data-slot=energy-slider-scale]]:text-xs',
        '[&_[data-slot=energy-slider-description]]:text-xs',
        '[&_[data-slot=slider-control]]:h-10 [&_[data-slot=slider-control]]:px-5',
        '[&_[data-slot=slider-track]]:h-7 [&_[data-slot=slider-track]>span]:px-4',
        '[&_[data-slot=slider-thumb]]:h-8 [&_[data-slot=slider-thumb]]:w-10 [&_[data-slot=slider-thumb]]:before:-inset-1.5',
        '[&_[data-slot=slider-thumb]>[data-energy-thumb]]:h-8 [&_[data-slot=slider-thumb]>[data-energy-thumb]]:w-10 [&_[data-slot=slider-thumb]>[data-energy-thumb]]:[&>svg]:size-5',
      ].join(' '),
      lg: [
        '[&_[data-slot=energy-slider-header]]:mb-7 [&_[data-slot=energy-slider-header]]:gap-2.5 [&_[data-slot=energy-slider-header]]:text-base',
        '[&_[data-slot=energy-slider-scale]]:mb-1.5 [&_[data-slot=energy-slider-scale]]:text-sm',
        '[&_[data-slot=energy-slider-description]]:text-sm',
        '[&_[data-slot=slider-control]]:h-12 [&_[data-slot=slider-control]]:px-6',
        '[&_[data-slot=slider-track]]:h-9 [&_[data-slot=slider-track]>span]:px-5 [&_[data-slot=slider-track]>span_span]:size-1.5',
        '[&_[data-slot=slider-thumb]]:h-10 [&_[data-slot=slider-thumb]]:w-12 [&_[data-slot=slider-thumb]]:before:-inset-2',
        '[&_[data-slot=slider-thumb]>[data-energy-thumb]]:h-10 [&_[data-slot=slider-thumb]>[data-energy-thumb]]:w-12 [&_[data-slot=slider-thumb]>[data-energy-thumb]]:[&>svg]:size-6',
      ].join(' '),
    } satisfies Record<StandardControlSize, string>,
  },
  defaultVariants: { size: 'md' },
});

type EnergySliderSize = StandardControlSize;

type EnergySliderProps = Omit<
  ComponentProps<typeof Slider<number>>,
  'min' | 'max' | 'step' | 'orientation' | 'minStepsBetweenThumbs'
> &
  VariantProps<typeof energySliderSizeVariants> & {
    steps: readonly EnergySliderStep[];
  };

function EnergySlider({
  steps,
  size = 'md',
  className,
  style,
  defaultValue = 0,
  largeStep = 1,
  format = (value) => steps[stepIndex(value, steps)].label,
  ...props
}: EnergySliderProps) {
  const labelId = useId();
  if (steps.length < 2) throw new Error('EnergySlider requires at least two steps.');
  const contextValue = useMemo(() => ({ steps, labelId }), [steps, labelId]);
  return (
    <EnergySliderContext value={contextValue}>
      <Slider<number>
        {...props}
        defaultValue={defaultValue}
        min={0}
        max={steps.length - 1}
        step={1}
        largeStep={largeStep}
        format={format}
        orientation="horizontal"
        data-size={size ?? 'md'}
        className={partClass(energySliderSizeVariants({ size }), className)}
        style={(state) => {
          const index = stepIndex(state.value, steps);
          const effort = index / (steps.length - 1);
          return {
            '--energy-speed': `${4.5 - effort * 3.3}s`,
            '--energy-intensity': 0.2 + effort * 0.55,
            '--energy-color': steps[index].color || 'var(--primary)',
            ...(typeof style === 'function' ? style(state) : style),
          } as CSSProperties;
        }}
      />
    </EnergySliderContext>
  );
}
function EnergySliderHeader({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="energy-slider-header"
      className={cn(
        'flex min-w-0 flex-wrap items-center font-medium text-muted-foreground',
        className,
      )}
    />
  );
}
function EnergySliderLabel({ className, id, ...props }: ComponentProps<'span'>) {
  const { labelId } = useEnergySlider();
  return (
    <span
      {...props}
      id={id ?? labelId}
      data-slot="energy-slider-label"
      className={cn('font-medium text-muted-foreground', className)}
    />
  );
}
function EnergySliderValue({
  animated = true,
  className,
  children,
  ...props
}: ComponentProps<typeof SliderValue> & { animated?: boolean }) {
  const { steps } = useEnergySlider();
  return (
    <SliderValue
      {...props}
      className={partClass(
        'font-medium text-[color:var(--energy-color)] transition-colors duration-300 motion-reduce:transition-none',
        className,
      )}
    >
      {children ??
        (({ value }) => (
          <ValueTransition value={steps[stepIndex(value, steps)]?.label ?? ''} enabled={animated} />
        ))}
    </SliderValue>
  );
}
function EnergySliderControl({ className, ...props }: ComponentProps<typeof SliderControl>) {
  return (
    <SliderControl
      {...props}
      className={partClass(
        'relative flex w-full touch-pan-y items-center select-none data-disabled:cursor-not-allowed',
        className,
      )}
    />
  );
}
function EnergySliderTrack({ className, children, ...props }: ComponentProps<typeof SliderTrack>) {
  const { steps } = useEnergySlider();
  return (
    <SliderTrack
      {...props}
      className={partClass(
        'relative h-full w-full rounded-lg bg-muted shadow-[inset_0_1px_3px_rgb(0_0_0/0.12)]',
        className,
      )}
    >
      {(state) => (
        <>
          {typeof children === 'function' ? children(state) : children}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-1 flex items-center justify-between"
          >
            {steps.map((entry) => (
              <span key={entry.label} className="size-1 rounded-full bg-foreground/25" />
            ))}
          </span>
        </>
      )}
    </SliderTrack>
  );
}
const energyParticles = Array.from({ length: 84 }, (_, index) => {
  const column = index % 12;
  const row = Math.floor(index / 12);
  const shades = [
    'var(--energy-color)',
    'color-mix(in oklch,var(--energy-color),white 65%)',
    'color-mix(in oklch,var(--energy-color),white 25%)',
    'color-mix(in oklch,var(--energy-color),black 30%)',
    'color-mix(in oklch,var(--energy-color),#fb7185 28%)',
  ];
  return (
    <rect
      key={`${column}-${row}`}
      x={column * 4 + ((row * 7) % 3) * 0.4}
      y={row * 4 + 0.3}
      width={1.7 + ((column * 7 + row * 3) % 4) * 0.5}
      height={1.6 + ((column * 3 + row) % 3) * 0.35}
      rx="0.25"
      fill={shades[(column * 7 + row * 3) % shades.length]}
      opacity={0.15 + ((column * 13 + row * 7) % 9) * 0.1}
    />
  );
});

function EnergySliderIndicator({
  className,
  children,
  ...props
}: ComponentProps<typeof SliderIndicator>) {
  const glitterId = useId();
  return (
    <SliderIndicator
      {...props}
      className={partClass(
        'pointer-events-none absolute h-full rounded-[inherit] bg-[linear-gradient(90deg,color-mix(in_oklab,var(--energy-color)_12%,transparent),var(--energy-color))] rtl:bg-[linear-gradient(270deg,color-mix(in_oklab,var(--energy-color)_12%,transparent),var(--energy-color))] transition-colors duration-200 ease-out motion-reduce:transition-none overflow-hidden',
        className,
      )}
    >
      {(state) => (
        <>
          {typeof children === 'function' ? children(state) : children}
          <svg
            aria-hidden="true"
            className="absolute inset-0 size-full invisible opacity-0 [transition:opacity_200ms_ease_1s,visibility_0s_linear_1.2s] group-data-dragging/energy:visible group-data-dragging/energy:opacity-[var(--energy-intensity)] group-data-dragging/energy:[transition:opacity_120ms_ease] [mask-image:linear-gradient(to_right,transparent,black_90%)] rtl:[mask-image:linear-gradient(to_left,transparent,black_90%)] motion-reduce:hidden"
          >
            <defs>
              <pattern id={glitterId} width="48" height="28" patternUnits="userSpaceOnUse">
                {energyParticles}
              </pattern>
            </defs>
            <g className="animate-out slide-out-to-right-12 repeat-infinite ease-linear [--tw-animation-duration:calc(var(--energy-speed,4.5s)*0.5)] motion-reduce:animate-none">
              <rect x="-48" width="calc(100% + 48px)" height="100%" fill={`url(#${glitterId})`} />
            </g>
          </svg>
        </>
      )}
    </SliderIndicator>
  );
}
function EnergySliderThumb({
  className,
  children,
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...props
}: Omit<ComponentProps<typeof SliderThumb>, 'index'>) {
  const { labelId } = useEnergySlider();
  return (
    <SliderThumb
      {...props}
      aria-label={label ?? 'Energy level'}
      aria-labelledby={labelledBy ?? (label ? undefined : labelId)}
      className={partClass(
        cn(
          'group/energy-thumb z-10 flex items-center justify-center rounded-lg border border-transparent bg-transparent shadow-none text-[color:var(--energy-color)] transition-[color,border-color,box-shadow] duration-200 ease-out before:absolute motion-reduce:transition-none',
          focusRing,
        ),
        className,
      )}
    >
      {(state) => (
        <span
          data-energy-thumb=""
          aria-hidden="true"
          className="pointer-events-none inline-flex items-center justify-center rounded-lg border border-[color-mix(in_oklch,var(--energy-color),white_30%)] bg-foreground text-[color:color-mix(in_oklch,var(--energy-color),var(--background)_75%)] shadow-[inset_0_1.5px_0_rgb(255_255_255/0.22),inset_0_-1px_0_rgb(0_0_0/0.12)] transition-[scale,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1.4,0.36,1)] group-hover/energy-thumb:scale-110 group-data-dragging/energy-thumb:scale-125 motion-reduce:transition-none motion-reduce:scale-100 [&>svg]:drop-shadow-[0_0_4px_color-mix(in_srgb,var(--energy-color),transparent_45%)]"
        >
          {(typeof children === 'function' ? children(state) : children) ?? (
            <Zap aria-hidden="true" fill="currentColor" stroke="currentColor" strokeWidth={1.25} />
          )}
        </span>
      )}
    </SliderThumb>
  );
}
function EnergySliderScale({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      aria-hidden="true"
      data-slot="energy-slider-scale"
      className={cn('flex justify-between gap-2 text-muted-foreground', className)}
    />
  );
}
function EnergySliderDescription({ className, ...props }: ComponentProps<'p'>) {
  return (
    <p
      {...props}
      data-slot="energy-slider-description"
      className={cn('m-0 mt-1 leading-relaxed text-muted-foreground', className)}
    />
  );
}

export type { SliderOptions } from '@ui-sdk/core/slider';
export { createSliderController as createEnergySliderController } from '@ui-sdk/react/slider';

export {
  EnergySlider,
  EnergySliderControl,
  EnergySliderDescription,
  EnergySliderHeader,
  EnergySliderIndicator,
  EnergySliderLabel,
  EnergySliderScale,
  type EnergySliderSize,
  type EnergySliderStep,
  EnergySliderThumb,
  EnergySliderTrack,
  EnergySliderValue,
};

'use client';

import { Slider, SliderControl, SliderThumb, SliderTrack } from '@ui-sdk/react/slider';
import { cva } from 'class-variance-authority';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ComponentProps, CSSProperties, PointerEvent, ReactNode } from 'react';
import type { StandardControlSize } from '@/lib/surface-inset';
import { cn, partClass } from '@/lib/utils';

const imageComparisonSizes = cva(
  'group/comparison w-full min-w-0 rounded-lg border border-border bg-muted text-foreground shadow-sm data-disabled:opacity-50',
  {
    variants: {
      size: {
        xs: 'max-w-xs',
        sm: 'max-w-sm',
        md: 'max-w-xl',
        lg: 'max-w-3xl',
      } satisfies Record<StandardControlSize, string>,
    },
  },
);

type ImageComparisonProps = Omit<
  ComponentProps<typeof Slider<number>>,
  'min' | 'max' | 'orientation' | 'minStepsBetweenThumbs'
> & {
  size?: StandardControlSize;
};

function formatComparison(value: number) {
  return `${value} percent before, ${100 - value} percent after`;
}

function ImageComparison({
  size,
  className,
  style,
  defaultValue = 50,
  format = formatComparison,
  ...props
}: ImageComparisonProps) {
  return (
    <Slider<number>
      {...props}
      defaultValue={defaultValue}
      min={0}
      max={100}
      orientation="horizontal"
      format={format}
      data-size={size}
      className={partClass(imageComparisonSizes({ size }), className)}
      style={(state) =>
        ({
          '--comparison-position': `${state.value}%`,
          ...(typeof style === 'function' ? style(state) : style),
        }) as CSSProperties
      }
    />
  );
}

function ImageComparisonViewport({
  followPointer = true,
  className,
  children,
  onPointerDown,
  onPointerMove,
  ...props
}: ComponentProps<typeof SliderControl> & { followPointer?: boolean }) {
  function moveHandle(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    if (!box.height) return;
    const inset = Math.min(26, box.height / 2);
    const y = Math.min(box.height - inset, Math.max(inset, event.clientY - box.top));
    event.currentTarget.style.setProperty('--comparison-handle-y', `${(y / box.height) * 100}%`);
  }
  return (
    <SliderControl
      {...props}
      data-follow-pointer={followPointer}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (
          !followPointer ||
          event.defaultPrevented ||
          event.button !== 0 ||
          event.currentTarget.matches('[data-disabled], [data-readonly]')
        )
          return;
        moveHandle(event);
      }}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (
          followPointer &&
          !event.defaultPrevented &&
          event.currentTarget.hasAttribute('data-dragging') &&
          (event.buttons & 1) !== 0
        )
          moveHandle(event);
      }}
      className={partClass(
        'group/comparison-viewport relative isolate aspect-video w-full touch-pan-y cursor-ew-resize overflow-hidden rounded-[inherit] select-none data-disabled:cursor-default data-readonly:cursor-default',
        className,
      )}
    >
      {(state) => (
        <SliderTrack className="size-full">
          {typeof children === 'function' ? children(state) : children}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 start-[var(--comparison-position)] z-0 w-[min(var(--comparison-feather,24px),var(--comparison-position),calc(100%_-_var(--comparison-position)))] -translate-x-1/2 opacity-0 backdrop-blur-[3px] [mask-image:linear-gradient(to_right,transparent,black,transparent)] group-data-dragging/comparison:opacity-100 rtl:translate-x-1/2"
          />
        </SliderTrack>
      )}
    </SliderControl>
  );
}

type ImageComparisonLayerProps = ComponentProps<'div'> & { label?: ReactNode };

function ImageComparisonAfter({ className, label, ...props }: ImageComparisonLayerProps) {
  return (
    <>
      <div
        {...props}
        data-slot="image-comparison-after"
        className={cn(
          'pointer-events-none absolute inset-0 overflow-hidden [&>img]:size-full [&>img]:object-cover',
          className,
        )}
      />
      {label != null && <ComparisonLabel side="after">{label}</ComparisonLabel>}
    </>
  );
}

function ImageComparisonBefore({ className, label, ...props }: ImageComparisonLayerProps) {
  return (
    <>
      <div
        {...props}
        data-slot="image-comparison-before"
        className={cn(
          'pointer-events-none absolute inset-0 overflow-hidden [clip-path:inset(0_calc(100%_-_var(--comparison-position))_0_0)] rtl:[clip-path:inset(0_0_0_calc(100%_-_var(--comparison-position)))] [&>img]:size-full [&>img]:object-cover',
          className,
        )}
      />
      {label != null && <ComparisonLabel side="before">{label}</ComparisonLabel>}
    </>
  );
}

function ImageComparisonHandle({
  className,
  children,
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...props
}: Omit<ComponentProps<typeof SliderThumb>, 'index'>) {
  return (
    <SliderThumb
      {...props}
      aria-label={label ?? (labelledBy ? undefined : 'Image comparison')}
      aria-labelledby={labelledBy}
      className={partClass(
        'group/comparison-handle absolute top-0 z-20 flex h-full w-px items-center justify-center outline-none before:pointer-events-none before:absolute before:inset-y-0 before:w-px before:bg-gradient-to-b before:from-background/40 before:via-background before:to-background/40 after:absolute after:inset-y-0 after:w-11 has-[:focus-visible]:before:bg-ring data-disabled:cursor-default data-readonly:cursor-default',
        className,
      )}
    >
      {(state) => (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_1px_2px_rgb(0_0_0/0.06)] top-1/2 group-data-[follow-pointer=true]/comparison-viewport:top-[var(--comparison-handle-y,50%)] -translate-y-1/2 flex h-10 w-9 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-background text-foreground transition-transform duration-200 group-data-dragging/comparison:scale-110 group-has-[:focus-visible]/comparison-handle:ring-2 group-has-[:focus-visible]/comparison-handle:ring-ring motion-reduce:transition-none"
        >
          {(typeof children === 'function' ? children(state) : children) ?? (
            <>
              <ChevronLeft className="size-3.5" />
              <ChevronRight className="size-3.5" />
            </>
          )}
        </span>
      )}
    </SliderThumb>
  );
}

function ComparisonLabel({
  side,
  className,
  ...props
}: ComponentProps<'span'> & { side: 'before' | 'after' }) {
  return (
    <span
      aria-hidden="true"
      {...props}
      data-slot="image-comparison-label"
      data-side={side}
      className={cn(
        'pointer-events-none absolute top-4 z-10 rounded-lg bg-background/90 px-2 py-1 text-xs font-medium shadow-sm',
        side === 'before' ? 'start-4' : 'end-4',
        className,
      )}
    />
  );
}

export type { SliderOptions } from '@ui-sdk/core/slider';
export { createSliderController as createImageComparisonController } from '@ui-sdk/react/slider';
export type { ImageComparisonProps };
export {
  ImageComparison,
  ImageComparisonAfter,
  ImageComparisonBefore,
  ImageComparisonHandle,
  ImageComparisonViewport,
};

'use client';

import { TimeInput as SDKTimeInput } from '@ui-sdk/react/time-input';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  controlHeights,
  controlTextSizes,
  focusRing,
  type StandardControlSize,
  slidingHighlight,
} from '@/lib/surface-inset';
import { textFieldSurfaces } from '@/lib/text-field-styles';
import { cn, partClass } from '@/lib/utils';

const timeInputVariants = cva(
  `inline-flex min-w-0 items-center rounded-lg border shadow-sm transition-[border-color,background-color,box-shadow,filter] duration-200 motion-reduce:transition-none ${focusRing} [&_[data-slot=time-input-segment]]:rounded-[max(0px,calc(var(--radius-lg,0.5rem)-var(--concentric-inset,0.25rem)))] [&_[data-slot=time-input-segment]]:text-center [&_[data-slot=time-input-segment]]:outline-none [&_[data-slot=time-input-segment]]:select-none [&_[data-slot=time-input-segment]:focus]:bg-accent [&_[data-slot=time-input-segment]:focus]:text-accent-foreground [&_[data-slot=time-input-segment]:focus-visible]:bg-transparent [&_[data-slot=time-input-segment]]:selection:bg-accent [&_[data-slot=time-input-segment]]:selection:text-accent-foreground [&_[data-type=literal]]:text-muted-foreground [&_[data-empty]]:text-muted-foreground`,
  {
    variants: {
      variant: textFieldSurfaces,
      size: {
        xs: `${controlHeights.xs} px-2 ${controlTextSizes.xs}`,
        sm: `${controlHeights.sm} px-2.5 ${controlTextSizes.sm}`,
        md: `${controlHeights.md} px-3 ${controlTextSizes.md}`,
        lg: `${controlHeights.lg} px-4 ${controlTextSizes.lg}`,
      } satisfies Record<StandardControlSize, string>,
    },
    defaultVariants: { variant: 'filled', size: 'md' },
  },
);

type TimeInputProps = Omit<ComponentProps<typeof SDKTimeInput>, 'size'> &
  VariantProps<typeof timeInputVariants>;

function TimeInput({ variant = 'filled', size = 'md', className, ...props }: TimeInputProps) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector:
      '[data-slot="time-input"]:not([data-disabled]) [data-slot="time-input-segment"]:not([data-type="literal"])',
  });

  return (
    <div ref={containerRef} className="relative isolate inline-flex min-w-0">
      <span
        aria-hidden="true"
        data-slot="time-input-highlight"
        className={cn(slidingHighlight, 'z-10')}
        style={highlightStyle}
      />
      <SDKTimeInput
        {...props}
        data-variant={variant}
        data-size={size}
        className={partClass(timeInputVariants({ variant, size }), className)}
      />
    </div>
  );
}

export type {
  HourCycle,
  TimeInputController,
  TimeInputGranularity,
  TimeInputOptions,
  TimeInputSegmentData,
  TimeInputSegmentState,
  TimeInputState,
  TimeInputValueChangeReason,
} from '@ui-sdk/react/time-input';
export { createTimeInputController, TimeInputSegment } from '@ui-sdk/react/time-input';
export type { TimeInputProps };
export { TimeInput, timeInputVariants };

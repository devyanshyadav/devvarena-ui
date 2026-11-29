'use client';

import {
  Meter as SDKMeter,
  MeterIndicator as SDKMeterIndicator,
  MeterLabel as SDKMeterLabel,
  MeterTrack as SDKMeterTrack,
  MeterValue as SDKMeterValue,
} from '@ui-sdk/react/meter';
import { cva } from 'class-variance-authority';
import { type ComponentProps, createContext, useContext } from 'react';
import { ValueTransition } from '@/hooks/use-value-transition';
import {
  controlTextSizes,
  partClass,
  type StandardControlSize,
  trackHeights,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const meterVariants = cva('grid w-full min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2', {
  variants: {
    size: {
      xs: controlTextSizes.xs,
      sm: controlTextSizes.sm,
      md: controlTextSizes.md,
      lg: controlTextSizes.lg,
    } satisfies Record<StandardControlSize, string>,
  },
  defaultVariants: { size: 'md' },
});

const MeterSizeContext = createContext<StandardControlSize>('md');

type MeterProps = ComponentProps<typeof SDKMeter> & { size?: StandardControlSize };

function Meter({ size = 'md', className, ...props }: MeterProps) {
  return (
    <MeterSizeContext value={size}>
      <SDKMeter
        {...props}
        data-size={size}
        className={partClass(meterVariants({ size }), className)}
      />
    </MeterSizeContext>
  );
}

function MeterLabel({ className, ...props }: ComponentProps<typeof SDKMeterLabel>) {
  return (
    <SDKMeterLabel
      {...props}
      className={partClass('min-w-0 wrap-anywhere font-medium text-foreground', className)}
    />
  );
}

function MeterValue({ className, children, ...props }: ComponentProps<typeof SDKMeterValue>) {
  return (
    <SDKMeterValue
      {...props}
      aria-hidden="true"
      className={partClass(
        'col-start-2 min-w-0 text-end text-muted-foreground tabular-nums wrap-anywhere',
        className,
      )}
    >
      {children ?? (({ text }) => <ValueTransition value={text} />)}
    </SDKMeterValue>
  );
}

function MeterTrack({ className, ...props }: ComponentProps<typeof SDKMeterTrack>) {
  const size = useContext(MeterSizeContext);
  return (
    <SDKMeterTrack
      {...props}
      className={partClass(
        'col-span-full w-full overflow-hidden rounded-lg bg-muted shadow-inner',
        trackHeights[size],
        className,
      )}
    />
  );
}

function MeterIndicator({ className, ...props }: ComponentProps<typeof SDKMeterIndicator>) {
  return (
    <SDKMeterIndicator
      {...props}
      className={partClass(
        'h-full origin-left rounded-lg bg-primary transition-[width,scale] duration-500 ease-out rtl:origin-right motion-safe:[@starting-style]:scale-x-0 motion-reduce:transition-none',
        className,
      )}
    />
  );
}

type MeterBreakdownProps = ComponentProps<typeof SDKMeterIndicator>;

function MeterBreakdown({ className, ...props }: MeterBreakdownProps) {
  return (
    <SDKMeterIndicator
      {...props}
      data-variant="breakdown"
      className={partClass(
        'flex h-full origin-left gap-0.5 rounded-lg transition-[width,scale] duration-500 ease-out rtl:origin-right motion-safe:[@starting-style]:scale-x-0 motion-reduce:transition-none',
        className,
      )}
    />
  );
}

type MeterSegmentProps = ComponentProps<'span'> & { value: number };

function MeterSegment({ value, className, style, ...props }: MeterSegmentProps) {
  if (!Number.isFinite(value) || value <= 0) return null;
  return (
    <span
      {...props}
      data-slot="meter-segment"
      style={{ flexGrow: value, ...style }}
      className={cn(
        'relative h-full min-w-0 basis-0 rounded-none bg-primary first:rounded-s-lg',
        className,
      )}
    />
  );
}

export {
  Meter,
  MeterBreakdown,
  type MeterBreakdownProps,
  MeterIndicator,
  MeterLabel,
  type MeterProps,
  MeterSegment,
  type MeterSegmentProps,
  MeterTrack,
  MeterValue,
};

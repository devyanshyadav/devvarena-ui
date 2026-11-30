'use client';

import {
  Progress as SDKProgress,
  ProgressIndicator as SDKProgressIndicator,
  ProgressLabel as SDKProgressLabel,
  ProgressTrack as SDKProgressTrack,
  ProgressValue as SDKProgressValue,
} from '@ui-sdk/react/progress';
import { cva } from 'class-variance-authority';
import { type ComponentProps, createContext, useContext, useMemo } from 'react';
import { ValueTransition } from '@/hooks/use-value-transition';
import {
  controlTextSizes,
  partClass,
  type StandardControlSize,
  trackHeights,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const progressIndeterminateKeyframes =
  '@keyframes progress-sweep{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}';

const progressStyles = cva(
  'grid w-full min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2',
  {
    variants: {
      size: {
        xs: controlTextSizes.xs,
        sm: controlTextSizes.sm,
        md: controlTextSizes.md,
        lg: controlTextSizes.lg,
      } satisfies Record<StandardControlSize, string>,
    },
    defaultVariants: { size: 'md' },
  },
);

type ProgressVariant = 'linear' | 'segmented' | 'circular';
const ProgressContext = createContext<{
  variant: ProgressVariant;
  showValueMarker: boolean;
  size: StandardControlSize;
}>({
  size: 'md',
  variant: 'linear',
  showValueMarker: false,
});

type ProgressProps = ComponentProps<typeof SDKProgress> & {
  size?: StandardControlSize;
  variant?: ProgressVariant;
  showValueMarker?: boolean;
};

function Progress({
  size = 'md',
  variant = 'linear',
  showValueMarker = false,
  className,
  ...props
}: ProgressProps) {
  const context = useMemo(
    () => ({ variant, showValueMarker, size }),
    [variant, showValueMarker, size],
  );
  return (
    <ProgressContext value={context}>
      <SDKProgress
        {...props}
        data-size={size}
        data-variant={variant}
        className={partClass(progressStyles({ size }), className)}
      />
    </ProgressContext>
  );
}

function ProgressLabel({ className, ...props }: ComponentProps<typeof SDKProgressLabel>) {
  return (
    <SDKProgressLabel {...props} className={partClass('font-medium text-foreground', className)} />
  );
}

function ProgressValue({ className, children, ...props }: ComponentProps<typeof SDKProgressValue>) {
  return (
    <SDKProgressValue
      {...props}
      aria-hidden="true"
      className={partClass(
        'col-start-2 justify-self-end text-muted-foreground tabular-nums',
        className,
      )}
    >
      {children ?? (({ text }) => text && <ValueTransition value={text} />)}
    </SDKProgressValue>
  );
}

type ProgressTrackProps = ComponentProps<typeof SDKProgressTrack> & { segments?: number };

function ProgressTrack({ className, children, segments = 6, ...props }: ProgressTrackProps) {
  const { variant, showValueMarker, size } = useContext(ProgressContext);
  const circular = variant === 'circular';
  const segmented = variant === 'segmented';
  const count = Number.isFinite(segments) ? Math.min(100, Math.max(1, Math.round(segments))) : 6;

  return (
    <SDKProgressTrack
      {...props}
      className={partClass(
        'relative col-span-full min-w-0',
        circular ? 'size-[6em]' : 'w-full',
        showValueMarker && markerSpacing,
        !segmented && !circular && trackHeights[size],
        !segmented && !circular && 'rounded-lg bg-muted shadow-inner',
        className,
      )}
    >
      {(state) => {
        const trackContent =
          typeof children === 'function'
            ? children(state)
            : (children ??
              (circular ? (
                <CircularProgress percent={state.percent} />
              ) : segmented ? (
                <SegmentedProgress count={count} percent={state.percent} />
              ) : (
                <ProgressIndicator />
              )));

        return (
          <>
            {!circular && !segmented ? (
              <span className="block size-full overflow-hidden rounded-lg">{trackContent}</span>
            ) : (
              trackContent
            )}
            {showValueMarker && state.percent !== null && (
              <ProgressValueMarker
                inlinePosition={
                  circular ? 50 + Math.sin((state.percent / 100) * 2 * Math.PI) * 25 : undefined
                }
              />
            )}
          </>
        );
      }}
    </SDKProgressTrack>
  );
}

const markerSpacing = 'data-progressing:mt-6 data-complete:mt-6';

function ProgressValueMarker({ inlinePosition }: { inlinePosition?: number }) {
  return (
    <ProgressValue
      data-value-marker=""
      style={inlinePosition === undefined ? undefined : { insetInlineStart: `${inlinePosition}%` }}
      className="pointer-events-none absolute bottom-full z-10 mb-1.5 start-[clamp(1.5rem,var(--progress-value),max(1.5rem,calc(100%-1.5rem)))] -translate-x-1/2 whitespace-nowrap rounded-sm bg-primary px-1.5 py-0.5 text-xs text-primary-foreground transition-[inset-inline-start] duration-300 ease-out rtl:translate-x-1/2 motion-reduce:transition-none"
    />
  );
}

const circularStrokeWidths = {
  xs: '[stroke-width:--spacing(2)]',
  sm: '[stroke-width:--spacing(2.5)]',
  md: '[stroke-width:--spacing(3)]',
  lg: '[stroke-width:--spacing(3.5)]',
} as const;

function CircularProgress({ percent }: { percent: number | null }) {
  const { size } = useContext(ProgressContext);
  const arcPercent = percent ?? 28;

  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 block size-full rtl:-scale-x-100',
          percent === null && 'motion-safe:animate-spin motion-safe:[animation-duration:1.4s]',
        )}
      >
        <svg aria-hidden="true" viewBox="0 0 40 40" className="block size-full -rotate-90">
          <circle
            cx="20"
            cy="20"
            r="17"
            fill="none"
            vectorEffect="non-scaling-stroke"
            className={cn('stroke-muted', circularStrokeWidths[size])}
          />
          <circle
            cx="20"
            cy="20"
            r="17"
            fill="none"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset={100 - arcPercent}
            className={cn(
              circularStrokeWidths[size],
              'stroke-primary transition-[stroke-dashoffset,opacity] duration-300 ease-out motion-reduce:transition-none',
              percent === 0 && 'opacity-0',
            )}
          />
        </svg>
      </span>
      <ProgressValue
        data-ring-value=""
        className="pointer-events-none absolute inset-0 grid place-items-center justify-self-stretch text-center text-xs font-medium text-foreground"
      />
    </>
  );
}

function SegmentedProgress({ count, percent }: { count: number; percent: number | null }) {
  const { size } = useContext(ProgressContext);
  return (
    <span
      aria-hidden="true"
      className="flex w-full items-center justify-between"
      style={{ columnGap: `min(0.375rem, ${25 / count}%)` }}
    >
      {Array.from({ length: count }, (_, index) => {
        const fill =
          percent === null
            ? index === 0
              ? 1
              : 0
            : Math.min(1, Math.max(0, (percent * count) / 100 - index));
        return (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: Segments are fixed indexed positions in a progress scale.
            key={index}
            className={cn(
              'relative min-w-0 flex-1 overflow-hidden rounded-lg bg-muted shadow-inner',
              trackHeights[size],
            )}
          >
            <span
              style={{ transform: `scaleX(${fill})` }}
              className={cn(
                'absolute inset-0 origin-left rounded-lg bg-primary transition-transform duration-300 ease-out rtl:origin-right motion-reduce:transition-none',
                percent === null && index === 0 && 'motion-safe:animate-pulse',
              )}
            />
          </span>
        );
      })}
    </span>
  );
}

function ProgressIndicator({ className, ...props }: ComponentProps<typeof SDKProgressIndicator>) {
  return (
    <>
      <style>{progressIndeterminateKeyframes}</style>
      <SDKProgressIndicator
        {...props}
        className={partClass(
          'h-full rounded-lg bg-primary transition-[width] duration-300 ease-out data-indeterminate:w-1/3 motion-safe:data-indeterminate:[animation:progress-sweep_1.4s_cubic-bezier(0.4,0,0.2,1)_infinite] motion-reduce:data-indeterminate:w-full motion-reduce:data-indeterminate:opacity-50 motion-reduce:transition-none',
          className,
        )}
      />
    </>
  );
}

export type { GaugeLabelDetails, ProgressState, ProgressValueState } from '@ui-sdk/react/progress';
export {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  type ProgressProps,
  ProgressTrack,
  type ProgressTrackProps,
  ProgressValue,
  type ProgressVariant,
};

'use client';

import { TimeInput as SDKTimeInput } from '@ui-sdk/react/time-input';
import type { ComponentProps } from 'react';
import { type InputProps, inputVariants } from '@/components/library/input';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import { partClass, slidingHighlight } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const timeInputClass =
  'inline-flex w-auto items-center selection:bg-transparent selection:text-inherit [&_[data-slot=time-input-segment]]:inline-flex [&_[data-slot=time-input-segment]]:items-center [&_[data-slot=time-input-segment]]:justify-center [&_[data-slot=time-input-segment]]:px-1 [&_[data-slot=time-input-segment]]:tabular-nums [&_[data-slot=time-input-segment]]:outline-none [&_[data-slot=time-input-segment]]:select-none [&_[data-slot=time-input-segment]]:selection:bg-transparent [&_[data-slot=time-input-segment]]:selection:text-inherit [&_[data-type=literal]]:px-0 [&_[data-type=literal]]:text-muted-foreground [&_[data-empty]]:text-muted-foreground';

type TimeInputProps = Omit<ComponentProps<typeof SDKTimeInput>, 'size'> &
  Pick<InputProps, 'size' | 'variant' | 'icon' | 'iconPosition'>;

function TimeInput({
  variant = 'filled',
  size = 'md',
  icon,
  iconPosition = 'start',
  className,
  ...props
}: TimeInputProps) {
  const resolvedVariant = variant ?? 'filled';
  const resolvedSize = size ?? 'md';
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector:
      '[data-slot="time-input"]:not([data-disabled]) [data-slot="time-input-segment"]:not([data-type="literal"])',
  });

  return (
    <div ref={containerRef} className="group/input relative isolate inline-flex min-w-0">
      <span
        aria-hidden="true"
        data-slot="time-input-highlight"
        className={cn(slidingHighlight, 'z-10')}
        style={highlightStyle}
      />
      <SDKTimeInput
        {...props}
        data-icon-position={icon ? iconPosition : undefined}
        data-variant={resolvedVariant}
        data-size={resolvedSize}
        className={partClass(
          inputVariants({ variant: resolvedVariant, size: resolvedSize }),
          timeInputClass,
          className,
        )}
      />
      {icon && (
        <span
          aria-hidden="true"
          data-icon-position={iconPosition}
          className={cn(
            'pointer-events-none absolute top-1/2 z-10 inline-flex size-4 -translate-y-1/2 items-center justify-center text-muted-foreground transition-colors duration-200 data-[icon-position=start]:start-3 data-[icon-position=end]:end-3 group-focus-within/input:text-primary motion-reduce:transition-none [&>svg]:size-full',
            props.disabled && 'opacity-50',
          )}
        >
          {icon}
        </span>
      )}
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
export { TimeInput };

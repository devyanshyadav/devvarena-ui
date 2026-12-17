'use client';

import { DateInput as SDKDateInput } from '@ui-sdk/react/date-input';
import type { ComponentProps } from 'react';
import { type InputProps, inputVariants } from '@/components/library/input';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import { partClass, slidingHighlight } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const dateInputClass =
  'inline-flex w-auto items-center selection:bg-transparent selection:text-inherit [&_[data-slot=date-input-segment]]:inline-flex [&_[data-slot=date-input-segment]]:items-center [&_[data-slot=date-input-segment]]:justify-center [&_[data-slot=date-input-segment]]:px-1 [&_[data-slot=date-input-segment]]:tabular-nums [&_[data-slot=date-input-segment]]:outline-none [&_[data-slot=date-input-segment]]:select-none [&_[data-slot=date-input-segment]]:selection:bg-transparent [&_[data-slot=date-input-segment]]:selection:text-inherit [&_[data-type=literal]]:px-0 [&_[data-type=literal]]:text-muted-foreground [&_[data-empty]]:text-muted-foreground';

type DateInputProps = Omit<ComponentProps<typeof SDKDateInput>, 'size'> &
  Pick<InputProps, 'size' | 'variant' | 'icon' | 'iconPosition'>;

function DateInput({
  variant = 'filled',
  size = 'md',
  icon,
  iconPosition = 'start',
  className,
  ...props
}: DateInputProps) {
  const resolvedVariant = variant ?? 'filled';
  const resolvedSize = size ?? 'md';
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector:
      '[data-slot="date-input"]:not([data-disabled]) [data-slot="date-input-segment"]:not([data-type="literal"])',
  });

  return (
    <div ref={containerRef} className="group/input relative isolate inline-flex min-w-0">
      <span
        aria-hidden="true"
        data-slot="date-input-highlight"
        className={cn(slidingHighlight, 'z-10')}
        style={highlightStyle}
      />
      <SDKDateInput
        {...props}
        data-icon-position={icon ? iconPosition : undefined}
        data-variant={resolvedVariant}
        data-size={resolvedSize}
        className={partClass(
          inputVariants({ variant: resolvedVariant, size: resolvedSize }),
          dateInputClass,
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
  DateInputController,
  DateInputOptions,
  DateInputSegmentData,
  DateInputSegmentState,
  DateInputState,
  DateInputValueChangeReason,
} from '@ui-sdk/react/date-input';
export { createDateInputController, DateInputSegment } from '@ui-sdk/react/date-input';
export type { DateInputProps };
export { DateInput };

'use client';

import type {
  ToggleController,
  ToggleGroupController,
  ToggleGroupOptions,
  ToggleGroupState,
  ToggleGroupValueChangeReason,
  ToggleOptions,
  TogglePressedChangeReason,
  ToggleState,
} from '@ui-sdk/core/toggle';
import { mergeProps } from '@ui-sdk/react/primitive';
import {
  createToggleController,
  createToggleGroupController,
  Toggle as SDKToggle,
  ToggleGroup as SDKToggleGroup,
  ToggleIcon as SDKToggleIcon,
} from '@ui-sdk/react/toggle';
import { cva } from 'class-variance-authority';
import { type ComponentProps, createContext, useContext, useMemo } from 'react';
import { buttonSurfaces } from '@/components/library/button';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  concentricRadius,
  controlHeights,
  controlMinHeights,
  controlTextSizes,
  focusRing,
  partClass,
  type StandardControlSize,
  slidingHighlight,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const toggleGroupVariants = cva(
  [
    'group/toggle-group relative isolate inline-flex w-fit max-w-full shrink-0 items-stretch gap-0',
    'rounded-lg border border-border bg-muted p-0.5 text-muted-foreground shadow-inner [--concentric-inset:0.125rem]',
    'data-[orientation=vertical]:h-auto data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
  ],
  {
    variants: {
      size: {
        xs: controlHeights.xs,
        sm: controlHeights.sm,
        md: controlHeights.md,
        lg: controlHeights.lg,
      },
    },
    defaultVariants: { size: 'md' },
  },
);

const toggleStyles = cva(
  'relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border font-medium leading-none transition-[background-color,border-color,color,box-shadow,filter,scale] duration-150 focus-visible:z-10 [@media(pointer:coarse)]:after:absolute [@media(pointer:coarse)]:after:inset-1/2 [@media(pointer:coarse)]:after:min-h-11 [@media(pointer:coarse)]:after:min-w-11 [@media(pointer:coarse)]:after:-translate-1/2 motion-safe:active:not-data-disabled:scale-95 motion-reduce:transition-none',
  {
    variants: {
      size: {
        xs: [controlTextSizes.xs, 'gap-1 px-1.5 [--toggle-icon:0.875rem]'],
        sm: [controlTextSizes.sm, 'gap-1.5 px-2 [--toggle-icon:1rem]'],
        md: [controlTextSizes.md, 'gap-2 px-2.5 [--toggle-icon:1rem]'],
        lg: [controlTextSizes.lg, 'gap-2 px-3 [--toggle-icon:1.125rem]'],
      },
    },
    defaultVariants: { size: 'md' },
  },
);

const standaloneToggleSizeClasses: Record<StandardControlSize, string> = {
  xs: cn(controlHeights.xs, 'min-w-7'),
  sm: cn(controlHeights.sm, 'min-w-8'),
  md: cn(controlHeights.md, 'min-w-10'),
  lg: cn(controlHeights.lg, 'min-w-12'),
};

const groupedToggleMinWidthClasses: Record<StandardControlSize, string> = {
  xs: 'min-w-5',
  sm: 'min-w-6',
  md: 'min-w-8',
  lg: 'min-w-9',
};

const toggleSurfaces = {
  outline: {
    idle: cn('border-transparent'),
    pressed: buttonSurfaces.secondary,
  },
  ghost: {
    idle: cn('border-transparent'),
    pressed: buttonSurfaces.tertiary,
  },
} as const;

type ToggleGroupContextValue = {
  inGroup: boolean;
  size: StandardControlSize;
  orientation: NonNullable<ToggleGroupOptions['orientation']>;
};

const ToggleGroupContext = createContext<ToggleGroupContextValue>({
  inGroup: false,
  size: 'md',
  orientation: 'horizontal',
});

type ToggleProps = ComponentProps<typeof SDKToggle> & {
  size?: StandardControlSize;
  variant?: keyof typeof toggleSurfaces;
};

function Toggle({ size: sizeProp, variant = 'outline', className, ...props }: ToggleProps) {
  const { inGroup, size: groupSize, orientation } = useContext(ToggleGroupContext);
  const size = sizeProp ?? groupSize;
  const surface = toggleSurfaces[variant];

  return (
    <SDKToggle
      {...props}
      data-size={size}
      data-variant={variant}
      className={partClass(
        toggleStyles({ size }),
        inGroup
          ? cn(
              'h-full min-h-0',
              concentricRadius,
              groupedToggleMinWidthClasses[size],
              orientation === 'vertical' && cn('h-auto w-full', controlMinHeights[size]),
            )
          : standaloneToggleSizeClasses[size],
        focusRing,
        (state: ToggleState) => (state.pressed ? surface.pressed : surface.idle),
        className,
      )}
    />
  );
}

type ToggleGroupProps<T extends string = string> = ComponentProps<typeof SDKToggleGroup<T>> & {
  size?: StandardControlSize;
};

function ToggleGroup<T extends string = string>({
  className,
  children,
  ref,
  size = 'md',
  orientation = 'horizontal',
  ...props
}: ToggleGroupProps<T>) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    disabled: props.disabled,
    itemSelector: '[data-slot=toggle]:not([data-disabled]):not([data-pressed])',
  });
  const groupRef = useMemo(
    () => (ref ? mergeProps({ ref: containerRef }, { ref }).ref : containerRef),
    [containerRef, ref],
  );
  const groupContext = useMemo<ToggleGroupContextValue>(
    () => ({ inGroup: true, size, orientation }),
    [size, orientation],
  );

  return (
    <ToggleGroupContext value={groupContext}>
      <SDKToggleGroup<T>
        {...props}
        ref={groupRef}
        orientation={orientation}
        data-size={size}
        data-variant="segmented"
        className={partClass(toggleGroupVariants({ size }), className)}
      >
        {(state) => (
          <>
            <span
              aria-hidden="true"
              data-slot="toggle-group-highlight"
              className={slidingHighlight}
              style={highlightStyle}
            />
            {typeof children === 'function' ? children(state) : children}
          </>
        )}
      </SDKToggleGroup>
    </ToggleGroupContext>
  );
}

function ToggleIcon({ className, ...props }: ComponentProps<typeof SDKToggleIcon>) {
  return (
    <SDKToggleIcon
      {...props}
      className={partClass(
        'inline-flex size-[var(--toggle-icon,1rem)] shrink-0 items-center justify-center rtl:data-mirror:-scale-x-100 [&>svg]:size-full',
        className,
      )}
    />
  );
}

export {
  createToggleController,
  createToggleGroupController,
  Toggle,
  type ToggleController,
  ToggleGroup,
  type ToggleGroupController,
  type ToggleGroupOptions,
  type ToggleGroupState,
  type ToggleGroupValueChangeReason,
  ToggleIcon,
  type ToggleOptions,
  type TogglePressedChangeReason,
  type ToggleState,
};

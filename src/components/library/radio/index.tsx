'use client';

import type {
  RadioGroupChangeOptions,
  RadioGroupController,
  RadioGroupOptions,
  RadioGroupState,
  RadioGroupValueChangeReason,
  RadioIndicatorState,
  RadioState,
} from '@ui-sdk/core/radio';
import {
  createRadioGroupController,
  Radio as SDKRadio,
  RadioGroup as SDKRadioGroup,
  RadioIndicator as SDKRadioIndicator,
} from '@ui-sdk/react/radio';
import { cva } from 'class-variance-authority';
import { type ComponentProps, createContext, useContext } from 'react';
import { buttonSurfaces } from '@/components/library/button';
import { compactControlHeights, focusRing, type StandardControlSize } from '@/lib/surface-inset';
import { partClass } from '@/lib/utils';

const radioStyles = cva(
  'relative inline-grid aspect-square shrink-0 cursor-pointer place-items-center rounded-2xl border bg-clip-padding align-middle transition-[background-color,border-color,box-shadow,filter,scale] duration-150 [@media(pointer:coarse)]:after:absolute [@media(pointer:coarse)]:after:inset-1/2 [@media(pointer:coarse)]:after:min-h-11 [@media(pointer:coarse)]:after:min-w-11 [@media(pointer:coarse)]:after:-translate-1/2 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-readonly:cursor-default motion-safe:active:not-data-disabled:not-data-readonly:scale-95 motion-reduce:transition-none',
  {
    variants: {
      size: {
        xs: compactControlHeights.xs,
        sm: compactControlHeights.sm,
        md: compactControlHeights.md,
        lg: compactControlHeights.lg,
      },
    },
  },
);

const RadioSizeContext = createContext<StandardControlSize>('md');

type RadioGroupProps<T extends string = string> = ComponentProps<typeof SDKRadioGroup<T>> & {
  size?: StandardControlSize;
};

function RadioGroup<T extends string = string>({
  className,
  size = 'md',
  ...props
}: RadioGroupProps<T>) {
  return (
    <RadioSizeContext value={size}>
      <SDKRadioGroup<T>
        {...props}
        data-size={size}
        className={partClass('group/control', className)}
      />
    </RadioSizeContext>
  );
}

type RadioProps = ComponentProps<typeof SDKRadio> & {
  size?: StandardControlSize;
  variant?: 'plain' | 'bevel';
};

function Radio({ className, size: sizeProp, variant = 'bevel', children, ...props }: RadioProps) {
  const groupSize = useContext(RadioSizeContext);
  const size = sizeProp ?? groupSize;
  const hasRender = props.render !== undefined;
  const bevel = variant === 'bevel' && !hasRender;
  return (
    <SDKRadio
      {...props}
      data-size={size}
      data-variant={variant}
      className={partClass(
        bevel && radioStyles({ size }),
        !hasRender && focusRing,
        !bevel
          ? undefined
          : (state: RadioState) =>
              state.checked ? buttonSurfaces.primary : `${buttonSurfaces.secondary} border-ring/40`,
        className,
      )}
    >
      {children === undefined && bevel ? defaultIndicator : children}
    </SDKRadio>
  );
}

type RadioIndicatorProps = ComponentProps<typeof SDKRadioIndicator> & {
  animated?: boolean;
};

const defaultDot = <span className="size-full rounded-2xl bg-current" />;

function RadioIndicator({
  animated = true,
  className,
  children = defaultDot,
  ...props
}: RadioIndicatorProps) {
  return (
    <SDKRadioIndicator
      aria-hidden="true"
      {...props}
      className={partClass(
        'pointer-events-none grid size-1/2 place-items-center data-unchecked:opacity-0',
        animated &&
          'transition-[opacity,scale] duration-230 ease-[cubic-bezier(0.2,1.7,0.45,1)] motion-safe:data-starting-style:scale-25 data-starting-style:opacity-0 motion-safe:data-unchecked:scale-25 motion-safe:data-ending-style:scale-25 data-ending-style:opacity-0 data-unchecked:duration-100 data-unchecked:ease-in motion-reduce:transition-none',
        className,
      )}
    >
      {children}
    </SDKRadioIndicator>
  );
}

const defaultIndicator = <RadioIndicator />;

export {
  createRadioGroupController,
  Radio,
  RadioGroup,
  type RadioGroupChangeOptions,
  type RadioGroupController,
  type RadioGroupOptions,
  type RadioGroupState,
  type RadioGroupValueChangeReason,
  RadioIndicator,
  type RadioIndicatorState,
  type RadioState,
};

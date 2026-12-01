'use client';

import type {
  CheckboxChangeOptions,
  CheckboxCheckedChangeReason,
  CheckboxController,
  CheckboxGroupChangeOptions,
  CheckboxGroupController,
  CheckboxGroupOptions,
  CheckboxGroupState,
  CheckboxGroupValueChangeReason,
  CheckboxIndicatorState,
  CheckboxOptions,
  CheckboxState,
  CheckedState,
} from '@ui-sdk/core/checkbox';
import {
  createCheckboxController,
  createCheckboxGroupController,
  Checkbox as SDKCheckbox,
  CheckboxGroup as SDKCheckboxGroup,
  CheckboxIndicator as SDKCheckboxIndicator,
} from '@ui-sdk/react/checkbox';
import { cva } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { buttonSurfaces } from '@/components/library/button';
import {
  compactControlHeights,
  focusRing,
  partClass,
  type StandardControlSize,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

function checkboxSurface(checked: boolean) {
  return checked ? buttonSurfaces.primary : cn(buttonSurfaces.secondary, 'border-ring/40');
}

function CheckboxMark({ mixed }: { mixed?: boolean }) {
  if (mixed) return <span className="h-0.5 w-2/3 rounded-full bg-current" />;

  return (
    <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24">
      <path
        fill="none"
        stroke="currentColor"
        strokeDasharray={24}
        strokeDashoffset={0}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.9}
        d="M5 11L11 17L21 7"
        className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-300 motion-safe:group-data-unchecked/checkbox-indicator:[stroke-dashoffset:24] motion-safe:starting:[stroke-dashoffset:24]"
      />
    </svg>
  );
}

const checkboxStyles = cva(
  'relative inline-grid aspect-square shrink-0 cursor-pointer place-items-center rounded-sm border bg-clip-padding align-middle transition-[background-color,border-color,box-shadow,filter,scale] duration-150 [@media(pointer:coarse)]:after:absolute [@media(pointer:coarse)]:after:inset-1/2 [@media(pointer:coarse)]:after:min-h-11 [@media(pointer:coarse)]:after:min-w-11 [@media(pointer:coarse)]:after:-translate-1/2 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-readonly:cursor-default motion-safe:active:not-data-disabled:not-data-readonly:scale-95 motion-reduce:transition-none',
  {
    variants: {
      size: {
        xs: [compactControlHeights.xs, '[--checkbox-icon-size:0.8125rem]'],
        sm: [compactControlHeights.sm, '[--checkbox-icon-size:0.9375rem]'],
        md: [compactControlHeights.md, '[--checkbox-icon-size:1.0625rem]'],
        lg: [compactControlHeights.lg, '[--checkbox-icon-size:1.25rem]'],
      },
    },
  },
);

type CheckboxGroupProps<T extends string = string> = ComponentProps<typeof SDKCheckboxGroup<T>>;

function CheckboxGroup<T extends string = string>({ className, ...props }: CheckboxGroupProps<T>) {
  return <SDKCheckboxGroup<T> {...props} className={partClass('group/control', className)} />;
}

type CheckboxProps = ComponentProps<typeof SDKCheckbox> & {
  size?: StandardControlSize;
};

function Checkbox({ size = 'md', className, children, ...props }: CheckboxProps) {
  return (
    <SDKCheckbox
      {...props}
      data-size={size}
      className={partClass(
        checkboxStyles({ size }),
        focusRing,
        (state: CheckboxState) => checkboxSurface(state.checked || state.indeterminate),
        className,
      )}
    >
      {children ?? defaultIndicator}
    </SDKCheckbox>
  );
}

function CheckboxIndicator({
  children,
  className,
  ...props
}: ComponentProps<typeof SDKCheckboxIndicator>) {
  return (
    <SDKCheckboxIndicator
      aria-hidden="true"
      {...props}
      className={partClass(
        'group/checkbox-indicator pointer-events-none grid size-[var(--checkbox-icon-size,1.0625rem)] place-items-center data-unchecked:opacity-0 [&>svg]:size-full transition-[opacity,scale] duration-150 data-starting-style:scale-75 data-starting-style:opacity-0 data-ending-style:scale-75 data-ending-style:opacity-0 motion-reduce:transition-none',
        className,
      )}
    >
      {(state) => {
        if (typeof children === 'function') return children(state);
        if (children != null) return children;
        return <CheckboxMark mixed={state.indeterminate} />;
      }}
    </SDKCheckboxIndicator>
  );
}

const defaultIndicator = <CheckboxIndicator />;

export {
  Checkbox,
  type CheckboxChangeOptions,
  type CheckboxCheckedChangeReason,
  type CheckboxController,
  CheckboxGroup,
  type CheckboxGroupChangeOptions,
  type CheckboxGroupController,
  type CheckboxGroupOptions,
  type CheckboxGroupState,
  type CheckboxGroupValueChangeReason,
  CheckboxIndicator,
  type CheckboxIndicatorState,
  CheckboxMark,
  type CheckboxOptions,
  type CheckboxState,
  type CheckedState,
  checkboxSurface,
  createCheckboxController,
  createCheckboxGroupController,
};

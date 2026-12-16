'use client';

import type { SwitchController, SwitchState } from '@ui-sdk/core/switch';
import {
  createSwitchController,
  Switch as SDKSwitch,
  SwitchThumb as SDKSwitchThumb,
} from '@ui-sdk/react/switch';
import { cva } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { buttonSurfaces } from '@/components/library/button';
import {
  compactControlHeights,
  concentricRadius,
  focusRing,
  partClass,
  type StandardControlSize,
} from '@/lib/devvarena-ui';

const switchVariants = cva(
  [
    'group/switch @container relative inline-flex shrink-0 cursor-pointer items-center bg-input bg-clip-border align-middle',
    '[--switch-stretch:0px]',
    'rounded-xl p-[1px] border border-border data-checked:border-transparent shadow-inner',
    'transition-[scale,background-color,border-color,box-shadow,filter] duration-200',
    'after:absolute after:inset-x-0 after:top-1/2 after:h-[max(100%,44px)] after:-translate-y-1/2 after:content-[""]',
    'motion-safe:active:not-data-disabled:not-data-readonly:[--switch-stretch:3px]',
    'motion-safe:active:not-data-disabled:not-data-readonly:scale-[0.96]',
    `data-checked:bg-primary ${focusRing}`,
    'data-readonly:cursor-default motion-reduce:transition-none',
  ],
  {
    variants: {
      size: {
        xs: `${compactControlHeights.xs} w-8`,
        sm: `${compactControlHeights.sm} w-9`,
        md: `${compactControlHeights.md} w-10`,
        lg: `${compactControlHeights.lg} w-12`,
      },
    },
    defaultVariants: { size: 'md' },
  },
);

type SwitchProps = ComponentProps<typeof SDKSwitch> & { size?: StandardControlSize };

function Switch({ className, size = 'md', children, ...props }: SwitchProps) {
  return (
    <SDKSwitch
      {...props}
      data-size={size}
      className={partClass(switchVariants({ size }), className)}
    >
      {children ?? <SwitchThumb />}
    </SDKSwitch>
  );
}

type SwitchThumbProps = ComponentProps<typeof SDKSwitchThumb>;

function SwitchThumb({ className, ...props }: SwitchThumbProps) {
  return (
    <SDKSwitchThumb
      {...props}
      className={partClass(
        concentricRadius,
        'pointer-events-none relative block h-full w-[calc(60cqi+var(--switch-stretch))] [--concentric-outer-radius:var(--radius-xl,0.875rem)] [--concentric-inset:2px] transition-[width,translate,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-checked:translate-x-[calc(40cqi-var(--switch-stretch))] rtl:data-checked:-translate-x-[calc(40cqi-var(--switch-stretch))] motion-reduce:transition-none',
        buttonSurfaces.secondary,
        'border-0 shadow-[inset_0_1px_0_rgb(255_255_255/0.22),inset_0_-1px_0_rgb(0_0_0/0.12)] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.22),inset_0_-1px_0_rgb(0_0_0/0.12)]',
        className,
      )}
    />
  );
}

export {
  createSwitchController,
  Switch,
  type SwitchController,
  type SwitchProps,
  type SwitchState,
  SwitchThumb,
};

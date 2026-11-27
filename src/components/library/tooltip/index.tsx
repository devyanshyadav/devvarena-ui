'use client';

import {
  Tooltip as SDKTooltip,
  TooltipArrow as SDKTooltipArrow,
  TooltipContent as SDKTooltipContent,
  type TooltipProps as SDKTooltipProps,
} from '@ui-sdk/react/tooltip';
import { cva, type VariantProps } from 'class-variance-authority';
import { type ComponentProps, createContext, useContext, useMemo } from 'react';
import { compactControlMinHeights } from '@/lib/surface-inset';
import { partClass } from '@/lib/utils';

const tooltipContentSizeVariants = cva(
  'box-border inline-flex items-center [&_svg:not([class*="size-"])]:shrink-0',
  {
    variants: {
      size: {
        xs: `${compactControlMinHeights.xs} [--tooltip-tip-width:0.875rem] [--tooltip-tip-height:0.35rem] px-2 py-0.5 text-xs leading-none [&_svg:not([class*="size-"])]:size-2.5`,
        sm: `${compactControlMinHeights.sm} [--tooltip-tip-width:0.9375rem] [--tooltip-tip-height:0.375rem] px-2 py-1 text-xs leading-none [&_svg:not([class*="size-"])]:size-2.5`,
        md: `${compactControlMinHeights.md} [--tooltip-tip-width:1rem] [--tooltip-tip-height:0.4rem] px-2.5 py-1.5 text-xs leading-none [&_svg:not([class*="size-"])]:size-3`,
        lg: `${compactControlMinHeights.lg} [--tooltip-tip-width:1.125rem] [--tooltip-tip-height:0.45rem] px-3 py-1.5 text-sm leading-none [&_svg:not([class*="size-"])]:size-3.5`,
      },
    },
    defaultVariants: { size: 'md' },
  },
);

type TooltipSize = NonNullable<VariantProps<typeof tooltipContentSizeVariants>['size']>;

const TooltipContext = createContext<{ size?: TooltipSize; shared: boolean }>({
  size: undefined,
  shared: false,
});

type TooltipProps = SDKTooltipProps & {
  /** Compact surface scale for content (padding, type, arrow)—not shared control height. */
  size?: TooltipSize;
};

function Tooltip({ size, controller, ...props }: TooltipProps) {
  const shared = controller != null;
  const context = useMemo(() => ({ size, shared }), [size, shared]);

  return (
    <TooltipContext value={context}>
      <SDKTooltip {...props} controller={controller} />
    </TooltipContext>
  );
}

const tooltipSurfaces = {
  bevel:
    '[--tooltip-border:color-mix(in_oklch,var(--tooltip-surface),black_8%)] bg-clip-padding bg-[linear-gradient(180deg,rgb(255_255_255/0.16),rgb(255_255_255/0)_75%)] [text-shadow:0_1px_2px_color-mix(in_srgb,var(--tooltip-surface),transparent_60%)] shadow-[inset_0_1.5px_0_rgb(255_255_255/0.22),inset_0_-1px_0_rgb(0_0_0/0.12),0_1px_1px_rgb(0_0_0/0.08),0_3px_6px_rgb(0_0_0/0.16)] dark:[--tooltip-border:color-mix(in_oklch,var(--tooltip-surface),black_12%)] dark:bg-[linear-gradient(180deg,rgb(255_255_255/0.22),rgb(255_255_255/0)_78%)] dark:[text-shadow:none] dark:shadow-[inset_0_1.5px_0_rgb(255_255_255/0.38),inset_0_-1px_0_rgb(0_0_0/0.08),0_1px_1px_rgb(0_0_0/0.06),0_2px_4px_rgb(0_0_0/0.12)]',
  flat: 'shadow-sm',
  fancy:
    'before:pointer-events-none before:absolute before:inset-x-2 before:-top-0.5 before:h-0.5 before:bg-[linear-gradient(90deg,transparent,var(--tooltip-ink),transparent)] before:opacity-50 before:[mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]',
} as const;

type TooltipContentProps<Payload = unknown> = ComponentProps<typeof SDKTooltipContent<Payload>> & {
  variant?: keyof typeof tooltipSurfaces;
  size?: TooltipSize;
};

function TooltipContent<Payload = unknown>({
  variant = 'bevel',
  size: sizeProp,
  sideOffset = 10,
  collisionPadding = 8,
  className,
  ...props
}: TooltipContentProps<Payload>) {
  const { size: inheritedSize, shared } = useContext(TooltipContext);
  const size = sizeProp ?? inheritedSize ?? 'md';

  return (
    <SDKTooltipContent<Payload>
      {...props}
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      data-variant={variant}
      data-size={size}
      className={partClass(
        'not-prose [--tooltip-surface:var(--foreground)] [--tooltip-ink:var(--background)] [--tooltip-border:transparent] relative z-50 m-0 w-max max-w-[min(20rem,var(--available-width,calc(100vw-1rem)))] origin-(--transform-origin) rounded-lg border border-[var(--tooltip-border)] bg-[var(--tooltip-surface)] text-[var(--tooltip-ink)] outline-none [overflow-wrap:anywhere] transition-[opacity,scale,filter] duration-150 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:scale-95 motion-safe:data-starting-style:blur-[3px] motion-safe:data-ending-style:scale-[0.98] motion-safe:data-ending-style:blur-[3px] motion-reduce:transition-none',
        shared
          ? 'transition-[left,top,right,bottom,transform,translate,opacity,scale,filter] duration-200'
          : 'data-instant:transition-none',
        tooltipContentSizeVariants({ size }),
        tooltipSurfaces[variant],
        className,
      )}
    />
  );
}

function TooltipArrow({ className, children, ...props }: ComponentProps<typeof SDKTooltipArrow>) {
  return (
    <SDKTooltipArrow
      {...props}
      aria-hidden="true"
      data-slot="tooltip-arrow"
      className={partClass(
        'pointer-events-none absolute h-[var(--tooltip-tip-height)] w-[var(--tooltip-tip-width)] text-[var(--tooltip-surface)] data-[side=top]:-bottom-[var(--tooltip-tip-height)] data-[side=bottom]:-top-[var(--tooltip-tip-height)] data-[side=bottom]:rotate-180 data-[side=left]:-right-[calc((var(--tooltip-tip-width)_+_var(--tooltip-tip-height))_/_2)] data-[side=left]:-rotate-90 data-[side=right]:-left-[calc((var(--tooltip-tip-width)_+_var(--tooltip-tip-height))_/_2)] data-[side=right]:rotate-90',
        className,
      )}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 10"
          className="block size-full overflow-visible"
          focusable="false"
        >
          <path d="M0 -1H24V0C17 0 16 9 12 9S7 0 0 0Z" fill="currentColor" />
          <path
            d="M0 0C7 0 8 9 12 9S17 0 24 0"
            fill="none"
            stroke="var(--tooltip-border)"
            strokeWidth="1"
          />
        </svg>
      )}
    </SDKTooltipArrow>
  );
}

export type { TooltipOptions } from '@ui-sdk/core/tooltip';
export type { TooltipContentState, TooltipController } from '@ui-sdk/react/tooltip';
export { createTooltipController, TooltipShortcut, TooltipTrigger } from '@ui-sdk/react/tooltip';

export { Tooltip, TooltipArrow, TooltipContent, type TooltipSize };

'use client';

import {
  HoverCard as SDKHoverCard,
  HoverCardArrow as SDKHoverCardArrow,
  HoverCardContent as SDKHoverCardContent,
  type HoverCardProps as SDKHoverCardProps,
  HoverCardTrigger as SDKHoverCardTrigger,
} from '@ui-sdk/react/hover-card';
import { cva } from 'class-variance-authority';
import { type ComponentProps, createContext, useContext } from 'react';
import { controlTextSizes, partClass, type StandardControlSize } from '@/lib/devvarena-ui';

const SharedHoverCardContext = createContext(false);

const contentSizes = cva('', {
  variants: {
    size: {
      xs: `w-48 p-3 ${controlTextSizes.xs}`,
      sm: `w-56 p-3 ${controlTextSizes.sm}`,
      md: `w-72 p-4 ${controlTextSizes.md}`,
      lg: `w-80 p-5 ${controlTextSizes.lg}`,
    } satisfies Record<StandardControlSize, string>,
  },
  defaultVariants: { size: 'md' },
});

type HoverCardSize = StandardControlSize;
type HoverCardContentProps<Payload = unknown> = ComponentProps<
  typeof SDKHoverCardContent<Payload>
> & { size?: HoverCardSize };

function HoverCard({ controller, ...props }: SDKHoverCardProps) {
  return (
    <SharedHoverCardContext value={controller != null}>
      <SDKHoverCard {...props} controller={controller} />
    </SharedHoverCardContext>
  );
}

function HoverCardTrigger({ className, ...props }: ComponentProps<typeof SDKHoverCardTrigger>) {
  return (
    <SDKHoverCardTrigger
      {...props}
      className={partClass(
        'font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary',
        className,
      )}
    />
  );
}

function HoverCardContent<Payload = unknown>({
  size = 'md',
  collisionPadding = 8,
  sideOffset = 8,
  className,
  ...props
}: HoverCardContentProps<Payload>) {
  const shared = useContext(SharedHoverCardContext);
  return (
    <SDKHoverCardContent<Payload>
      {...props}
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      data-size={size}
      className={partClass(
        'not-prose z-50 m-0 max-w-[min(var(--available-width,100vw),calc(100vw-1rem))] origin-(--transform-origin) rounded-lg border border-border bg-popover text-popover-foreground shadow-sm [overflow-wrap:anywhere]',
        'transition-[opacity,scale,filter] duration-200 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:scale-95 motion-safe:data-starting-style:blur-[3px] motion-safe:data-ending-style:scale-[0.98] motion-safe:data-ending-style:blur-[3px] motion-reduce:transition-none',
        shared &&
          'motion-safe:data-open:not-data-starting-style:transition-[left,top,opacity,scale,filter]',
        contentSizes({ size }),
        className,
      )}
    />
  );
}

const defaultArrow = (
  <span className="absolute inset-0 rotate-45 border-border bg-popover group-data-[side=top]/hover-card-arrow:-translate-y-1/2 group-data-[side=top]/hover-card-arrow:border-e group-data-[side=top]/hover-card-arrow:border-b group-data-[side=bottom]/hover-card-arrow:translate-y-1/2 group-data-[side=bottom]/hover-card-arrow:border-s group-data-[side=bottom]/hover-card-arrow:border-t group-data-[side=left]/hover-card-arrow:-translate-x-1/2 group-data-[side=left]/hover-card-arrow:border-e group-data-[side=left]/hover-card-arrow:border-t group-data-[side=right]/hover-card-arrow:translate-x-1/2 group-data-[side=right]/hover-card-arrow:border-s group-data-[side=right]/hover-card-arrow:border-b" />
);

function HoverCardArrow({
  className,
  children,
  ...props
}: ComponentProps<typeof SDKHoverCardArrow>) {
  return (
    <SDKHoverCardArrow
      {...props}
      aria-hidden="true"
      className={partClass(
        'group/hover-card-arrow pointer-events-none size-2 data-[side=top]:-bottom-2 data-[side=bottom]:-top-2 data-[side=left]:-right-2 data-[side=right]:-left-2',
        className,
      )}
    >
      {children ?? defaultArrow}
    </SDKHoverCardArrow>
  );
}

export type { HoverCardController, HoverCardProps } from '@ui-sdk/react/hover-card';
export { createHoverCardController } from '@ui-sdk/react/hover-card';
export {
  HoverCard,
  HoverCardArrow,
  HoverCardContent,
  type HoverCardContentProps,
  type HoverCardSize,
  HoverCardTrigger,
};

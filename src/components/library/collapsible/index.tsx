'use client';

import {
  Collapsible as SDKCollapsible,
  CollapsiblePanel as SDKCollapsiblePanel,
  CollapsibleTrigger as SDKCollapsibleTrigger,
} from '@ui-sdk/react/collapsible';
import { cva } from 'class-variance-authority';
import { ChevronDown } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Separator } from '@/components/library/separator';
import {
  concentricRadius,
  controlHeights,
  controlMinHeights,
  controlTextSizes,
  partClass,
  surfacePadding,
  surfaceRegionInset,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const collapsibleVariants = cva(`group/collapsible min-w-0 ${controlTextSizes.md}`, {
  variants: {
    variant: {
      plain: 'text-foreground',
      card: `rounded-lg border border-border bg-card text-card-foreground shadow-sm ${surfacePadding}`,
    },
  },
});

const defaultIcon = <ChevronDown />;

type CollapsibleProps = ComponentProps<typeof SDKCollapsible> & {
  variant?: 'plain' | 'card';
};

function Collapsible({ variant = 'plain', className, ...props }: CollapsibleProps) {
  return (
    <SDKCollapsible
      {...props}
      data-variant={variant}
      className={partClass(collapsibleVariants({ variant }), className)}
    />
  );
}

type CollapsibleTriggerProps = ComponentProps<typeof SDKCollapsibleTrigger> & {
  icon?: ReactNode;
};

function CollapsibleTrigger({
  icon = defaultIcon,
  children,
  className,
  render,
  ...props
}: CollapsibleTriggerProps) {
  const iconOnly = children == null && render === undefined;
  return (
    <SDKCollapsibleTrigger
      {...props}
      render={render}
      className={partClass(
        `group/collapsible-trigger flex min-w-0 cursor-pointer touch-manipulation items-center gap-2 ${concentricRadius} text-start font-medium transition-colors hover:not-data-disabled:bg-accent hover:not-data-disabled:text-accent-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none`,
        iconOnly ? controlHeights.md : controlMinHeights.md,
        iconOnly ? 'aspect-square shrink-0 justify-center' : 'w-full justify-between px-3 py-1',
        className,
      )}
    >
      {render && children === undefined && icon === defaultIcon && !iconOnly
        ? undefined
        : (state) => (
            <>
              {children != null && (
                <span className="min-w-0 wrap-anywhere">
                  {typeof children === 'function' ? children(state) : children}
                </span>
              )}
              {icon != null && (
                <span
                  aria-hidden="true"
                  className="inline-flex size-4 shrink-0 items-center justify-center text-muted-foreground transition-transform duration-200 group-data-open/collapsible-trigger:rotate-180 motion-reduce:transition-none [&>svg]:size-full"
                >
                  {icon}
                </span>
              )}
            </>
          )}
    </SDKCollapsibleTrigger>
  );
}

type CollapsiblePanelProps = ComponentProps<typeof SDKCollapsiblePanel> & {
  separator?: boolean;
};

function CollapsiblePanel({
  separator = false,
  className,
  children,
  ...props
}: CollapsiblePanelProps) {
  return (
    <SDKCollapsiblePanel
      {...props}
      className={partClass(
        'h-[var(--collapsible-panel-height,auto)] min-w-0 overflow-hidden transition-[height,opacity] duration-200 ease-out data-starting-style:h-0 data-starting-style:opacity-0 data-ending-style:h-0 data-ending-style:opacity-0 motion-reduce:transition-none',
        className,
      )}
    >
      {(state) => (
        <>
          {separator && <Separator />}
          <div className={cn(surfaceRegionInset, 'leading-relaxed text-muted-foreground')}>
            {typeof children === 'function' ? children(state) : children}
          </div>
        </>
      )}
    </SDKCollapsiblePanel>
  );
}

export type {
  CollapsibleChangeOptions,
  CollapsibleController,
  CollapsibleOpenChangeReason,
  CollapsibleOptions,
  CollapsiblePanelState,
  CollapsibleState,
  CollapsibleTriggerState,
} from '@ui-sdk/react/collapsible';
export { createCollapsibleController } from '@ui-sdk/react/collapsible';

export {
  Collapsible,
  CollapsiblePanel,
  type CollapsiblePanelProps,
  type CollapsibleProps,
  CollapsibleTrigger,
  type CollapsibleTriggerProps,
};

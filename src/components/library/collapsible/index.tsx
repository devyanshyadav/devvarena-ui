'use client';

import {
  Collapsible as SDKCollapsible,
  CollapsiblePanel as SDKCollapsiblePanel,
  CollapsibleTrigger as SDKCollapsibleTrigger,
} from '@ui-sdk/react/collapsible';
import { cva } from 'class-variance-authority';
import { ChevronDown } from 'lucide-react';
import { type ComponentProps, createContext, type ReactNode, useContext } from 'react';
import { Separator } from '@/components/library/separator';
import {
  concentricRadius,
  controlHeights,
  controlMinHeights,
  controlTextSizes,
  partClass,
  type StandardControlSize,
  surfacePadding,
  surfacePaddings,
  surfaceRegionInset,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const SizeContext = createContext<StandardControlSize>('md');

const collapsibleVariants = cva('group/collapsible min-w-0', {
  variants: {
    variant: {
      plain: 'text-foreground',
      card: `rounded-lg border border-border bg-card text-card-foreground shadow-sm ${surfacePadding}`,
    },
    size: {
      xs: `${controlTextSizes.xs} ${surfacePaddings.xs}`,
      sm: `${controlTextSizes.sm} ${surfacePaddings.sm}`,
      md: controlTextSizes.md,
      lg: `${controlTextSizes.lg} ${surfacePaddings.lg}`,
    } satisfies Record<StandardControlSize, string>,
  },
});

const defaultIcon = <ChevronDown />;

type CollapsibleProps = ComponentProps<typeof SDKCollapsible> & {
  size?: StandardControlSize;
  variant?: 'plain' | 'card';
};

function Collapsible({ size = 'md', variant = 'plain', className, ...props }: CollapsibleProps) {
  return (
    <SizeContext value={size}>
      <SDKCollapsible
        {...props}
        data-size={size}
        data-variant={variant}
        className={partClass(collapsibleVariants({ variant, size }), className)}
      />
    </SizeContext>
  );
}

type CollapsibleTriggerProps = ComponentProps<typeof SDKCollapsibleTrigger> & {
  size?: StandardControlSize;
  icon?: ReactNode;
  iconOnly?: boolean;
};

function CollapsibleTrigger({
  size: sizeProp,
  icon = defaultIcon,
  iconOnly = false,
  children,
  className,
  render,
  ...props
}: CollapsibleTriggerProps) {
  const inheritedSize = useContext(SizeContext);
  const size = sizeProp ?? inheritedSize;

  return (
    <SDKCollapsibleTrigger
      {...props}
      render={render}
      data-size={size}
      className={partClass(
        `group/collapsible-trigger flex min-w-0 cursor-pointer touch-manipulation items-center gap-2 ${concentricRadius} text-start font-medium transition-colors hover:not-data-disabled:bg-accent hover:not-data-disabled:text-accent-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none`,
        iconOnly ? controlHeights[size] : controlMinHeights[size],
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

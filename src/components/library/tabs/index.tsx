'use client';

import type {
  TabsChangeOptions,
  TabsController,
  TabsIndicatorState,
  TabsListState,
  TabsOptions,
  TabsPanelState,
  TabsState,
  TabsTabIconState,
  TabsTabState,
  TabsValueChangeReason,
} from '@ui-sdk/core/tabs';
import { mergeProps } from '@ui-sdk/react/primitive';
import {
  createTabsController,
  Tabs as SDKTabs,
  TabsIndicator as SDKTabsIndicator,
  TabsList as SDKTabsList,
  TabsPanel as SDKTabsPanel,
  TabsTab as SDKTabsTab,
  TabsTabIcon as SDKTabsTabIcon,
} from '@ui-sdk/react/tabs';
import { cva, type VariantProps } from 'class-variance-authority';
import { type ComponentProps, createContext, useContext, useMemo } from 'react';
import { buttonSurfaces } from '@/components/library/button';
import { Separator } from '@/components/library/separator';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  concentricRadius,
  controlHeights,
  controlMinHeights,
  controlTextSizes,
  focusRing,
  partClass,
  type StandardControlSize,
  slidingHighlight as slidingHighlightClass,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

type TabsSize = StandardControlSize;

const tabsListVariants = cva(
  [
    'group/tabs-list relative isolate flex w-fit max-w-full min-w-0 shrink-0 items-stretch gap-0.5',
    'overflow-x-auto overscroll-x-contain rounded-lg border border-border bg-muted p-0.5 text-muted-foreground [--concentric-inset:0.125rem]',
    '[--tabs-fillet:min(0.75rem,max(0px,calc(var(--radius-lg,0.5rem)-var(--concentric-inset,0.125rem))))]',
    'data-[orientation=vertical]:h-auto data-[orientation=vertical]:flex-col data-[orientation=vertical]:overflow-x-visible',
  ],
  {
    variants: {
      variant: {
        pill: 'shadow-inner',
        connected: [
          'shadow-none',
          'data-[orientation=horizontal]:rounded-b-none data-[orientation=horizontal]:border-b-0 data-[orientation=horizontal]:pb-0',
          'data-[orientation=vertical]:rounded-e-none data-[orientation=vertical]:border-e-0 data-[orientation=vertical]:pe-0',
        ],
        underline: 'gap-2 rounded-none border-0 bg-transparent shadow-none',
        outline: 'border-transparent bg-transparent shadow-none rounded-none',
        compact: 'border-transparent bg-transparent shadow-none py-0.5',
      },
      size: {
        xs: `${controlHeights.xs} [--tabs-fillet:min(0.625rem,max(0px,calc(var(--radius-lg,0.5rem)-var(--concentric-inset,0.125rem))))] [--tabs-px:0.5rem] [--tabs-gap:0.375rem] [--tabs-icon:0.875rem]`,
        sm: `${controlHeights.sm} [--tabs-px:0.625rem] [--tabs-gap:0.5rem] [--tabs-icon:1rem]`,
        md: `${controlHeights.md} [--tabs-px:0.75rem] [--tabs-gap:0.5rem] [--tabs-icon:1rem]`,
        lg: `${controlHeights.lg} [--tabs-px:0.875rem] [--tabs-gap:0.625rem] [--tabs-icon:1.25rem]`,
      },
    },
    defaultVariants: { variant: 'pill', size: 'md' },
  },
);

const tabsTriggerClasses = cn(
  'relative z-10 inline-flex h-full min-h-0 flex-1 shrink-0 cursor-pointer touch-manipulation items-center justify-center whitespace-nowrap',
  `gap-[var(--tabs-gap)] ${concentricRadius} px-[var(--tabs-px)] font-medium leading-none`,
  'transition-colors duration-200 focus-visible:ring-inset motion-reduce:transition-none',
  focusRing,
  'hover:text-accent-foreground data-selected:text-foreground aria-selected:text-foreground',
  'data-disabled:cursor-not-allowed data-disabled:opacity-50',
  'group-not-data-sliding-highlight/tabs-list:focus-visible:not-data-selected:bg-accent',
  '[&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-[var(--tabs-icon)]',
  // Vertical layout
  'data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-full data-[orientation=vertical]:flex-none data-[orientation=vertical]:justify-start',
  // Variant overrides
  'group-data-[variant=connected]/tabs-list:data-[orientation=horizontal]:rounded-b-none',
  'group-data-[variant=connected]/tabs-list:data-[orientation=vertical]:rounded-e-none',
  'group-data-[variant=underline]/tabs-list:data-selected:text-primary',
  'group-data-[variant=outline]/tabs-list:data-selected:text-foreground',
  'group-data-[variant=compact]/tabs-list:flex-none group-data-[variant=compact]/tabs-list:[&[data-has-icon]:has([data-slot=tabs-tab-label])]:gap-0',
  'group-data-[variant=compact]/tabs-list:[&[data-has-icon]_[data-slot=tabs-tab-label]]:grid group-data-[variant=compact]/tabs-list:[&[data-has-icon]_[data-slot=tabs-tab-label]]:transition-[grid-template-columns,margin-inline-start,opacity] group-data-[variant=compact]/tabs-list:[&[data-has-icon]_[data-slot=tabs-tab-label]]:duration-250 group-data-[variant=compact]/tabs-list:[&[data-has-icon]_[data-slot=tabs-tab-label]]:ease-out motion-reduce:group-data-[variant=compact]/tabs-list:[&[data-has-icon]_[data-slot=tabs-tab-label]]:transition-none',
  'group-data-[variant=compact]/tabs-list:[&[data-has-icon][aria-selected=false]_[data-slot=tabs-tab-label]]:grid-cols-[0fr] group-data-[variant=compact]/tabs-list:[&[data-has-icon][aria-selected=false]_[data-slot=tabs-tab-label]]:opacity-0',
  'group-data-[variant=compact]/tabs-list:[&[data-has-icon][aria-selected=true]_[data-slot=tabs-tab-label]]:grid-cols-[1fr] group-data-[variant=compact]/tabs-list:[&[data-has-icon][aria-selected=true]_[data-slot=tabs-tab-label]]:ms-(--tabs-gap)',
);

const indicatorVariantClasses: Record<
  NonNullable<VariantProps<typeof tabsListVariants>['variant']>,
  string
> = {
  pill: buttonSurfaces.secondary,
  compact: buttonSurfaces.tertiary,
  connected: cn(
    'border-0 bg-popover',
    'before:absolute before:size-[var(--tabs-fillet)] after:absolute after:size-[var(--tabs-fillet)]',
    // Horizontal connected indicator + bottom concave fillets
    'data-[orientation=horizontal]:rounded-b-none data-[orientation=horizontal]:shadow-[inset_0_1px_0_rgb(255_255_255/0.14)]',
    'data-[orientation=horizontal]:before:bottom-0 data-[orientation=horizontal]:before:left-[calc(-1*var(--tabs-fillet))] data-[orientation=horizontal]:before:bg-[radial-gradient(circle_farthest-side_at_0_0,transparent_calc(100%-0.5px),var(--popover)_100%)]',
    'data-[orientation=horizontal]:after:bottom-0 data-[orientation=horizontal]:after:right-[calc(-1*var(--tabs-fillet))] data-[orientation=horizontal]:after:bg-[radial-gradient(circle_farthest-side_at_100%_0,transparent_calc(100%-0.5px),var(--popover)_100%)]',
    // Vertical connected indicator + right concave fillets
    'data-[orientation=vertical]:rounded-e-none data-[orientation=vertical]:shadow-[inset_1px_0_0_rgb(255_255_255/0.14)]',
    'data-[orientation=vertical]:before:top-[calc(-1*var(--tabs-fillet))] data-[orientation=vertical]:before:right-0 data-[orientation=vertical]:before:bg-[radial-gradient(circle_farthest-side_at_0_0,transparent_calc(100%-0.5px),var(--popover)_100%)]',
    'data-[orientation=vertical]:after:bottom-[calc(-1*var(--tabs-fillet))] data-[orientation=vertical]:after:right-0 data-[orientation=vertical]:after:bg-[radial-gradient(circle_farthest-side_at_0_100%,transparent_calc(100%-0.5px),var(--popover)_100%)]',
  ),
  underline: cn(
    'rounded-none border-0 bg-transparent shadow-none after:absolute after:rounded-full after:bg-primary',
    'data-[orientation=horizontal]:after:inset-x-2 data-[orientation=horizontal]:after:bottom-0 data-[orientation=horizontal]:after:h-0.5',
    'data-[orientation=vertical]:after:inset-y-2 data-[orientation=vertical]:after:end-0 data-[orientation=vertical]:after:w-0.5',
  ),
  outline: buttonSurfaces.outline,
};

type TabsVariant = NonNullable<VariantProps<typeof tabsListVariants>['variant']>;
const TabsListContext = createContext<{ size: TabsSize; variant: TabsVariant }>({
  size: 'md',
  variant: 'pill',
});

const TabsOrientationContext = createContext<NonNullable<TabsOptions['orientation']>>('horizontal');

type TabsProps<Value extends string = string> = ComponentProps<typeof SDKTabs<Value>>;

function Tabs<Value extends string = string>({
  activation = 'manual',
  orientation = 'horizontal',
  className,
  ...props
}: TabsProps<Value>) {
  return (
    <TabsOrientationContext value={orientation}>
      <SDKTabs
        {...props}
        activation={activation}
        orientation={orientation}
        className={partClass(
          'flex min-w-0 flex-col gap-6 data-[orientation=vertical]:flex-row',
          className,
        )}
      />
    </TabsOrientationContext>
  );
}

type TabsListProps = ComponentProps<typeof SDKTabsList> & {
  size?: TabsSize;
  variant?: TabsVariant;
  slidingHighlight?: boolean;
  indicator?: boolean;
};

function TabsList({
  variant = 'pill',
  size = 'md',
  slidingHighlight = true,
  indicator = true,
  className,
  children,
  ref,
  ...props
}: TabsListProps) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: '[data-slot=tabs-tab]:not([data-disabled]):not([aria-selected=true])',
    disabled: !slidingHighlight,
  });

  const listRef = useMemo(() => {
    if (!slidingHighlight) return ref;
    return ref ? mergeProps({ ref: containerRef }, { ref }).ref : containerRef;
  }, [containerRef, ref, slidingHighlight]);
  const listStyle = useMemo(() => ({ size, variant }), [size, variant]);

  return (
    <TabsListContext value={listStyle}>
      <SDKTabsList
        {...props}
        ref={listRef}
        data-sliding-highlight={slidingHighlight ? '' : undefined}
        data-variant={variant}
        data-size={size}
        className={partClass(tabsListVariants({ variant, size }), className)}
      >
        {(state) => (
          <>
            {slidingHighlight && (
              <span
                aria-hidden="true"
                style={highlightStyle}
                className={cn(
                  slidingHighlightClass,
                  variant === 'connected' &&
                    '[clip-path:none] group-data-[orientation=horizontal]/tabs-list:rounded-b-none group-data-[orientation=vertical]/tabs-list:rounded-r-none',
                )}
              />
            )}
            {typeof children === 'function' ? children(state) : children}
            {variant === 'underline' && (
              <>
                <Separator className="absolute inset-x-0 bottom-0 group-data-[orientation=vertical]/tabs-list:hidden" />
                <Separator
                  orientation="vertical"
                  className="absolute inset-y-0 end-0 hidden group-data-[orientation=vertical]/tabs-list:block"
                />
              </>
            )}
            {indicator && <TabsIndicator />}
          </>
        )}
      </SDKTabsList>
    </TabsListContext>
  );
}

function TabsTab({ className, ...props }: ComponentProps<typeof SDKTabsTab>) {
  const { size, variant } = useContext(TabsListContext);
  const orientation = useContext(TabsOrientationContext);
  return (
    <SDKTabsTab
      {...props}
      data-size={size}
      data-variant={variant}
      className={partClass(
        tabsTriggerClasses,
        controlTextSizes[size],
        orientation === 'vertical' && controlMinHeights[size],
        className,
      )}
    />
  );
}

function TabsTabIcon({ className, ...props }: ComponentProps<typeof SDKTabsTabIcon>) {
  return (
    <SDKTabsTabIcon
      {...props}
      className={partClass(
        'inline-flex size-[var(--tabs-icon,1rem)] shrink-0 items-center justify-center rtl:data-mirror:-scale-x-100 [&>svg]:size-full',
        className,
      )}
    />
  );
}

function TabsTabLabel({ children, ...props }: ComponentProps<'span'>) {
  return (
    <span {...props} data-slot="tabs-tab-label">
      <span className="min-w-0 overflow-hidden">{children}</span>
    </span>
  );
}

/** Overlap entering/exiting panels without duplicating primitive selection or mount state. */
function TabsViewport({
  slide = false,
  className,
  ...props
}: ComponentProps<'div'> & { slide?: boolean }) {
  return (
    <div
      {...props}
      data-slot="tabs-viewport"
      data-slide={slide ? '' : undefined}
      className={cn('group/tabs-viewport grid min-w-0 flex-1 overflow-hidden', className)}
    />
  );
}

const tabsContentClasses = cn(
  'col-start-1 row-start-1 min-w-0 flex-1 rounded-lg text-sm outline-none',
  'group-data-slide/tabs-viewport:transition-[opacity,translate] group-data-slide/tabs-viewport:duration-250 group-data-slide/tabs-viewport:ease-[cubic-bezier(0.22,1,0.36,1)]',
  'group-data-slide/tabs-viewport:data-starting-style:opacity-0 group-data-slide/tabs-viewport:data-ending-style:opacity-0 group-data-slide/tabs-viewport:data-ending-style:pointer-events-none',
  'data-[activation-direction=right]:[--tab-slide-x:1rem] data-[activation-direction=left]:[--tab-slide-x:-1rem] data-[activation-direction=down]:[--tab-slide-y:1rem] data-[activation-direction=up]:[--tab-slide-y:-1rem]',
  'motion-safe:group-data-slide/tabs-viewport:data-starting-style:[translate:var(--tab-slide-x,0px)_var(--tab-slide-y,0px)]',
  'motion-safe:group-data-slide/tabs-viewport:data-ending-style:[translate:calc(-1*var(--tab-slide-x,0px))_calc(-1*var(--tab-slide-y,0px))]',
  'motion-reduce:group-data-slide/tabs-viewport:transition-none',
);

function TabsPanel({ className, ...props }: ComponentProps<typeof SDKTabsPanel>) {
  return <SDKTabsPanel {...props} className={partClass(tabsContentClasses, className)} />;
}

function TabsIndicator({ className, ...props }: ComponentProps<typeof SDKTabsIndicator>) {
  const { size, variant } = useContext(TabsListContext);
  return (
    <SDKTabsIndicator
      aria-hidden="true"
      {...props}
      data-size={size}
      data-variant={variant}
      className={partClass(
        'pointer-events-none absolute left-0 top-0 z-0 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) translate-y-(--active-tab-top) border transition-[translate,width,height] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
        concentricRadius,
        indicatorVariantClasses[variant],
        className,
      )}
    />
  );
}

export {
  createTabsController,
  Tabs,
  type TabsChangeOptions,
  type TabsController,
  TabsIndicator,
  type TabsIndicatorState,
  TabsList,
  type TabsListProps,
  type TabsListState,
  type TabsOptions,
  TabsPanel,
  type TabsPanelState,
  type TabsProps,
  type TabsSize,
  type TabsState,
  TabsTab,
  TabsTabIcon,
  type TabsTabIconState,
  TabsTabLabel,
  type TabsTabState,
  type TabsValueChangeReason,
  TabsViewport,
};

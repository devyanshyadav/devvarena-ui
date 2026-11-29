'use client';

import type {
  AccordionChangeOptions,
  AccordionController,
  AccordionOptions,
  AccordionState,
  AccordionValueChangeReason,
} from '@ui-sdk/core/accordion';
import {
  AccordionHeader,
  type AccordionItemState,
  createAccordionController,
  Accordion as SDKAccordion,
  AccordionItem as SDKAccordionItem,
  AccordionPanel as SDKAccordionPanel,
  AccordionTrigger as SDKAccordionTrigger,
} from '@ui-sdk/react/accordion';
import { mergeProps } from '@ui-sdk/react/primitive';
import { cva } from 'class-variance-authority';
import { ChevronDown } from 'lucide-react';
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  useContext,
  useId,
  useMemo,
} from 'react';
import { Separator } from '@/components/library/separator';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  concentricRadius,
  controlMinHeights,
  controlTextSizes,
  partClass,
  type StandardControlSize,
  slidingHighlight,
  surfaceBodyPadding,
  surfacePadding,
  surfaceRegionInset,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const itemSurface =
  '[&>[data-slot=accordion-item]]:overflow-hidden [&>[data-slot=accordion-item]]:rounded-lg [&>[data-slot=accordion-item]]:border [&>[data-slot=accordion-item]]:border-border [&>[data-slot=accordion-item]]:bg-card [&>[data-slot=accordion-item]]:p-1 [&>[data-slot=accordion-item]]:text-card-foreground [&>[data-slot=accordion-item]]:shadow-sm';

const itemSeparators =
  '[&>[data-slot=accordion-item]+[data-slot=accordion-item]>[data-accordion-item-separator]]:block';

const variants = {
  flush: itemSeparators,
  outline: cn(
    itemSeparators,
    'rounded-lg border border-border bg-card text-card-foreground shadow-sm',
    surfacePadding,
  ),
  pill: cn(
    itemSurface,
    'grid gap-2 [&>[data-slot=accordion-item]>[data-slot=accordion-panel]>[data-accordion-panel-separator]]:block',
  ),
  grouped: cn(
    itemSurface,
    '[&>[data-slot=accordion-item][data-closed]+[data-slot=accordion-item][data-closed]]:rounded-t-none [&>[data-slot=accordion-item][data-closed]+[data-slot=accordion-item][data-closed]]:border-t-0',
    '[&>[data-slot=accordion-item][data-closed]:has(+[data-slot=accordion-item][data-closed])]:rounded-b-none [&>[data-slot=accordion-item][data-closed]:has(+[data-slot=accordion-item][data-closed])]:border-b-0',
    '[&>[data-slot=accordion-item][data-closed]+[data-slot=accordion-item][data-closed]>[data-accordion-item-separator]]:block',
    '[&>[data-slot=accordion-item][data-open]+[data-slot=accordion-item]]:mt-2 [&>[data-slot=accordion-item]+[data-slot=accordion-item][data-open]]:mt-2',
  ),
} as const;

const accordionSizeSurface = cva('', {
  variants: {
    size: {
      xs: '[--surface-padding:1.125rem]',
      sm: '[--surface-padding:1.25rem]',
      md: '[--surface-padding:1.5rem]',
      lg: '[--surface-padding:2rem]',
    } satisfies Record<StandardControlSize, string>,
  },
  defaultVariants: { size: 'md' },
});

const accordionTrigger = cva(
  `group/accordion-trigger flex w-full cursor-pointer touch-manipulation items-center justify-between gap-2 ${concentricRadius} px-4 py-1 text-start font-medium whitespace-normal text-foreground outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring/40 data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-disabled:focus-visible:bg-primary/10 motion-reduce:transition-none`,
  {
    variants: {
      size: {
        xs: [controlMinHeights.xs, controlTextSizes.xs, 'px-2.5'],
        sm: [controlMinHeights.sm, controlTextSizes.sm, 'px-3'],
        md: [controlMinHeights.md, controlTextSizes.md],
        lg: [controlMinHeights.lg, controlTextSizes.lg, 'px-6'],
      },
    },
    defaultVariants: { size: 'md' },
  },
);

const leadingIconSizes = {
  xs: 'size-5 [&>svg]:size-3',
  sm: 'size-6 [&>svg]:size-3.5',
  md: 'size-7 [&>svg]:size-4',
  lg: 'size-8 [&>svg]:size-4.5',
} as const satisfies Record<StandardControlSize, string>;

type AccordionVariant = keyof typeof variants;
type AccordionOrientation = 'horizontal' | 'vertical';

const AccordionContext = createContext<{
  orientation: AccordionOrientation;
  size: StandardControlSize;
  variant: AccordionVariant;
  slidingHighlight: boolean;
}>({ orientation: 'vertical', size: 'md', variant: 'flush', slidingHighlight: true });

const defaultChevron = <ChevronDown />;

type AccordionProps<T extends string = string> = ComponentProps<typeof SDKAccordion<T>> & {
  variant?: AccordionVariant;
  orientation?: AccordionOrientation;
  size?: StandardControlSize;
  slidingHighlight?: boolean;
};

function Accordion<T extends string = string>({
  variant = 'flush',
  orientation = 'vertical',
  size = 'md',
  slidingHighlight: enableHighlight = true,
  className,
  children,
  ref,
  ...props
}: AccordionProps<T>) {
  const horizontal = orientation === 'horizontal';
  const context = useMemo(
    () => ({ orientation, size, variant, slidingHighlight: enableHighlight }),
    [orientation, size, variant, enableHighlight],
  );
  const highlightId = useId();
  const { containerRef, highlightStyle } = useSlidingHighlight({
    disabled: props.disabled || !enableHighlight,
    itemSelector: `[data-accordion-highlight-root="${highlightId}"] > [data-slot="accordion-item"]${horizontal ? ':not([data-open])' : ''} > [data-slot="accordion-header"] > [data-slot="accordion-trigger"]:not([data-disabled])`,
  });
  const rootRef = useMemo(
    () => (ref ? mergeProps({ ref: containerRef }, { ref }).ref : containerRef),
    [containerRef, ref],
  );

  return (
    <AccordionContext value={context}>
      <SDKAccordion<T>
        {...props}
        ref={rootRef}
        data-accordion-highlight-root={highlightId}
        data-orientation={orientation}
        data-variant={variant}
        data-size={size}
        className={partClass(
          'relative isolate w-full min-w-0',
          controlTextSizes[size],
          horizontal
            ? cn(
                'flex h-52 min-h-0 items-stretch',
                variant === 'pill' || variant === 'grouped'
                  ? cn(itemSurface, 'gap-2')
                  : variants[variant],
              )
            : variants[variant],
          accordionSizeSurface({ size }),
          className,
        )}
      >
        {(state) => (
          <>
            {enableHighlight && (
              <span
                aria-hidden="true"
                data-slot="accordion-highlight"
                className={cn(slidingHighlight, 'z-10')}
                style={highlightStyle}
              />
            )}
            {typeof children === 'function' ? children(state) : children}
          </>
        )}
      </SDKAccordion>
    </AccordionContext>
  );
}

function AccordionItem<T extends string = string>({
  children,
  className,
  ...props
}: ComponentProps<typeof SDKAccordionItem<T>> & {
  children?: ReactNode | ((state: AccordionItemState) => ReactNode);
  className?: string | ((state: AccordionItemState) => string | undefined);
}) {
  const horizontal = useContext(AccordionContext).orientation === 'horizontal';
  return (
    <SDKAccordionItem<T>
      {...props}
      className={partClass(
        horizontal &&
          'relative flex min-h-0 min-w-0 items-stretch rounded-lg transition-[flex-grow] duration-200 ease-out data-open:grow motion-reduce:transition-none [&>[data-slot=accordion-header]]:flex [&>[data-slot=accordion-header]]:w-[var(--accordion-rail-width,2.5rem)] [&>[data-slot=accordion-header]]:shrink-0 [&>[data-slot=accordion-header]]:overflow-hidden [&>[data-slot=accordion-header]]:transition-[width,opacity] [&>[data-slot=accordion-header]]:duration-200 motion-reduce:[&>[data-slot=accordion-header]]:transition-none data-open:[&>[data-slot=accordion-header]]:w-0 data-open:[&>[data-slot=accordion-header]]:pointer-events-none data-open:[&>[data-slot=accordion-header]]:opacity-0 data-open:[&>[data-slot=accordion-header]:has(:focus-visible)]:w-[var(--accordion-rail-width,2.5rem)] data-open:[&>[data-slot=accordion-header]:has(:focus-visible)]:opacity-100',
        className,
      )}
    >
      {(state) => (
        <>
          <Separator
            orientation={horizontal ? 'vertical' : 'horizontal'}
            data-accordion-item-separator=""
            className={cn('hidden', horizontal && 'absolute inset-y-0 start-0')}
          />
          {typeof children === 'function' ? children(state) : children}
        </>
      )}
    </SDKAccordionItem>
  );
}

type AccordionTriggerProps = ComponentProps<typeof SDKAccordionTrigger> & {
  icon?: ReactNode;
  leadingIcon?: ReactNode;
  size?: StandardControlSize;
};

function AccordionTrigger({
  icon,
  leadingIcon,
  size: sizeProp,
  className,
  children,
  ...props
}: AccordionTriggerProps) {
  const {
    orientation,
    size: inheritedSize,
    variant,
    slidingHighlight: enableHighlight,
  } = useContext(AccordionContext);
  const horizontal = orientation === 'horizontal';
  const size = sizeProp ?? inheritedSize;
  const trailingIcon = icon === undefined && !horizontal ? defaultChevron : icon;
  return (
    <SDKAccordionTrigger
      {...props}
      data-size={size}
      data-variant={variant}
      className={partClass(
        accordionTrigger({ size }),
        !enableHighlight && 'not-data-disabled:hover:bg-accent/60 focus-visible:bg-accent/60',
        horizontal
          ? 'h-full min-w-[var(--accordion-rail-width,2.5rem)] flex-col justify-start px-1 py-3 text-center data-open:focus-visible:bg-primary/10 [&>span:first-child]:flex-none'
          : undefined,
        className,
      )}
    >
      {(state) => (
        <>
          <span className="flex min-w-0 flex-1 items-center gap-3">
            {leadingIcon != null && (
              <span
                aria-hidden="true"
                className={cn(
                  '-my-1 inline-grid shrink-0 place-items-center rounded-lg bg-primary/10 text-primary',
                  leadingIconSizes[size],
                )}
              >
                {leadingIcon}
              </span>
            )}
            <span className="min-w-0 wrap-anywhere">
              {typeof children === 'function' ? children(state) : children}
            </span>
          </span>
          {trailingIcon != null && (
            <span
              aria-hidden="true"
              className="inline-flex size-4 shrink-0 items-center justify-center text-muted-foreground transition-transform duration-200 group-data-open/accordion-trigger:rotate-180 motion-reduce:transition-none [&>svg]:size-full"
            >
              {trailingIcon}
            </span>
          )}
        </>
      )}
    </SDKAccordionTrigger>
  );
}

function AccordionPanel({
  className,
  children,
  ...props
}: ComponentProps<typeof SDKAccordionPanel>) {
  const { orientation, size, variant } = useContext(AccordionContext);
  const horizontal = orientation === 'horizontal';
  return (
    <SDKAccordionPanel
      {...props}
      data-size={size}
      data-variant={variant}
      className={partClass(
        horizontal
          ? 'scroll-fade w-0 min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain transition-opacity duration-200 ease-out [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent] data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none'
          : 'h-[var(--accordion-panel-height,auto)] overflow-hidden transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none',
        className,
      )}
    >
      {(state) => (
        <>
          <Separator data-accordion-panel-separator="" className="hidden" />
          <div
            className={cn(
              surfaceRegionInset,
              surfaceBodyPadding,
              'pb-3 leading-relaxed text-muted-foreground',
              horizontal && 'py-3',
            )}
          >
            {typeof children === 'function' ? children(state) : children}
          </div>
        </>
      )}
    </SDKAccordionPanel>
  );
}

export {
  Accordion,
  type AccordionChangeOptions,
  type AccordionController,
  AccordionHeader,
  AccordionItem,
  type AccordionItemState,
  type AccordionOptions,
  type AccordionOrientation,
  AccordionPanel,
  type AccordionProps,
  type AccordionState,
  AccordionTrigger,
  type AccordionTriggerProps,
  type AccordionValueChangeReason,
  type AccordionVariant,
  createAccordionController,
};

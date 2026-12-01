'use client';

import type { PopoverOptions } from '@ui-sdk/core/popover';
import {
  createPopoverController,
  type PopoverContentState,
  type PopoverController,
  Popover as SDKPopover,
  PopoverArrow as SDKPopoverArrow,
  PopoverClose as SDKPopoverClose,
  PopoverContent as SDKPopoverContent,
  PopoverDescription as SDKPopoverDescription,
  PopoverShortcut as SDKPopoverShortcut,
  PopoverTitle as SDKPopoverTitle,
  PopoverTrigger as SDKPopoverTrigger,
} from '@ui-sdk/react/popover';
import { mergeProps } from '@ui-sdk/react/primitive';
import { cva } from 'class-variance-authority';
import { X } from 'lucide-react';
import { type ComponentProps, createContext, type ReactNode, useContext, useMemo } from 'react';
import { Button, type ButtonProps, buttonVariants } from '@/components/library/button';
import { Separator } from '@/components/library/separator';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  compactControlMinHeights,
  concentricRadius,
  controlTextSizes,
  partClass,
  type StandardControlSize,
  slidingHighlight as slidingHighlightClass,
  surfaceBodyPadding,
  surfaceFooterRadius,
  surfaceHeaderRadius,
  surfacePadding,
  surfacePaddings,
  surfaceRegionInset,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

type PopoverProps = PopoverOptions & {
  children?: ReactNode;
  size?: StandardControlSize;
};

const SharedPopoverContext = createContext(false);
const PopoverSizeContext = createContext<StandardControlSize>('md');

const popoverContentBase = cva(
  [
    'not-prose relative isolate flex min-h-0 max-w-[min(var(--available-width,100vw),calc(100vw-1.5rem))] max-h-(--available-height) flex-col rounded-lg border border-border bg-popover text-popover-foreground outline-none shadow-sm origin-(--transform-origin) [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]',
    surfacePadding,
    'data-[presentation=popover]:transition-[opacity,scale,filter] data-[presentation=popover]:duration-200 data-[presentation=popover]:ease-out data-[presentation=popover]:data-starting-style:opacity-0 data-[presentation=popover]:data-ending-style:opacity-0 motion-safe:data-[presentation=popover]:data-starting-style:scale-95 motion-safe:data-[presentation=popover]:data-starting-style:blur-[3px] motion-safe:data-[presentation=popover]:data-ending-style:scale-[0.98] motion-safe:data-[presentation=popover]:data-ending-style:blur-[3px] motion-reduce:data-[presentation=popover]:transition-none',
  ],
  {
    variants: {
      size: {
        xs: [`w-64 ${surfacePaddings.xs}`, controlTextSizes.xs],
        sm: [`w-72 ${surfacePaddings.sm}`, controlTextSizes.sm],
        md: ['w-80', controlTextSizes.md],
        lg: [`w-96 ${surfacePaddings.lg}`, controlTextSizes.lg],
      },
    },
  },
);

const popoverActionClasses = `group/popover-action relative flex w-full min-w-0 items-center justify-start gap-3 ${concentricRadius} px-3 text-start text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground group-data-sliding-highlight/popover-list:hover:bg-transparent group-data-sliding-highlight/popover-list:focus-visible:bg-transparent [@media(pointer:coarse)]:min-h-11 disabled:pointer-events-none disabled:opacity-45 data-disabled:pointer-events-none data-disabled:opacity-45 motion-reduce:transition-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`;

function Popover({ presentation = 'auto', size = 'md', controller, ...props }: PopoverProps) {
  return (
    <PopoverSizeContext value={size}>
      <SharedPopoverContext value={controller != null}>
        <SDKPopover {...props} controller={controller} presentation={presentation} />
      </SharedPopoverContext>
    </PopoverSizeContext>
  );
}

type PopoverTriggerProps = ComponentProps<typeof SDKPopoverTrigger> & {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
};

function PopoverTrigger({ variant = 'secondary', size, className, ...props }: PopoverTriggerProps) {
  const contextSize = useContext(PopoverSizeContext);
  const triggerSize = size ?? contextSize;
  return (
    <SDKPopoverTrigger
      {...props}
      data-size={triggerSize}
      data-variant={variant}
      className={partClass(buttonVariants({ variant, size: triggerSize }), className)}
    />
  );
}

type PopoverContentProps<Payload = unknown> = ComponentProps<typeof SDKPopoverContent<Payload>> & {
  arrow?: boolean;
  size?: StandardControlSize;
  mobileTitle?: ReactNode;
  mobileCloseLabel?: string;
};

function PopoverContent<Payload = unknown>({
  side = 'bottom',
  sideOffset = 12,
  align = 'center',
  collisionPadding = 12,
  arrow = false,
  size,
  mobileTitle,
  mobileCloseLabel = 'Close popover',
  className,
  children,
  ...props
}: PopoverContentProps<Payload>) {
  const shared = useContext(SharedPopoverContext);
  const contextSize = useContext(PopoverSizeContext);
  const contentSize = size ?? contextSize;
  return (
    <SDKPopoverContent
      {...props}
      side={side}
      sideOffset={sideOffset}
      align={align}
      collisionPadding={collisionPadding}
      data-size={contentSize}
      className={partClass(
        cn(
          popoverContentBase({ size: contentSize }),
          'data-[presentation=sheet]:w-full data-[presentation=sheet]:max-w-none data-[presentation=sheet]:max-h-[85dvh] data-[presentation=sheet]:overflow-y-auto data-[presentation=sheet]:overscroll-contain data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:border-x-0 data-[presentation=sheet]:border-b-0 data-[presentation=sheet]:pb-[max(var(--surface-padding,1rem),env(safe-area-inset-bottom))] [--sheet-backdrop:rgb(0_0_0/0.4)]',
          shared &&
            'motion-safe:data-[presentation=popover]:data-open:not-data-starting-style:transition-[left,top,opacity,scale,filter]',
        ),
        className,
      )}
    >
      {(state) => (
        <>
          {state.presentation === 'sheet' && mobileTitle != null && (
            <PopoverHeader>
              <PopoverTitle>{mobileTitle}</PopoverTitle>
              <PopoverClose aria-label={mobileCloseLabel} />
            </PopoverHeader>
          )}
          {arrow && state.presentation === 'popover' && <PopoverArrow />}
          {typeof children === 'function' ? children(state) : children}
        </>
      )}
    </SDKPopoverContent>
  );
}

type PopoverCloseProps = ComponentProps<typeof SDKPopoverClose> & {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
};

const closeIcon = <X aria-hidden="true" />;

function PopoverClose({
  children,
  variant = 'ghost',
  size = 'icon-xs',
  className,
  'aria-label': label = children == null ? 'Close popover' : undefined,
  ...props
}: PopoverCloseProps) {
  const isCornerClose = children == null && props.render === undefined;
  return (
    <SDKPopoverClose
      {...props}
      aria-label={label}
      data-size={size}
      data-variant={variant}
      className={partClass(
        cn(
          buttonVariants({ variant, size: size }),
          isCornerClose &&
            'absolute end-2.5 top-2.5 z-10 text-muted-foreground hover:text-foreground',
        ),
        className,
      )}
    >
      {children ?? closeIcon}
    </SDKPopoverClose>
  );
}

function PopoverArrow({ className, children, ...props }: ComponentProps<typeof SDKPopoverArrow>) {
  return (
    <SDKPopoverArrow
      aria-hidden="true"
      {...props}
      className={partClass(
        'group/popover-arrow pointer-events-none size-2.5 text-popover data-[side=top]:-bottom-2.5 data-[side=bottom]:-top-2.5 data-[side=left]:-right-2.5 data-[side=right]:-left-2.5 in-data-[presentation=sheet]:hidden',
        className,
      )}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 10"
          className="absolute top-1/2 left-1/2 h-full w-5 max-w-none -translate-x-1/2 -translate-y-1/2 overflow-visible group-data-[side=bottom]/popover-arrow:rotate-180 group-data-[side=left]/popover-arrow:-rotate-90 group-data-[side=right]/popover-arrow:rotate-90"
          focusable="false"
        >
          <path d="M0 -1H24V0C17 0 16 9 12 9S7 0 0 0Z" fill="currentColor" />
          <path
            d="M0 0C7 0 8 9 12 9S17 0 24 0"
            fill="none"
            className="stroke-border"
            strokeWidth="1"
          />
        </svg>
      )}
    </SDKPopoverArrow>
  );
}

function PopoverHeader({
  separator = false,
  className,
  children,
  ...props
}: ComponentProps<'div'> & { separator?: boolean }) {
  return (
    <div
      {...props}
      data-slot="popover-header"
      className={cn(
        'relative [&.sticky]:top-0',
        surfaceHeaderRadius,
        surfaceRegionInset,
        'flex shrink-0 flex-col gap-1 has-[>[data-slot=popover-close]]:pe-10',
        className,
      )}
    >
      {children}
      {separator ? <Separator className="absolute inset-x-0 bottom-0 w-auto" /> : null}
    </div>
  );
}

function PopoverTitle({ className, ...props }: ComponentProps<typeof SDKPopoverTitle>) {
  return (
    <SDKPopoverTitle
      {...props}
      data-slot="popover-title"
      className={partClass('m-0 text-sm font-semibold leading-snug tracking-tight', className)}
    />
  );
}

function PopoverDescription({ className, ...props }: ComponentProps<typeof SDKPopoverDescription>) {
  return (
    <SDKPopoverDescription
      {...props}
      data-slot="popover-description"
      className={partClass('m-0 text-sm leading-relaxed text-muted-foreground', className)}
    />
  );
}

/** Extend the scroll viewport to the divider inset; keep content padding inside it. */
function PopoverBody({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="popover-body"
      className={cn(
        surfaceRegionInset,
        surfaceBodyPadding,
        'scroll-fade min-h-0 overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]',
        className,
      )}
    />
  );
}

function PopoverFooter({
  separator = true,
  className,
  children,
  ...props
}: ComponentProps<'div'> & { separator?: boolean }) {
  return (
    <div
      {...props}
      data-slot="popover-footer"
      className={cn(
        'relative [&.sticky]:bottom-0',
        surfaceFooterRadius,
        surfaceRegionInset,
        'flex shrink-0 flex-wrap items-center gap-2',
        className,
      )}
    >
      {separator ? <Separator className="absolute inset-x-0 top-0 w-auto" /> : null}
      {children}
    </div>
  );
}

/** Decorative feedback only: actions keep ordinary button and Tab semantics. */
function PopoverList({
  slidingHighlight = true,
  className,
  children,
  ref,
  ...props
}: ComponentProps<'div'> & { slidingHighlight?: boolean }) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector:
      ':is([data-popover-action],[data-highlight-item]):not(:disabled):not([data-disabled]):not([aria-disabled=true])',
    disabled: !slidingHighlight,
  });
  const listRef = useMemo(() => {
    if (!slidingHighlight) return ref;
    return ref ? mergeProps({ ref: containerRef }, { ref }).ref : containerRef;
  }, [containerRef, ref, slidingHighlight]);

  return (
    <div
      {...props}
      ref={listRef}
      data-slot="popover-list"
      data-sliding-highlight={slidingHighlight ? '' : undefined}
      className={cn('group/popover-list relative isolate flex flex-col gap-1', className)}
    >
      {slidingHighlight && (
        <span aria-hidden="true" style={highlightStyle} className={slidingHighlightClass} />
      )}
      {children}
    </div>
  );
}

function PopoverAction({
  className,
  variant = 'ghost',
  type = 'button',
  ...props
}: ComponentProps<typeof Button>) {
  return (
    <Button
      {...props}
      type={type}
      variant={variant}
      data-popover-action=""
      className={cn(popoverActionClasses, className)}
    />
  );
}

function PopoverShortcut({ className, ...props }: ComponentProps<typeof SDKPopoverShortcut>) {
  return (
    <SDKPopoverShortcut
      {...props}
      data-slot="popover-shortcut"
      className={partClass(
        compactControlMinHeights.sm,
        'ms-auto inline-flex min-w-6 items-center justify-center rounded-lg border border-border/60 bg-muted/60 px-1.5 font-sans text-xs text-muted-foreground',
        className,
      )}
    />
  );
}

export {
  createPopoverController,
  Popover,
  PopoverAction,
  PopoverArrow,
  PopoverBody,
  PopoverClose,
  PopoverContent,
  type PopoverContentState,
  type PopoverController,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverList,
  PopoverShortcut,
  PopoverTitle,
  PopoverTrigger,
};

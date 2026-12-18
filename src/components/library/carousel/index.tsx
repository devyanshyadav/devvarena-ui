'use client';

import {
  createCarouselController,
  Carousel as SDKCarousel,
  CarouselContent as SDKCarouselContent,
  CarouselIndicator as SDKCarouselIndicator,
  CarouselIndicatorGroup as SDKCarouselIndicatorGroup,
  CarouselItem as SDKCarouselItem,
  CarouselNext as SDKCarouselNext,
  CarouselPlayToggle as SDKCarouselPlayToggle,
  CarouselPrevious as SDKCarouselPrevious,
  CarouselViewport as SDKCarouselViewport,
} from '@ui-sdk/react/carousel';
import { mergeProps } from '@ui-sdk/react/primitive';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { type ComponentProps, useMemo } from 'react';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import { partClass, slidingHighlight } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

/** Coordinates native-scrolling slides, keyboard navigation, indicators, and optional autoplay. */
function Carousel({ className, ...props }: ComponentProps<typeof SDKCarousel>) {
  return (
    <SDKCarousel
      {...props}
      className={partClass('group/carousel relative w-full min-w-0', className)}
    />
  );
}

/** Scrollable clipping window for carousel slides. */
function CarouselViewport({ className, ...props }: ComponentProps<typeof SDKCarouselViewport>) {
  return (
    <SDKCarouselViewport
      {...props}
      className={partClass(
        'w-full overflow-hidden rounded-lg outline-none focus-visible:border-ring/30 focus-visible:ring-3 focus-visible:ring-ring/15 data-[dragging]:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        className,
      )}
    />
  );
}

/** Flex track holding `CarouselItem` slides horizontally or vertically, with automatic sliding highlight for interactive thumbnail strips. */
function CarouselContent({
  className,
  children,
  ref,
  ...props
}: ComponentProps<typeof SDKCarouselContent>) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: '[data-slot=carousel-item]:has(>button,>a)',
    activeAttribute: 'data-selected',
  });

  const contentRef = useMemo(
    () => (ref ? mergeProps({ ref: containerRef }, { ref }).ref : containerRef),
    [containerRef, ref],
  );

  return (
    <SDKCarouselContent
      {...props}
      ref={contentRef}
      className={partClass(
        'relative isolate flex gap-3 [--concentric-inset:0px] data-[orientation=vertical]:flex-col',
        className,
      )}
    >
      {(state) => (
        <>
          <span
            aria-hidden="true"
            style={highlightStyle}
            className={cn(slidingHighlight, 'ring-2 ring-primary/80')}
          />
          {typeof children === 'function' ? children(state) : children}
        </>
      )}
    </SDKCarouselContent>
  );
}

/** Individual slide wrapper inside `CarouselContent`. */
function CarouselItem({ className, ...props }: ComponentProps<typeof SDKCarouselItem>) {
  return (
    <SDKCarouselItem
      {...props}
      className={partClass(
        'flex min-w-0 shrink-0 grow-0 basis-full flex-col overflow-hidden rounded-lg transition-transform duration-200 ease-out motion-reduce:transition-none motion-safe:[&:has(>button,>a)]:active:scale-[0.97]',
        className,
      )}
    />
  );
}

type CarouselButtonProps = {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
};

/** Pages to the previous slide group. */
function CarouselPrevious({
  variant = 'secondary',
  size = 'icon-sm',
  children,
  className,
  'aria-label': label,
  ...props
}: ComponentProps<typeof SDKCarouselPrevious> & CarouselButtonProps) {
  const iconOnly = children == null && props.render == null;
  return (
    <SDKCarouselPrevious
      {...props}
      aria-label={label ?? (iconOnly ? 'Previous slide' : undefined)}
      data-variant={variant}
      data-size={size}
      className={partClass(buttonVariants({ variant, size }), className)}
    >
      {children ?? (
        <ChevronLeft
          aria-hidden="true"
          className="rtl:rotate-180 group-data-[orientation=vertical]/carousel:rotate-90"
        />
      )}
    </SDKCarouselPrevious>
  );
}

/** Pages to the next slide group. */
function CarouselNext({
  variant = 'secondary',
  size = 'icon-sm',
  children,
  className,
  'aria-label': label,
  ...props
}: ComponentProps<typeof SDKCarouselNext> & CarouselButtonProps) {
  const iconOnly = children == null && props.render == null;
  return (
    <SDKCarouselNext
      {...props}
      aria-label={label ?? (iconOnly ? 'Next slide' : undefined)}
      data-variant={variant}
      data-size={size}
      className={partClass(buttonVariants({ variant, size }), className)}
    >
      {children ?? (
        <ChevronRight
          aria-hidden="true"
          className="rtl:rotate-180 group-data-[orientation=vertical]/carousel:rotate-90"
        />
      )}
    </SDKCarouselNext>
  );
}

/** Toggles automatic slide rotation when `interval` is configured. */
function CarouselPlayToggle({
  variant = 'secondary',
  size = 'icon-sm',
  children,
  className,
  'aria-label': label,
  ...props
}: ComponentProps<typeof SDKCarouselPlayToggle> & CarouselButtonProps) {
  const iconOnly = children == null && props.render == null;
  return (
    <SDKCarouselPlayToggle
      {...props}
      aria-label={label}
      data-variant={variant}
      data-size={size}
      className={partClass(buttonVariants({ variant, size }), className)}
    >
      {children ??
        (({ playing }) => (
          <>
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            {iconOnly && !label && (
              <span className="sr-only">{playing ? 'Pause autoplay' : 'Start autoplay'}</span>
            )}
          </>
        ))}
    </SDKCarouselPlayToggle>
  );
}

/** Accessible tablist container for page indicator dots. */
function CarouselIndicatorGroup({
  className,
  ...props
}: ComponentProps<typeof SDKCarouselIndicatorGroup>) {
  return (
    <SDKCarouselIndicatorGroup
      {...props}
      className={partClass(
        'mx-auto flex w-fit flex-wrap items-center justify-center gap-1.5 rounded-full p-1 data-[orientation=vertical]:flex-col',
        className,
      )}
    />
  );
}

/** Individual page indicator dot that expands with a snappy bubble spring when active. */
function CarouselIndicator({ className, ...props }: ComponentProps<typeof SDKCarouselIndicator>) {
  return (
    <SDKCarouselIndicator
      {...props}
      className={partClass(
        'relative h-2 w-2 cursor-pointer rounded-full bg-muted-foreground/30 outline-none transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:bg-muted-foreground/50 focus-visible:ring-3 focus-visible:ring-ring/25 data-selected:w-7 data-selected:bg-primary data-selected:shadow-[0_0_0_2px_color-mix(in_oklab,var(--primary)_22%,transparent)] aria-[selected=true]:w-7 aria-[selected=true]:bg-primary aria-[selected=true]:shadow-[0_0_0_2px_color-mix(in_oklab,var(--primary)_22%,transparent)] group-data-[orientation=vertical]/carousel:data-selected:h-7 group-data-[orientation=vertical]/carousel:data-selected:w-2 group-data-[orientation=vertical]/carousel:aria-[selected=true]:h-7 group-data-[orientation=vertical]/carousel:aria-[selected=true]:w-2 motion-safe:active:scale-90 motion-reduce:transition-none [@media(pointer:coarse)]:after:absolute [@media(pointer:coarse)]:after:inset-1/2 [@media(pointer:coarse)]:after:min-h-11 [@media(pointer:coarse)]:after:min-w-11 [@media(pointer:coarse)]:after:-translate-1/2',
        className,
      )}
    />
  );
}

export type {
  CarouselAlign,
  CarouselApi,
  CarouselContentState,
  CarouselController,
  CarouselControlProps,
  CarouselIndicatorGroupState,
  CarouselIndicatorProps,
  CarouselIndicatorState,
  CarouselItemState,
  CarouselNextState,
  CarouselOptions,
  CarouselOrientation,
  CarouselPageChangeReason,
  CarouselPageOptions,
  CarouselPlayingChangeReason,
  CarouselPlayingOptions,
  CarouselPlayToggleState,
  CarouselPreviousState,
  CarouselPrimitive,
  CarouselSlidesPerPage,
  CarouselState,
  CarouselStepState,
  CarouselViewportState,
} from '@ui-sdk/react/carousel';
export {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPlayToggle,
  CarouselPrevious,
  CarouselViewport,
  createCarouselController,
};

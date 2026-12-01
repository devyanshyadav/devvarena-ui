'use client';

import {
  Timeline as SDKTimeline,
  TimelineConnector as SDKTimelineConnector,
  TimelineDescription as SDKTimelineDescription,
  TimelineItem as SDKTimelineItem,
  TimelineMarker as SDKTimelineMarker,
  TimelineTime as SDKTimelineTime,
  TimelineTitle as SDKTimelineTitle,
} from '@ui-sdk/react/timeline';
import { cva } from 'class-variance-authority';
import { ChevronDown } from 'lucide-react';
import type { ComponentProps } from 'react';
import { Button } from '@/components/library/button';
import { Separator } from '@/components/library/separator';
import {
  focusRing,
  partClass,
  type StandardControlSize,
  surfaceBodyPadding,
  surfaceFooterRadius,
  surfaceHeaderRadius,
  surfacePadding,
  surfacePaddings,
  surfaceRegionInset,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const timelineSurfaceSizes = cva(
  'flex min-w-0 w-full flex-col gap-2 rounded-lg border border-border bg-card text-card-foreground shadow-sm [--timeline-marker:2rem] [--timeline-gap:0.75rem] [--timeline-row-gap:1.5rem] [--timeline-icon:1rem] [--timeline-text:0.875rem] [--timeline-card-padding:0.75rem] md:[--timeline-card-padding:1rem]',
  {
    variants: {
      size: {
        xs: `${surfacePaddings.xs}`,
        sm: `${surfacePaddings.sm}`,
        md: '',
        lg: `${surfacePaddings.lg}`,
      } satisfies Record<StandardControlSize, string>,
    },
    defaultVariants: { size: 'md' },
  },
);

type TimelineSurfaceProps = ComponentProps<'section'> & {
  size?: StandardControlSize;
};

/** A display surface; event data, grouping, fetching and actions stay consumer-owned. */
function TimelineSurface({ className, size = 'md', ...props }: TimelineSurfaceProps) {
  return (
    <section
      {...props}
      data-slot="timeline-surface"
      data-size={size}
      className={cn(surfacePadding, timelineSurfaceSizes({ size }), className)}
    />
  );
}

function TimelineHeader({
  separator = false,
  className,
  children,
  ...props
}: ComponentProps<'header'> & { separator?: boolean }) {
  return (
    <header
      {...props}
      data-slot="timeline-surface-header"
      className={cn(
        'relative flex min-w-0 flex-wrap items-start justify-between gap-3',
        surfaceHeaderRadius,
        surfaceRegionInset,
        className,
      )}
    >
      {separator ? <Separator className="absolute inset-x-0 bottom-0 w-auto" /> : null}
      {children}
    </header>
  );
}

function TimelineSurfaceTitle({ className, ...props }: ComponentProps<'h2'>) {
  return (
    <h2
      {...props}
      data-slot="timeline-surface-title"
      className={cn('flex items-center gap-2 text-xl font-semibold tracking-tight', className)}
    />
  );
}

function TimelineSurfaceDescription({ className, ...props }: ComponentProps<'p'>) {
  return (
    <p
      {...props}
      data-slot="timeline-surface-description"
      className={cn('mt-1 text-sm leading-relaxed text-muted-foreground', className)}
    />
  );
}

type TimelineProps = ComponentProps<typeof SDKTimeline> & {
  connectorStyle?: 'solid' | 'dashed';
};

function Timeline({ className, connectorStyle = 'solid', ...props }: TimelineProps) {
  return (
    <SDKTimeline
      {...props}
      data-connector={connectorStyle}
      className={partClass(
        cn(
          'm-0 min-w-0 p-0 data-[orientation=horizontal]:flex data-[orientation=horizontal]:overflow-x-auto data-[orientation=horizontal]:overscroll-x-contain data-[orientation=horizontal]:scroll-fade-x',
          connectorStyle === 'dashed'
            ? '[--timeline-connector-style:dashed]'
            : '[--timeline-connector-style:solid]',
        ),
        className,
      )}
    />
  );
}

type TimelineItemProps = ComponentProps<typeof SDKTimelineItem> & {
  variant?: 'inline' | 'card';
};

function TimelineItem({ className, variant = 'inline', ...props }: TimelineItemProps) {
  return (
    <SDKTimelineItem
      {...props}
      data-variant={variant}
      className={partClass(
        'group/timeline-item relative grid [&>:is([data-slot=timeline-title],[data-slot=timeline-time],[data-slot=timeline-description])]:col-start-2 data-[orientation=horizontal]:[&>:is([data-slot=timeline-title],[data-slot=timeline-time],[data-slot=timeline-description])]:col-start-1 min-w-0 grid-cols-[var(--timeline-marker,2rem)_minmax(0,1fr)] items-start gap-x-[var(--timeline-gap,0.75rem)] rounded-lg pb-[var(--timeline-row-gap,1.5rem)] outline-none last:pb-0 data-[orientation=horizontal]:min-w-36 data-[orientation=horizontal]:has-[>[data-slot=timeline-branch]]:min-w-60 data-[orientation=horizontal]:flex-[1_0_auto] data-[orientation=horizontal]:grid-cols-[minmax(0,1fr)] data-[orientation=horizontal]:grid-rows-[var(--timeline-marker,2rem)_auto] data-[orientation=horizontal]:gap-y-2 data-[orientation=horizontal]:pb-0 data-[orientation=horizontal]:pe-3',
        className,
      )}
    />
  );
}

function TimelineConnector({ className, ...props }: ComponentProps<typeof SDKTimelineConnector>) {
  return (
    <SDKTimelineConnector
      {...props}
      className={partClass(
        'pointer-events-none absolute start-[calc(var(--timeline-marker,2rem)/2)] top-[calc(var(--timeline-marker,2rem)+0.25rem)] bottom-1 w-1 -translate-x-[0.5px] rtl:translate-x-[0.5px] border-s border-border [border-style:var(--timeline-connector-style,solid)] [:is(:last-child,[data-last])>&]:hidden [:is(:last-child,[data-last]):not([data-orientation=horizontal]):has(>[data-slot=timeline-branch])>&]:block [:is(:last-child,[data-last]):not([data-orientation=horizontal]):has(>[data-slot=timeline-branch])>&]:static [:is(:last-child,[data-last]):not([data-orientation=horizontal]):has(>[data-slot=timeline-branch])>&]:[grid-area:1/1] [:is(:last-child,[data-last]):not([data-orientation=horizontal]):has(>[data-slot=timeline-branch])>&]:[place-self:stretch_center] [:is(:last-child,[data-last]):not([data-orientation=horizontal]):has(>[data-slot=timeline-branch])>&]:translate-x-[1.5px] rtl:[:is(:last-child,[data-last]):not([data-orientation=horizontal]):has(>[data-slot=timeline-branch])>&]:translate-x-[-1.5px] [:is(:last-child,[data-last]):not([data-orientation=horizontal]):has(>[data-slot=timeline-branch])>&]:[margin-block:calc(var(--timeline-marker,2rem)+0.25rem)_-0.75rem] data-[orientation=horizontal]:start-[calc(var(--timeline-marker,2rem)+0.25rem)] data-[orientation=horizontal]:end-1 data-[orientation=horizontal]:top-[calc(var(--timeline-marker,2rem)/2)] data-[orientation=horizontal]:bottom-auto data-[orientation=horizontal]:h-1 data-[orientation=horizontal]:w-auto data-[orientation=horizontal]:translate-x-0 data-[orientation=horizontal]:border-s-0 data-[orientation=horizontal]:border-t data-[orientation=horizontal]:[border-top-style:var(--timeline-connector-style,solid)]',
        className,
      )}
    />
  );
}

const markerVariants = {
  soft: 'border-border bg-popover shadow-sm data-current:border-primary/30 data-current:bg-primary/10 data-upcoming:bg-muted/60',
  outline: 'border-border bg-transparent data-current:border-primary/40',
  plain: 'border-transparent bg-transparent',
} as const;

type TimelineMarkerProps = ComponentProps<typeof SDKTimelineMarker> & {
  variant?: keyof typeof markerVariants;
};

/** Decorative marker. Put meaningful status text in Content as well as an icon/color. */
function TimelineMarker({ className, variant = 'soft', children, ...props }: TimelineMarkerProps) {
  return (
    <SDKTimelineMarker
      {...props}
      data-variant={variant}
      className={partClass(
        cn(
          'relative z-10 col-start-1 row-start-1 inline-flex size-[var(--timeline-marker,2rem)] shrink-0 items-center justify-center rounded-lg border text-muted-foreground transition-colors duration-200 data-current:text-primary data-complete:text-foreground [&_svg]:size-[var(--timeline-icon,1rem)] motion-reduce:transition-none',
          markerVariants[variant],
        ),
        className,
      )}
    >
      {children ?? <span className="size-1.5 rounded-full bg-current" />}
    </SDKTimelineMarker>
  );
}

function TimelineContent({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="timeline-content"
      className={cn(
        'col-start-2 [[data-orientation=horizontal]>&]:col-start-1 [[data-orientation=horizontal]>&]:row-start-2 min-w-0 min-h-[var(--timeline-marker,2rem)] py-1 [overflow-wrap:anywhere] text-[length:var(--timeline-text,0.875rem)] leading-relaxed [[data-variant=card]>&]:rounded-lg [[data-variant=card]>&]:border [[data-variant=card]>&]:border-border [[data-variant=card]>&]:bg-popover [[data-variant=card]>&]:p-[var(--timeline-card-padding,1rem)] [[data-variant=card]>&]:shadow-sm transition-[border-color,box-shadow] duration-200 [[data-variant=card]>&]:has-[a[href],button:not(:disabled),summary]:hover:border-foreground/20 [[data-variant=card]>&]:has-[a[href],button:not(:disabled),summary]:hover:shadow-md [[data-variant=card]>&]:has-[:focus-visible]:border-ring/30 [[data-variant=card]>&]:has-[:focus-visible]:ring-3 [[data-variant=card]>&]:has-[:focus-visible]:ring-ring/15 motion-reduce:transition-none',
        className,
      )}
    />
  );
}

function TimelineTitle({
  className,
  render = (props) => <h3 {...props}>{props.children}</h3>,
  ...props
}: ComponentProps<typeof SDKTimelineTitle>) {
  return (
    <SDKTimelineTitle
      {...props}
      render={render}
      className={partClass(
        'text-[length:var(--timeline-text,0.875rem)] font-medium leading-relaxed',
        className,
      )}
    />
  );
}

function TimelineTime({ className, ...props }: ComponentProps<typeof SDKTimelineTime>) {
  return (
    <SDKTimelineTime
      {...props}
      className={partClass('text-xs leading-relaxed tabular-nums text-muted-foreground', className)}
    />
  );
}

function TimelineDescription({
  className,
  ...props
}: ComponentProps<typeof SDKTimelineDescription>) {
  return (
    <SDKTimelineDescription
      {...props}
      className={partClass('text-sm leading-relaxed text-muted-foreground', className)}
    />
  );
}

function TimelineBody({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="timeline-surface-body"
      className={cn(surfaceRegionInset, surfaceBodyPadding, 'min-w-0', className)}
    />
  );
}

function TimelineFooter({
  separator = true,
  className,
  children,
  ...props
}: ComponentProps<'footer'> & { separator?: boolean }) {
  return (
    <footer
      {...props}
      data-slot="timeline-surface-footer"
      className={cn(
        'relative flex flex-wrap items-center justify-between gap-3 text-xs leading-relaxed text-muted-foreground',
        surfaceFooterRadius,
        surfaceRegionInset,
        className,
      )}
    >
      {separator ? <Separator className="absolute inset-x-0 top-0 w-auto" /> : null}
      {children}
    </footer>
  );
}

/** Related events belong inside the parent Item, after its Content. */
function TimelineBranch({ className, ...props }: ComponentProps<'details'>) {
  return (
    <details
      {...props}
      data-slot="timeline-branch"
      className={cn(
        'group/timeline-branch relative col-start-2 min-w-0 mt-3 [[data-orientation=horizontal]>&]:col-start-1 [[data-orientation=horizontal]>&]:before:hidden before:pointer-events-none before:absolute before:start-[calc(-0.5px-var(--timeline-marker,2rem)/2-var(--timeline-gap,0.75rem))] before:top-0 before:h-[1.375rem] before:w-[calc(var(--timeline-marker,2rem)/2+var(--timeline-gap,0.75rem)+0.5px)] before:rounded-es-lg before:border-s before:border-b before:border-border before:[border-style:var(--timeline-connector-style,solid)] [interpolate-size:allow-keywords] [&::details-content]:h-0 [&::details-content]:overflow-hidden [&::details-content]:opacity-0 [&::details-content]:blur-[3px] [&::details-content]:transition-[height,opacity,filter,content-visibility] [&::details-content]:transition-discrete [&::details-content]:duration-200 open:[&::details-content]:h-auto open:[&::details-content]:opacity-100 open:[&::details-content]:blur-none motion-reduce:[&::details-content]:transition-none',
        className,
      )}
    />
  );
}

function TimelineBranchTrigger({ className, children, ...props }: ComponentProps<'summary'>) {
  return (
    <summary
      {...props}
      data-slot="timeline-branch-trigger"
      className={cn(
        'flex min-h-9 cursor-pointer list-none items-start gap-2 py-2.5 rounded-lg text-[length:var(--timeline-text,0.875rem)] font-medium text-primary hover:text-primary/80 [&::-webkit-details-marker]:hidden',
        focusRing,
        className,
      )}
    >
      <Button
        size="icon-xs"
        variant="outline"
        aria-label={typeof children === 'string' ? children : 'Toggle branch'}
        onClick={(e) => {
          e.preventDefault();
          const details = e.currentTarget.closest('details');
          if (details) details.open = !details.open;
        }}
        className="shrink-0"
      >
        <ChevronDown className="transition-transform duration-200 group-open/timeline-branch:rotate-180 motion-reduce:transition-none" />
      </Button>
      <span className="min-w-0 [overflow-wrap:anywhere] leading-6">{children}</span>
    </summary>
  );
}

export type { TimelineOptions } from '@ui-sdk/core/timeline';
export type {
  TimelineController,
  TimelineOrientation,
  TimelineStatus,
} from '@ui-sdk/react/timeline';
export { createTimelineController } from '@ui-sdk/react/timeline';

export {
  Timeline,
  TimelineBody,
  TimelineBranch,
  TimelineBranchTrigger,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineFooter,
  TimelineHeader,
  TimelineItem,
  TimelineMarker,
  TimelineSurface,
  TimelineSurfaceDescription,
  TimelineSurfaceTitle,
  TimelineTime,
  TimelineTitle,
};

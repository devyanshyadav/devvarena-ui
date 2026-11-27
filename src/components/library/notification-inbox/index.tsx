'use client';

import {
  createRovingFocus,
  createSwipeActions,
  css,
  definePrimitive,
  live,
  type SwipeDraft,
  type SwipeOpen,
  type SwipeSide,
  selects,
} from '@ui-sdk/core';
import { createParts, type PartProps, usePart } from '@ui-sdk/react/primitive';
import { ScrollArea, ScrollAreaViewport } from '@ui-sdk/react/scroll-area';
import { cva } from 'class-variance-authority';
import { ChevronLeft } from 'lucide-react';
import { type ComponentProps, createContext, type ReactNode, useContext, useId } from 'react';
import { buttonVariants } from '@/components/library/button';
import { Separator } from '@/components/library/separator';
import {
  Tabs,
  TabsList,
  type TabsListProps,
  TabsPanel,
  type TabsProps,
  TabsTab,
  TabsViewport,
} from '@/components/library/tabs';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  concentricRadius,
  controlHeights,
  controlTextSizes,
  partClass,
  type StandardControlSize,
  slidingHighlight as slidingHighlightClass,
  surfaceFooterRadius,
  surfaceHeaderRadius,
  surfacePadding,
  surfaceRegionInset,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const LIST_HIGHLIGHT_SELECTOR =
  '[data-slot="notification-inbox-item"]:not([inert]):not(:has([data-slot="notification-inbox-swipe-row"][data-open]))';
const RAIL_HIGHLIGHT_SELECTOR = 'button:not(:disabled)';
const INTERACTIVE_SELECTOR = 'button,a,input,select,textarea,[role="button"]';

const inboxItemVariants = cva(`relative grid min-w-0 grid-rows-[1fr] gap-3 ${concentricRadius}`, {
  variants: {
    size: {
      xs: controlTextSizes.xs,
      sm: controlTextSizes.sm,
      md: controlTextSizes.md,
      lg: controlTextSizes.lg,
    },
  },
  defaultVariants: { size: 'md' },
});

const inboxSurfaceSizes = cva(null, {
  variants: {
    size: {
      xs: 'max-w-xs [--surface-padding:1.3rem]',
      sm: 'max-w-sm [--surface-padding:1.35rem]',
      md: 'max-w-md',
      lg: 'max-w-lg [--surface-padding:1.75rem]',
    } satisfies Record<StandardControlSize, string>,
  },
});

const InboxSizeContext = createContext<StandardControlSize>('md');

const CARET_ICON = (
  <ChevronLeft
    aria-hidden="true"
    className="transition-transform duration-200 group-data-open/swipe-toggle:rotate-180 motion-reduce:transition-none rtl:rotate-180 rtl:group-data-open/swipe-toggle:rotate-0"
  />
);

type SwipeState = {
  open: SwipeOpen | null;
  swiping: SwipeDraft | null;
  focused: string | null;
};

const swipePrimitive = definePrimitive({
  name: 'notification-inbox-swipe',
  state: (): SwipeState => ({ open: null, swiping: null, focused: null }),
  live: ['swiping'],
  api(context) {
    const roving = createRovingFocus<SwipeState, { value: string }>(context, {
      slot: 'row',
      key: 'focused',
    });
    const swipe = createSwipeActions<SwipeState>(context, {
      key: 'open',
      draft: 'swiping',
    });
    return {
      roving,
      swipe,
      openRow: (row: string, side: SwipeSide = 'end') => swipe.show(row, side),
      closeRow: () => swipe.close(),
    };
  },
  agent: {
    actions: ['closeRow'],
  },
  slots: (slot) => ({
    row: slot<{ value: string }>({
      props: { value: 'string' },
      selects: selects({ focused: ({ key }) => [key, null] }),
      state: (state, { key }) => ({ open: state.open?.key === key }),
      attrs: (state, part) => ({
        tabindex: part.api.roving.tabIndex(state, part),
      }),
      on: {
        pointerdown: (event, { el, api, key }) => {
          if (el && !(event.target as Element).closest(INTERACTIVE_SELECTOR)) {
            api.swipe.pointerdown(event, key, el);
          }
        },
        keydown: (event, { el, api, key }) =>
          api.swipe.keydown(event, key) ||
          (event.target === el && el ? api.roving.keydown(event, el) : false),
      },
      bind: (el, part) => {
        const offRoving = part.api.roving.bind(el, part);
        const offSwipe = part.api.swipe.bindRow(el, part.key);
        return () => {
          offRoving();
          offSwipe();
        };
      },
    }),
    content: slot<{ value: string }>({
      props: { value: 'string' },
      attrs: () => ({
        style: css({ transform: 'translateX(var(--swipe-x, 0px))' }),
      }),
      live: live((state, { api, key }) => api.swipe.contentAttrs(state, key)),
    }),
    actions: slot<{ id: string; row: string; side: SwipeSide }>({
      props: { row: 'string', side: 'string' },
      attrs: (state, { api, props }) => api.swipe.actionsAttrs(state, props.row, props.side),
      bind: (el, { api, props }) => api.swipe.bindActions(el, props.row, props.side),
    }),
    toggle: slot<{ value: string; actionsLabel?: string }>({
      props: { value: 'string', actionsLabel: 'string' },
      attrs: (state, { key, props }) => ({
        'aria-expanded': String(state.open?.key === key),
        'data-open': state.open?.key === key ? '' : undefined,
        'aria-label': `${state.open?.key === key ? 'Hide' : 'Show'} ${(props.actionsLabel ?? 'Notification actions').toLowerCase()}`,
      }),
      on: {
        click: (_event, { api, key }) => {
          if (api.swipe.open()?.key === key) api.swipe.close();
          else api.swipe.show(key, 'end');
        },
      },
    }),
  }),
});

const SwipeParts = createParts(swipePrimitive, {
  row: 'div',
  content: 'div',
  toggle: 'button',
});

function SwipeActions({
  row,
  side,
  ...props
}: { row: string; side: SwipeSide } & PartProps<'div'>) {
  return usePart(swipePrimitive, 'actions', { id: `${row}-${side}`, row, side }, props, 'div');
}
const SwipeListScope = createContext(false);

type NotificationInboxProps = ComponentProps<'section'> & { size?: StandardControlSize };

function NotificationInbox({ size = 'md', className, ...props }: NotificationInboxProps) {
  return (
    <InboxSizeContext value={size}>
      <section
        {...props}
        data-slot="notification-inbox"
        data-size={size}
        className={cn(
          'relative isolate w-full min-w-0 rounded-lg border border-border bg-popover text-card-foreground shadow-sm',
          surfacePadding,
          inboxSurfaceSizes({ size }),
          className,
        )}
      />
    </InboxSizeContext>
  );
}

function NotificationInboxHeader({
  separator = false,
  className,
  children,
  ...props
}: ComponentProps<'div'> & { separator?: boolean }) {
  const size = useContext(InboxSizeContext);
  return (
    <div
      {...props}
      data-slot="notification-inbox-header"
      data-size={size}
      className={cn(
        surfaceHeaderRadius,
        surfaceRegionInset,
        'relative [&.sticky]:top-1 flex flex-wrap items-center justify-between gap-2 bg-muted pb-2',
        className,
      )}
    >
      {separator ? <Separator className="absolute inset-x-0 bottom-0 w-auto" /> : null}
      {children}
    </div>
  );
}

function NotificationInboxTitle({ className, ...props }: ComponentProps<'h2'>) {
  const size = useContext(InboxSizeContext);
  return (
    <h2
      {...props}
      data-slot="notification-inbox-title"
      data-size={size}
      className={cn('m-0 text-lg font-semibold tracking-tight', className)}
    />
  );
}

function NotificationInboxItem({
  unread = false,
  unreadLabel = 'Unread notification',
  swipeActions,
  actionsLabel,
  className,
  children,
  ...props
}: ComponentProps<'li'> & {
  unread?: boolean;
  unreadLabel?: string;
  swipeActions?: ReactNode;
  actionsLabel?: string;
}) {
  const hasSwipe = Boolean(swipeActions);
  const size = useContext(InboxSizeContext);
  return (
    <li
      {...props}
      data-slot="notification-inbox-item"
      data-size={size}
      aria-description={unread ? unreadLabel : undefined}
      data-unread={unread || undefined}
      data-highlight-item=""
      className={cn(
        inboxItemVariants({ size }),
        'duration-250 ease-in data-exiting:grid-rows-[0fr] data-exiting:transition-[grid-template-rows] motion-reduce:transition-none',
        className,
      )}
    >
      <div className="min-h-0 data-exiting:overflow-hidden">
        {hasSwipe ? (
          <NotificationInboxSwipe actions={swipeActions} actionsLabel={actionsLabel}>
            {children}
          </NotificationInboxSwipe>
        ) : (
          <div className="flex min-w-0 items-start gap-3 p-4">{children}</div>
        )}
      </div>
    </li>
  );
}

function NotificationInboxAvatar({ className, ...props }: ComponentProps<'span'>) {
  const size = useContext(InboxSizeContext);
  return (
    <span
      {...props}
      data-slot="notification-inbox-avatar"
      data-size={size}
      className={cn(
        'flex aspect-square shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted font-semibold text-muted-foreground [&>img]:size-full [&>img]:object-cover',
        controlHeights[size],
        controlTextSizes[size],
        className,
      )}
    />
  );
}

function NotificationInboxContent({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="notification-inbox-item-content"
      className={cn('min-w-0 flex-1 space-y-1', className)}
    />
  );
}

function NotificationInboxMetadata({ className, ...props }: ComponentProps<'p'>) {
  return (
    <p
      {...props}
      data-slot="notification-inbox-metadata"
      className={cn('m-0 text-xs leading-relaxed text-muted-foreground', className)}
    />
  );
}

function NotificationInboxActions({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="notification-inbox-actions"
      className={cn('flex flex-wrap gap-2 pt-2', className)}
    />
  );
}

function NotificationInboxEmpty({ className, ...props }: ComponentProps<'div'>) {
  const size = useContext(InboxSizeContext);
  return (
    <div
      {...props}
      data-slot="notification-inbox-empty"
      data-size={size}
      className={cn(
        'px-5 py-12 text-center leading-relaxed text-muted-foreground',
        controlTextSizes[size],
        className,
      )}
    />
  );
}

function NotificationInboxFooter({
  separator = true,
  className,
  children,
  ...props
}: ComponentProps<'div'> & { separator?: boolean }) {
  const size = useContext(InboxSizeContext);
  return (
    <div
      {...props}
      data-slot="notification-inbox-footer"
      data-size={size}
      className={cn(
        surfaceFooterRadius,
        surfaceRegionInset,
        'relative [&.sticky]:bottom-1 flex flex-wrap items-center justify-between gap-2 text-muted-foreground',
        controlTextSizes[size],
        className,
      )}
    >
      {separator ? <Separator className="absolute inset-x-0 top-0 w-auto" /> : null}
      {children}
    </div>
  );
}

function NotificationInboxTabs<Value extends string>({ className, ...props }: TabsProps<Value>) {
  return <Tabs {...props} className={partClass('block', className)} />;
}

function NotificationInboxViewport({ className, ...props }: ComponentProps<typeof TabsViewport>) {
  const size = useContext(InboxSizeContext);
  return <TabsViewport {...props} data-size={size} className={cn('min-w-0', className)} />;
}

function NotificationInboxTabList({ className, ...props }: Omit<TabsListProps, 'variant'>) {
  const size = useContext(InboxSizeContext);
  return (
    <TabsList
      {...props}
      variant="connected"
      size={size}
      className={partClass(
        'w-full flex-1 rounded-none border-0 bg-transparent shadow-none',
        className,
      )}
    />
  );
}

function NotificationInboxTab(props: ComponentProps<typeof TabsTab>) {
  return <TabsTab {...props} />;
}

const NotificationInboxPanel = TabsPanel;

type NotificationInboxListProps = ComponentProps<'ul'> & {
  slidingHighlight?: boolean;
  /** Customize scrolling and attach pagination handlers without changing list semantics. */
  viewportProps?: Omit<ComponentProps<'div'>, 'children' | 'ref'>;
};

function NotificationInboxList({
  slidingHighlight = true,
  className,
  viewportProps,
  ...props
}: NotificationInboxListProps) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: LIST_HIGHLIGHT_SELECTOR,
    disabled: !slidingHighlight,
  });

  return (
    <ScrollArea className="relative min-w-0">
      <ScrollAreaViewport
        role="region"
        aria-label="Scrollable notifications"
        {...viewportProps}
        ref={containerRef}
        data-slot="notification-inbox-viewport"
        className={cn(
          'scroll-fade relative isolate max-h-[min(26rem,55dvh)] overflow-y-auto overscroll-contain outline-none [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]',
          viewportProps?.className,
        )}
      >
        {slidingHighlight && (
          <span
            aria-hidden="true"
            data-slot="notification-inbox-highlight"
            style={highlightStyle}
            className={slidingHighlightClass}
          />
        )}
        <SwipeListScope value={true}>
          <SwipeParts.Root>
            <ul
              {...props}
              data-slot="notification-inbox-list"
              className={cn('m-0 list-none space-y-1 p-0 py-1', className)}
            />
          </SwipeParts.Root>
        </SwipeListScope>
      </ScrollAreaViewport>
    </ScrollArea>
  );
}

type NotificationInboxSwipeProps = ComponentProps<'div'> & {
  actions: ReactNode;
  actionsLabel?: string;
};

function NotificationInboxSwipeRow({
  actions,
  actionsLabel = 'Notification actions',
  children,
  className,
  ...props
}: NotificationInboxSwipeProps) {
  const id = useId();
  const { containerRef: railRef, highlightStyle } = useSlidingHighlight({
    itemSelector: RAIL_HIGHLIGHT_SELECTOR,
  });

  return (
    <SwipeParts.Row
      {...props}
      value={id}
      className={cn(
        `group/swipe relative isolate overflow-hidden ${concentricRadius} [touch-action:pan-y]`,
        className,
      )}
    >
      <SwipeActions
        ref={railRef}
        row={id}
        side="end"
        role="group"
        id={id}
        aria-label={actionsLabel}
        className="absolute inset-y-0 end-0 isolate m-0 flex w-40 min-w-0 items-center gap-1 border-0 bg-muted/70 p-1 opacity-0 transition-opacity duration-200 group-has-data-swipe/swipe:opacity-100 group-data-open/swipe:opacity-100 motion-reduce:transition-none"
      >
        <span aria-hidden="true" style={highlightStyle} className={slidingHighlightClass} />
        <Separator orientation="vertical" className="absolute inset-y-1 start-0" />
        {actions}
      </SwipeActions>

      <SwipeParts.Content
        value={id}
        className="relative flex min-w-0 items-start gap-3 bg-transparent p-4 transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1.2,0.36,1)] [touch-action:pan-y] data-swiping:bg-card data-swiping:transition-none data-swiping:select-none group-data-open/swipe:bg-card motion-reduce:transition-none"
      >
        {children}
        <SwipeParts.Toggle
          value={id}
          actionsLabel={actionsLabel}
          data-swipe-toggle=""
          className={cn(
            buttonVariants({ variant: 'ghost', size: 'icon-xs' }),
            'group/swipe-toggle absolute inset-y-0 end-2 my-auto',
          )}
          aria-controls={id}
        >
          {CARET_ICON}
        </SwipeParts.Toggle>
      </SwipeParts.Content>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 start-0 z-10 w-4 bg-[linear-gradient(to_right,var(--card),transparent)] opacity-0 transition-opacity duration-200 group-has-data-swiping/swipe:opacity-100 group-data-open/swipe:opacity-100 rtl:bg-[linear-gradient(to_left,var(--card),transparent)] motion-reduce:transition-none"
      />
    </SwipeParts.Row>
  );
}

/**
 * Wrap row content inside Item; powered by `@ui-sdk/core`'s `createSwipeActions`.
 * Keeps one row open at a time across the list with RTL, velocity, and keyboard support.
 */
function NotificationInboxSwipe(props: NotificationInboxSwipeProps) {
  const inList = useContext(SwipeListScope);
  if (inList) return <NotificationInboxSwipeRow {...props} />;
  return (
    <SwipeParts.Root>
      <NotificationInboxSwipeRow {...props} />
    </SwipeParts.Root>
  );
}

export {
  NotificationInbox,
  NotificationInboxActions,
  NotificationInboxAvatar,
  NotificationInboxContent,
  NotificationInboxEmpty,
  NotificationInboxFooter,
  NotificationInboxHeader,
  NotificationInboxItem,
  NotificationInboxList,
  NotificationInboxMetadata,
  NotificationInboxPanel,
  type NotificationInboxProps,
  NotificationInboxSwipe,
  NotificationInboxTab,
  NotificationInboxTabList,
  NotificationInboxTabs,
  NotificationInboxTitle,
  NotificationInboxViewport,
};

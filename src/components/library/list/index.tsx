'use client';

import {
  Listbox as SDKListbox,
  ListboxItem as SDKListboxItem,
  type ListboxProps as SDKListboxProps,
  ListboxSeparator as SDKListboxSeparator,
} from '@ui-sdk/react/listbox';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { Separator } from '@/components/library/separator';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  concentricRadius,
  partClass,
  type StandardControlSize,
  slidingHighlight as slidingHighlightClass,
  surfaceFooterRadius,
  surfaceHeaderRadius,
  surfacePadding,
  surfaceRegionInset,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const listVariants = cva('group/list relative isolate flex w-full min-w-0 flex-col', {
  variants: {
    variant: {
      card: cn(
        'gap-3.5 rounded-lg border border-border bg-card text-card-foreground shadow-sm',
        surfacePadding,
      ),
      inset:
        'gap-3 rounded-lg border border-border/70 bg-muted/35 p-1 md:p-1.5 md:[--concentric-inset:0.375rem] text-foreground [--surface-padding:1.3rem] md:[--surface-padding:1.35rem]',
      plain: 'gap-3 p-0 text-foreground [--surface-padding:1.3rem]',
    },
    size: {
      xs: 'max-w-xs [--surface-padding:1.3rem]',
      sm: 'max-w-sm [--surface-padding:1.35rem]',
      md: 'max-w-lg',
      lg: 'max-w-2xl [--surface-padding:1.75rem]',
    },
  },
  defaultVariants: {
    variant: 'card',
    size: 'md',
  },
});

type ListProps = ComponentProps<'section'> &
  Omit<VariantProps<typeof listVariants>, 'size'> & { size?: StandardControlSize };

/**
 * Compound list surface with aligned header/footer regions, shared `Separator`
 * row dividers, and zero-rerender sliding highlight via `useSlidingHighlight`.
 */
function List({ variant = 'card', size = 'md', className, ...props }: ListProps) {
  return (
    <section
      {...props}
      data-slot="list"
      data-variant={variant}
      data-size={size}
      className={cn(listVariants({ variant, size: variant === 'plain' ? null : size }), className)}
    />
  );
}

function ListHeader({
  separator = false,
  className,
  children,
  ...props
}: ComponentProps<'header'> & { separator?: boolean }) {
  return (
    <header
      {...props}
      data-slot="list-header"
      className={cn(
        'relative flex flex-col',
        surfaceHeaderRadius,
        '[&.sticky]:top-0',
        surfaceRegionInset,
        className,
      )}
    >
      {children}
      {separator ? <Separator className="absolute inset-x-0 bottom-0 w-auto" /> : null}
    </header>
  );
}

function ListTitle({
  as: Heading = 'h3',
  className,
  ...props
}: ComponentProps<'h3'> & { as?: 'h2' | 'h3' | 'h4' }) {
  return (
    <Heading
      {...props}
      data-slot="list-title"
      className={cn(
        'm-0 break-words text-xl font-semibold leading-[1.25] tracking-tight text-balance',
        className,
      )}
    />
  );
}

function ListDescription({ className, ...props }: ComponentProps<'p'>) {
  return (
    <p
      {...props}
      data-slot="list-description"
      className={cn('m-0 mt-1 text-sm leading-relaxed text-muted-foreground', className)}
    />
  );
}

type ListItemsProps = Omit<ComponentProps<'ul'>, 'ref'> & {
  /** Semantic list element (`ul` by default, or `ol` for ordered lists). */
  as?: 'ul' | 'ol';
  /** Divides consecutive `ListItem` rows with the shared `Separator`. Defaults to true. */
  divided?: boolean;
  /** Enables zero-rerender pointer and focus sliding highlight across items. Defaults to true. */
  slidingHighlight?: boolean;
};

function ListItems({
  as = 'ul',
  divided = true,
  slidingHighlight = true,
  className,
  children,
  ...props
}: ListItemsProps) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector:
      '[data-slot=list-item]:not([data-disabled]):not([aria-disabled=true]):not([inert]), [data-highlight-item]:not(:disabled):not([data-disabled]):not([aria-disabled=true]):not([inert])',
    disabled: !slidingHighlight,
  });

  const listClasses = cn(
    'group/list-items relative m-0 flex list-none flex-col gap-0.5 p-0',
    divided && '[&>[data-slot=list-item]+[data-slot=list-item]>[data-slot=separator]]:block',
    className,
  );

  return (
    <div
      ref={containerRef}
      data-slot="list-items-container"
      data-sliding-highlight={slidingHighlight || undefined}
      className={cn(surfaceRegionInset, 'relative isolate py-0')}
    >
      {slidingHighlight && (
        <span aria-hidden="true" style={highlightStyle} className={slidingHighlightClass} />
      )}
      {as === 'ol' ? (
        <ol
          {...props}
          data-slot="list-items"
          data-divided={divided || undefined}
          data-sliding-highlight={slidingHighlight || undefined}
          className={listClasses}
        >
          {children}
        </ol>
      ) : (
        <ul
          {...props}
          data-slot="list-items"
          data-divided={divided || undefined}
          data-sliding-highlight={slidingHighlight || undefined}
          className={listClasses}
        >
          {children}
        </ul>
      )}
    </div>
  );
}

type ListItemProps = ComponentProps<'li'> & {
  /** Makes the entire row unavailable, including any actions inside it. */
  disabled?: boolean;
};

function ListItem({ disabled = false, inert, className, children, ...props }: ListItemProps) {
  return (
    <li
      {...props}
      data-slot="list-item"
      data-disabled={disabled ? '' : undefined}
      inert={disabled || inert}
      className={cn(
        `group/list-item relative -mx-2.5 flex min-w-0 items-center gap-3 ${concentricRadius} px-2.5 py-2.5 transition-colors duration-150 motion-reduce:transition-none`,
        disabled && 'opacity-50',
        className,
      )}
    >
      <Separator className="pointer-events-none absolute inset-x-2.5 -top-px hidden w-auto" />
      {children}
    </li>
  );
}

type ListOptionsProps<
  Value = string,
  Multiple extends boolean | undefined = false,
> = SDKListboxProps<Value, Multiple> & {
  /** Enables zero-rerender pointer and keyboard sliding highlight across options. Defaults to true. */
  slidingHighlight?: boolean;
};

/** Interactive listbox rows with UI SDK Up/Down/Home/End keyboard navigation and selection. */
function ListOptions<Value = string, Multiple extends boolean | undefined = false>({
  slidingHighlight = true,
  className,
  children,
  ...props
}: ListOptionsProps<Value, Multiple>) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: '[data-slot=listbox-item]:not([data-disabled]):not([aria-disabled=true])',
    activeAttribute: 'data-highlighted',
    disabled: !slidingHighlight,
  });

  return (
    <div
      ref={containerRef}
      data-slot="list-items-container"
      data-sliding-highlight={slidingHighlight || undefined}
      className={cn(surfaceRegionInset, 'relative isolate py-0')}
    >
      {slidingHighlight && (
        <span aria-hidden="true" style={highlightStyle} className={slidingHighlightClass} />
      )}
      <SDKListbox<Value, Multiple>
        {...(props as SDKListboxProps<Value, Multiple>)}
        data-sliding-highlight={slidingHighlight || undefined}
        className={partClass(
          'group/list-options relative m-0 flex flex-col gap-0.5 p-0 outline-none',
          className,
        )}
      >
        {children}
      </SDKListbox>
    </div>
  );
}

function ListOption<Value = string>({
  className,
  ...props
}: ComponentProps<typeof SDKListboxItem<Value>>) {
  return (
    <SDKListboxItem<Value>
      {...props}
      className={partClass(
        `group/list-item relative -mx-2.5 flex min-w-0 cursor-pointer touch-manipulation items-center gap-3 ${concentricRadius} px-2.5 py-2.5 text-start outline-none select-none transition-colors duration-150 motion-reduce:transition-none group-not-data-sliding-highlight/list-options:data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50`,
        className,
      )}
    />
  );
}

function ListOptionSeparator({ className, ...props }: ComponentProps<typeof SDKListboxSeparator>) {
  return (
    <SDKListboxSeparator
      {...props}
      render={<Separator />}
      className={partClass('my-1', className)}
    />
  );
}

function ListItemMedia({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      aria-hidden="true"
      {...props}
      data-slot="list-item-media"
      className={cn(
        'flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-muted/50 text-muted-foreground [&>svg]:size-4 [&>img]:size-full [&>img]:rounded-[inherit] [&>img]:object-cover',
        className,
      )}
    />
  );
}

function ListItemContent({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="list-item-content"
      className={cn('flex min-w-0 flex-1 flex-col', className)}
    />
  );
}

function ListItemTitle({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="list-item-title"
      className={cn(
        'min-w-0 break-words text-sm font-medium leading-snug text-foreground',
        className,
      )}
    />
  );
}

function ListItemDescription({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="list-item-description"
      className={cn(
        'mt-0.5 min-w-0 break-words text-xs leading-relaxed text-muted-foreground',
        className,
      )}
    />
  );
}

function ListItemMeta({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="list-item-meta"
      className={cn('shrink-0 text-xs tabular-nums text-muted-foreground', className)}
    />
  );
}

function ListItemAction({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="list-item-action"
      className={cn('flex shrink-0 items-center gap-2', className)}
    />
  );
}

/** Semantically valid list divider wrapped in `li[aria-hidden]` around shared `Separator`. */
function ListSeparator({ className, ...props }: ComponentProps<'li'>) {
  return (
    <li
      aria-hidden="true"
      data-slot="list-separator"
      className={cn('my-1 list-none', className)}
      {...props}
    >
      <Separator />
    </li>
  );
}

function ListFooter({
  separator = true,
  className,
  children,
  ...props
}: ComponentProps<'footer'> & { separator?: boolean }) {
  return (
    <footer
      {...props}
      data-slot="list-footer"
      className={cn(
        'relative mt-0 flex items-center justify-between gap-3 text-xs text-muted-foreground',
        surfaceFooterRadius,
        '[&.sticky]:bottom-0',
        surfaceRegionInset,
        className,
      )}
    >
      {separator ? <Separator className="absolute inset-x-0 top-0 w-auto" /> : null}
      {children}
    </footer>
  );
}

function ListEmpty({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="list-empty"
      className={cn(
        surfaceRegionInset,
        'flex flex-col items-center justify-center py-8 text-center text-sm text-muted-foreground',
        className,
      )}
    />
  );
}

export type { ListItemProps, ListItemsProps, ListOptionsProps, ListProps };
export {
  List,
  ListDescription,
  ListEmpty,
  ListFooter,
  ListHeader,
  ListItem,
  ListItemAction,
  ListItemContent,
  ListItemDescription,
  ListItemMedia,
  ListItemMeta,
  ListItems,
  ListItemTitle,
  ListOption,
  ListOptionSeparator,
  ListOptions,
  ListSeparator,
  ListTitle,
};

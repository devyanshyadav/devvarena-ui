import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { controlTextSizes, type StandardControlSize } from '@/lib/surface-inset';
import { cn } from '@/lib/utils';

const emptyStateVariants = cva(
  'group/empty-state flex h-auto w-full min-w-0 flex-col items-center rounded-lg text-center text-foreground opacity-100 blur-none [interpolate-size:allow-keywords] transition-[display,opacity,filter] [transition-behavior:allow-discrete] duration-250 ease-out starting:opacity-0 motion-safe:starting:blur-[6px] [&[hidden]]:hidden [&[hidden]]:h-0 [&[hidden]]:overflow-hidden [&[hidden]]:gap-0 [&[hidden]]:p-0 [&[hidden]]:opacity-0 motion-safe:[&[hidden]]:blur-[6px] [&[hidden]]:transition-[display,height,padding,gap,opacity,filter] motion-reduce:transition-none motion-reduce:blur-none',
  {
    variants: {
      variant: {
        plain: '',
        card: 'border border-border bg-card text-card-foreground shadow-sm',
      },
      size: {
        xs: `${controlTextSizes.xs} gap-3 p-4 [&_[data-slot=empty-state-media][data-variant=illustration]]:w-24 [&_[data-slot=empty-state-title]]:text-sm`,
        sm: `${controlTextSizes.sm} gap-4 p-5 [&_[data-slot=empty-state-media][data-variant=illustration]]:w-32 [&_[data-slot=empty-state-title]]:text-base`,
        md: `${controlTextSizes.md} gap-6 p-6 md:p-8 [&_[data-slot=empty-state-media][data-variant=illustration]]:w-40 [&_[data-slot=empty-state-title]]:text-xl`,
        lg: `${controlTextSizes.lg} gap-7 p-8 md:p-10 [&_[data-slot=empty-state-media][data-variant=illustration]]:w-48 [&_[data-slot=empty-state-title]]:text-2xl`,
      } satisfies Record<StandardControlSize, string>,
    },
    defaultVariants: { variant: 'plain', size: 'md' },
  },
);

type EmptyStateProps = ComponentProps<'div'> &
  VariantProps<typeof emptyStateVariants> & {
    size?: StandardControlSize;
  };

/** A display-only composition; the consumer owns visibility and actions. */
function EmptyState({ variant = 'plain', size = 'md', className, ...props }: EmptyStateProps) {
  return (
    <div
      {...props}
      data-slot="empty-state"
      data-variant={variant}
      data-size={size}
      className={cn(emptyStateVariants({ variant, size }), className)}
    />
  );
}

function EmptyStateHeader({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="empty-state-header"
      className={cn('flex w-full min-w-0 max-w-sm flex-col items-center gap-1', className)}
    />
  );
}

function EmptyStateMedia({
  variant = 'illustration',
  className,
  ...props
}: ComponentProps<'div'> & { variant?: 'illustration' | 'icon' }) {
  return (
    <div
      aria-hidden="true"
      {...props}
      data-slot="empty-state-media"
      data-variant={variant}
      className={cn(
        'mb-3 flex shrink-0 items-center justify-center transition-transform duration-200 ease-out motion-safe:group-has-[:is(button,a):hover]/empty-state:-translate-y-1 motion-safe:group-has-[:is(button,a):focus-visible]/empty-state:-translate-y-1 motion-reduce:transition-none',
        variant === 'icon'
          ? 'size-12 rounded-lg border border-border bg-muted text-muted-foreground [&>svg]:size-5'
          : 'w-40 max-w-full [&>svg]:h-auto [&>svg]:w-full',
        className,
      )}
    />
  );
}

function EmptyStateTitle({ className, ...props }: ComponentProps<'h2'>) {
  return (
    <h2
      {...props}
      data-slot="empty-state-title"
      className={cn(
        'm-0 max-w-full text-balance text-xl font-semibold tracking-tight [overflow-wrap:anywhere]',
        className,
      )}
    />
  );
}

function EmptyStateDescription({ className, ...props }: ComponentProps<'p'>) {
  return (
    <p
      {...props}
      data-slot="empty-state-description"
      className={cn(
        'm-0 max-w-full text-pretty text-sm leading-relaxed text-muted-foreground [overflow-wrap:anywhere] [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4',
        className,
      )}
    />
  );
}

function EmptyStateContent({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="empty-state-content"
      className={cn('flex w-full min-w-0 max-w-sm flex-col items-center gap-2 text-sm', className)}
    />
  );
}

function EmptyStateActions({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="empty-state-actions"
      className={cn('flex max-w-full flex-wrap items-center justify-center gap-2', className)}
    />
  );
}

export type { EmptyStateProps };
export {
  EmptyState,
  EmptyStateActions,
  EmptyStateContent,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateMedia,
  EmptyStateTitle,
  emptyStateVariants,
};

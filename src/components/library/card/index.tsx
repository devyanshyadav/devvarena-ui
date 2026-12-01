import { cva } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { Separator } from '@/components/library/separator';
import {
  type StandardControlSize,
  surfaceBodyPadding,
  surfaceFooterRadius,
  surfaceHeaderRadius,
  surfacePadding,
  surfacePaddings,
  surfaceRegionInset,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const cardSizes = cva(null, {
  variants: {
    size: {
      xs: `max-w-xs ${surfacePaddings.xs}`,
      sm: `max-w-sm ${surfacePaddings.sm}`,
      md: 'max-w-sm',
      lg: `max-w-lg ${surfacePaddings.lg}`,
    },
  },
});

type CardProps = ComponentProps<'article'> & { size?: StandardControlSize };

/** Compound display surface with elevation and composable regions. */
function Card({ className, children, size = 'md', ...props }: CardProps) {
  return (
    <article
      {...props}
      data-slot="card"
      data-size={size}
      className={cn(
        'group/card relative isolate flex w-full min-w-0 flex-col',
        surfacePadding,
        cardSizes({ size }),
        'rounded-lg border border-border bg-card text-card-foreground shadow-sm transition-[box-shadow,border-color] duration-200 hover:shadow-md motion-reduce:transition-none',
        className,
      )}
    >
      {children}
    </article>
  );
}

/** Header row for media, text, and trailing controls. */
function CardHeader({
  separator = false,
  className,
  children,
  ...props
}: ComponentProps<'header'> & { separator?: boolean }) {
  return (
    <header
      {...props}
      data-slot="card-header"
      className={cn(
        surfaceHeaderRadius,
        '[&.sticky]:top-0',
        surfaceRegionInset,
        'flex items-start justify-between gap-3 relative',
        className,
      )}
    >
      {separator ? <Separator className="absolute inset-x-0 bottom-0 w-auto" /> : null}
      {children}
    </header>
  );
}

/** Vertical primary / supporting lines in the header (e.g. company + posted time). */
function CardHeaderText({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="card-header-text"
      className={cn('flex min-w-0 flex-1 flex-col', className)}
    />
  );
}

function CardHeaderCaption({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="card-header-caption"
      className={cn('mt-0.5 text-xs leading-relaxed text-foreground/65', className)}
    />
  );
}

function CardMedia({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      aria-hidden="true"
      {...props}
      data-slot="card-media"
      className={cn(
        'relative isolate flex size-12 shrink-0 items-center justify-center rounded-lg bg-foreground text-xl text-background shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-1px_0_rgb(0_0_0/0.2),0_2px_4px_rgb(0_0_0/0.12)] before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(135deg,rgb(255_255_255/0.22),transparent_42%,rgb(0_0_0/0.08))] after:pointer-events-none after:absolute after:inset-x-2 after:top-0 after:h-px after:bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.65),transparent)] dark:before:opacity-40 dark:after:opacity-40 [&>svg]:relative [&>svg]:size-6 [&>img]:relative [&>img]:size-8 [&>img]:rounded-lg [&>img]:object-contain',
        className,
      )}
    />
  );
}

function CardSubtitle({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="card-subtitle"
      className={cn('block max-w-full break-words text-sm font-semibold tracking-tight', className)}
    />
  );
}

function CardContent({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="card-content"
      className={cn(surfaceRegionInset, 'min-w-0', surfaceBodyPadding, className)}
    />
  );
}

function CardTitle({
  as: Heading = 'h3',
  className,
  ...props
}: ComponentProps<'h3'> & { as?: 'h2' | 'h3' | 'h4' }) {
  return (
    <Heading
      {...props}
      data-slot="card-title"
      className={cn(
        'm-0 max-w-[22ch] break-words text-xl font-semibold leading-[1.25] tracking-tight text-balance',
        className,
      )}
    />
  );
}

function CardDescription({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="card-description"
      className={cn('mt-2 text-sm leading-relaxed text-muted-foreground', className)}
    />
  );
}

/** Footer row for metadata and actions. */
function CardFooter({
  separator = true,
  className,
  children,
  ...props
}: ComponentProps<'footer'> & { separator?: boolean }) {
  return (
    <footer
      {...props}
      data-slot="card-footer"
      className={cn(
        surfaceFooterRadius,
        'relative [&.sticky]:bottom-0 mt-0',
        surfaceRegionInset,
        'flex flex-col items-stretch justify-between gap-4 md:flex-row md:flex-wrap md:items-center md:gap-3',
        className,
      )}
    >
      {separator ? <Separator className="absolute inset-x-0 top-0 w-auto" /> : null}
      {children}
    </footer>
  );
}

function CardActions({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="card-actions"
      className={cn('w-full flex-1 min-w-0 flex-wrap items-stretch gap-2 flex', className)}
    />
  );
}

export {
  Card,
  CardActions,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeaderCaption,
  CardHeaderText,
  CardMedia,
  CardSubtitle,
  CardTitle,
};

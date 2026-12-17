'use client';

import {
  type AvatarFallbackProps,
  type AvatarLoadingStatus,
  type AvatarLoadingStatusChangeReason,
  type AvatarOptions,
  type AvatarPrimitive,
  type AvatarState,
  Avatar as SDKAvatar,
  AvatarFallback as SDKAvatarFallback,
  AvatarImage as SDKAvatarImage,
} from '@ui-sdk/react/avatar';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { controlTextSizes, partClass, type StandardControlSize } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const avatarVariants = cva(
  'group/avatar relative inline-flex shrink-0 select-none items-center justify-center border border-border bg-muted text-muted-foreground align-middle transition-[translate,scale,box-shadow,filter,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:rounded-[inherit] before:bg-[linear-gradient(110deg,transparent_30%,rgb(255_255_255/0.24)_50%,transparent_70%)] before:bg-[length:250%_100%] before:bg-[position:150%_0] before:transition-[background-position] before:duration-700 before:ease-out hover:before:bg-[position:-50%_0] motion-reduce:before:hidden [a&,button&]:cursor-pointer [a&,button&]:touch-manipulation [a&,button&]:outline-none [a&,button&]:focus-visible:border-ring/30 [a&,button&]:focus-visible:ring-3 [a&,button&]:focus-visible:ring-ring/15 [a&,button&]:hover:ring-2 [a&,button&]:hover:ring-ring/25 [a&,button&]:hover:ring-offset-2 [a&,button&]:hover:ring-offset-background [a&,button&]:hover:brightness-[0.97] dark:[a&,button&]:hover:brightness-[1.15] motion-safe:[a&,button&]:hover:-translate-y-0.5 motion-safe:[a&,button&]:active:translate-y-0 motion-safe:[a&,button&]:active:scale-[0.97]',
  {
    variants: {
      variant: {
        circle: 'rounded-full',
        rounded: 'rounded-lg',
      },
      size: {
        xs: `size-7 ${controlTextSizes.xs} [&_[data-slot=avatar-status]]:size-2`,
        sm: `size-8 ${controlTextSizes.sm} [&_[data-slot=avatar-status]]:size-2.5`,
        md: `size-10 ${controlTextSizes.md} [&_[data-slot=avatar-status]]:size-2.5`,
        lg: `size-12 ${controlTextSizes.lg} [&_[data-slot=avatar-status]]:size-3`,
      },
    },
    defaultVariants: {
      variant: 'circle',
      size: 'md',
    },
  },
);

type AvatarVariant = NonNullable<VariantProps<typeof avatarVariants>['variant']>;

type AvatarProps = ComponentProps<typeof SDKAvatar> & {
  variant?: AvatarVariant;
  size?: StandardControlSize;
};

/** Displays a user or team image with an automatic fallback while loading or on error. */
function Avatar({ variant = 'circle', size = 'md', className, ...props }: AvatarProps) {
  return (
    <SDKAvatar
      {...props}
      data-variant={variant}
      data-size={size}
      className={partClass(avatarVariants({ variant, size }), className)}
    />
  );
}

type AvatarImageProps = ComponentProps<typeof SDKAvatarImage>;

/** Renders the avatar `<img>` element; hidden by UI SDK until loaded. */
function AvatarImage({ className, ...props }: AvatarImageProps) {
  return (
    <SDKAvatarImage
      {...props}
      className={partClass(
        'aspect-square size-full rounded-[inherit] object-cover transition-opacity duration-200 ease-out motion-reduce:transition-none',
        className,
      )}
    />
  );
}

/** Renders initials or an icon while the image is loading or if loading fails. */
function AvatarFallback({ className, ...props }: ComponentProps<typeof SDKAvatarFallback>) {
  return (
    <SDKAvatarFallback
      {...props}
      className={partClass(
        'flex size-full items-center justify-center rounded-[inherit] bg-muted font-medium text-muted-foreground select-none',
        className,
      )}
    />
  );
}

const avatarStatusVariants = cva(
  'pointer-events-none absolute end-0 bottom-0 z-10 rounded-full ring-2 ring-background bg-[linear-gradient(180deg,rgb(255_255_255/0.35),transparent_55%,rgb(0_0_0/0.14)_100%)] shadow-[inset_0_1px_0_rgb(255_255_255/0.55),inset_0_-1px_0_rgb(0_0_0/0.2),0_1px_2px_rgb(0_0_0/0.16)] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-1px_0_rgb(0_0_0/0.3),0_1px_2px_rgb(0_0_0/0.4)]',
  {
    variants: {
      status: {
        online: 'bg-[var(--status-success,var(--color-green-500))]',
        away: 'bg-[var(--status-warning,var(--status-pending,var(--color-yellow-500)))]',
        busy: 'bg-[var(--status-error,var(--color-red-500))]',
        offline: 'bg-muted-foreground/60',
      },
    },
    defaultVariants: {
      status: 'online',
    },
  },
);

type AvatarStatusTone = NonNullable<VariantProps<typeof avatarStatusVariants>['status']>;

type AvatarStatusProps = ComponentProps<'span'> & {
  status?: AvatarStatusTone;
};

/** Optional corner presence dot that scales with the parent `Avatar` size. */
function AvatarStatus({ status = 'online', className, ...props }: AvatarStatusProps) {
  return (
    <span
      data-slot="avatar-status"
      data-status={status}
      aria-hidden="true"
      className={cn(avatarStatusVariants({ status }), className)}
      {...props}
    >
      {status === 'online' ? (
        <span className="absolute inset-0 rounded-full bg-inherit opacity-75 motion-safe:animate-ping motion-reduce:hidden" />
      ) : null}
    </span>
  );
}

type AvatarGroupProps = ComponentProps<'div'>;

/** Stacks avatars with overlapping ring separation and a hover/focus spotlight effect. */
function AvatarGroup({ className, ...props }: AvatarGroupProps) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        'group/avatar-group flex items-center -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background *:data-[slot=avatar]:hover:z-10 *:data-[slot=avatar]:focus-within:z-10 motion-safe:*:data-[slot=avatar]:hover:-translate-y-1 motion-safe:*:data-[slot=avatar]:hover:scale-110 motion-safe:*:data-[slot=avatar]:focus-within:-translate-y-1 motion-safe:*:data-[slot=avatar]:focus-within:scale-110 group-hover/avatar-group:[&>[data-slot=avatar]:not(:hover)]:opacity-75 motion-safe:group-hover/avatar-group:[&>[data-slot=avatar]:not(:hover)]:scale-95',
        className,
      )}
      {...props}
    />
  );
}

export type {
  AvatarFallbackProps,
  AvatarGroupProps,
  AvatarImageProps,
  AvatarLoadingStatus,
  AvatarLoadingStatusChangeReason,
  AvatarOptions,
  AvatarPrimitive,
  AvatarProps,
  AvatarState,
  AvatarStatusProps,
  AvatarStatusTone,
  AvatarVariant,
};
export {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
  AvatarStatus,
  avatarStatusVariants,
  avatarVariants,
};

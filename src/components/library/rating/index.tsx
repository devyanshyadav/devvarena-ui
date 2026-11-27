'use client';

import type {
  RatingChangeOptions,
  RatingController,
  RatingItemState,
  RatingOptions,
  RatingState,
  RatingValueChangeReason,
} from '@ui-sdk/core/rating';
import {
  createRatingController,
  Rating as SDKRating,
  RatingItem as SDKRatingItem,
} from '@ui-sdk/react/rating';
import { cva } from 'class-variance-authority';
import { Star } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { focusRing, type StandardControlSize } from '@/lib/surface-inset';
import { partClass } from '@/lib/utils';

const defaultIcon = <Star />;

const ratingSizes = cva(null, {
  variants: {
    size: {
      xs: '[--rating-size:1.625rem]',
      sm: '[--rating-size:2rem]',
      md: '[--rating-size:2.25rem]',
      lg: '[--rating-size:2.5rem]',
    },
  },
  defaultVariants: { size: 'md' },
});

type RatingProps = ComponentProps<typeof SDKRating> & {
  size?: StandardControlSize;
};

function Rating({ size = 'md', children = defaultRatingItem, className, ...props }: RatingProps) {
  return (
    <>
      <style href="rating-spring" precedence="components">
        {'@keyframes rating-spring{0%{scale:.82}45%{scale:1.24}75%{scale:.94}100%{scale:1}}'}
      </style>
      <SDKRating
        {...props}
        data-size={size}
        className={partClass(
          'group/rating inline-flex max-w-full flex-wrap items-center gap-0.5 data-disabled:opacity-50 [@media(hover:hover)]:[&:not([data-disabled],[data-readonly]):hover_[data-slot=rating-item]:not([data-checked],[data-highlighted],:has(~[data-slot=rating-item][data-checked]))_[data-rating-icon]]:opacity-70 motion-safe:[&:not([data-disabled],[data-readonly])_[data-slot=rating-item]:is([data-checked],:has(~[data-slot=rating-item][data-checked]))_[data-rating-fill]]:animate-[rating-spring_420ms_cubic-bezier(0.22,1.4,0.36,1)]',
          ratingSizes({ size }),
          className,
        )}
      >
        {children}
      </SDKRating>
    </>
  );
}

type RatingItemProps = ComponentProps<typeof SDKRatingItem> & {
  icon?: ReactNode;
};

function RatingItem({ icon = defaultIcon, children, className, ...props }: RatingItemProps) {
  return (
    <SDKRatingItem
      {...props}
      className={partClass(
        'group/rating-item relative inline-grid size-[var(--rating-size,2.25rem)] shrink-0 cursor-pointer touch-manipulation place-items-center rounded-lg text-muted-foreground/50 group-aria-invalid/rating:text-destructive/50 data-disabled:cursor-not-allowed data-readonly:cursor-default [@media(pointer:coarse)]:not-data-readonly:min-h-11 [@media(pointer:coarse)]:not-data-readonly:min-w-11',
        focusRing,
        className,
      )}
    >
      {children ?? (
        <span
          aria-hidden="true"
          data-rating-icon=""
          className="pointer-events-none relative grid size-[var(--rating-size,2.25rem)] place-items-center motion-safe:transition-[opacity,scale,translate,filter] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.2,1.45,0.45,1)] motion-safe:[@media(hover:hover)]:group-data-highlighted/rating-item:group-not-data-disabled/rating-item:group-not-data-readonly/rating-item:scale-105 motion-safe:[@media(hover:hover)]:group-hover/rating-item:group-not-data-disabled/rating-item:group-not-data-readonly/rating-item:scale-110 motion-safe:[@media(hover:hover)]:group-hover/rating-item:group-not-data-disabled/rating-item:group-not-data-readonly/rating-item:brightness-105 motion-safe:group-active/rating-item:group-not-data-disabled/rating-item:group-not-data-readonly/rating-item:translate-y-px motion-safe:group-active/rating-item:group-not-data-disabled/rating-item:group-not-data-readonly/rating-item:scale-90 motion-safe:group-active/rating-item:group-not-data-disabled/rating-item:group-not-data-readonly/rating-item:brightness-95 motion-reduce:transition-none [&>svg]:size-full"
        >
          {icon}
          <span
            data-rating-fill=""
            className="absolute inset-0 text-[var(--status-warning,var(--color-amber-500))] transition-[clip-path] duration-150 [clip-path:inset(0_calc((1_-_var(--rating-fill,0))*100%)_0_0)] rtl:[clip-path:inset(0_0_0_calc((1_-_var(--rating-fill,0))*100%))] motion-reduce:transition-none dark:text-[var(--status-warning,var(--color-amber-400))] [&>svg]:size-full [&>svg]:fill-current"
          >
            {icon}
          </span>
        </span>
      )}
    </SDKRatingItem>
  );
}

const defaultRatingItem = <RatingItem />;

export {
  createRatingController,
  Rating,
  type RatingChangeOptions,
  type RatingController,
  RatingItem,
  type RatingItemProps,
  type RatingItemState,
  type RatingOptions,
  type RatingProps,
  type RatingState,
  type RatingValueChangeReason,
};

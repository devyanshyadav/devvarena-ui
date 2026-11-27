import { mergeProps, type RenderProp, renderElement } from '@ui-sdk/react/primitive';
import { cva, type VariantProps } from 'class-variance-authority';
import { Bell, CircleCheck, CircleDashed, CircleX, TriangleAlert } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { ValueTransition } from '@/hooks/use-value-transition';
import { compactControlMinHeights, controlTextSizes } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

/** Label (`--badge-color`), fill, and ink align with Alert tone tokens. */
const statuses = {
  neutral: {
    label: 'Status',
    className:
      '[--badge-color:var(--muted-foreground)] [--badge-fill:var(--muted-foreground)] [--badge-ink:white]',
  },
  info: {
    label: 'Info',
    icon: Bell,
    className:
      '[--badge-color:var(--status-info,var(--color-blue-600))] dark:[--badge-color:var(--status-info,var(--color-blue-400))] [--badge-fill:var(--status-info,var(--color-blue-500))] [--badge-ink:white]',
  },
  progress: {
    label: 'In progress',
    icon: CircleDashed,
    className:
      '[--badge-color:var(--status-progress,var(--color-violet-600))] dark:[--badge-color:var(--status-progress,var(--color-violet-400))] [--badge-fill:var(--status-progress,var(--color-violet-500))] [--badge-ink:white]',
  },
  warning: {
    label: 'Warning',
    icon: TriangleAlert,
    className:
      '[--badge-color:var(--status-warning,var(--status-pending,var(--color-yellow-800)))] dark:[--badge-color:var(--status-warning,var(--status-pending,var(--color-yellow-300)))] [--badge-fill:var(--status-warning,var(--status-pending,var(--color-yellow-500)))] [--badge-ink:white]',
  },
  success: {
    label: 'Success',
    icon: CircleCheck,
    className:
      '[--badge-color:var(--status-success,var(--color-green-700))] dark:[--badge-color:var(--status-success,var(--color-green-400))] [--badge-fill:var(--status-success,var(--color-green-500))] [--badge-ink:white]',
  },
  error: {
    label: 'Error',
    icon: CircleX,
    className:
      '[--badge-color:var(--status-error,var(--color-red-600))] dark:[--badge-color:var(--status-error,var(--color-red-400))] [--badge-fill:var(--status-error,var(--color-red-500))] [--badge-ink:white]',
  },
} as const;

const badgeShadow =
  'shadow-[inset_0_1px_0_rgb(255_255_255/0.45),0_1px_1.5px_rgb(0_0_0/0.14)] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_1px_2px_rgb(0_0_0/0.4)]';

const badgeVariants = cva(
  'group/badge inline-flex w-fit max-w-full min-w-0 items-center justify-center rounded-sm border border-transparent font-medium tracking-normal whitespace-normal select-none transition-[background-color,border-color,box-shadow,filter,translate] duration-150 ease-out [a&,button&]:cursor-pointer [a&,button&]:touch-manipulation motion-safe:[a&,button&]:active:translate-y-px motion-reduce:transition-none',
  {
    variants: {
      status: {
        neutral: statuses.neutral.className,
        info: statuses.info.className,
        progress: statuses.progress.className,
        warning: statuses.warning.className,
        success: statuses.success.className,
        error: statuses.error.className,
      },
      variant: {
        soft: '[--badge-tone:var(--badge-fill,var(--badge-color))] bg-[color-mix(in_oklab,var(--badge-tone)_10%,transparent)] dark:bg-[color-mix(in_oklab,var(--badge-tone)_16%,transparent)] text-[color:var(--badge-color)]',
        outline:
          '[--badge-tone:var(--badge-fill,var(--badge-color))] border-[color-mix(in_oklab,var(--badge-tone)_32%,var(--border))] bg-transparent text-[color:var(--badge-color)]',
        solid: `[--badge-tone:var(--badge-fill,var(--badge-color))] border-[color-mix(in_oklab,var(--badge-tone),black_12%)] bg-[var(--badge-tone)] text-[color:var(--badge-ink,white)] ${badgeShadow}`,
      },
      size: {
        xs: `${compactControlMinHeights.xs} ${controlTextSizes.xs} gap-1 px-1.5 leading-none [&_[data-slot=badge-icon]]:size-2.5`,
        sm: `${compactControlMinHeights.sm} ${controlTextSizes.sm} gap-1 px-2 py-0.5 leading-none [&_[data-slot=badge-icon]]:size-3`,
        md: `${compactControlMinHeights.md} text-xs gap-1.5 px-2 py-0.5 leading-none [&_[data-slot=badge-icon]]:size-3.5`,
        lg: `${compactControlMinHeights.lg} ${controlTextSizes.lg} gap-2 px-3 py-1 leading-snug [&_[data-slot=badge-icon]]:size-4`,
      },
    },
    compoundVariants: [
      {
        status: 'neutral',
        variant: 'solid',
        className: 'border-border bg-muted text-muted-foreground',
      },
    ],
    defaultVariants: { status: 'neutral', variant: 'soft', size: 'md' },
  },
);

type BadgeStatus = keyof typeof statuses;
type BadgeSize = NonNullable<VariantProps<typeof badgeVariants>['size']>;
type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>['variant']>;
type BadgeState = { slot: 'badge'; status: BadgeStatus; variant: BadgeVariant; size: BadgeSize };

type BadgeProps = ComponentProps<'span'> &
  Omit<VariantProps<typeof badgeVariants>, 'status' | 'size' | 'variant'> & {
    /** Semantic status preset for its label, icon, and theme color. */
    status?: BadgeStatus;
    /** Override the preset icon. Pass null or false to omit it. */
    icon?: ReactNode;
    /** Place the icon before or after the label. */
    iconPosition?: 'start' | 'end';
    /** Rotate the preset icon, typically for the progress status. */
    animated?: boolean;
    size?: BadgeSize;
    variant?: BadgeVariant;
    /** Render the badge as another element, such as an anchor or button. */
    render?: RenderProp<BadgeState>;
  };

function Badge({
  status = 'neutral',
  variant = 'soft',
  size = 'md',
  icon,
  iconPosition = 'start',
  animated = false,
  children,
  className,
  render,
  ...props
}: BadgeProps) {
  const preset = statuses[status];
  const DefaultIcon = 'icon' in preset ? preset.icon : null;
  const content = icon !== undefined ? icon : DefaultIcon ? <DefaultIcon /> : null;
  const label = children ?? preset.label;
  const displayedLabel =
    typeof label === 'string' || typeof label === 'number' ? (
      <ValueTransition
        value={label}
        className="min-w-0 max-w-full flex-wrap [overflow-wrap:anywhere]"
      />
    ) : (
      label
    );
  const indicator =
    content === null || content === false ? null : (
      <span
        aria-hidden="true"
        data-slot="badge-icon"
        className={cn(
          'inline-flex shrink-0 items-center justify-center [&>svg]:size-full [&>svg]:stroke-[1.75]',
          animated &&
            icon === undefined &&
            DefaultIcon &&
            'motion-safe:animate-spin motion-safe:[animation-duration:1.6s]',
        )}
      >
        {content}
      </span>
    );
  const state: BadgeState = { slot: 'badge', status, variant, size };

  return renderElement(
    'span',
    mergeProps(props, {
      'data-slot': 'badge',
      'data-status': status,
      'data-variant': variant,
      'data-size': size,
      className: cn(badgeVariants({ status, variant, size }), className),
      children: (
        <>
          {iconPosition === 'start' && indicator}
          <span data-slot="badge-label" className="min-w-0 [overflow-wrap:anywhere]">
            {displayedLabel}
          </span>
          {iconPosition === 'end' && indicator}
        </>
      ),
    }),
    render,
    state,
  );
}

export { Badge, type BadgeProps, type BadgeSize, type BadgeStatus, badgeVariants };

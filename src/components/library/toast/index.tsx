'use client';

import {
  Toast as SDKToast,
  ToastAction as SDKToastAction,
  ToastClose as SDKToastClose,
  ToastDescription as SDKToastDescription,
  ToastRegion as SDKToastRegion,
  type ToastRegionProps as SDKToastRegionProps,
  ToastTitle as SDKToastTitle,
  type ToastType,
} from '@ui-sdk/react/toast';
import { cva, type VariantProps } from 'class-variance-authority';
import { Bell, CircleCheck, CircleX, Loader2, TriangleAlert, X } from 'lucide-react';
import {
  type ComponentProps,
  type CSSProperties,
  createContext,
  type ReactNode,
  useContext,
  useMemo,
} from 'react';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import { controlTextSizes, partClass, surfacePadding } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const regionStyles = `group/toast-region mx-4 my-0 w-[calc(100vw-2rem)] max-w-sm data-[align=center]:mx-0 data-[side=top]:mt-[max(1rem,env(safe-area-inset-top))] data-[side=bottom]:mb-[max(1rem,env(safe-area-inset-bottom))] [--toast-gap:0.625rem] [--toast-direction:-1] data-[side=top]:[--toast-direction:1] ${surfacePadding} p-0 h-(--toast-front-height) data-expanded:h-[calc(var(--toast-stack-height)+max(0,var(--toast-count)-1)*var(--toast-gap))] transition-[height] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none`;

const toastTones: Record<ToastType, { icon: ReactNode; className: string }> = {
  default: {
    icon: <Bell aria-hidden="true" />,
    className:
      '[--toast-color:var(--muted-foreground)] [--toast-fill:var(--muted-foreground)] [--toast-ink:var(--background)]',
  },
  info: {
    icon: <Bell aria-hidden="true" />,
    className:
      '[--toast-color:var(--status-info,var(--color-blue-600))] dark:[--toast-color:var(--status-info,var(--color-blue-400))] [--toast-fill:var(--status-info,var(--color-blue-500))] [--toast-ink:white]',
  },
  success: {
    icon: <CircleCheck aria-hidden="true" />,
    className:
      '[--toast-color:var(--status-success,var(--color-green-700))] dark:[--toast-color:var(--status-success,var(--color-green-400))] [--toast-fill:var(--status-success,var(--color-green-500))] [--toast-ink:white]',
  },
  warning: {
    icon: <TriangleAlert aria-hidden="true" />,
    className:
      '[--toast-color:var(--status-pending,var(--color-yellow-800))] dark:[--toast-color:var(--status-pending,var(--color-yellow-300))] [--toast-fill:var(--status-pending,var(--color-yellow-400))] [--toast-ink:white]',
  },
  error: {
    icon: <CircleX aria-hidden="true" />,
    className:
      '[--toast-color:var(--status-error,var(--color-red-600))] dark:[--toast-color:var(--status-error,var(--color-red-400))] [--toast-fill:var(--status-error,var(--color-red-500))] [--toast-ink:white]',
  },
  loading: {
    icon: <Loader2 aria-hidden="true" className="motion-safe:animate-spin" />,
    className:
      '[--toast-color:var(--muted-foreground)] [--toast-fill:var(--muted-foreground)] [--toast-ink:var(--background)]',
  },
};

const toastMotion = cn(
  // Layout
  'pointer-events-auto absolute inset-x-0 bottom-0 z-[calc(100-var(--toast-index))] h-(--toast-height) origin-bottom overflow-clip rounded-lg bg-card text-card-foreground shadow-md ring-1 ring-border select-none',
  'group-data-[side=top]/toast-region:top-0 group-data-[side=top]/toast-region:bottom-auto group-data-[side=top]/toast-region:origin-top',

  // Stack: back toasts peek out, shrink slightly, and match the front toast's height
  '[--toast-distance:calc(var(--toast-index)*var(--toast-gap))] data-expanded:[--toast-distance:calc(var(--toast-offset)+var(--toast-index)*var(--toast-gap))]',
  '[translate:var(--toast-swipe-x,0px)_calc(var(--toast-direction)*var(--toast-distance)+var(--toast-swipe-y,0px))]',
  'scale-[calc(1-var(--toast-index)*0.05)] data-expanded:scale-100',
  'opacity-[clamp(0,calc(3-var(--toast-index)),1)]',
  'not-data-front:not-data-expanded:h-(--toast-front-height)',

  // Transition (Sonner-like spring easing)
  'transition-[translate,scale,opacity,height,transform] duration-400 ease-[cubic-bezier(0.21,1.02,0.73,1)]',
  'data-swiping:transition-none',

  // Enter: slide in from the edge and fade
  'data-starting-style:opacity-0 data-starting-style:[transform:translateY(calc(var(--toast-direction)*-100%))]',

  // Exit: quick fade, no bounce
  'data-ending-style:pointer-events-none data-ending-style:opacity-0 data-ending-style:duration-200 data-ending-style:ease-out',
  'data-ending-style:[transform:translateY(calc(var(--toast-direction)*-0.5rem))]',
  'data-[swipe-direction=right]:data-ending-style:[transform:translateX(110%)]',
  'data-[swipe-direction=left]:data-ending-style:[transform:translateX(-110%)]',
  'data-[swipe-direction=down]:data-ending-style:[transform:translateY(110%)]',
  'data-[swipe-direction=up]:data-ending-style:[transform:translateY(-110%)]',

  // Reduced motion: opacity only
  'motion-reduce:transition-opacity motion-reduce:duration-150 motion-reduce:data-starting-style:transform-none motion-reduce:data-ending-style:transform-none',
);

const toastVariants = cva(`group/toast ${toastMotion}`, {
  variants: {
    variant: {
      outline: '',
      soft: '[--toast-soft-surface:color-mix(in_oklab,var(--toast-fill)_8%,var(--card))] ring-2 [--toast-soft-edge:color-mix(in_oklab,var(--toast-soft-surface)_30%,white)] dark:[--toast-soft-surface:color-mix(in_oklab,var(--toast-fill)_12%,var(--card))] dark:[--toast-soft-edge:color-mix(in_oklab,var(--toast-soft-surface)_78%,black)] ring-[var(--toast-soft-edge)] bg-[var(--toast-soft-surface)]',
      stripe:
        'ring-[color-mix(in_oklab,var(--toast-color)_18%,var(--border))] bg-[color-mix(in_oklab,var(--toast-fill)_4%,var(--card))] before:pointer-events-none before:absolute before:inset-y-3 before:start-3 before:w-0.5 before:rounded-full before:bg-[var(--toast-color)]',
      accent:
        'bg-[linear-gradient(110deg,color-mix(in_oklab,var(--toast-fill)_12%,var(--card)),var(--card)_55%)] rtl:bg-[linear-gradient(250deg,color-mix(in_oklab,var(--toast-fill)_12%,var(--card)),var(--card)_55%)]',
    },
  },
  defaultVariants: { variant: 'accent' },
});

type ToastVariant = NonNullable<VariantProps<typeof toastVariants>['variant']>;

const closeIcon = <X aria-hidden="true" />;
const toastProgressKeyframes =
  '@keyframes toast-progress{from{transform:scaleX(1)}to{transform:scaleX(0)}}';

const ToastAppearanceContext = createContext<{ variant: ToastVariant; compact: boolean }>({
  variant: 'accent',
  compact: false,
});

type ToastRegionProps = SDKToastRegionProps & {
  variant?: ToastVariant;
  compact?: boolean;
  /** Show a bottom countdown progress bar with soft glow for timed toasts. */
  progress?: boolean;
};

function ToastRegion({
  variant = 'accent',
  compact = false,
  progress = true,
  className,
  children,
  ...props
}: ToastRegionProps) {
  const appearance = useMemo(() => ({ variant, compact }), [variant, compact]);

  return (
    <ToastAppearanceContext value={appearance}>
      {progress && <style>{toastProgressKeyframes}</style>}
      <SDKToastRegion
        {...props}
        data-variant={variant}
        className={partClass(regionStyles, className)}
      >
        {children ??
          ((message) => (
            <Toast>
              <div className={cn('flex items-start gap-3', variant === 'stripe' && 'ps-7')}>
                {message.type && message.type !== 'default' && <ToastIcon type={message.type} />}
                <div className="grid min-w-0 flex-1 gap-1">
                  <ToastTitle />
                  <ToastDescription />
                  {(message.action || message.cancel) && (
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <ToastAction />
                      {message.cancel && (
                        <ToastClose variant="secondary" size="xs" action={message.cancel.onCancel}>
                          {message.cancel.label}
                        </ToastClose>
                      )}
                    </div>
                  )}
                </div>
                {!message.cancel && <ToastClose />}
              </div>
              {progress && <ToastProgress duration={message.duration} />}
            </Toast>
          ))}
      </SDKToastRegion>
    </ToastAppearanceContext>
  );
}

type ToastProps = ComponentProps<typeof SDKToast> & {
  variant?: ToastVariant;
  compact?: boolean;
};

function Toast({ variant: variantProp, compact: compactProp, className, ...props }: ToastProps) {
  const inherited = useContext(ToastAppearanceContext);
  const variant = variantProp ?? inherited.variant;
  const compact = compactProp ?? inherited.compact;

  const appearance = useMemo(() => ({ variant, compact }), [variant, compact]);

  return (
    <ToastAppearanceContext value={appearance}>
      <SDKToast
        {...props}
        data-variant={variant}
        data-compact={compact ? '' : undefined}
        className={partClass(
          toastVariants({ variant }),
          (state) => toastTones[state.type ?? 'default'].className,
          compact ? controlTextSizes.sm : controlTextSizes.md,
          compact ? 'p-3' : cn('p-4'),
          '[--toast-icon-size:2.5rem] [--toast-glyph-size:1.25rem]',
          className,
        )}
      />
    </ToastAppearanceContext>
  );
}

function ToastIcon({
  type,
  className,
  children,
  ...props
}: ComponentProps<'div'> & { type?: ToastType }) {
  const { variant } = useContext(ToastAppearanceContext);
  const plainIcon = variant === 'stripe';
  const defaultGlyph = toastTones[type ?? 'default'].icon;

  return (
    <div
      aria-hidden="true"
      {...props}
      data-slot="toast-icon"
      className={cn(
        'flex shrink-0 items-center justify-center [&>svg]:size-[var(--toast-glyph-size)]',
        plainIcon
          ? 'mt-0.5 size-[var(--toast-glyph-size)] text-[var(--toast-color)]'
          : [
              'size-[var(--toast-icon-size)] rounded-lg ring-1 ring-border bg-[color-mix(in_oklab,var(--toast-fill)_10%,var(--card))] text-[var(--toast-color)]',
              'group-data-[variant=outline]/toast:bg-[var(--toast-fill)] group-data-[variant=outline]/toast:text-[var(--toast-ink)] group-data-[variant=accent]/toast:bg-[var(--toast-fill)] group-data-[variant=accent]/toast:text-[var(--toast-ink)]',
              'group-data-[variant=outline]/toast:ring-[color-mix(in_oklab,var(--toast-fill)_30%,white)] group-data-[variant=accent]/toast:ring-[color-mix(in_oklab,var(--toast-fill)_30%,white)]',
              'group-data-[variant=outline]/toast:shadow-[inset_0_1px_0_rgb(255_255_255/0.22),inset_0_-1px_0_color-mix(in_oklab,var(--toast-fill)_12%,transparent),0_1px_2px_color-mix(in_oklab,var(--toast-fill)_12%,transparent)] group-data-[variant=accent]/toast:shadow-[inset_0_1px_0_rgb(255_255_255/0.22),inset_0_-1px_0_color-mix(in_oklab,var(--toast-fill)_12%,transparent),0_1px_2px_color-mix(in_oklab,var(--toast-fill)_12%,transparent)]',
              'dark:group-data-[variant=outline]/toast:ring-[color-mix(in_oklab,var(--toast-fill),black_25%)] dark:group-data-[variant=accent]/toast:ring-[color-mix(in_oklab,var(--toast-fill),black_25%)]',
              'dark:group-data-[variant=outline]/toast:shadow-[inset_0_1px_0_rgb(255_255_255/0.2),inset_0_-1px_0_rgb(0_0_0/0.1),0_1px_2px_rgb(0_0_0/0.12)] dark:group-data-[variant=accent]/toast:shadow-[inset_0_1px_0_rgb(255_255_255/0.2),inset_0_-1px_0_rgb(0_0_0/0.1),0_1px_2px_rgb(0_0_0/0.12)]',
              'group-data-[variant=soft]/toast:ring-0 group-data-[variant=soft]/toast:bg-card group-data-[variant=soft]/toast:shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_1px_2px_color-mix(in_oklab,var(--toast-fill)_10%,transparent)] dark:group-data-[variant=soft]/toast:shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_1px_2px_rgb(0_0_0/0.12)]',
            ],
        'group-data-[compact]/toast:mt-0.5 group-data-[compact]/toast:size-5 group-data-[compact]/toast:rounded-none group-data-[compact]/toast:bg-transparent! group-data-[compact]/toast:text-[var(--toast-color)]! group-data-[compact]/toast:ring-0! group-data-[compact]/toast:shadow-none! group-data-[compact]/toast:[&>svg]:size-5',
        className,
      )}
    >
      {children ?? defaultGlyph}
    </div>
  );
}

function ToastTitle({ className, ...props }: ComponentProps<typeof SDKToastTitle>) {
  return (
    <SDKToastTitle
      {...props}
      className={partClass('font-semibold leading-snug wrap-anywhere', className)}
    />
  );
}

function ToastDescription({ className, ...props }: ComponentProps<typeof SDKToastDescription>) {
  return (
    <SDKToastDescription
      {...props}
      className={partClass('leading-relaxed text-muted-foreground wrap-anywhere', className)}
    />
  );
}

type ButtonAppearance = Pick<ButtonProps, 'size' | 'variant'>;

function ToastAction({
  variant = 'secondary',
  size = 'xs',
  className,
  ...props
}: ComponentProps<typeof SDKToastAction> & ButtonAppearance) {
  return (
    <SDKToastAction
      {...props}
      data-size={size}
      data-variant={variant}
      className={partClass(buttonVariants({ variant, size }), 'justify-self-start', className)}
    />
  );
}

function ToastClose({
  variant,
  size,
  className,
  children,
  'aria-label': label,
  ...props
}: ComponentProps<typeof SDKToastClose> & ButtonAppearance) {
  const iconOnly = children == null && !props.render;
  const resolvedVariant = variant ?? (iconOnly ? 'ghost' : 'secondary');
  const resolvedSize = size ?? (iconOnly ? 'icon-xs' : 'xs');
  return (
    <SDKToastClose
      {...props}
      aria-label={label ?? (iconOnly ? 'Dismiss notification' : undefined)}
      data-size={resolvedSize}
      data-variant={resolvedVariant}
      className={partClass(
        buttonVariants({ variant: resolvedVariant, size: resolvedSize }),
        className,
      )}
    >
      {children ?? (props.render ? undefined : closeIcon)}
    </SDKToastClose>
  );
}

type ToastProgressProps = ComponentProps<'div'> & {
  /** Auto-dismiss duration in milliseconds. Non-finite or <= 0 hides the bar. */
  duration?: number;
};

function ToastProgress({ duration, className, style, ...props }: ToastProgressProps) {
  if (duration == null || !Number.isFinite(duration) || duration <= 0) return null;

  return (
    <div
      aria-hidden="true"
      {...props}
      data-slot="toast-progress"
      className={cn('pointer-events-none absolute inset-x-0 bottom-0 h-[3px]', className)}
      style={style}
    >
      <div
        className={cn(
          'h-full w-full origin-left rtl:origin-right',
          'bg-[var(--toast-fill)] group-data-[type=default]/toast:bg-foreground/85',
          'shadow-[0_0_6px_color-mix(in_oklab,var(--toast-fill)_30%,transparent),0_-1px_4px_color-mix(in_oklab,var(--toast-fill)_18%,transparent)]',
          'group-data-[type=default]/toast:shadow-[0_0_6px_color-mix(in_oklab,var(--foreground)_22%,transparent),0_-1px_4px_color-mix(in_oklab,var(--foreground)_12%,transparent)]',
          'motion-safe:[animation:toast-progress_var(--toast-duration)_linear_forwards]',
          'group-hover/toast-region:[animation-play-state:paused] group-focus-within/toast-region:[animation-play-state:paused] group-data-swiping/toast:[animation-play-state:paused]',
          'motion-reduce:animate-none',
        )}
        style={{ '--toast-duration': `${duration}ms` } as CSSProperties}
      />
    </div>
  );
}

export type { ToastData, Toaster, ToastOptions, ToastType } from '@ui-sdk/react/toast';
export { createToaster, toast } from '@ui-sdk/react/toast';
export {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastIcon,
  ToastProgress,
  type ToastProgressProps,
  type ToastProps,
  ToastRegion,
  type ToastRegionProps,
  ToastTitle,
  type ToastVariant,
  toastVariants,
};

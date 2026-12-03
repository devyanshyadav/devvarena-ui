import type { ButtonOptions } from '@ui-sdk/core/button';
import { Button as ButtonPrimitive } from '@ui-sdk/react/button';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { controlHeights, controlTextSizes, focusRing } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

/*
 * Clean tactile button surfaces with a subtle top highlight, contact shadow,
 * and 2% press scale using pure Tailwind/theme tokens.
 */

const flatPress = 'motion-safe:not-data-disabled:not-data-pending:active:scale-[0.985]';

const activeInsetShadow =
  'active:shadow-[inset_0_1px_3px_rgb(0_0_0/0.12),0_1px_2px_rgb(0_0_0/0.06)] dark:active:shadow-[inset_0_1px_3px_rgb(0_0_0/0.18),0_1px_2px_rgb(0_0_0/0.1)]';

const tactileFilled =
  'bg-[linear-gradient(180deg,rgb(255_255_255/0.16),rgb(255_255_255/0)_75%)] shadow-[inset_0_1.5px_0_rgb(255_255_255/0.22),inset_0_-1px_0_rgb(0_0_0/0.12),0_1px_2px_0_rgb(0_0_0/0.05),0_1px_1px_-1px_rgb(0_0_0/0.04)] active:shadow-[inset_0_1px_3px_rgb(0_0_0/0.18),0_1px_2px_rgb(0_0_0/0.1)]';

const tactileNeutral = `bg-[linear-gradient(180deg,rgb(255_255_255/0.35),transparent_48%,rgb(0_0_0/0.025)_100%)] shadow-[inset_0_1px_0_rgb(255_255_255/0.65),inset_0_-1px_0_rgb(0_0_0/0.06),0_1px_2px_0_rgb(0_0_0/0.05),0_1px_1px_-1px_rgb(0_0_0/0.04)] dark:bg-[linear-gradient(180deg,rgb(255_255_255/0.06),transparent_48%,rgb(0_0_0/0.12)_100%)] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.1),inset_0_-1px_0_rgb(0_0_0/0.12),0_1px_2px_0_rgb(0_0_0/0.05),0_1px_1px_-1px_rgb(0_0_0/0.04)] ${activeInsetShadow}`;

/** Surface map for button variants, shared with Toggle, Tabs, Radio, Checkbox, and Switch. */
const buttonSurfaces = {
  primary: `border-[color-mix(in_oklch,var(--primary),black_8%)] bg-primary text-primary-foreground ${tactileFilled} ${flatPress}`,
  secondary: ` bg-popover text-popover-foreground border-[color-mix(in_oklch,var(--muted),black_5%)] ${tactileNeutral} ${flatPress}`,
  outline: `border-input bg-accent/10 text-foreground shadow-sm hover:text-accent-foreground ${activeInsetShadow} ${flatPress}`,
  ghost: `border-transparent text-foreground hover:bg-accent ${activeInsetShadow} ${flatPress}`,
  destructive: `border-[color-mix(in_oklch,var(--destructive),black_8%)] bg-destructive text-[color:var(--destructive-foreground,white)] ${tactileFilled} ${flatPress}`,
  tertiary: `border-transparent bg-accent text-accent-foreground ${activeInsetShadow} ${flatPress}`,
  'destructive-soft': `border-transparent bg-destructive/10 text-destructive dark:bg-destructive/20 ${activeInsetShadow} ${flatPress}`,
  link: 'border-transparent text-primary underline-offset-4 hover:underline',
} as const;

type ButtonVariant = keyof typeof buttonSurfaces;

const buttonBase = cva(
  [
    // layout
    'group/button relative isolate inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-lg border text-sm font-medium',
    // interaction
    'cursor-pointer select-none touch-manipulation',
    'transition-[background-color,border-color,box-shadow,translate,scale,filter] duration-150 ease-out motion-reduce:transition-none',
    focusRing,
    // 44px touch target on coarse pointers without changing the visual size
    '[@media(pointer:coarse)]:after:absolute [@media(pointer:coarse)]:after:inset-1/2 [@media(pointer:coarse)]:after:min-h-11 [@media(pointer:coarse)]:after:min-w-11 [@media(pointer:coarse)]:after:-translate-1/2',
    // states
    'disabled:cursor-not-allowed aria-disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-pending:cursor-wait',
    // icons
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-(--icon-size,1rem) [&>span:has(>svg):not([class*='size-'])]:size-(--icon-size,1rem)",
  ],
  {
    variants: {
      size: {
        md: `${controlHeights.md} ${controlTextSizes.md} gap-2 px-4 [--icon-size:1.2rem]`,
        xs: `${controlHeights.xs} ${controlTextSizes.xs} gap-1 px-2.5 [--icon-size:0.875rem]`,
        sm: `${controlHeights.sm} ${controlTextSizes.sm} gap-1.5 px-3 [--icon-size:1rem]`,
        lg: `${controlHeights.lg} ${controlTextSizes.lg} gap-2 px-6 [--icon-size:1.25rem]`,
        'icon-md': `${controlHeights.md} aspect-square [--icon-size:1.2rem]`,
        'icon-xs': `${controlHeights.xs} aspect-square [--icon-size:0.875rem]`,
        'icon-sm': `${controlHeights.sm} aspect-square [--icon-size:1rem]`,
        'icon-lg': `${controlHeights.lg} aspect-square [--icon-size:1.25rem]`,
      },
    },
    defaultVariants: { size: 'md' },
  },
);

type ButtonVariantProps = VariantProps<typeof buttonBase> & {
  variant?: ButtonVariant;
};

function buttonVariants({
  variant = 'primary',
  size,
  className,
}: ButtonVariantProps & { className?: string } = {}) {
  return cn(buttonBase({ size }), buttonSurfaces[variant], className);
}

type ButtonProps = Omit<
  ComponentProps<typeof ButtonPrimitive>,
  keyof ButtonOptions | 'className' | 'children'
> &
  ButtonOptions &
  ButtonVariantProps & {
    children?: ReactNode;
    className?: string;
    /** Prevent repeated activation and display an inline spinner without replacing the label. */
    loading?: boolean;
  };

const spinner = (
  <Loader2
    aria-hidden="true"
    data-slot="spinner"
    className="hidden size-(--icon-size,1rem) animate-spin in-data-pending:inline-block in-data-loading:inline-block motion-reduce:animate-none"
  />
);

function Button({
  className,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  children,
  'aria-busy': ariaBusy,
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      {...props}
      className={buttonVariants({ variant, size, className })}
      data-size={size}
      data-variant={variant}
      data-loading={loading || undefined}
      disabled={disabled || loading}
      aria-busy={loading || ariaBusy}
    >
      {spinner}
      {children}
    </ButtonPrimitive>
  );
}

export { Button, type ButtonProps, type ButtonVariant, buttonSurfaces, buttonVariants };

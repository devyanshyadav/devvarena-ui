import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { type ButtonVariant, buttonSurfaces } from '@/components/library/button';
import { controlHeights } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const iconTileSizes = cva(
  'pointer-events-none inline-grid aspect-square shrink-0 place-items-center rounded-lg border [&>svg]:size-(--icon-size)',
  {
    variants: {
      size: {
        xs: `${controlHeights.xs} [--icon-size:0.875rem]`,
        sm: `${controlHeights.sm} [--icon-size:1rem]`,
        md: `${controlHeights.md} [--icon-size:1.2rem]`,
        lg: `${controlHeights.lg} [--icon-size:1.25rem]`,
      },
    },
    defaultVariants: { size: 'md' },
  },
);

type IconTileVariant = Exclude<ButtonVariant, 'link'>;

type IconTileProps = ComponentProps<'span'> &
  VariantProps<typeof iconTileSizes> & {
    variant?: IconTileVariant;
  };

function IconTile({
  size = 'md',
  variant = 'secondary',
  className,
  children,
  ...props
}: IconTileProps) {
  return (
    <span
      aria-hidden="true"
      {...props}
      data-slot="icon-tile"
      data-size={size}
      data-variant={variant}
      className={cn(iconTileSizes({ size }), buttonSurfaces[variant], className)}
    >
      {children}
    </span>
  );
}

export { IconTile, type IconTileProps, type IconTileVariant };

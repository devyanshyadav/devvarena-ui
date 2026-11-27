import { Separator as SDKSeparator } from '@ui-sdk/react/separator';
import type { ComponentProps } from 'react';
import { partClass } from '@/lib/devvarena-ui';

type SeparatorProps = ComponentProps<typeof SDKSeparator> & { variant?: 'fade' | 'solid' };

/** Theme-derived fading rule built on `@ui-sdk/react/separator`. */
function Separator({
  orientation = 'horizontal',
  decorative = true,
  variant = 'fade',
  className,
  ...props
}: SeparatorProps) {
  return (
    <SDKSeparator
      {...props}
      orientation={orientation}
      decorative={decorative}
      data-variant={variant}
      className={partClass(
        'pointer-events-none shrink-0',
        orientation === 'horizontal' ? 'h-px w-full' : 'w-px self-stretch',
        variant === 'solid'
          ? 'bg-[var(--separator-color,var(--border))]'
          : orientation === 'horizontal'
            ? 'bg-[linear-gradient(to_right,transparent,var(--separator-color,var(--border))_18%,var(--separator-color,var(--border))_82%,transparent)]'
            : 'bg-[linear-gradient(to_bottom,transparent,var(--separator-color,var(--border))_18%,var(--separator-color,var(--border))_82%,transparent)]',
        className,
      )}
    />
  );
}

export type { SeparatorProps };
export { Separator };

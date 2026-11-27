import Image from 'next/image';
import { appName } from '@/lib/docs/shared';
import { cn } from '@/lib/utils';

type BrandLogoProps = {
  size?: 'sm' | 'md';
  showName?: boolean;
  className?: string;
};

function BrandLogo({ size = 'md', showName = true, className }: BrandLogoProps) {
  const px = size === 'sm' ? 26 : 30;

  return (
    <span className={cn('inline-flex items-center gap-1.5 text-foreground', className)}>
      <Image
        src="/logo.png"
        alt={showName ? '' : appName}
        aria-hidden={showName || undefined}
        width={px}
        height={px}
        priority
        className="shrink-0 object-contain invert dark:invert-0"
      />
      {showName && (
        <>
          <span className="sr-only">{appName}</span>
          <span
            aria-hidden="true"
            className={cn(
              'inline-flex items-center gap-1 font-sans leading-none tracking-tight',
              size === 'sm' ? 'text-sm' : 'text-base',
            )}
          >
            <span className="font-medium text-muted-foreground/60">/</span>
            <span className="font-bold text-foreground">UI</span>
          </span>
        </>
      )}
    </span>
  );
}

export { BrandLogo, type BrandLogoProps };

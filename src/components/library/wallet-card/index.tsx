import { cva } from 'class-variance-authority';
import { ChevronDown } from 'lucide-react';
import type { ComponentProps, CSSProperties } from 'react';
import type { StandardControlSize } from '@/lib/surface-inset';
import { cn } from '@/lib/utils';

const walletCardSizes = cva(
  'group/wallet relative isolate m-0 grid max-w-full has-[[data-slot=wallet-card-stack]]:grid-rows-[var(--wallet-stack-height)_auto] text-foreground [--wallet-stack-height:4.25rem] has-[[data-slot=wallet-card-account]]:[--wallet-stack-height:5.75rem] has-[[data-slot=wallet-card-account]:nth-child(2)]:[--wallet-stack-height:8.25rem]',
  {
    variants: {
      size: {
        xs: 'w-60',
        sm: 'w-64',
        md: 'w-72',
        lg: 'w-80',
      } satisfies Record<StandardControlSize, string>,
    },
    defaultVariants: { size: 'md' },
  },
);

const leatherGrain = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".24 .32" numOctaves="4" stitchTiles="stitch" result="noise"/><feDiffuseLighting in="noise" lighting-color="white" surfaceScale="1.8" diffuseConstant=".75"><feDistantLight azimuth="225" elevation="48"/></feDiffuseLighting></filter><path fill="#808080" filter="url(#grain)" d="M0 0h160v160H0z"/></svg>',
)}")`;

const pocketLipMask = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 40" preserveAspectRatio="none"><path fill="black" d="M0 40V23C0 10 8 4 23 4C103 4 163 36 278 36C291 36 300 36 300 40V41H0Z"/></svg>',
)}"), linear-gradient(#000, #000)`;

type WalletCardProps = ComponentProps<'figure'> & {
  size?: StandardControlSize;
  motion?: 'auto' | 'none';
  material?: 'leather' | 'flat';
  variant?: 'solid' | 'outline';
};

/** Native display composition; root settings flow through CSS, not React context. */
function WalletCard({
  size = 'md',
  motion = 'auto',
  material = 'leather',
  variant = 'solid',
  className,
  style,
  ...props
}: WalletCardProps) {
  return (
    <figure
      {...props}
      data-slot="wallet-card"
      data-size={size}
      data-variant={variant}
      data-motion={motion}
      data-material={material}
      style={
        {
          '--wallet-radius': 'var(--radius-lg,0.5rem)',
          '--wallet-pocket-foreground':
            variant === 'solid' ? 'var(--primary-foreground)' : 'var(--foreground)',
          '--wallet-pocket-background':
            variant === 'solid'
              ? 'oklch(from var(--primary) min(l, 0.86) c h)'
              : 'oklch(from var(--background) min(l, 0.9) c h)',
          '--wallet-pocket-border':
            variant === 'solid'
              ? 'color-mix(in oklab, var(--primary) 70%, transparent)'
              : 'var(--border)',
          '--wallet-lip-stroke':
            material === 'leather'
              ? 'var(--wallet-pocket-highlight, rgb(255 255 255 / 0.2))'
              : 'var(--wallet-pocket-border)',
          ...style,
        } as CSSProperties
      }
      className={cn(walletCardSizes({ size }), className)}
    />
  );
}

/** Put at most two visible account cards here. Later entries remain available as text. */
function WalletCardStack({ className, ...props }: ComponentProps<'ul'>) {
  return (
    <ul
      {...props}
      data-slot="wallet-card-stack"
      className={cn(
        'relative mx-2 mt-2 min-w-0 list-none p-0 empty:rounded-t-[max(0px,calc(var(--wallet-radius)-0.2rem))] empty:border empty:border-dashed empty:border-border',
        className,
      )}
    />
  );
}

function WalletCardAccount({ className, children, ...props }: ComponentProps<'li'>) {
  return (
    <li
      {...props}
      data-slot="wallet-card-account"
      className={cn(
        'absolute isolate inset-x-0 flex h-40 min-w-0 items-start gap-2 rounded-[max(0px,calc(var(--wallet-radius)-0.2rem))] border border-border/40 px-3 py-3 text-xs shadow-sm',
        'first:top-0 first:z-1 first:[--wallet-account-background:var(--primary)] first:[--wallet-account-foreground:var(--primary-foreground)] nth-2:top-10 nth-2:z-2 nth-2:[--wallet-account-background:var(--secondary)] nth-2:[--wallet-account-foreground:var(--secondary-foreground)] bg-[var(--wallet-account-background,var(--primary))] text-[color:var(--wallet-account-foreground,var(--primary-foreground))] [&:nth-child(n+3)]:sr-only [&:nth-child(n+3)]:p-0 [&:nth-child(n+3)]:border-0',
        '[--wallet-card-rise:-0.5rem] [--wallet-card-angle:2deg] first:[--wallet-card-rise:-1.25rem] first:[--wallet-card-angle:-3deg] only:[--wallet-card-rise:-0.5rem] only:[--wallet-card-angle:0deg]',
        'origin-bottom group-data-[motion=auto]/wallet:transition-[transform,translate,rotate,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-data-[motion=auto]/wallet:group-hover/wallet:-translate-y-1 motion-safe:group-data-[motion=auto]/wallet:group-has-[details[data-wallet-disclosure][open]]/wallet:translate-y-[var(--wallet-card-rise)] motion-safe:group-data-[motion=auto]/wallet:group-has-[details[data-wallet-disclosure][open]]/wallet:rotate-[var(--wallet-card-angle)] motion-safe:group-data-[motion=auto]/wallet:group-has-[details[data-wallet-disclosure][open]]/wallet:shadow-md motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:rotate-0',
        'group-data-[material=leather]/wallet:shadow-[inset_0_1px_0_rgb(255_255_255/0.42),inset_0_-1px_0_rgb(0_0_0/0.2),0_2px_4px_rgb(0_0_0/0.18)]',
        className,
      )}
    >
      <WalletCardFinish />
      {children}
    </li>
  );
}

function WalletCardAccountIcon({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      aria-hidden="true"
      {...props}
      data-slot="wallet-card-account-icon"
      className={cn(
        'relative z-10 flex size-4 shrink-0 items-center justify-center [&>svg]:size-4',
        className,
      )}
    />
  );
}

function WalletCardAccountName({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      {...props}
      data-slot="wallet-card-name"
      className={cn('relative z-10 min-w-0 flex-1 truncate font-medium', className)}
    />
  );
}

function WalletCardAccountReference({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      {...props}
      data-slot="wallet-card-reference"
      className={cn(
        'relative z-10 max-w-[40%] truncate text-xs leading-4 tabular-nums opacity-75',
        className,
      )}
    />
  );
}

function WalletCardPocket({ className, children, style, ...props }: ComponentProps<'figcaption'>) {
  return (
    <figcaption
      {...props}
      data-slot="wallet-card-pocket"
      style={
        {
          '--wallet-stitch-inset': 'calc(3.333333% - 1px)',
          ...style,
        } as CSSProperties
      }
      className={cn(
        'relative isolate z-10 flex min-w-0 flex-col justify-end rounded-b-[var(--wallet-radius)] border border-t-0 border-[var(--wallet-pocket-border)] bg-[var(--wallet-pocket-background)] text-[color:var(--wallet-pocket-foreground)] shadow-sm',
        'min-h-36 p-5',
        'group-data-[motion=auto]/wallet:transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-data-[motion=auto]/wallet:group-has-[details[data-wallet-disclosure][open]]/wallet:translate-y-1 motion-reduce:transition-none motion-reduce:translate-y-0',
        'group-data-[material=leather]/wallet:shadow-[inset_0_-2px_3px_rgb(0_0_0/0.28),0_3px_6px_rgb(0_0_0/0.16)]',
        className,
      )}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        data-slot="wallet-card-lip"
        viewBox="0 0 300 40"
        preserveAspectRatio="none"
        className={cn(
          'pointer-events-none absolute -top-[39px] -start-px h-10 w-[calc(100%+2px)] overflow-visible',
        )}
      >
        <path
          d="M0 40V23C0 10 8 4 23 4C103 4 163 36 278 36C291 36 300 36 300 40V41H0Z"
          fill="var(--wallet-pocket-background)"
        />
        <path
          d="M0.5 40V23C0.5 10 8 4.5 23 4.5C103 4.5 163 36.5 278 36.5C291 36.5 299.5 36.5 299.5 40"
          fill="none"
          stroke="var(--wallet-lip-stroke)"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M10 48V24C10 17 14 14 25 14C103 14 163 46 290 46V48"
          fill="none"
          stroke="currentColor"
          strokeDasharray="2 3"
          className="opacity-15 group-data-[material=leather]/wallet:opacity-30"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <WalletLeatherSurface />
      <span
        aria-hidden="true"
        data-slot="wallet-card-stitch"
        className={cn(
          'pointer-events-none absolute inset-y-2 inset-x-[var(--wallet-stitch-inset)] z-10 rounded-b-[max(0px,calc(var(--wallet-radius)-0.2rem))] border border-t-0 border-dashed border-current',
          'opacity-15 group-data-[material=leather]/wallet:opacity-30 group-data-[material=leather]/wallet:[filter:drop-shadow(0_1px_0_rgb(0_0_0/0.3))]',
        )}
      />
      <span
        aria-hidden="true"
        className="absolute start-5 top-4 z-10 h-1 w-7 rounded-full bg-current opacity-20 shadow-[0_1px_0_rgb(255_255_255/0.1)]"
      />
      {children}
    </figcaption>
  );
}

/** One label/value pair; the visible amount comes first without changing dl semantics. */
function WalletCardSummary({ className, ...props }: ComponentProps<'dl'>) {
  return (
    <dl
      {...props}
      data-slot="wallet-card-summary"
      className={cn(
        'relative z-10 m-0 flex min-w-0 flex-col gap-1 pt-3 group-has-[[data-wallet-disclosure]]/wallet:pt-8',
        className,
      )}
    />
  );
}
function WalletCardLabel({ className, ...props }: ComponentProps<'dt'>) {
  return (
    <dt
      {...props}
      data-slot="wallet-card-label"
      className={cn('order-2 text-xs leading-relaxed opacity-75', className)}
    />
  );
}
function WalletCardBalance({ className, ...props }: ComponentProps<'dd'>) {
  return (
    <dd
      {...props}
      data-slot="wallet-card-balance"
      className={cn(
        'order-1 m-0 min-w-0 break-words text-3xl font-medium leading-tight tracking-tight tabular-nums',
        className,
      )}
    />
  );
}

/** Native details owns open state. Omit it entirely for a display-only wallet. */
function WalletCardDisclosure({ className, ...props }: ComponentProps<'details'>) {
  return (
    <details
      {...props}
      data-wallet-disclosure=""
      data-slot="wallet-card-disclosure"
      className={cn('group/wallet-disclosure', className)}
    />
  );
}
function WalletCardTrigger({
  openLabel = 'Open wallet',
  closeLabel = 'Close wallet',
  className,
  children,
  ...props
}: ComponentProps<'summary'> & { openLabel?: string; closeLabel?: string }) {
  return (
    <summary
      {...props}
      data-slot="wallet-card-toggle"
      className={cn(
        'absolute end-4 top-2 z-20 flex min-h-5 cursor-pointer list-none items-center gap-1.5 rounded-full px-2 text-xs font-medium outline-none transition-colors hover:bg-current/10 focus-visible:ring-3 focus-visible:ring-current/30 active:bg-current/15 motion-reduce:transition-none [&::-webkit-details-marker]:hidden',
        className,
      )}
    >
      {children ?? (
        <>
          <span className="group-open/wallet-disclosure:hidden">{openLabel}</span>
          <span className="hidden group-open/wallet-disclosure:inline">{closeLabel}</span>
          <ChevronDown
            aria-hidden="true"
            className="size-3 group-data-[motion=auto]/wallet:transition-[rotate] group-data-[motion=auto]/wallet:duration-300 motion-safe:group-data-[motion=auto]/wallet:group-open/wallet-disclosure:rotate-180 motion-reduce:transition-none"
          />
        </>
      )}
    </summary>
  );
}
function WalletCardAccounts({ className, children, ...props }: ComponentProps<'ul'>) {
  return (
    <ul
      {...props}
      data-slot="wallet-card-accounts"
      className={cn(
        'relative z-10 mt-4 flex list-none flex-col gap-2 border-t border-dashed border-current/10 pt-3 text-xs group-data-[material=leather]/wallet:border-current/20',
        '-mx-[calc(1.25rem-var(--wallet-stitch-inset))] px-[calc(1.25rem-var(--wallet-stitch-inset))]',
        className,
      )}
    >
      {children}
    </ul>
  );
}
function WalletCardAccountItem({ className, ...props }: ComponentProps<'li'>) {
  return (
    <li
      {...props}
      data-slot="wallet-card-account-item"
      className={cn(
        'flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1 [&>[data-slot=wallet-card-name]]:whitespace-normal [&>[data-slot=wallet-card-name]]:break-words [&>[data-slot=wallet-card-name]]:overflow-visible [&>[data-slot=wallet-card-reference]]:max-w-full [&>[data-slot=wallet-card-reference]]:whitespace-normal [&>[data-slot=wallet-card-reference]]:break-words',
        className,
      )}
    />
  );
}
function WalletCardFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="wallet-card-footer"
      className={cn(
        'relative z-10 mt-6 flex min-w-0 flex-wrap items-center justify-between gap-2 text-xs',
        className,
      )}
    />
  );
}

function WalletLeatherSurface() {
  return (
    <span
      aria-hidden="true"
      data-slot="wallet-card-grain"
      className={cn(
        'hidden group-data-[material=leather]/wallet:block pointer-events-none absolute -inset-x-px -top-[39px] bottom-0 z-0 rounded-b-[inherit] mix-blend-soft-light',
      )}
      style={{
        backgroundImage: `${leatherGrain}, radial-gradient(ellipse at 18% 0%, rgb(255 255 255 / 0.28), transparent 60%), linear-gradient(135deg, rgb(255 255 255 / 0.1), transparent 45%, rgb(0 0 0 / 0.24))`,
        backgroundSize: '128px 128px, 100% 100%, 100% 100%',
        opacity: 'var(--wallet-grain-opacity, 0.6)',
        maskImage: pocketLipMask,
        maskSize: '100% 40px, calc(100% - 2px) calc(100% - 40px)',
        maskPosition: 'top, bottom',
        maskRepeat: 'no-repeat',
        WebkitMaskImage: pocketLipMask,
        WebkitMaskSize: '100% 40px, calc(100% - 2px) calc(100% - 40px)',
        WebkitMaskPosition: 'top, bottom',
        WebkitMaskRepeat: 'no-repeat',
      }}
    />
  );
}

function WalletCardFinish() {
  return (
    <span
      aria-hidden="true"
      data-slot="wallet-card-finish"
      className={cn(
        'hidden group-data-[material=leather]/wallet:block pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit] bg-[linear-gradient(145deg,rgb(255_255_255/0.12),transparent_38%,rgb(0_0_0/0.12))]',
      )}
    >
      <span
        className={cn(
          'absolute -inset-x-1/2 inset-y-0 bg-[linear-gradient(115deg,transparent_24%,rgb(255_255_255/0.04)_35%,rgb(255_255_255/0.2)_43%,rgb(255_255_255/0.04)_50%,transparent_63%)]',
          'group-data-[motion=auto]/wallet:transition-transform duration-700 ease-out motion-safe:group-data-[motion=auto]/wallet:group-hover/wallet:translate-x-[12%] motion-safe:group-data-[motion=auto]/wallet:group-has-[details[data-wallet-disclosure][open]]/wallet:translate-x-[22%] motion-reduce:transition-none',
        )}
      />
    </span>
  );
}

export {
  WalletCard,
  WalletCardAccount,
  WalletCardAccountIcon,
  WalletCardAccountItem,
  WalletCardAccountName,
  WalletCardAccountReference,
  WalletCardAccounts,
  WalletCardBalance,
  WalletCardDisclosure,
  WalletCardFooter,
  WalletCardLabel,
  WalletCardPocket,
  type WalletCardProps,
  WalletCardStack,
  WalletCardSummary,
  WalletCardTrigger,
};

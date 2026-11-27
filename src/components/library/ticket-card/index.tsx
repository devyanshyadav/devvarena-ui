import { cva } from 'class-variance-authority';
import JsBarcode from 'jsbarcode';
import type { ComponentProps, CSSProperties } from 'react';
import { controlTextSizes, type StandardControlSize } from '@/lib/surface-inset';
import { cn } from '@/lib/utils';

const ticketCardSizes = cva(
  'group/ticket isolate w-full min-w-0 text-card-foreground drop-shadow-sm [--ticket-paper-grain:var(--ticket-paper-grain-light)] dark:[--ticket-paper-grain:var(--ticket-paper-grain-dark)]',
  {
    variants: {
      size: {
        xs: `max-w-xs ${controlTextSizes.xs}`,
        sm: `max-w-xs ${controlTextSizes.sm}`,
        md: `max-w-sm ${controlTextSizes.md}`,
        lg: `max-w-md ${controlTextSizes.lg}`,
      } satisfies Record<StandardControlSize, string>,
    },
    defaultVariants: { size: 'md' },
  },
);

type TicketCardProps = ComponentProps<'article'> & {
  size?: StandardControlSize;
  texture?: 'paper' | 'none';
};

type TicketCardHeaderProps = ComponentProps<'header'> & {
  mesh?: { colors: readonly [string, string, string]; opacity?: number };
};

function createPaperGrain(opacity: number) {
  return `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".75 .45" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><path d="M0 0h160v160H0z" filter="url(#paper)" opacity="${opacity}"/></svg>`,
  )}")`;
}
const lightPaperGrain = createPaperGrain(0.18);
const darkPaperGrain = createPaperGrain(0.09);

/** Native, server-compatible root. Compose the receipt content directly. */
function TicketCard({
  size = 'md',
  texture = 'paper',
  className,
  style,
  ...props
}: TicketCardProps) {
  return (
    <article
      {...props}
      data-slot="ticket-card"
      data-size={size}
      data-texture={texture}
      style={
        {
          '--ticket-paper-grain-light': texture === 'paper' ? lightPaperGrain : 'none',
          '--ticket-paper-grain-dark': texture === 'paper' ? darkPaperGrain : 'none',
          ...style,
        } as CSSProperties
      }
      className={cn(ticketCardSizes({ size }), className)}
    />
  );
}

function TicketCardHeader({ mesh, className, children, ...props }: TicketCardHeaderProps) {
  return (
    <header
      {...props}
      data-slot="ticket-card-header"
      className={cn(
        'relative isolate rounded-t-lg border border-b-0 border-border bg-card bg-[image:var(--ticket-paper-grain)] bg-size-[160px_160px] text-center',
        '[mask-image:radial-gradient(circle_at_0_100%,transparent_10px,#000_10.5px),radial-gradient(circle_at_100%_100%,transparent_10px,#000_10.5px)] [mask-composite:intersect]',
        'px-6 pt-8 pb-9 md:px-7',
        className,
      )}
    >
      {mesh && (
        <span
          aria-hidden="true"
          data-slot="ticket-card-mesh"
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] [mask-image:linear-gradient(#000_0%,#000_55%,transparent_100%)]"
          style={{
            backgroundImage: `radial-gradient(ellipse at 12% 0%, ${mesh.colors[0]} 0%, transparent 65%), radial-gradient(ellipse at 90% 10%, ${mesh.colors[1]} 0%, transparent 65%), radial-gradient(ellipse at 50% 70%, ${mesh.colors[2]} 0%, transparent 65%)`,
            opacity: Number.isFinite(mesh.opacity ?? 0.18)
              ? Math.min(1, Math.max(0, mesh.opacity ?? 0.18))
              : 0.18,
          }}
        />
      )}
      {children}
      <span
        aria-hidden="true"
        className="absolute inset-x-[18%] bottom-0 h-px bg-[repeating-linear-gradient(to_right,var(--muted-foreground)_0_4px,transparent_4px_10px)] opacity-60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-px bottom-0 h-[11px] bg-[radial-gradient(circle_at_0_100%,transparent_10px,var(--border)_10px,var(--border)_11px,transparent_11px),radial-gradient(circle_at_100%_100%,transparent_10px,var(--border)_10px,var(--border)_11px,transparent_11px)]"
      />
    </header>
  );
}

function TicketCardIcon({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      aria-hidden="true"
      {...props}
      data-slot="ticket-card-icon"
      className={cn(
        'mx-auto mb-4 flex size-12 items-center justify-center text-primary [&>svg]:size-14 transition-transform duration-200 ease-out motion-safe:group-hover/ticket:-translate-y-0.5 motion-safe:group-focus-within/ticket:-translate-y-0.5 motion-reduce:transition-none',
        className,
      )}
    />
  );
}

function TicketCardTitle({
  as: Heading = 'h3',
  className,
  ...props
}: ComponentProps<'h3'> & { as?: 'h2' | 'h3' | 'h4' }) {
  return (
    <Heading
      {...props}
      data-slot="ticket-card-title"
      className={cn('m-0 break-words text-xl font-semibold tracking-tight', className)}
    />
  );
}

function TicketCardDescription({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="ticket-card-description"
      className={cn(
        'mx-auto mt-1 max-w-[28ch] break-words text-sm leading-relaxed text-muted-foreground',
        className,
      )}
    />
  );
}

function TicketCardContent({ className, children, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="ticket-card-body"
      className={cn(
        'relative flex min-w-0 flex-col gap-6 border-x border-border bg-card bg-[image:var(--ticket-paper-grain)] bg-size-[160px_160px]',
        '[mask-image:radial-gradient(circle_at_0_0,transparent_10px,#000_10.5px),radial-gradient(circle_at_100%_0,transparent_10px,#000_10.5px)] [mask-composite:intersect]',
        'p-6 last:rounded-b-lg last:border-b',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-px top-0 h-[11px] bg-[radial-gradient(circle_at_0_0,transparent_10px,var(--border)_10px,var(--border)_11px,transparent_11px),radial-gradient(circle_at_100%_0,transparent_10px,var(--border)_10px,var(--border)_11px,transparent_11px)]"
      />
      {children}
    </div>
  );
}

function TicketCardDetails({ className, ...props }: ComponentProps<'dl'>) {
  return (
    <dl
      {...props}
      data-slot="ticket-card-details"
      className={cn('m-0 grid min-w-0 grid-cols-2 gap-x-5 gap-y-5', className)}
    />
  );
}

function TicketCardDetail({
  span = 1,
  className,
  ...props
}: ComponentProps<'div'> & { span?: 1 | 2 }) {
  return (
    <div
      {...props}
      data-slot="ticket-card-detail"
      className={cn('min-w-0', span === 2 && 'col-span-2', className)}
    />
  );
}

function TicketCardLabel({ className, ...props }: ComponentProps<'dt'>) {
  return (
    <dt
      {...props}
      data-slot="ticket-card-label"
      className={cn(
        'break-words text-xs font-medium uppercase leading-relaxed tracking-wider text-muted-foreground',
        className,
      )}
    />
  );
}

function TicketCardValue({ className, ...props }: ComponentProps<'dd'>) {
  return (
    <dd
      {...props}
      data-slot="ticket-card-value"
      className={cn(
        'm-0 mt-1 break-words text-sm font-medium leading-relaxed tabular-nums [overflow-wrap:anywhere]',
        className,
      )}
    />
  );
}

function TicketCardPayment({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="ticket-card-payment"
      className={cn(
        'flex min-w-0 items-center gap-3 rounded-lg border border-border/50 ring-2 ring-border/20 bg-muted/50 p-3 text-sm [&>svg]:size-7 [&>svg]:shrink-0',
        'relative isolate overflow-hidden shadow-[inset_0_1px_0_rgb(255_255_255/0.14),inset_0_-1px_0_rgb(0_0_0/0.04)]',
        'before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-linear-to-br before:from-white/20 before:via-transparent before:to-black/5 dark:before:from-white/8 dark:before:to-black/10',
        'after:pointer-events-none after:absolute after:inset-y-[-40%] after:start-0 after:-z-10 after:w-2/3 after:-translate-x-[150%] after:-skew-x-20 after:bg-linear-to-r after:from-transparent after:via-white/30 after:to-transparent after:transition-transform after:duration-700 after:ease-out dark:after:via-white/12 motion-safe:group-hover/ticket:after:translate-x-[180%] motion-safe:group-focus-within/ticket:after:translate-x-[180%] motion-reduce:after:hidden motion-reduce:after:transition-none',
        className,
      )}
    />
  );
}

function TicketCardStub({ className, children, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="ticket-card-stub"
      className={cn(
        'relative flex min-w-0 flex-col gap-6 rounded-b-lg border-x border-b border-border bg-card bg-[image:var(--ticket-paper-grain)] bg-size-[160px_160px] px-5 pt-5 pb-7',
        '[mask-image:radial-gradient(circle_at_50%_100%,transparent_10px,#000_10.5px)] [mask-size:40px_100%] [mask-position:center] [mask-repeat:repeat-x]',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-px -bottom-px h-[11px] bg-[radial-gradient(circle_at_50%_100%,transparent_10px,var(--border)_10px,var(--border)_11px,transparent_11px)] bg-size-[40px_100%] bg-center bg-repeat-x"
      />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] bg-[repeating-linear-gradient(to_right,var(--muted)_0_22px,transparent_22px_28px)]"
      />
      {children}
    </div>
  );
}

function TicketCardBarcode({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="ticket-card-barcode"
      className={cn(
        'mx-auto min-w-0 max-w-full [&>svg]:mx-auto [&>svg]:h-auto [&>svg]:max-w-full [&>img]:mx-auto [&>img]:h-auto [&>img]:max-w-full',
        className,
      )}
    />
  );
}

function TicketCardFooter({ className, ...props }: ComponentProps<'footer'>) {
  return (
    <footer
      {...props}
      data-slot="ticket-card-footer"
      className={cn(
        'flex min-w-0 flex-wrap items-center justify-center gap-2 [&>*]:max-w-full',
        className,
      )}
    />
  );
}

type TicketBarcodeProps = Omit<ComponentProps<'figure'>, 'children'> & {
  /** The actual identifier to encode as Code 128, not a decorative label. */
  value: string;
  showValue?: boolean;
};

/** JsBarcode supplies the encoding; React renders it without DOM mutation or a client effect. */
function TicketBarcode({ value, showValue = true, className, ...props }: TicketBarcodeProps) {
  const target: { encodings?: { data: string }[] } = {};
  // JsBarcode documents object output, but its community types only declare DOM targets.
  const encode = JsBarcode as unknown as (
    output: typeof target,
    text: string,
    options: { format: string; displayValue: boolean },
  ) => void;
  encode(target, value, { format: 'CODE128', displayValue: false });
  const bits = target.encodings?.map((encoding) => encoding.data).join('');
  if (!bits) throw new Error('TicketBarcode requires a nonempty Code 128-compatible value.');
  const quietZone = 10;
  const barHeight = 36;
  const paths: string[] = [];
  for (let start = 0; start < bits.length; ) {
    if (bits[start] !== '1') {
      start += 1;
      continue;
    }
    let end = start + 1;
    while (bits[end] === '1') end += 1;
    const width = end - start;
    paths.push(`M${start + quietZone} 0h${width}v${barHeight}h-${width}Z`);
    start = end;
  }
  return (
    <figure
      {...props}
      aria-label={props['aria-label'] ?? `Code 128 barcode: ${value}`}
      data-slot="ticket-barcode"
      className={cn(
        'm-0 mx-auto w-fit max-w-full rounded-lg p-3 text-foreground',
        'opacity-100 blur-none transition-[opacity,filter] duration-500 ease-out starting:opacity-0 motion-safe:starting:blur-[6px] motion-reduce:transition-none motion-reduce:starting:opacity-100 motion-reduce:starting:blur-none',
        className,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${bits.length + quietZone * 2} ${barHeight}`}
        width={(bits.length + quietZone * 2) * 2}
        className="block h-auto max-w-full"
        shapeRendering="crispEdges"
      >
        <path fill="currentColor" d={paths.join('')} />
      </svg>
      {showValue && (
        <figcaption
          aria-hidden="true"
          className="mt-2 break-words text-center font-mono text-xs tracking-[0.18em] [overflow-wrap:anywhere]"
        >
          {value}
        </figcaption>
      )}
    </figure>
  );
}

export type { TicketBarcodeProps, TicketCardHeaderProps, TicketCardProps };
export {
  TicketBarcode,
  TicketCard,
  TicketCardBarcode,
  TicketCardContent,
  TicketCardDescription,
  TicketCardDetail,
  TicketCardDetails,
  TicketCardFooter,
  TicketCardHeader,
  TicketCardIcon,
  TicketCardLabel,
  TicketCardPayment,
  TicketCardStub,
  TicketCardTitle,
  TicketCardValue,
};

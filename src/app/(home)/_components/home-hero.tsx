import Link from 'next/link';
import { Badge } from '@/components/library/badge';
import { buttonVariants } from '@/components/library/button';
import { ArrowUpRightIcon } from '@/components/library/soft-icons';

function HomeHero() {
  return (
    <div className="mx-auto w-full">
      <Badge
        variant="outline"
        size="sm"
        icon={null}
        className="relative mb-5 gap-2 bg-background/70 backdrop-blur-xs"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 -top-px h-px bg-gradient-to-r from-transparent via-foreground/55 to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 -bottom-px h-px bg-gradient-to-r from-transparent via-foreground/40 to-transparent"
        />
        <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
        Built on Vercel’s UI SDK
      </Badge>
      <h1 className="font-serif text-balance text-4xl leading-[1.04] font-medium tracking-tight sm:text-6xl xl:text-7xl">
        Tactile React UI. <span className="text-muted-foreground">Your theme. Agent-ready.</span>
      </h1>
      <p className="mt-6 max-w-lg font-sans text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
        Open-source components built on <b>Vercel’s UI SDK</b> with pure CSS motion, adaptive mobile
        sheets, and live Agent inspection. Copy the source and make it yours.
      </p>
      <div className="mt-8 flex flex-col gap-3 md:flex-row">
        <Link
          href="/docs/components"
          className={buttonVariants({ size: 'lg', className: 'w-full md:w-auto' })}
        >
          Explore components <ArrowUpRightIcon aria-hidden="true" data-icon="inline-end" />
        </Link>
        <Link
          href="/docs/getting-started"
          className={buttonVariants({
            size: 'lg',
            variant: 'secondary',
            className: 'w-full md:w-auto',
          })}
        >
          Get started
        </Link>
      </div>
      <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
        <span>Open source</span>
        <span aria-hidden="true">·</span>
        <span>Consistent UI</span>
        <span aria-hidden="true">·</span>
        <span>shadcn compatible</span>
        <span aria-hidden="true">·</span>
        <span>Agent inspector</span>
      </p>
    </div>
  );
}

export { HomeHero };

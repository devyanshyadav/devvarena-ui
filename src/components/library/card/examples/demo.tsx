// biome-ignore-all lint/performance/noImgElement: Framework-independent examples use local static brand SVGs.
'use client';

import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeaderCaption,
  CardHeaderText,
  CardMedia,
  CardSubtitle,
  CardTitle,
} from '@/components/library/card';
import { DvArrowUpRight, DvBookmark, DvMapPin } from '@/components/library/dv-icons';

function CardDemo() {
  return (
    <Card aria-label="Motion Designer at Linear">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px start-6 h-0.5 w-10 rounded-full bg-[var(--card-accent,var(--primary))] opacity-60 shadow-[0_1px_3px_color-mix(in_oklab,var(--card-accent,var(--primary))_12%,transparent)]"
      />
      <span
        aria-hidden="true"
        data-slot="card-finish"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] bg-[linear-gradient(135deg,rgb(255_255_255/0.16),transparent_36%,transparent_72%,rgb(0_0_0/0.015)),linear-gradient(90deg,transparent,color-mix(in_oklab,var(--foreground)_22%,var(--background))_35%,var(--background)_50%,color-mix(in_oklab,var(--foreground)_16%,var(--background))_65%,transparent),linear-gradient(115deg,transparent_42%,rgb(255_255_255/0.14)_50%,transparent_58%)] bg-size-[100%_100%,80%_1px,55%_45%] bg-position-[0_0,center_0,-50%_-50%] bg-no-repeat transition-[opacity,filter] duration-700 ease-out motion-safe:group-hover/card:opacity-100 motion-safe:group-hover/card:brightness-110 motion-safe:group-focus-within/card:opacity-100 motion-safe:group-focus-within/card:brightness-110 motion-reduce:transition-none opacity-90 dark:opacity-40 dark:motion-safe:group-hover/card:opacity-55 dark:motion-safe:group-focus-within/card:opacity-55"
      />
      <CardHeader>
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <CardMedia>
            <img
              width={24}
              height={24}
              src="/brand-icons/linear.svg"
              alt=""
              aria-hidden="true"
              className="size-6 object-contain invert dark:invert-0"
            />
          </CardMedia>
          <CardHeaderText>
            <CardSubtitle>Linear</CardSubtitle>
            <CardHeaderCaption>Recently posted</CardHeaderCaption>
          </CardHeaderText>
        </div>
        <Button
          type="button"
          size="sm"
          variant="tertiary"
          aria-label="Save Motion Designer at Linear"
        >
          <span className="hidden md:inline">Saved</span>
          <DvBookmark aria-hidden="true" className="size-3.5 fill-current" />
        </Button>
      </CardHeader>
      <CardContent>
        <CardTitle>Motion Designer</CardTitle>
        <ul aria-label="Job details" className="m-0 mt-2 flex list-none flex-wrap gap-2 p-0">
          <li className="flex min-w-0 max-w-full">
            <Badge status="neutral" size="sm" variant="soft" icon={null}>
              Part-time
            </Badge>
          </li>
          <li className="flex min-w-0 max-w-full">
            <Badge status="neutral" size="sm" variant="soft" icon={null}>
              Remote
            </Badge>
          </li>
        </ul>
        <CardDescription>
          Help shape thoughtful motion for everyday tools. Flexible hours across time zones.
        </CardDescription>
      </CardContent>
      <CardFooter>
        <div className="min-w-0 md:flex-1">
          <p className="break-words text-lg font-semibold leading-tight tracking-[-0.025em] tabular-nums">
            $90 / hour
          </p>
          <p className="mt-1 flex items-center gap-1 text-xs leading-relaxed text-muted-foreground">
            <DvMapPin aria-hidden="true" className="size-3.5 shrink-0 opacity-70" />
            <span className="min-w-0 break-words">Worldwide</span>
          </p>
        </div>
        <Button
          className="w-full md:w-auto"
          render={
            <a href="mailto:careers@linear.app" aria-label="Motion Designer at Linear: Apply now" />
          }
        >
          Apply now
          <DvArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
        </Button>
      </CardFooter>
    </Card>
  );
}

export { CardDemo };

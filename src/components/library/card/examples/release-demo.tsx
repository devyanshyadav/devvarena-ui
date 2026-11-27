'use client';

import { Badge } from '@/components/library/badge';
import { Button, buttonVariants } from '@/components/library/button';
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
import { ClockIcon, SparkleIcon } from '@/components/library/soft-icons';
import { cn } from '@/lib/utils';

function CardReleaseDemo() {
  return (
    <Card aria-label="Compound cards refresh release note">
      <CardHeader className="bg-muted/40">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <CardMedia className="bg-primary text-primary-foreground">
            <SparkleIcon />
          </CardMedia>
          <CardHeaderText>
            <CardSubtitle>Design system</CardSubtitle>
            <CardHeaderCaption>
              <time dateTime="2026-11-12">Shipped Tuesday</time>
            </CardHeaderCaption>
          </CardHeaderText>
        </div>
        <Badge status="success" size="sm" variant="soft">
          v2.4
        </Badge>
      </CardHeader>
      <CardContent>
        <CardTitle as="h2">Compound cards refresh</CardTitle>
        <CardDescription>
          Header, body, and footer regions now share one inset column. Compose only the parts your
          surface needs—feeds, releases, and dashboards use the same root.
        </CardDescription>
      </CardContent>
      <CardFooter className="gap-3">
        <div className="flex shrink-0 items-center gap-1.5 text-xs leading-relaxed text-muted-foreground">
          <ClockIcon aria-hidden="true" className="size-3.5 shrink-0 opacity-80" />
          <span>12 min read</span>
        </div>
        <div className="grid w-full grid-cols-2 gap-2 md:w-auto">
          <Button variant="secondary" size="sm" className="min-w-0 w-full ">
            View diff
          </Button>
          <a
            href="/docs/components/card"
            aria-label="Read the card release notes"
            className={cn(buttonVariants({ size: 'sm' }), 'min-w-0 w-full')}
          >
            Read changelog
          </a>
        </div>
      </CardFooter>
    </Card>
  );
}

export { CardReleaseDemo };

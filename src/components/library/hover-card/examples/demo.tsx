'use client';

import {
  HoverCard,
  HoverCardArrow,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/library/hover-card';

function HoverCardDemo() {
  return (
    <div className="text-sm text-muted-foreground">
      Published in the{' '}
      <HoverCard>
        <HoverCardTrigger href="/docs/getting-started">Getting Started guide</HoverCardTrigger>
        <HoverCardContent>
          <p className="m-0 font-semibold">Getting Started</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Install your first component, apply your theme, and set up optional agent controls.
          </p>
          <HoverCardArrow />
        </HoverCardContent>
      </HoverCard>
      .
    </div>
  );
}

export { HoverCardDemo };

'use client';

import Link from 'next/link';
import { useState } from 'react';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/library/hover-card';

function HoverCardControlledDemo() {
  const [open, setOpen] = useState(false);

  return (
    <HoverCard open={open} onOpenChange={setOpen} delay={300} closeDelay={150}>
      <HoverCardTrigger render={<Link href="/docs/components/button" />}>
        Button API reference
      </HoverCardTrigger>
      <HoverCardContent align="start" keepMounted>
        <p className="m-0 font-semibold">Button</p>
        <p className="mt-1 text-muted-foreground">
          See supported sizes, variants, and pending states before opening the docs.
        </p>
      </HoverCardContent>
    </HoverCard>
  );
}

export { HoverCardControlledDemo };

'use client';

import { useState } from 'react';
import {
  HoverCard,
  HoverCardContent,
  type HoverCardSize,
  HoverCardTrigger,
} from '@/components/library/hover-card';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';

function HoverCardSizesDemo() {
  const [size, setSize] = useState<HoverCardSize>('md');

  return (
    <ExampleSizeLayout label="Hover card size" size={size} onSizeChange={setSize}>
      <HoverCard>
        <HoverCardTrigger href="/docs/components">Component catalog</HoverCardTrigger>
        <HoverCardContent size={size}>
          <p className="m-0 font-semibold">Component catalog</p>
          <p className="mt-1 text-muted-foreground">
            Browse live examples and copy components into your app.
          </p>
        </HoverCardContent>
      </HoverCard>
    </ExampleSizeLayout>
  );
}

export { HoverCardSizesDemo };

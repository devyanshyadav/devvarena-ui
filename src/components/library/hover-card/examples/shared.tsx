'use client';

import { useState } from 'react';
import {
  createHoverCardController,
  HoverCard,
  HoverCardArrow,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/library/hover-card';

const resources = [
  {
    href: '/docs/components',
    title: 'Components',
    description: 'Try each component and see the code behind its examples.',
  },
  {
    href: '/docs/icons',
    title: 'Icons',
    description: 'Browse the icon collection and copy individual SVGs.',
  },
  {
    href: '/docs/illustrations',
    title: 'Illustrations',
    description: 'Find artwork for onboarding, uploads, and empty states.',
  },
];

type Resource = (typeof resources)[number];

function HoverCardSharedDemo() {
  const [controller] = useState(() => createHoverCardController<Resource>());

  return (
    <HoverCard controller={controller} delay={200} closeDelay={120}>
      <div className="flex flex-wrap flex-col justify-center gap-4 text-sm">
        {resources.map((resource) => (
          <HoverCardTrigger
            key={resource.href}
            href={resource.href}
            controller={controller}
            payload={resource}
          >
            {resource.title}
          </HoverCardTrigger>
        ))}
      </div>
      <HoverCardContent<Resource> side="left" align="center">
        {({ payload }) =>
          payload && (
            <>
              <p className="m-0 font-semibold">{payload.title}</p>
              <p className="mt-1 text-muted-foreground">{payload.description}</p>
              <HoverCardArrow />
            </>
          )
        }
      </HoverCardContent>
    </HoverCard>
  );
}

export { HoverCardSharedDemo };

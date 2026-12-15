'use client';

import { type ReactNode, useState } from 'react';
import {
  createHoverCardController,
  HoverCard,
  HoverCardContent,
} from '@/components/library/hover-card';

type ChangelogPreview = {
  title: string;
  description?: string;
};

function ChangelogLinkPreviews({ children }: { children: ReactNode }) {
  const [controller] = useState(() => createHoverCardController<ChangelogPreview>());

  return (
    <HoverCard controller={controller} delay={200}>
      {children}
      <HoverCardContent<ChangelogPreview> side="top" align="start" className="w-64 p-3">
        {({ payload }) =>
          payload && (
            <>
              <p className="m-0 font-medium">{payload.title}</p>
              {payload.description && (
                <p className="mt-1 mb-0 text-xs leading-relaxed text-muted-foreground">
                  {payload.description}
                </p>
              )}
            </>
          )
        }
      </HoverCardContent>
    </HoverCard>
  );
}

export { ChangelogLinkPreviews };

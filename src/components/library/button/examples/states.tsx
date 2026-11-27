'use client';

import { useId } from 'react';
import { Button } from '@/components/library/button';

function ButtonStatesDemo() {
  const reasonId = useId();
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button
        onClick={() => new Promise<void>((resolve) => setTimeout(resolve, 1500))}
        pendingAnnouncement="Saving changes"
      >
        Save changes
      </Button>
      <Button disabled>Unavailable</Button>
      <div className="grid gap-1">
        <Button variant="outline" disabled focusableWhenDisabled aria-describedby={reasonId}>
          Publish
        </Button>
        <p id={reasonId} className="text-xs text-muted-foreground">
          Add a title before publishing.
        </p>
      </div>
      <Button variant="outline" render={<a href="/docs/getting-started" />}>
        Getting started
      </Button>
      <Button variant="secondary" loading>
        Preparing export
      </Button>
    </div>
  );
}

export { ButtonStatesDemo };

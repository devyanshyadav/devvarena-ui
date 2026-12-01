'use client';

import { useState } from 'react';
import { Badge, type BadgeStatus } from '@/components/library/badge';
import { Button } from '@/components/library/button';

const stages: BadgeStatus[] = ['neutral', 'progress', 'warning', 'success', 'error'];

export function BadgeInteractiveDemo() {
  const [stage, setStage] = useState(0);
  const status = stages[stage];
  return (
    <div className="flex max-w-md flex-col items-center gap-5">
      <Badge
        status={status}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={
          status === 'progress'
            ? '[&_[data-slot=badge-icon]]:motion-safe:animate-spin'
            : undefined
        }
      />
      <div className="flex flex-wrap justify-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setStage((value) => Math.min(value + 1, stages.length - 1))}
          disabled={stage === stages.length - 1}
        >
          Next status
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setStage(0)} disabled={stage === 0}>
          Reset
        </Button>
      </div>
    </div>
  );
}

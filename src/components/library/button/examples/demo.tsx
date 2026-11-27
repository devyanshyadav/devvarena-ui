'use client';

import { Button } from '@/components/library/button';
import { DvArrowUpRight as ArrowUpRight } from '@/components/library/dv-icons';

function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Button size="lg">
        Continue <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
      </Button>
      <Button size="lg" variant="secondary">
        Not now
      </Button>
    </div>
  );
}

export { ButtonDemo };

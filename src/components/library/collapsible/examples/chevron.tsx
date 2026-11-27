'use client';

import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/components/library/collapsible';

export function CollapsibleChevronDemo() {
  return (
    <Collapsible variant="card" size="sm" className="w-full max-w-sm">
      <div className="flex items-center justify-between gap-2 ps-3">
        <h3 className="text-sm font-medium">Shipping address</h3>
        <CollapsibleTrigger iconOnly aria-label="Toggle shipping address" />
      </div>
      <CollapsiblePanel separator>
        221 Baker Street
        <br />
        London NW1 6XE
      </CollapsiblePanel>
    </Collapsible>
  );
}

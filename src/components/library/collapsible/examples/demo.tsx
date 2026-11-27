'use client';

import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/components/library/collapsible';

export function CollapsibleDemo() {
  return (
    <Collapsible variant="card" className="w-full max-w-sm">
      <CollapsibleTrigger>
        Order details
        <span className="block text-xs font-normal text-muted-foreground">2 items · $66.00</span>
      </CollapsibleTrigger>
      <CollapsiblePanel separator>
        <ul className="grid gap-2">
          <li className="flex justify-between gap-2">
            <span>Linen shirt</span>
            <span>$48.00</span>
          </li>
          <li className="flex justify-between gap-2">
            <span>Canvas tote</span>
            <span>$18.00</span>
          </li>
        </ul>
      </CollapsiblePanel>
    </Collapsible>
  );
}

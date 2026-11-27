'use client';

import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/components/library/collapsible';

export function CollapsibleStatesDemo() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Collapsible variant="card">
        <CollapsibleTrigger>Where is the confirmation code?</CollapsibleTrigger>
        <CollapsiblePanel hiddenUntilFound separator>
          Your confirmation code is in the receipt email.
        </CollapsiblePanel>
      </Collapsible>
      <Collapsible variant="card" disabled>
        <CollapsibleTrigger>Billing settings</CollapsibleTrigger>
        <CollapsiblePanel>Billing settings are currently unavailable.</CollapsiblePanel>
      </Collapsible>
    </div>
  );
}

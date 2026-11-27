'use client';

import { useState } from 'react';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/components/library/collapsible';
import { Input } from '@/components/library/input';

export function CollapsibleControlledDemo() {
  const [open, setOpen] = useState(false);
  return (
    <Collapsible open={open} onOpenChange={setOpen} variant="card" className="w-full max-w-sm">
      <CollapsibleTrigger>{open ? 'Hide project note' : 'Edit project note'}</CollapsibleTrigger>
      <CollapsiblePanel keepMounted separator>
        <Input label="Project note" defaultValue="Review the handoff on Friday." />
      </CollapsiblePanel>
    </Collapsible>
  );
}

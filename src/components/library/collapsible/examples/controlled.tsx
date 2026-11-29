'use client';

import { useId, useState } from 'react';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/components/library/collapsible';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';

export function CollapsibleControlledDemo() {
  const fieldId = useId();
  const [open, setOpen] = useState(false);
  return (
    <Collapsible open={open} onOpenChange={setOpen} variant="card" className="w-full max-w-sm">
      <CollapsibleTrigger>{open ? 'Hide project note' : 'Edit project note'}</CollapsibleTrigger>
      <CollapsiblePanel keepMounted separator>
        <div className="relative grid w-full min-w-0 gap-2">
          <Label htmlFor={`${fieldId}-1`}>{'Project note'}</Label>
          <Input id={`${fieldId}-1`} defaultValue="Review the handoff on Friday." />
        </div>
      </CollapsiblePanel>
    </Collapsible>
  );
}

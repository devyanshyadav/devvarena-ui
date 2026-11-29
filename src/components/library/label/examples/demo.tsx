'use client';

import { useId } from 'react';
import { Checkbox } from '@/components/library/checkbox';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';

function LabelDemo() {
  const emailId = useId();

  return (
    <div className="grid w-full max-w-xs gap-5">
      <div className="grid gap-2">
        <Label htmlFor={emailId} className="text-sm font-medium">
          Work email
        </Label>
        <Input id={emailId} type="email" placeholder="you@example.com" />
      </div>
      <Label className="flex items-center gap-2 text-sm">
        <Checkbox />
        Send me release notes
      </Label>
    </div>
  );
}

export { LabelDemo };

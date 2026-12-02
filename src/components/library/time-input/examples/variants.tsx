'use client';

import { Label } from '@/components/library/label';
import { TimeInput } from '@/components/library/time-input';

const variants = ['filled', 'outline', 'ghost', 'underline'] as const;

function TimeInputVariantsDemo() {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {variants.map((variant) => (
        <div key={variant} className="grid justify-items-start gap-1.5">
          <Label htmlFor={`time-input-${variant}`} className="capitalize">
            {variant}
          </Label>
          <TimeInput id={`time-input-${variant}`} variant={variant} defaultValue="09:30" />
        </div>
      ))}
    </div>
  );
}

export { TimeInputVariantsDemo };

'use client';

import { DateInput } from '@/components/library/date-input';
import { Label } from '@/components/library/label';

const variants = ['filled', 'outline', 'ghost', 'underline'] as const;

function DateInputVariantsDemo() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {variants.map((variant) => (
        <div key={variant} className="grid justify-items-start gap-1.5">
          <Label htmlFor={`date-input-${variant}`} className="capitalize">
            {variant}
          </Label>
          <DateInput id={`date-input-${variant}`} variant={variant} defaultValue="2026-11-02" />
        </div>
      ))}
    </div>
  );
}

export { DateInputVariantsDemo };

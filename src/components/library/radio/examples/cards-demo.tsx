'use client';

import { useId, useState } from 'react';
import { Label } from '@/components/library/label';
import { Radio, RadioGroup, RadioIndicator } from '@/components/library/radio';

const plans = [
  { value: 'personal', label: 'Personal', detail: 'For your own projects.' },
  { value: 'team', label: 'Team', detail: 'For a shared workspace.' },
] as const;
type Plan = (typeof plans)[number]['value'];

function RadioCardsDemo() {
  const id = useId();
  const [plan, setPlan] = useState<Plan | null>('personal');

  return (
    <fieldset className="w-full max-w-sm">
      <legend id={id} className="mb-3 font-medium">
        Workspace plan
      </legend>
      <RadioGroup
        aria-labelledby={id}
        value={plan}
        onValueChange={setPlan}
        loop={false}
        className="grid gap-2"
      >
        {plans.map(({ value, label, detail }) => (
          <Label
            key={value}
            htmlFor={`${id}-${value}`}
            className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-border bg-card p-3 has-[[data-checked]]:border-primary/50 has-[[data-checked]]:bg-primary/5"
          >
            <span className="grid gap-1 text-sm">
              <span className="font-medium">{label}</span>
              <span className="text-muted-foreground">{detail}</span>
            </span>
            <Radio id={`${id}-${value}`} value={value}>
              <RadioIndicator />
            </Radio>
          </Label>
        ))}
      </RadioGroup>
    </fieldset>
  );
}

export { RadioCardsDemo };

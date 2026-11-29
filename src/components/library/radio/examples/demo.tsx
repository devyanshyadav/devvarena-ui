'use client';

import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import { useId } from 'react';
import { Label } from '@/components/library/label';
import { Radio, RadioGroup, RadioIndicator } from '@/components/library/radio';

const speeds = [
  { value: 'standard', label: 'Standard' },
  { value: 'express', label: 'Express' },
  { value: 'overnight', label: 'Overnight', disabled: true },
];

function RadioDemo() {
  const id = useId();

  return (
    <Field className="grid gap-3">
      <FieldLabel className="font-medium">Shipping speed</FieldLabel>
      <FieldDescription className="text-sm text-muted-foreground">
        Choose how soon your order should arrive.
      </FieldDescription>
      <RadioGroup className="grid gap-2" defaultValue="standard">
        {speeds.map(({ value, label, disabled }) => (
          <Label
            className="flex cursor-pointer items-center gap-2 text-sm has-data-disabled:cursor-not-allowed has-data-disabled:opacity-60"
            htmlFor={`${id}-${value}`}
            key={value}
          >
            <Radio id={`${id}-${value}`} value={value} disabled={disabled}>
              <RadioIndicator />
            </Radio>
            {label}
          </Label>
        ))}
      </RadioGroup>
    </Field>
  );
}

export { RadioDemo };

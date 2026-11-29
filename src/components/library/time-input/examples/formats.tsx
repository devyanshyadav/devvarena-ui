'use client';

import { Field, FieldLabel } from '@ui-sdk/react/field';
import { TimeInput } from '@/components/library/time-input';

export function TimeInputFormatsDemo() {
  return (
    <div className="flex flex-wrap items-end gap-5">
      <Field>
        <FieldLabel className="mb-2 block text-sm font-medium">12-hour clock</FieldLabel>
        <TimeInput size="xs" hourCycle={12} defaultValue="18:45" />
      </Field>
      <Field>
        <FieldLabel className="mb-2 block text-sm font-medium">24-hour clock</FieldLabel>
        <TimeInput size="sm" hourCycle={24} defaultValue="18:45" />
      </Field>
      <Field>
        <FieldLabel className="mb-2 block text-sm font-medium">With seconds</FieldLabel>
        <TimeInput size="lg" hourCycle={24} granularity="second" defaultValue="18:45:30" />
      </Field>
    </div>
  );
}

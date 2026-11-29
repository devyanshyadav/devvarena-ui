'use client';

import { Field, FieldLabel } from '@ui-sdk/react/field';
import { TimeInput } from '@/components/library/time-input';

export function TimeInputDemo() {
  return (
    <Field>
      <FieldLabel className="mb-2 block text-sm font-medium">Meeting time</FieldLabel>
      <TimeInput defaultValue="09:30" />
    </Field>
  );
}

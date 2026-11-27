'use client';

import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import { useState } from 'react';
import { Button } from '@/components/library/button';
import { TimeInput } from '@/components/library/time-input';

export function TimeInputFormDemo() {
  const [submitted, setSubmitted] = useState('');

  return (
    <form
      className="flex w-full max-w-sm flex-col items-start gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get('appointment') ?? ''));
      }}
      onReset={() => setSubmitted('')}
    >
      <Field>
        <FieldLabel className="mb-2 block text-sm font-medium">Appointment time</FieldLabel>
        <TimeInput name="appointment" defaultValue="10:00" min="09:00" max="17:30" required />
        <FieldDescription className="mt-1 block text-sm text-muted-foreground">
          Choose a time between 9:00 AM and 5:30 PM.
        </FieldDescription>
      </Field>
      <div className="flex flex-wrap gap-2">
        <Button type="submit" size="sm">
          Save time
        </Button>
        <Button type="reset" size="sm" variant="ghost">
          Reset
        </Button>
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        {submitted && `Submitted: ${submitted}`}
      </p>
    </form>
  );
}

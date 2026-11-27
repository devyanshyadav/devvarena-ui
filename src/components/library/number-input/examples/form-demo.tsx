'use client';

import { Field, FieldError, FieldLabel } from '@ui-sdk/react/field';
import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from '@/components/library/number-input';

function NumberInputFormDemo() {
  const [saved, setSaved] = useState<string | null>(null);

  return (
    <form
      className="grid w-full max-w-xs gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        const guests = new FormData(event.currentTarget).get('guests');
        if (typeof guests === 'string') setSaved(guests);
      }}
      onReset={() => setSaved(null)}
    >
      <Field className="grid gap-2">
        <FieldLabel className="text-sm font-medium">Guests</FieldLabel>
        <NumberInput name="guests" min={1} max={20} required>
          <NumberInputGroup>
            <NumberInputDecrement />
            <NumberInputControl placeholder="Enter a number" />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
        <FieldError match="valueMissing" className="text-sm text-destructive">
          Enter the number of guests.
        </FieldError>
      </Field>
      <div className="flex flex-wrap gap-2">
        <Button type="submit">Save guests</Button>
        <Button type="reset" variant="outline">
          Reset guests
        </Button>
      </div>
      {saved !== null && (
        <output className="text-sm text-muted-foreground">Saved guests: {saved}</output>
      )}
    </form>
  );
}

export { NumberInputFormDemo };

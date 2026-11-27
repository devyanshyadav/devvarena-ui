'use client';

import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from '@/components/library/number-input';

function NumberInputDemo() {
  return (
    <Field className="grid w-full max-w-56 gap-2">
      <FieldLabel className="text-sm font-medium">Quantity</FieldLabel>
      <NumberInput defaultValue={2} min={1} max={12}>
        <NumberInputGroup>
          <NumberInputDecrement />
          <NumberInputControl />
          <NumberInputIncrement />
        </NumberInputGroup>
      </NumberInput>
      <FieldDescription className="text-xs text-muted-foreground">
        Choose 1 to 12 items.
      </FieldDescription>
    </Field>
  );
}

export { NumberInputDemo };

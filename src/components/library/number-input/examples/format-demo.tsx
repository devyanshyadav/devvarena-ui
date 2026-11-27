'use client';

import { Field, FieldLabel } from '@ui-sdk/react/field';
import { useState } from 'react';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
} from '@/components/library/number-input';

function NumberInputFormatDemo() {
  const [value, setValue] = useState<number | null>(12.5);
  const [committed, setCommitted] = useState<number | null>(12.5);

  return (
    <Field className="grid w-full max-w-56 gap-2">
      <NumberInput
        value={value}
        onValueChange={setValue}
        onValueCommit={setCommitted}
        min={0}
        step={0.5}
        smallStep={0.1}
        largeStep={5}
        wheel
        locale="de-DE"
        format={{ style: 'currency', currency: 'EUR' }}
      >
        <NumberInputScrubArea pixelsPerStep={8} className="inline-flex items-center gap-2">
          <FieldLabel className="cursor-inherit text-sm font-medium">Unit price</FieldLabel>
          <span aria-hidden="true" className="text-muted-foreground">
            ↔
          </span>
          <NumberInputScrubAreaCursor />
        </NumberInputScrubArea>
        <NumberInputGroup>
          <NumberInputDecrement />
          <NumberInputControl />
          <NumberInputIncrement />
        </NumberInputGroup>
      </NumberInput>
      <output className="text-xs text-muted-foreground">
        Last committed: {committed ?? 'Empty'}
      </output>
    </Field>
  );
}

export { NumberInputFormatDemo };

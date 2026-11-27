'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  createNumberInputController,
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from '@/components/library/number-input';

function NumberInputStatesDemo() {
  const [controller] = useState(createNumberInputController);

  return (
    <div className="grid w-full max-w-sm grid-cols-2 items-center gap-3">
      {(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
        <NumberInput
          key={size}
          size={size}
          defaultValue={3}
          disabled={size === 'xs'}
          readOnly={size === 'sm'}
          controller={size === 'lg' ? controller : undefined}
        >
          <NumberInputGroup>
            <NumberInputDecrement />
            <NumberInputControl
              aria-label={
                size === 'xs'
                  ? 'Disabled quantity'
                  : size === 'sm'
                    ? 'Read-only quantity'
                    : `${size} quantity`
              }
            />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
      ))}
      <Button
        className="col-span-2 justify-self-start"
        variant="outline"
        onClick={() => controller.focus()}
      >
        Focus large input
      </Button>
      <NumberInput
        className="col-span-2"
        defaultValue={21}
        format={{ style: 'unit', unit: 'celsius' }}
      >
        <NumberInputGroup>
          <NumberInputControl aria-label="Temperature" render={<input className="text-start" />} />
        </NumberInputGroup>
      </NumberInput>
    </div>
  );
}

export { NumberInputStatesDemo };

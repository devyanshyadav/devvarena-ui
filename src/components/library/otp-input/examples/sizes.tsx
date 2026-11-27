'use client';

import { useState } from 'react';
import { OTPInput, OTPInputGroup, OTPInputSlot } from '@/components/library/otp-input';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function OTPInputSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');
  return (
    <ExampleSizeLayout label="Otp input size" size={size} onSizeChange={setSize}>
      <OTPInput size={size} maxLength={4} aria-label="Access code">
        <OTPInputGroup>
          {[0, 1, 2, 3].map((index) => (
            <OTPInputSlot key={index} index={index} />
          ))}
        </OTPInputGroup>
      </OTPInput>
    </ExampleSizeLayout>
  );
}

export { OTPInputSizesDemo };

'use client';

import { useState } from 'react';
import {
  PasswordInput,
  PasswordInputControl,
  type PasswordInputSize,
  PasswordInputToggle,
} from '@/components/library/password-input';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';

export function PasswordInputSizesDemo() {
  const [size, setSize] = useState<PasswordInputSize>('md');

  return (
    <ExampleSizeLayout label="Password input size" size={size} onSizeChange={setSize}>
      <div className="w-full max-w-xs">
        <PasswordInput size={size} defaultValue="correct-horse-battery">
          <PasswordInputControl aria-label="Password" placeholder="Enter password" />
          <PasswordInputToggle />
        </PasswordInput>
      </div>
    </ExampleSizeLayout>
  );
}

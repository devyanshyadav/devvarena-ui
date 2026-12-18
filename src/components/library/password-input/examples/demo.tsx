'use client';

import { useState } from 'react';
import { Label } from '@/components/library/label';
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from '@/components/library/password-input';

export function PasswordInputDemo() {
  const [value, setValue] = useState('devvarena-2026');

  return (
    <div className="mx-auto w-full max-w-xs space-y-2">
      <Label htmlFor="password-input-demo">Password</Label>
      <PasswordInput
        value={value}
        onValueChange={(next) => setValue(next)}
        autoComplete="current-password"
      >
        <PasswordInputControl id="password-input-demo" placeholder="Enter your password" />
        <PasswordInputToggle />
      </PasswordInput>
    </div>
  );
}

'use client';

import { Label } from '@/components/library/label';
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
  type PasswordInputVariant,
} from '@/components/library/password-input';

const variants: PasswordInputVariant[] = ['filled', 'outline', 'ghost', 'underline'];

export function PasswordInputVariantsDemo() {
  return (
    <div className="mx-auto grid w-full max-w-md gap-4 sm:grid-cols-2">
      {variants.map((variant) => (
        <div key={variant} className="space-y-1.5">
          <Label htmlFor={`password-variant-${variant}`} className="capitalize">
            {variant}
          </Label>
          <PasswordInput variant={variant} defaultValue="secret-key-01">
            <PasswordInputControl id={`password-variant-${variant}`} />
            <PasswordInputToggle />
          </PasswordInput>
        </div>
      ))}

      <div className="space-y-1.5 sm:col-span-2">
        <Label htmlFor="password-variant-text-toggle">Text toggle</Label>
        <PasswordInput defaultValue="token_live_98a2">
          <PasswordInputControl id="password-variant-text-toggle" />
          <PasswordInputToggle variant="secondary" size="xs">
            {({ visible }) => (visible ? 'Hide' : 'Show')}
          </PasswordInputToggle>
        </PasswordInput>
      </div>
    </div>
  );
}

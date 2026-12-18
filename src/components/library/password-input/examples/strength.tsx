'use client';

import { useState } from 'react';
import { Badge, type BadgeStatus } from '@/components/library/badge';
import { Checkbox } from '@/components/library/checkbox';
import { Label } from '@/components/library/label';
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from '@/components/library/password-input';
import { Progress, ProgressTrack } from '@/components/library/progress';
import { cn } from '@/lib/utils';

const rules = [
  { id: 'length', label: 'At least 8 characters', test: (v: string) => v.length >= 8 },
  {
    id: 'case',
    label: 'Uppercase and lowercase letters',
    test: (v: string) => /[a-z]/.test(v) && /[A-Z]/.test(v),
  },
  { id: 'number', label: 'At least one number', test: (v: string) => /\d/.test(v) },
  {
    id: 'symbol',
    label: 'At least one symbol',
    test: (v: string) => /[^A-Za-z0-9]/.test(v),
  },
] as const;

const tiers: ReadonlyArray<{
  label: string;
  status: BadgeStatus;
  barToken: string;
}> = [
  { label: 'Enter password', status: 'neutral', barToken: '' },
  {
    label: 'Weak',
    status: 'error',
    barToken: '[--primary:var(--status-error,var(--destructive))]',
  },
  {
    label: 'Fair',
    status: 'warning',
    barToken: '[--primary:var(--status-warning,var(--color-amber-500))]',
  },
  {
    label: 'Good',
    status: 'info',
    barToken: '[--primary:var(--status-info,var(--color-blue-500))]',
  },
  {
    label: 'Strong',
    status: 'success',
    barToken: '[--primary:var(--status-success,var(--color-emerald-500))]',
  },
];

export function PasswordInputStrengthDemo() {
  const [value, setValue] = useState('Devvarena9!');
  const passedCount = rules.filter((rule) => rule.test(value)).length;
  const tier = tiers[value.length === 0 ? 0 : Math.max(1, passedCount)];

  return (
    <div className="mx-auto w-full max-w-xs space-y-3">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="password-strength-demo">New password</Label>
          <Badge status={tier.status} size="xs" icon={null}>
            {tier.label}
          </Badge>
        </div>
        <PasswordInput
          value={value}
          onValueChange={(next) => setValue(next)}
          autoComplete="new-password"
        >
          <PasswordInputControl
            id="password-strength-demo"
            placeholder="Create a strong password"
            aria-describedby="password-strength-rules"
          />
          <PasswordInputToggle />
        </PasswordInput>
      </div>

      <Progress
        variant="segmented"
        size="xs"
        value={passedCount}
        max={rules.length}
        aria-label="Password strength"
        aria-valuetext={tier.label}
        className={tier.barToken}
      >
        <ProgressTrack segments={rules.length} />
      </Progress>

      <ul id="password-strength-rules" className="space-y-1.5 text-xs">
        {rules.map((rule) => {
          const met = rule.test(value);
          return (
            <li
              key={rule.id}
              className={cn(
                'flex items-center gap-2 transition-colors duration-150 motion-reduce:transition-none',
                met ? 'text-foreground' : 'text-muted-foreground',
              )}
            >
              <Checkbox size="xs" checked={met} readOnly aria-label={rule.label} />
              <span>{rule.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

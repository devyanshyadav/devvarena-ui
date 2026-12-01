'use client';

import { useState } from 'react';
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '@/components/library/alert';
import { Label } from '@/components/library/label';
import { Switch } from '@/components/library/switch';
import { Toggle, ToggleGroup } from '@/components/library/toggle';

const tones = ['neutral', 'info', 'success', 'warning', 'error'] as const;
type Tone = (typeof tones)[number];

const variants = [
  {
    variant: 'outline',
    title: 'Quiet and clear',
  },
  {
    variant: 'soft',
    title: 'A softer signal',
  },
  {
    variant: 'accent',
    title: 'A little color, in balance',
  },
  {
    variant: 'stripe',
    title: 'Status stripe',
  },
] as const;

function AlertSurfacesDemo() {
  const [tone, setTone] = useState<Tone>('success');
  const [compact, setCompact] = useState(false);

  return (
    <div className="flex w-full max-w-4xl flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ToggleGroup
          size="sm"
          aria-label="Alert tone"
          value={[tone]}
          onValueChange={(next) => {
            if (next[0]) setTone(next[0]);
          }}
          deselectable={false}
        >
          {tones.map((item) => (
            <Toggle key={item} value={item} className="capitalize">
              {item}
            </Toggle>
          ))}
        </ToggleGroup>
        <div className="flex items-center gap-2">
          <Switch id="alert-surfaces-compact" checked={compact} onCheckedChange={setCompact} />
          <Label htmlFor="alert-surfaces-compact">Compact</Label>
        </div>
      </div>
      <br />
      <div className="grid gap-4 md:grid-cols-2">
        {variants.map(({ variant, title }) => (
          <Alert key={variant} variant={variant} tone={tone} compact={compact} role="presentation">
            {!(compact && variant === 'stripe') && <AlertIcon />}
            <AlertContent>
              <AlertTitle>{title}</AlertTitle>
              <AlertDescription>Your workspace is up to date.</AlertDescription>
            </AlertContent>
          </Alert>
        ))}
      </div>
    </div>
  );
}

export { AlertSurfacesDemo };

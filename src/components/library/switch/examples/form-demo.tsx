'use client';

import { Field, FieldDescription, FieldError, FieldLabel } from '@ui-sdk/react/field';
import { useState } from 'react';
import { Button } from '@/components/library/button';
import { Switch, SwitchThumb } from '@/components/library/switch';

function SwitchFormDemo() {
  const [status, setStatus] = useState('');

  return (
    <form
      className="w-full max-w-sm space-y-4"
      onReset={() => setStatus('')}
      onSubmit={(event) => {
        event.preventDefault();
        const choices = [...new FormData(event.currentTarget).keys()].join(', ');
        setStatus(`Saved preferences: ${choices}`);
      }}
    >
      <Field className="relative space-y-1 rounded-lg border border-border p-3 has-data-checked:border-primary/60">
        <div className="flex items-center justify-between gap-4">
          <FieldLabel className="text-sm font-medium after:absolute after:inset-0">
            Weekly digest
          </FieldLabel>
          <Switch size="sm" name="digest" defaultChecked>
            <SwitchThumb />
          </Switch>
        </div>
        <FieldDescription className="text-xs text-muted-foreground">
          A summary of your workspace activity every Monday.
        </FieldDescription>
      </Field>
      <Field className="space-y-1">
        <div className="flex min-h-11 items-center justify-between gap-4">
          <FieldLabel className="text-sm font-medium">Confirm preferences</FieldLabel>
          <Switch size="sm" name="confirmed" required>
            <SwitchThumb />
          </Switch>
        </div>
        <FieldError className="text-xs text-destructive" />
      </Field>
      <Field className="flex min-h-11 items-center justify-between gap-4 text-sm">
        <FieldLabel>Security alerts (managed)</FieldLabel>
        <Switch size="sm" name="security" defaultChecked readOnly>
          <SwitchThumb />
        </Switch>
      </Field>
      <div className="flex gap-2">
        <Button type="submit" size="sm">
          Save preferences
        </Button>
        <Button type="reset" size="sm" variant="outline">
          Reset
        </Button>
      </div>
      <p role="status" className="min-h-4 text-xs text-muted-foreground">
        {status}
      </p>
    </form>
  );
}

export { SwitchFormDemo };

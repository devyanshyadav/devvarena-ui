'use client';

import { Field, FieldError, FieldLabel } from '@ui-sdk/react/field';
import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  createOTPInputController,
  OTPInput,
  OTPInputGroup,
  OTPInputSlot,
} from '@/components/library/otp-input';

function OTPInputFormDemo() {
  const [controller] = useState(createOTPInputController);
  const [value, setValue] = useState('');
  const [message, setMessage] = useState('');

  return (
    <form
      className="grid justify-items-start gap-3"
      onReset={() => {
        setValue('');
        setMessage('');
      }}
      onSubmit={(event) => {
        event.preventDefault();
        const code = new FormData(event.currentTarget).get('code');
        setMessage(code === '0A2B' ? 'Code verified.' : 'Incorrect code. Try again.');
      }}
    >
      <Field className="grid gap-2">
        <FieldLabel className="text-sm font-medium">Access code</FieldLabel>
        <style href="otp-feedback" precedence="components">
          {
            '@keyframes otp-wobble{0%,100%{translate:0}20%,60%{translate:-4px}40%,80%{translate:4px}}'
          }
        </style>
        <OTPInput
          name="code"
          data-success={message === 'Code verified.' || undefined}
          aria-invalid={message === 'Incorrect code. Try again.' ? true : undefined}
          className="motion-safe:has-[input[aria-invalid=true]]:animate-[otp-wobble_280ms_ease-out]"
          value={value}
          onValueChange={(next) => {
            setValue(next);
            setMessage('');
          }}
          onValueCommit={() => setMessage('Code complete.')}
          maxLength={4}
          pattern="alphanumeric"
          controller={controller}
          required
        >
          <OTPInputGroup>
            {[0, 1, 2, 3].map((index) => (
              <OTPInputSlot
                index={index}
                key={index}
                className="group-data-success/otp:border-[var(--status-success,var(--color-emerald-500))] group-data-success/otp:data-active:ring-[color-mix(in_oklab,var(--status-success,var(--color-emerald-500))_25%,transparent)]"
              />
            ))}
          </OTPInputGroup>
        </OTPInput>
        <p className="text-xs text-muted-foreground">
          Try 0A2B to verify, or enter another four-character code to see the error.
        </p>
        <FieldError className="text-xs text-destructive">Enter all four characters.</FieldError>
      </Field>
      <div className="flex flex-wrap gap-2">
        <Button type="submit">Submit code</Button>
        <Button type="reset" variant="outline" onClick={() => controller.focus()}>
          Reset
        </Button>
      </div>
      <output className="text-xs text-muted-foreground">{message}</output>
    </form>
  );
}

export { OTPInputFormDemo };

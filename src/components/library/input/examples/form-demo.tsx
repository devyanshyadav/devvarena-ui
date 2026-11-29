'use client';

import { useId, useState } from 'react';
import { Alert, AlertContent, AlertIcon, AlertTitle } from '@/components/library/alert';
import { Button } from '@/components/library/button';
import { DvMail, DvUser } from '@/components/library/dv-icons';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';

export function InputFormDemo() {
  const fieldId = useId();
  const [confirmation, setConfirmation] = useState<string | null>(null);

  return (
    <form
      className="grid w-full max-w-md gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        setConfirmation(
          `Invite queued for ${String(values.get('fullName')).trim()} at ${String(values.get('email')).trim()}.`,
        );
      }}
    >
      {confirmation ? (
        <Alert duration={5000} tone="success" variant="soft">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>{confirmation}</AlertTitle>
          </AlertContent>
        </Alert>
      ) : null}

      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-1`}>{'Full name'}</Label>
        <Input
          id={`${fieldId}-1`}
          name="fullName"
          autoComplete="name"
          required
          pattern=".*\\S.*"
          icon={<DvUser />}
        />
      </div>

      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-2`}>{'Work email'}</Label>
        <Input
          id={`${fieldId}-2`}
          name="email"
          type="email"
          autoComplete="email"
          required
          icon={<DvMail />}
          description="We only use this to send the invite."
        />
      </div>

      <Button type="submit" className="w-full sm:w-auto">
        Send invite
      </Button>
    </form>
  );
}

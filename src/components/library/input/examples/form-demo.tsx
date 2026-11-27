'use client';

import { useState } from 'react';
import { Alert, AlertContent, AlertIcon, AlertTitle } from '@/components/library/alert';
import { Button } from '@/components/library/button';
import { Input } from '@/components/library/input';
import { MailIcon, UserIcon } from '@/components/library/soft-icons';

export function InputFormDemo() {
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

      <Input
        label="Full name"
        name="fullName"
        autoComplete="name"
        required
        pattern=".*\\S.*"
        icon={<UserIcon />}
      />

      <Input
        label="Work email"
        name="email"
        type="email"
        autoComplete="email"
        required
        icon={<MailIcon />}
        description="We only use this to send the invite."
      />

      <Button type="submit" className="w-full sm:w-auto">
        Send invite
      </Button>
    </form>
  );
}

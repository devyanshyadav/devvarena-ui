'use client';

import { useState } from 'react';
import { Input } from '@/components/library/input';
import { UserIcon } from '@/components/library/soft-icons';

export function InputControlledDemo() {
  const [username, setUsername] = useState('');
  const invalid = username.length > 0 && username.length < 3;
  return (
    <div className="grid w-full max-w-md gap-5">
      <Input
        label="Username"
        labelVariant="wave"
        variant="outline"
        name="username"
        autoComplete="username"
        value={username}
        onValueChange={setUsername}
        maxLength={24}
        aria-invalid={invalid}
        icon={<UserIcon />}
        description={
          invalid
            ? 'Use at least 3 characters.'
            : `${username.length}/24 characters. Letters, numbers, and punctuation are welcome.`
        }
      />
      <Input
        label="Organization"
        labelVariant="floating"
        value="Studio workspace"
        readOnly
        description="This value is managed by your organization."
      />
      <Input
        label="Invitations paused"
        placeholder="Email address"
        type="email"
        disabled
        description="Your administrator has paused invitations."
      />
    </div>
  );
}

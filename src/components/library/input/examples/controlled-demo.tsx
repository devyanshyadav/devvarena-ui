'use client';

import { useId, useState } from 'react';
import { DvUser } from '@/components/library/dv-icons';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';

export function InputControlledDemo() {
  const fieldId = useId();
  const [username, setUsername] = useState('');
  const invalid = username.length > 0 && username.length < 3;
  return (
    <div className="grid w-full max-w-md gap-5">
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-1`} variant="wave">
          {'Username'}
        </Label>
        <Input
          id={`${fieldId}-1`}
          variant="outline"
          name="username"
          autoComplete="username"
          value={username}
          onValueChange={setUsername}
          maxLength={24}
          aria-invalid={invalid}
          icon={<DvUser />}
        />
      </div>
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-2`} variant="floating">
          {'Organization'}
        </Label>
        <Input
          id={`${fieldId}-2`}
          value="Studio workspace"
          readOnly
        />
      </div>
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-3`}>{'Invitations paused'}</Label>
        <Input
          id={`${fieldId}-3`}
          placeholder="Email address"
          type="email"
          disabled
        />
      </div>
    </div>
  );
}

'use client';

import { useId } from 'react';
import { DvLock, DvUser } from '@/components/library/dv-icons';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';

export function InputLabelsDemo() {
  const fieldId = useId();
  return (
    <div className="grid w-full max-w-md gap-5">
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-1`} variant="floating">
          {'Full name'}
        </Label>
        <Input
          id={`${fieldId}-1`}
          variant="outline"
          name="fullName"
          autoComplete="name"
          icon={<DvUser />}
        />
      </div>
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-2`} variant="wave">
          {'Work email'}
        </Label>
        <Input id={`${fieldId}-2`} name="email" type="email" autoComplete="email" />
      </div>
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-3`} variant="wave" className="-start-1">
          {'Password'}
        </Label>
        <Input
          id={`${fieldId}-3`}
          variant="underline"
          name="password"
          type="password"
          autoComplete="new-password"
          icon={<DvLock />}
          iconPosition="end"
        />
      </div>
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-4`} variant="floating">
          {'Workspace'}
        </Label>
        <Input id={`${fieldId}-4`} variant="ghost" name="workspace" defaultValue="Design studio" />
      </div>
    </div>
  );
}

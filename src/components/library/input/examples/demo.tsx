'use client';

import { useId } from 'react';
import { DvLink, DvScanSearch, DvUser } from '@/components/library/dv-icons';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';

export function InputDemo() {
  const fieldId = useId();
  return (
    <div className="grid w-full max-w-md gap-5">
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-1`}>{'Your name'}</Label>
        <Input
          id={`${fieldId}-1`}
          name="name"
          autoComplete="name"
          placeholder="Alex Morgan"
          icon={<DvUser />}
          description="The name your teammates will see."
        />
      </div>
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-2`}>{'Website'}</Label>
        <Input
          id={`${fieldId}-2`}
          variant="outline"
          type="url"
          name="website"
          autoComplete="url"
          placeholder="https://studio.example"
          icon={<DvLink />}
          iconPosition="end"
        />
      </div>
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-3`}>{'Search files'}</Label>
        <Input
          id={`${fieldId}-3`}
          variant="ghost"
          type="search"
          name="search"
          placeholder="Find a project"
          icon={<DvScanSearch />}
        />
      </div>
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-4`} className="-start-1">
          {'Project name'}
        </Label>
        <Input id={`${fieldId}-4`} variant="underline" name="project" placeholder="A new idea" />
      </div>
    </div>
  );
}

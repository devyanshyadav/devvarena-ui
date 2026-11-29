'use client';

import { useId } from 'react';
import { DvUser } from '@/components/library/dv-icons';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';

export function InputSizesDemo() {
  const fieldId = useId();
  return (
    <div className="grid w-full max-w-md gap-5">
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-1`} variant="floating">
          {'Extra small'}
        </Label>
        <Input
          id={`${fieldId}-1`}
          size="xs"
          name="xsName"
          icon={<DvUser />}
          description="h-7 — 28px control height."
        />
      </div>
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-2`} variant="floating">
          {'Small'}
        </Label>
        <Input
          id={`${fieldId}-2`}
          size="sm"
          name="smallName"
          icon={<DvUser />}
          description="h-8 — 32px control height."
        />
      </div>
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-3`} variant="floating">
          {'Default'}
        </Label>
        <Input
          id={`${fieldId}-3`}
          size="md"
          name="defaultName"
          icon={<DvUser />}
          description="h-10 — 40px control height."
        />
      </div>
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-4`} variant="wave">
          {'Large'}
        </Label>
        <Input
          id={`${fieldId}-4`}
          size="lg"
          name="largeName"
          icon={<DvUser />}
          description="h-12 — 48px control height."
        />
      </div>
    </div>
  );
}

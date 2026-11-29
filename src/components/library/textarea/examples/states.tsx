'use client';

import { useId } from 'react';
import { Label } from '@/components/library/label';
import { Textarea } from '@/components/library/textarea';

function TextareaStatesDemo() {
  const fieldId = useId();
  return (
    <div className="grid w-full max-w-md gap-4">
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-1`}>{'Post-mortem root cause'}</Label>
        <Textarea
          id={`${fieldId}-1`}
          defaultValue="Cache timeout"
          aria-invalid
          rows={2}
          description="Add the failing service and mitigation steps before closing the incident."
        />
      </div>
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-2`}>{'Signed audit note'}</Label>
        <Textarea
          id={`${fieldId}-2`}
          readOnly
          rows={2}
          defaultValue="Verified by Security On-Call · SHA256: 9f84c2e1"
          description="Read-only fields can still be selected and copied."
        />
      </div>
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-3`}>{'Archived channel notes'}</Label>
        <Textarea
          id={`${fieldId}-3`}
          disabled
          rows={2}
          defaultValue="This workspace is archived and no longer accepts edits."
        />
      </div>
    </div>
  );
}

export { TextareaStatesDemo };

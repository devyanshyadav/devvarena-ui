'use client';

import { Textarea } from '@/components/library/textarea';

function TextareaStatesDemo() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <Textarea
        label="Post-mortem root cause"
        defaultValue="Cache timeout"
        aria-invalid
        rows={2}
        description="Add the failing service and mitigation steps before closing the incident."
      />
      <Textarea
        label="Signed audit note"
        readOnly
        rows={2}
        defaultValue="Verified by Security On-Call · SHA256: 9f84c2e1"
        description="Read-only fields can still be selected and copied."
      />
      <Textarea
        label="Archived channel notes"
        disabled
        rows={2}
        defaultValue="This workspace is archived and no longer accepts edits."
      />
    </div>
  );
}

export { TextareaStatesDemo };

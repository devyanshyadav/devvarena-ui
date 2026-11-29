'use client';

import { type FormEvent, useId, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import { Label } from '@/components/library/label';
import { Textarea } from '@/components/library/textarea';

const MAX_LENGTH = 200;

function TextareaFormDemo() {
  const fieldId = useId();
  const [draft, setDraft] = useState('');
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const summary = String(formData.get('summary') ?? '').trim();
    if (summary.length < 12) {
      setError('Please include at least 12 characters so we can reproduce the issue.');
      setSubmitted(null);
      return;
    }
    setError(null);
    setSubmitted(summary);
  };

  return (
    <form
      onSubmit={handleSubmit}
      onReset={() => {
        setDraft('');
        setError(null);
        setSubmitted(null);
      }}
      className="grid w-full max-w-md gap-3"
    >
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-1`}>{'Incident summary'}</Label>
        <Textarea
          id={`${fieldId}-1`}
          name="summary"
          value={draft}
          onValueChange={(next) => {
            setDraft(next);
            if (error && next.trim().length >= 12) setError(null);
          }}
          maxLength={MAX_LENGTH}
          aria-invalid={Boolean(error)}
          placeholder="Describe what happened and how to reproduce it…"
          description={error ?? 'Submitted via native FormData. Reset clears the field.'}
        />
      </div>
      <div className="flex items-center justify-between gap-2">
        <Badge variant="soft" size="xs" status={draft.length >= MAX_LENGTH ? 'warning' : 'neutral'}>
          {MAX_LENGTH - draft.length} left
        </Badge>
        <div className="flex gap-2">
          <Button type="reset" size="sm" variant="outline">
            Reset
          </Button>
          <Button type="submit" size="sm" variant="primary">
            Submit report
          </Button>
        </div>
      </div>
      {submitted && (
        <p className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
          Submitted: <span className="text-foreground">{submitted}</span>
        </p>
      )}
    </form>
  );
}

export { TextareaFormDemo };

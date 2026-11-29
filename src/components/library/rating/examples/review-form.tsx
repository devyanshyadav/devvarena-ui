'use client';

import { type FormEvent, useId, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import { Label } from '@/components/library/label';
import { createRatingController, Rating } from '@/components/library/rating';
import { Textarea } from '@/components/library/textarea';

function RatingReviewFormDemo() {
  const fieldId = useId();
  const [controller] = useState(() => createRatingController());
  const [score, setScore] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{ rating: string; note: string } | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const ratingValue = String(formData.get('rating') ?? '');
    if (!ratingValue) {
      setError('Select a star rating before submitting.');
      controller.focus();
      return;
    }
    setError(null);
    setSubmitted({
      rating: ratingValue,
      note: String(formData.get('note') ?? '').trim(),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      onReset={() => {
        setScore(null);
        setNote('');
        setError(null);
        setSubmitted(null);
      }}
      className="grid w-full max-w-md gap-4 rounded-lg border border-border bg-card p-4"
    >
      <div className="grid gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-foreground">Rate your delivery</span>
          <Badge variant="soft" size="xs" status={score ? 'info' : 'neutral'}>
            {score ? `${score} / 5` : 'Required'}
          </Badge>
        </div>
        <Rating
          name="rating"
          step={0.5}
          deselectable
          controller={controller}
          value={score}
          onValueChange={(next) => {
            setScore(next);
            if (next !== null) setError(null);
          }}
          aria-invalid={Boolean(error)}
          aria-label="Delivery rating"
          getValueLabel={(value, max) => `${value} out of ${max} stars`}
        />
        {error && <p className="text-xs text-destructive">{error}</p>}
      </div>

      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-1`}>{'Optional feedback'}</Label>
        <Textarea
          id={`${fieldId}-1`}
          name="note"
          size="sm"
          rows={2}
          value={note}
          onValueChange={setNote}
          placeholder="What went well or could be improved?"
        />
      </div>

      <div className="flex items-center justify-end gap-2">
        <Button type="reset" size="sm" variant="outline">
          Reset
        </Button>
        <Button type="submit" size="sm" variant="primary">
          Submit review
        </Button>
      </div>

      {submitted && (
        <p className="rounded-md bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
          Saved <span className="font-medium text-foreground">{submitted.rating}/5</span>
          {submitted.note ? ` — “${submitted.note}”` : '.'}
        </p>
      )}
    </form>
  );
}

export { RatingReviewFormDemo };

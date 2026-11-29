'use client';

import { useId, useState } from 'react';
import { Button } from '@/components/library/button';
import { DvMessage } from '@/components/library/dv-icons';
import { Label } from '@/components/library/label';
import { Textarea } from '@/components/library/textarea';

const surfaces = ['filled', 'outline', 'ghost', 'underline'] as const;
const labelVariants = ['standard', 'floating', 'wave'] as const;

function TextareaVariantsDemo() {
  const fieldId = useId();
  const [labelVariant, setLabelVariant] = useState<(typeof labelVariants)[number]>('floating');

  return (
    <div className="grid w-full max-w-2xl gap-5">
      <div className="flex flex-wrap items-center justify-end gap-1.5">
        <span className="me-1 text-xs text-muted-foreground">Label style:</span>
        {labelVariants.map((option) => (
          <Button
            key={option}
            size="xs"
            variant={labelVariant === option ? 'primary' : 'outline'}
            onClick={() => setLabelVariant(option)}
            className="capitalize"
          >
            {option}
          </Button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {surfaces.map((variant) => (
          <div className="relative grid w-full min-w-0 gap-2" key={`${variant}-${labelVariant}`}>
            <Label
              htmlFor={`${fieldId}-${variant}`}
              variant={labelVariant}
            >{`${variant[0].toUpperCase()}${variant.slice(1)} note`}</Label>
            <Textarea
              id={`${fieldId}-${variant}`}
              variant={variant}
              icon={<DvMessage />}
              rows={2}
              placeholder="Write a quick update…"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export { TextareaVariantsDemo };

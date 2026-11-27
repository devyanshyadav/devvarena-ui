'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { MessageIcon } from '@/components/library/soft-icons';
import { Textarea } from '@/components/library/textarea';

const surfaces = ['filled', 'outline', 'ghost', 'underline'] as const;
const labelVariants = ['standard', 'floating', 'wave'] as const;

function TextareaVariantsDemo() {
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
          <Textarea
            key={`${variant}-${labelVariant}`}
            variant={variant}
            label={`${variant[0].toUpperCase()}${variant.slice(1)} note`}
            labelVariant={labelVariant}
            icon={<MessageIcon />}
            rows={2}
            placeholder="Write a quick update…"
          />
        ))}
      </div>
    </div>
  );
}

export { TextareaVariantsDemo };

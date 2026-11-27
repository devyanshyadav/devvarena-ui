'use client';

import { useState } from 'react';
import { Badge, type BadgeStatus } from '@/components/library/badge';
import { Rating } from '@/components/library/rating';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function getSentiment(value: number | null): { label: string; status: BadgeStatus } {
  if (value === null) return { label: 'Not rated', status: 'neutral' };
  if (value >= 4.5) return { label: `${value} · Excellent`, status: 'success' };
  if (value >= 3.5) return { label: `${value} · Good`, status: 'info' };
  if (value >= 2) return { label: `${value} · Fair`, status: 'warning' };
  return { label: `${value} · Poor`, status: 'error' };
}

function RatingDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');
  const [value, setValue] = useState<number | null>(4.5);
  const sentiment = getSentiment(value);

  return (
    <ExampleSizeLayout label="Rating size" size={size} onSizeChange={setSize}>
      <div className="flex flex-col items-center gap-3">
        <Rating
          size={size}
          step={0.5}
          deselectable
          value={value}
          onValueChange={setValue}
          aria-label="Product rating"
          getValueLabel={(score, max) => `${score} out of ${max} stars`}
        />
        <Badge variant="soft" size="sm" status={sentiment.status}>
          {sentiment.label}
        </Badge>
      </div>
    </ExampleSizeLayout>
  );
}

export { RatingDemo };

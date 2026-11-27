'use client';

import { Badge } from '@/components/library/badge';
import { Rating, RatingItem } from '@/components/library/rating';
import { Separator } from '@/components/library/separator';
import { SparkleIcon } from '@/components/library/soft-icons';

function RatingStatesDemo() {
  return (
    <div className="grid w-full max-w-md gap-4 rounded-lg border border-border bg-card p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="grid gap-1">
          <span className="text-xs font-medium text-muted-foreground">Read-only average</span>
          <Rating
            readOnly
            size="sm"
            value={4.7}
            aria-label="Average customer rating"
            getValueLabel={(value, max) => `Rated ${value} out of ${max} stars`}
          />
        </div>
        <Badge variant="soft" status="success" size="sm">
          4.7 · 128 reviews
        </Badge>
      </div>

      <Separator />

      <div className="grid gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">Custom icon</span>
        <Rating defaultValue={4} size="sm" aria-label="Delight score">
          <RatingItem icon={<SparkleIcon />} />
        </Rating>
      </div>

      <Separator />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <span className="text-xs font-medium text-destructive">Invalid (required)</span>
          <Rating aria-invalid size="sm" aria-label="Required rating" />
        </div>
        <div className="grid gap-1.5">
          <span className="text-xs font-medium text-muted-foreground">Disabled</span>
          <Rating disabled defaultValue={3} size="sm" aria-label="Disabled rating" />
        </div>
      </div>
    </div>
  );
}

export { RatingStatesDemo };

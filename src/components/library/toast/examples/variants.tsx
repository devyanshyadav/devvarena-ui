'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { Label } from '@/components/library/label';
import { Switch } from '@/components/library/switch';
import { createToaster, ToastRegion, type ToastVariant } from '@/components/library/toast';

const variants: { value: ToastVariant; label: string }[] = [
  { value: 'outline', label: 'Outline' },
  { value: 'soft', label: 'Soft' },
  { value: 'stripe', label: 'Stripe' },
  { value: 'accent', label: 'Accent' },
];

function ToastVariantsDemo() {
  const [variant, setVariant] = useState<ToastVariant>('accent');
  const [progress, setProgress] = useState(true);
  const [compact, setCompact] = useState(false);
  const [queue] = useState(() => createToaster());

  return (
    <div className="flex flex-col items-center gap-3.5">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Label
          htmlFor="toast-variants-progress"
          className="flex cursor-pointer items-center gap-2 text-xs text-muted-foreground"
        >
          <Switch
            id="toast-variants-progress"
            size="xs"
            checked={progress}
            onCheckedChange={setProgress}
          />
          Progress bar
        </Label>
        <Label
          htmlFor="toast-variants-compact"
          className="flex cursor-pointer items-center gap-2 text-xs text-muted-foreground"
        >
          <Switch
            id="toast-variants-compact"
            size="xs"
            checked={compact}
            onCheckedChange={setCompact}
          />
          Compact
        </Label>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {variants.map((item) => (
          <Button
            key={item.value}
            size="xs"
            variant={variant === item.value ? 'primary' : 'outline'}
            onClick={() => setVariant(item.value)}
          >
            {item.label}
          </Button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button
          size="sm"
          variant="secondary"
          onClick={() =>
            queue.info('Sync scheduled', {
              description: 'Workspace changes will sync in the background.',
            })
          }
        >
          Info
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() =>
            queue.success('Deployment live', {
              description: 'Production build v2.14 is now serving traffic.',
            })
          }
        >
          Success
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() =>
            queue.warning('Rate limit near', {
              description: 'You have used 90% of your monthly API quota.',
            })
          }
        >
          Warning
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() =>
            queue.error('Payment failed', {
              description: 'Update your billing method to avoid interruption.',
            })
          }
        >
          Error
        </Button>
      </div>

      <ToastRegion variant={variant} compact={compact} progress={progress} toaster={queue} />
    </div>
  );
}

export { ToastVariantsDemo };

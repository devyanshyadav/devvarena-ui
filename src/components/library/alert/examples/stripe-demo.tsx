'use client';

import { Alert, AlertContent, AlertDescription, AlertIcon } from '@/components/library/alert';

function AlertStripeDemo() {
  return (
    <div className="w-full max-w-2xl space-y-4">
      <Alert tone="error" variant="stripe" role="presentation">
        <AlertIcon />
        <AlertContent>
          <AlertDescription>
            <strong className="font-semibold text-foreground">
              Warning: this action cannot be undone.
            </strong>{' '}
            Deleting a workspace removes its files, settings, and history. These records will be{' '}
            <strong className="font-semibold text-foreground">permanently lost.</strong>
          </AlertDescription>
        </AlertContent>
      </Alert>
      <Alert tone="success" variant="stripe" size="sm" role="presentation">
        <AlertIcon />
        <AlertContent>
          <AlertDescription>Your export is ready to download.</AlertDescription>
        </AlertContent>
      </Alert>
    </div>
  );
}

export { AlertStripeDemo };

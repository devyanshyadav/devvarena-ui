'use client';

import { useActionState } from 'react';
import {
  Alert,
  AlertActions,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '@/components/library/alert';
import { Button } from '@/components/library/button';

// Replace the simulated request with your application's retry operation.
async function retrySync() {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return true;
}

function AlertActionsDemo() {
  const [synced, retry, pending] = useActionState(retrySync, false);
  return (
    <Alert
      tone={synced ? 'success' : 'warning'}
      variant="accent"
      role="status"
      className="max-w-3xl"
    >
      <AlertIcon />
      <AlertContent>
        <AlertTitle>
          {synced
            ? 'Everything is back in sync'
            : pending
              ? 'Syncing your workspace…'
              : 'Your latest changes haven’t synced'}
        </AlertTitle>
        <AlertDescription>
          {synced
            ? 'Your latest changes are now available to your team.'
            : 'Your work is saved on this device. Retry when you’re ready.'}
        </AlertDescription>
      </AlertContent>
      {!synced && (
        <AlertActions>
          <form action={retry}>
            <Button type="submit" size="sm" loading={pending}>
              {pending ? 'Syncing…' : 'Retry sync'}
            </Button>
          </form>
          <Button variant="ghost" size="sm" render={<a href="/docs/components/file-upload" />}>
            Learn more
          </Button>
        </AlertActions>
      )}
    </Alert>
  );
}

export { AlertActionsDemo };

'use client';

import { useActionState } from 'react';
import { Alert, AlertContent, AlertIcon, AlertTitle } from '@/components/library/alert';
import { Button } from '@/components/library/button';
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateContent,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateMedia,
  EmptyStateTitle,
} from '@/components/library/empty-state';
import { RotateLeftIcon } from '@/components/library/soft-icons';
import { OfflineIllustration, SuccessIllustration } from '@/components/library/soft-illustrations';

type Recovery = { attempts: number; restored: boolean; error: string };

// Demo-only request: first attempt fails, the next succeeds. Replace with your API.
async function reconnect(previous: Recovery): Promise<Recovery> {
  await new Promise((resolve) => setTimeout(resolve, 800));
  const attempts = previous.attempts + 1;
  return {
    attempts,
    restored: attempts > 1,
    error: attempts === 1 ? 'Still unable to connect. Check your connection and try again.' : '',
  };
}

export function EmptyStateRecoveryDemo() {
  const [result, retry, pending] = useActionState(reconnect, {
    attempts: 0,
    restored: false,
    error: '',
  });
  return (
    <div className="w-full max-w-xl rounded-xl border border-border bg-card text-card-foreground">
      <EmptyState>
        <EmptyStateHeader>
          <EmptyStateMedia>
            {result.restored ? <SuccessIllustration /> : <OfflineIllustration />}
          </EmptyStateMedia>
          <EmptyStateTitle>
            {result.restored ? "You're connected again" : 'A small pause in the connection'}
          </EmptyStateTitle>
          <EmptyStateDescription>
            {result.restored
              ? 'Your connection is ready. You can get back to your workspace.'
              : 'We couldn’t load your workspace. Your work is safe; try connecting again.'}
          </EmptyStateDescription>
        </EmptyStateHeader>
        <EmptyStateContent>
          {!result.restored ? (
            <form action={retry}>
              <EmptyStateActions>
                <Button type="submit" loading={pending}>
                  {!pending && <RotateLeftIcon aria-hidden="true" />}
                  {pending ? 'Connecting…' : 'Try again'}
                </Button>
              </EmptyStateActions>
            </form>
          ) : (
            <EmptyStateActions>
              <Button render={<a href="/docs/components/team-access" />}>
                Back to workspace guide
              </Button>
            </EmptyStateActions>
          )}
          <div role="status" aria-atomic="true" className="w-full">
            {pending ? (
              <p className="m-0 text-xs text-muted-foreground">Checking your connection…</p>
            ) : result.error ? (
              <Alert tone="error" variant="soft" size="sm" role="presentation">
                <AlertIcon />
                <AlertContent>
                  <AlertTitle>{result.error}</AlertTitle>
                </AlertContent>
              </Alert>
            ) : result.restored ? (
              <p className="m-0 text-xs text-muted-foreground">Connection restored successfully.</p>
            ) : null}
          </div>
        </EmptyStateContent>
      </EmptyState>
    </div>
  );
}

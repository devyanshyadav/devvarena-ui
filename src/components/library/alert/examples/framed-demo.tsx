'use client';

import { useActionState, useRef, useState } from 'react';
import {
  Alert,
  AlertActions,
  AlertClose,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '@/components/library/alert';
import { Button } from '@/components/library/button';

// Substitute your application's retry request.
async function retryRequest() {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return true;
}

function AlertFramedDemo() {
  const [open, setOpen] = useState(false);
  const [recovered, retry, pending] = useActionState(retryRequest, false);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <div className="w-full max-w-3xl space-y-4">
      <Button ref={trigger} variant="outline" onClick={() => setOpen(true)}>
        Show framed notice
      </Button>
      <Alert
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) trigger.current?.focus();
        }}
        tone={recovered ? 'success' : 'error'}
        duration={pending || recovered ? 0 : 12000}
        className="block ring-0 bg-[color-mix(in_oklab,var(--notice-color)_10%,var(--card))] p-2 md:p-3 shadow-sm"
      >
        <div className="relative flex flex-wrap items-start gap-3 rounded-xl ring-1 ring-border bg-card p-4 pe-14 text-card-foreground md:pe-12">
          <AlertIcon className="size-8 [&>svg]:size-4" />
          <AlertContent className="min-w-0 flex-1 basis-48">
            <AlertTitle>
              {recovered ? 'You’re back on track' : 'We couldn’t complete that request'}
            </AlertTitle>
            <AlertDescription>
              {recovered
                ? 'The example retry succeeded. You can safely continue.'
                : 'Your work is safe. Please try again, or check the troubleshooting guide.'}
            </AlertDescription>
          </AlertContent>
          {!recovered && (
            <AlertActions className="basis-full md:basis-auto">
              <form action={retry}>
                <Button type="submit" variant="secondary" size="sm" loading={pending}>
                  {pending ? 'Retrying…' : 'Retry'}
                </Button>
              </form>
              <Button
                size="sm"
                variant="outline"
                render={<a href="/docs/components/alert#visibility-and-behavior" />}
              >
                Learn more
              </Button>
            </AlertActions>
          )}
          <AlertClose />
        </div>
        <p className="px-2 pb-1 pt-3 text-center text-xs leading-relaxed text-muted-foreground">
          {recovered ? (
            'Dismiss when you’re ready.'
          ) : pending ? (
            'Retrying the request…'
          ) : (
            <>
              This notice closes after{' '}
              <span className="font-medium text-[var(--notice-color)]">12 idle seconds</span>. Hover
              or focus to pause.
            </>
          )}
        </p>
      </Alert>
    </div>
  );
}

export { AlertFramedDemo };

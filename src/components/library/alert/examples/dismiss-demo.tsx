'use client';

import { useRef, useState } from 'react';
import {
  Alert,
  AlertClose,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '@/components/library/alert';
import { Button } from '@/components/library/button';

function AlertDismissDemo() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <div className="w-full max-w-xl space-y-4">
      <Button ref={trigger} variant="outline" onClick={() => setOpen(true)}>
        Show confirmation
      </Button>
      <Alert
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) trigger.current?.focus();
        }}
        tone="info"
        variant="soft"
        duration={8000}
      >
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Your preferences are saved</AlertTitle>
          <AlertDescription>
            You can update them anytime. This confirmation closes after eight idle seconds; hover or
            focus it to keep reading.
          </AlertDescription>
        </AlertContent>
        <AlertClose />
      </Alert>
    </div>
  );
}

export { AlertDismissDemo };

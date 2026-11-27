'use client';

import { Button } from '@/components/library/button';
import { Separator } from '@/components/library/separator';

function SeparatorLabeledDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Button variant="primary" className="w-full">
        Sign In with Passkey
      </Button>
      <div className="flex items-center gap-3">
        <Separator className="min-w-0 flex-1" />
        <span className="shrink-0 text-xs text-muted-foreground">or</span>
        <Separator className="min-w-0 flex-1" />
      </div>
      <Button variant="secondary" className="w-full">
        Email Me a Link
      </Button>
    </div>
  );
}

export { SeparatorLabeledDemo };

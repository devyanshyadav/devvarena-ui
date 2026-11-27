'use client';

import { Separator } from '@/components/library/separator';

function SeparatorColorDemo() {
  return (
    <div className="w-full max-w-sm space-y-4 rounded-xl border border-border bg-card p-4 md:p-6">
      <p className="m-0 text-sm font-medium text-card-foreground">Follow your theme</p>
      <Separator className="[--separator-color:var(--primary)]" />
      <p className="m-0 text-xs leading-relaxed text-muted-foreground">
        The same fade, with a primary-colored center.
      </p>
    </div>
  );
}

export { SeparatorColorDemo };

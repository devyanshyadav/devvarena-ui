'use client';

import { Separator } from '@/components/library/separator';

function SeparatorCustomRenderDemo() {
  return (
    <div className="w-full max-w-sm space-y-4">
      <p className="text-sm text-muted-foreground">Section above</p>
      <Separator decorative={false} render={<hr className="border-0" />} />
      <p className="text-sm text-muted-foreground">Section below</p>
    </div>
  );
}

export { SeparatorCustomRenderDemo };

'use client';

import { Separator } from '@/components/library/separator';

function SeparatorVariantsDemo() {
  return (
    <div className="grid w-full max-w-xs gap-4 text-sm">
      <div className="grid gap-2">
        <span>Fade</span>
        <Separator variant="fade" />
      </div>
      <div className="grid gap-2">
        <span>Solid</span>
        <Separator variant="solid" />
      </div>
    </div>
  );
}

export { SeparatorVariantsDemo };

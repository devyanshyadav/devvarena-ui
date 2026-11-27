'use client';

import { Toggle } from '@/components/library/toggle';

function ToggleVariantsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle variant="outline">Follow project</Toggle>
      <Toggle variant="ghost" defaultPressed>
        Show completed
      </Toggle>
    </div>
  );
}

export { ToggleVariantsDemo };

'use client';

import { Toggle } from '@/components/library/toggle';

function ToggleStatesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle disabled>Unavailable</Toggle>
      <Toggle disabled focusableWhenDisabled>
        Review required
      </Toggle>
    </div>
  );
}

export { ToggleStatesDemo };

'use client';

import { useState } from 'react';
import { DvBookmark } from '@/components/library/dv-icons';
import { Toggle, ToggleIcon } from '@/components/library/toggle';

function ToggleCustomRenderDemo() {
  const [saved, setSaved] = useState(false);

  return (
    <Toggle aria-label="Save view" pressed={saved} onPressedChange={setSaved}>
      <ToggleIcon render={<span />}>
        <DvBookmark fill={saved ? 'currentColor' : 'none'} />
      </ToggleIcon>
    </Toggle>
  );
}

export { ToggleCustomRenderDemo };

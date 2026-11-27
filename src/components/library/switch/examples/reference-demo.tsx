'use client';

import type { CSSProperties } from 'react';

import { Switch, SwitchThumb } from '@/components/library/switch';

function SwitchReferenceDemo() {
  return (
    <Switch
      defaultChecked
      aria-label="Enable updates"
      size="lg"
      style={
        { '--primary': 'oklch(0.7 0.19 148)', '--primary-foreground': '#fff' } as CSSProperties
      }
    >
      <SwitchThumb />
    </Switch>
  );
}

export { SwitchReferenceDemo };

'use client';

import { useId, useState } from 'react';
import { Label } from '@/components/library/label';
import { Switch, SwitchThumb } from '@/components/library/switch';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/devvarena-ui';

function SwitchSizesDemo() {
  const id = useId();
  const [size, setSize] = useState<StandardControlSize>('sm');

  return (
    <ExampleSizeLayout label="Switch size" size={size} onSizeChange={setSize}>
      <Label htmlFor={id} className="flex items-center gap-3 text-sm font-medium">
        <Switch id={id} size={size} defaultChecked>
          <SwitchThumb />
        </Switch>
        Weekly activity summary
      </Label>
    </ExampleSizeLayout>
  );
}

export { SwitchSizesDemo };

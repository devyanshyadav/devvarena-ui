'use client';

import { useState } from 'react';
import {
  Clipboard,
  ClipboardIcon,
  ClipboardLabel,
  ClipboardTrigger,
} from '@/components/library/clipboard';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/devvarena-ui';

function ClipboardSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');
  return (
    <ExampleSizeLayout label="Copy size" size={size} onSizeChange={setSize}>
      <Clipboard value="hello@example.com">
        <ClipboardTrigger size={size}>
          <ClipboardIcon />
          <ClipboardLabel />
        </ClipboardTrigger>
      </Clipboard>
    </ExampleSizeLayout>
  );
}

export { ClipboardSizesDemo };

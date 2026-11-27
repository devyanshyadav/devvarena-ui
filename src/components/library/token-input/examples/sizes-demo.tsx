'use client';

import { useState } from 'react';
import { TokenInput, TokenInputEditor } from '@/components/library/token-input';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

export function TokenInputSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Token input size" size={size} onSizeChange={setSize}>
      <TokenInput
        size={size}
        defaultValue={['Design ', { type: 'topic', value: 'react', label: 'React' }]}
      >
        <TokenInputEditor
          aria-label="Project topics"
          placeholder="Add a topic…"
          className="w-full max-w-md"
        />
      </TokenInput>
    </ExampleSizeLayout>
  );
}

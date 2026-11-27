'use client';

import { useState } from 'react';
import { Tree } from '@/components/library/tree';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

const paths = ['src/index.ts', 'src/components/button.tsx', 'README.md'];
const expanded = ['src'];

function TreeSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Tree size" size={size} onSizeChange={setSize}>
      <Tree
        size={size}
        aria-label="Project files"
        paths={paths}
        defaultExpanded={expanded}
        className="max-w-xs"
      />
    </ExampleSizeLayout>
  );
}

export { TreeSizesDemo };

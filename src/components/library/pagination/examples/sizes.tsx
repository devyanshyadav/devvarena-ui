'use client';

import { useState } from 'react';
import { Pagination, PaginationList } from '@/components/library/pagination';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function PaginationSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Pagination size" size={size} onSizeChange={setSize}>
      <Pagination size={size} aria-label="Search result pages" pageCount={12} defaultPage={3}>
        <PaginationList />
      </Pagination>
    </ExampleSizeLayout>
  );
}

export { PaginationSizesDemo };

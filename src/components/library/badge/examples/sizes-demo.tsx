'use client';

import { useState } from 'react';
import { Badge, type BadgeSize } from '@/components/library/badge';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';

export function BadgeSizesDemo() {
  const [size, setSize] = useState<BadgeSize>('md');

  return (
    <ExampleSizeLayout label="Badge size" size={size} onSizeChange={setSize}>
      <div className="flex max-w-md flex-wrap items-center justify-center gap-4">
        <Badge status="success" size={size}>
          Shipped
        </Badge>
        <div className="w-48 min-w-0">
          <Badge status="warning" size={size}>
            Awaiting final approval
          </Badge>
        </div>
      </div>
    </ExampleSizeLayout>
  );
}

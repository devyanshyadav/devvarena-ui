'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/library/avatar';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/devvarena-ui';

export function AvatarSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Avatar size" size={size} onSizeChange={setSize}>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Avatar size={size}>
          <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar size={size}>
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
        <Avatar size={size} variant="rounded">
          <AvatarFallback>GH</AvatarFallback>
        </Avatar>
      </div>
    </ExampleSizeLayout>
  );
}

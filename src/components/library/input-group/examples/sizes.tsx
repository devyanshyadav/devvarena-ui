'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { Input } from '@/components/library/input';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function InputGroupSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="InputGroup size" size={size} onSizeChange={setSize}>
      <InputGroup size={size} aria-label="Invite teammate" className="w-full max-w-md">
        <InputGroupItem grow>
          <Input aria-label="Email address" type="email" placeholder="name@example.com" />
        </InputGroupItem>
        <InputGroupItem>
          <Button>Send invite</Button>
        </InputGroupItem>
      </InputGroup>
    </ExampleSizeLayout>
  );
}

export { InputGroupSizesDemo };

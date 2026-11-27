'use client';

import { useState } from 'react';
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '@/components/library/alert';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function AlertSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');
  return (
    <ExampleSizeLayout label="Alert size" size={size} onSizeChange={setSize}>
      <Alert size={size} variant={'accent'} tone="success" className="max-w-md">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Export ready</AlertTitle>
          <AlertDescription>Your workspace report is ready to download.</AlertDescription>
        </AlertContent>
      </Alert>
    </ExampleSizeLayout>
  );
}

export { AlertSizesDemo };

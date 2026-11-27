'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/library/dialog';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function DialogSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');
  const [fullscreen, setFullscreen] = useState(false);

  return (
    <ExampleSizeLayout label="Dialog size" size={size} onSizeChange={setSize}>
      <Dialog size={fullscreen ? 'fullscreen' : size}>
        <div className="flex flex-wrap justify-center gap-2">
          <DialogTrigger size={size} onClick={() => setFullscreen(false)}>
            Open preview
          </DialogTrigger>
          <DialogTrigger size={size} variant="outline" onClick={() => setFullscreen(true)}>
            Open fullscreen
          </DialogTrigger>
        </div>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Release preview</DialogTitle>
          </DialogHeader>
          <DialogBody>Review the release notes before sharing them with your team.</DialogBody>
          <DialogFooter>
            <DialogClose size="sm">Done</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </ExampleSizeLayout>
  );
}

export { DialogSizesDemo };

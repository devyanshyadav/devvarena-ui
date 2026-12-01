'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { createToaster, ToastRegion } from '@/components/library/toast';

function ToastDemo() {
  const [queue] = useState(() => createToaster());

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button
        variant="outline"
        onClick={() =>
          queue.success('Changes saved', {
            description: 'Your workspace settings have been updated.',
          })
        }
      >
        Show toast
      </Button>
      <ToastRegion toaster={queue} />
    </div>
  );
}

export { ToastDemo };

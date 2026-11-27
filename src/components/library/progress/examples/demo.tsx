'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  Progress,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from '@/components/library/progress';

function ProgressDemo() {
  const [value, setValue] = useState(35);

  return (
    <div className="grid w-full max-w-sm gap-4">
      <Progress value={value}>
        <ProgressLabel>Uploading project files</ProgressLabel>
        <ProgressValue />
        <ProgressTrack />
      </Progress>
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          disabled={value === 100}
          onClick={() => setValue((current) => Math.min(100, current + 15))}
        >
          Advance upload
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setValue(0)}>
          Reset
        </Button>
      </div>
    </div>
  );
}

export { ProgressDemo };

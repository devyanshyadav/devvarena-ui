'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { Resizable, ResizableHandle, ResizablePanel } from '@/components/library/resizable';
import { ValueTransition } from '@/hooks/use-value-transition';

function ResizableControlledDemo() {
  const [layout, setLayout] = useState([50, 50]);
  const [committed, setCommitted] = useState(50);
  const [locked, setLocked] = useState(false);

  return (
    <div className="grid w-full max-w-xl gap-3">
      <Resizable
        aria-label="Image comparison"
        className="h-40"
        disabled={locked}
        layout={layout}
        onLayoutChange={setLayout}
        onLayoutCommit={([first]) => setCommitted(Math.round(first))}
        step={5}
        largeStep={15}
      >
        <ResizablePanel
          defaultSize={50}
          minSize={20}
          className="grid place-items-center bg-muted text-sm font-medium"
        >
          Original
        </ResizablePanel>
        <ResizableHandle aria-label="Resize original preview" withHandle />
        <ResizablePanel
          defaultSize={50}
          minSize={20}
          className="grid place-items-center text-sm font-medium"
        >
          Edited
        </ResizablePanel>
      </Resizable>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="m-0 text-sm text-muted-foreground">
          Original width <ValueTransition value={`${committed}%`} />
        </p>
        <Button
          size="sm"
          variant="secondary"
          aria-pressed={locked}
          onClick={() => setLocked((previous) => !previous)}
        >
          Lock split
        </Button>
      </div>
    </div>
  );
}

export { ResizableControlledDemo };

'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  createResizableController,
  Resizable,
  ResizableHandle,
  ResizablePanel,
} from '@/components/library/resizable';

function ResizableSavedLayoutDemo() {
  const [controller] = useState(() => createResizableController());

  return (
    <div className="grid w-full max-w-xl gap-3">
      <Resizable
        aria-label="Reading layout"
        autoSaveId="docs-resizable-reading-layout"
        controller={controller}
        className="h-44"
      >
        <ResizablePanel
          id="resizable-demo-outline"
          collapsible
          collapsedSize={0}
          defaultSize={30}
          minSize={22}
          maxSize={55}
          className="bg-muted/40"
        >
          <div className="scroll-fade h-full overflow-y-auto p-3 sm:p-4">
            <p className="m-0 text-sm font-semibold">Outline</p>
            <p className="mt-2 text-sm text-muted-foreground">Overview</p>
          </div>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize outline" withHandle />
        <ResizablePanel id="resizable-demo-article" defaultSize={70} minSize={45}>
          <div className="scroll-fade h-full overflow-y-auto p-3 sm:p-4">
            <p className="m-0 text-sm font-semibold">Release notes</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Review the latest workspace updates.
            </p>
          </div>
        </ResizablePanel>
      </Resizable>
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => controller.expand('resizable-demo-outline')}
        >
          Show outline
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => controller.collapse('resizable-demo-outline')}
        >
          Hide outline
        </Button>
        <Button size="sm" variant="ghost" onClick={() => controller.setLayout([30, 70])}>
          Reset layout
        </Button>
      </div>
    </div>
  );
}

export { ResizableSavedLayoutDemo };

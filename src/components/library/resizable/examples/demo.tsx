'use client';

import { DvFolder } from '@/components/library/dv-icons';
import { Resizable, ResizableHandle, ResizablePanel } from '@/components/library/resizable';

function ResizableDemo() {
  return (
    <Resizable aria-label="Code workspace" className="h-64 w-full max-w-xl">
      <ResizablePanel defaultSize={32} minSize={22} maxSize={50} className="bg-muted/40">
        <div className="scroll-fade h-full overflow-y-auto p-3 sm:p-4">
          <p className="m-0 flex items-center gap-2 text-sm font-semibold">
            <DvFolder aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            Files
          </p>
          <ul className="mt-3 list-none space-y-2 ps-0 font-mono text-xs text-muted-foreground">
            <li className="wrap-anywhere text-foreground">page.tsx</li>
            <li className="wrap-anywhere">layout.tsx</li>
            <li className="wrap-anywhere">globals.css</li>
          </ul>
        </div>
      </ResizablePanel>
      <ResizableHandle aria-label="Resize files" withHandle />
      <ResizablePanel defaultSize={68} minSize={50}>
        <Resizable
          orientation="vertical"
          aria-label="Editor and terminal"
          className="rounded-none border-0"
        >
          <ResizablePanel defaultSize={64} minSize={30}>
            <div className="scroll-fade h-full overflow-y-auto p-3 sm:p-4">
              <p className="m-0 text-sm font-semibold">page.tsx</p>
              <p className="mt-3 wrap-anywhere font-mono text-xs text-muted-foreground">
                export default function Page()
              </p>
            </div>
          </ResizablePanel>
          <ResizableHandle aria-label="Resize editor" withHandle />
          <ResizablePanel defaultSize={36} minSize={22} className="bg-muted/40">
            <div className="scroll-fade h-full overflow-y-auto p-3 sm:p-4">
              <p className="m-0 text-sm font-semibold">Terminal</p>
              <p className="mt-2 font-mono text-xs text-muted-foreground">Ready on port 3000</p>
            </div>
          </ResizablePanel>
        </Resizable>
      </ResizablePanel>
    </Resizable>
  );
}

export { ResizableDemo };

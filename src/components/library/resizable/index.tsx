'use client';

import {
  Resizable as SDKResizable,
  ResizableHandle as SDKResizableHandle,
  ResizablePanel as SDKResizablePanel,
} from '@ui-sdk/react/resizable';
import { GripVertical } from 'lucide-react';
import type { ComponentProps } from 'react';
import { focusRing, partClass } from '@/lib/devvarena-ui';

type ResizableProps = ComponentProps<typeof SDKResizable>;
type ResizablePanelProps = ComponentProps<typeof SDKResizablePanel>;
type ResizableHandleProps = ComponentProps<typeof SDKResizableHandle> & {
  withHandle?: boolean;
};

const handleGrip = (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute start-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2 h-5 w-3 place-items-center rounded-sm border border-border bg-background text-muted-foreground group-data-[orientation=vertical]/resize-handle:rotate-90 group-data-dragging/resize-handle:border-ring group-data-hovering/resize-handle:text-foreground"
  >
    <GripVertical className="size-3" />
  </span>
);

function Resizable({ className, ...props }: ResizableProps) {
  return (
    <SDKResizable
      {...props}
      className={partClass(
        'relative isolate size-full min-h-0 min-w-0 overflow-hidden rounded-lg border border-border bg-background text-foreground',
        className,
      )}
    />
  );
}

function ResizablePanel({ className, ...props }: ResizablePanelProps) {
  return (
    <SDKResizablePanel
      {...props}
      className={partClass('min-h-0 min-w-0 overflow-hidden', className)}
    />
  );
}

function ResizableHandle({
  withHandle = false,
  className,
  children,
  ...props
}: ResizableHandleProps) {
  return (
    <SDKResizableHandle
      {...props}
      className={partClass(
        focusRing,
        'group/resize-handle relative z-10 w-px shrink-0 self-stretch bg-border data-[orientation=vertical]:h-px data-[orientation=vertical]:w-auto data-dragging:bg-ring data-hovering:bg-ring/70',
        'transition-colors duration-200 motion-reduce:transition-none',
        className,
      )}
    >
      {children ?? (withHandle ? handleGrip : undefined)}
    </SDKResizableHandle>
  );
}

export {
  createResizableController,
  type ResizableController,
  type ResizableLayoutChangeDetails,
  type ResizableLayoutCommitDetails,
  type ResizableSize,
} from '@ui-sdk/react/resizable';
export {
  Resizable,
  ResizableHandle,
  type ResizableHandleProps,
  ResizablePanel,
  type ResizablePanelProps,
  type ResizableProps,
};

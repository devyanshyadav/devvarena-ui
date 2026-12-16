'use client';

import {
  Resizable as SDKResizable,
  ResizableHandle as SDKResizableHandle,
  ResizablePanel as SDKResizablePanel,
} from '@ui-sdk/react/resizable';
import type { ComponentProps } from 'react';
import { Separator } from '@/components/library/separator';
import { focusRing, partClass } from '@/lib/devvarena-ui';

type ResizableProps = ComponentProps<typeof SDKResizable>;
type ResizablePanelProps = ComponentProps<typeof SDKResizablePanel>;
type ResizableHandleProps = ComponentProps<typeof SDKResizableHandle> & {
  withHandle?: boolean;
};

const handleGrip = (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute start-1/2 top-1/2 flex h-7 w-2 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card shadow-xs transition-[border-color,background-color,box-shadow,transform] duration-150 rtl:translate-x-1/2 group-data-[orientation=vertical]/resize-handle:rotate-90 group-data-hovering/resize-handle:border-primary group-data-hovering/resize-handle:ring-2 group-data-hovering/resize-handle:ring-primary/30 group-data-dragging/resize-handle:scale-y-110 group-data-dragging/resize-handle:border-primary group-data-dragging/resize-handle:ring-2 group-data-dragging/resize-handle:ring-primary/30 group-focus-visible/resize-handle:border-primary group-focus-visible/resize-handle:ring-2 group-focus-visible/resize-handle:ring-primary/30 motion-reduce:transition-none"
  >
    <span className="h-3 w-0.5 rounded-full bg-muted-foreground/50 transition-colors duration-150 group-data-hovering/resize-handle:bg-primary group-data-dragging/resize-handle:bg-primary group-focus-visible/resize-handle:bg-primary motion-reduce:transition-none" />
  </span>
);

function Resizable({ className, ...props }: ResizableProps) {
  return (
    <SDKResizable
      {...props}
      className={partClass(
        'relative isolate size-full min-h-0 min-w-0 overflow-hidden rounded-lg border border-border bg-background text-foreground shadow-sm',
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
        'group/resize-handle relative z-10 w-px shrink-0 self-stretch [--separator-color:color-mix(in_oklab,var(--border)_50%,transparent)] data-[orientation=vertical]:h-px data-[orientation=vertical]:w-auto data-hovering:[--separator-color:var(--primary)] data-dragging:[--separator-color:var(--primary)] focus-visible:[--separator-color:var(--primary)] data-hovering:shadow-[0_0_0_2px_color-mix(in_oklab,var(--primary)_50%,transparent)] data-dragging:shadow-[0_0_0_2px_color-mix(in_oklab,var(--primary)_50%,transparent)] focus-visible:shadow-[0_0_0_2px_color-mix(in_oklab,var(--primary)_50%,transparent)]',
        'transition-[color,box-shadow] duration-150 motion-reduce:transition-none',
        className,
      )}
    >
      {(state) => (
        <>
          <Separator
            variant="solid"
            orientation={state.orientation === 'horizontal' ? 'vertical' : 'horizontal'}
            className="absolute inset-0"
          />
          {typeof children === 'function'
            ? children(state)
            : (children ?? (withHandle ? handleGrip : undefined))}
        </>
      )}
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

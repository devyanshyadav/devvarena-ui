'use client';

import {
  Drawer as SDKDrawer,
  DrawerBackdrop as SDKDrawerBackdrop,
  DrawerClose as SDKDrawerClose,
  DrawerContent as SDKDrawerContent,
  DrawerDescription as SDKDrawerDescription,
  DrawerHandle as SDKDrawerHandle,
  type DrawerProps as SDKDrawerProps,
  DrawerShortcut as SDKDrawerShortcut,
  DrawerTitle as SDKDrawerTitle,
  DrawerTrigger as SDKDrawerTrigger,
} from '@ui-sdk/react/drawer';
import { cva } from 'class-variance-authority';
import { X } from 'lucide-react';
import { type ComponentProps, createContext, useContext } from 'react';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import { Separator } from '@/components/library/separator';
import {
  compactControlMinHeights,
  focusRing,
  partClass,
  type StandardControlSize,
  surfaceBodyPadding,
  surfaceFooterRadius,
  surfaceHeaderRadius,
  surfacePadding,
  surfacePaddings,
  surfaceRegionInset,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const DrawerSizeContext = createContext<StandardControlSize>('md');

const drawerSurface = cva(
  cn(
    'group/drawer-content relative flex w-full min-h-0 max-h-[100dvh] flex-col overflow-visible border border-border bg-popover text-popover-foreground shadow-sm',
    surfacePadding,
    'after:pointer-events-none after:absolute after:bg-popover after:content-[""]',
    'data-[side=bottom]:mx-auto data-[side=bottom]:rounded-t-lg data-[side=bottom]:border-b-0 data-[side=bottom]:pb-[max(0.5rem,env(safe-area-inset-bottom))] data-[side=bottom]:after:-inset-x-px data-[side=bottom]:after:top-full data-[side=bottom]:after:h-[50dvh] data-[side=bottom]:after:border-x data-[side=bottom]:after:border-border',
    'data-[side=top]:mx-auto data-[side=top]:rounded-b-lg data-[side=top]:border-t-0 data-[side=top]:after:-inset-x-px data-[side=top]:after:bottom-full data-[side=top]:after:h-[50dvh] data-[side=top]:after:border-x data-[side=top]:after:border-border',
    'data-[side=left]:h-full data-[side=left]:rounded-r-lg data-[side=left]:border-l-0 data-[side=left]:has-[[data-slot=drawer-handle]]:pe-6 data-[side=left]:after:-inset-y-px data-[side=left]:after:right-full data-[side=left]:after:w-[50vw] data-[side=left]:after:border-y data-[side=left]:after:border-border',
    'data-[side=right]:h-full data-[side=right]:rounded-l-lg data-[side=right]:border-r-0 data-[side=right]:has-[[data-slot=drawer-handle]]:ps-6 data-[side=right]:after:-inset-y-px data-[side=right]:after:left-full data-[side=right]:after:w-[50vw] data-[side=right]:after:border-y data-[side=right]:after:border-border',
    'motion-safe:[scale:calc(1-var(--drawer-stack,0)*0.04)] transition-[scale] duration-200 ease-out motion-reduce:transition-none',
  ),
  {
    variants: {
      size: {
        xs: `max-w-xs ${surfacePaddings.xs}`,
        sm: `max-w-sm ${surfacePaddings.sm}`,
        md: 'max-w-lg',
        lg: `max-w-2xl ${surfacePaddings.lg}`,
      } satisfies Record<StandardControlSize, string>,
    },
    defaultVariants: { size: 'md' },
  },
);

const closeIcon = <X aria-hidden="true" />;

type DrawerProps = SDKDrawerProps & { size?: StandardControlSize };

function Drawer({ size = 'md', ...props }: DrawerProps) {
  return (
    <DrawerSizeContext value={size}>
      <SDKDrawer {...props} />
    </DrawerSizeContext>
  );
}

type DrawerContentProps<Payload = unknown> = ComponentProps<typeof SDKDrawerContent<Payload>> & {
  size?: StandardControlSize;
};

function DrawerContent<Payload = unknown>({
  size,
  className,
  ...props
}: DrawerContentProps<Payload>) {
  const contextSize = useContext(DrawerSizeContext);
  const contentSize = size ?? contextSize;

  return (
    <SDKDrawerContent<Payload>
      {...props}
      data-size={contentSize}
      className={partClass(drawerSurface({ size: contentSize }), className)}
    />
  );
}

function DrawerHeader({
  separator = false,
  className,
  children,
  ...props
}: ComponentProps<'header'> & { separator?: boolean }) {
  return (
    <header
      {...props}
      data-slot="drawer-header"
      className={cn(
        surfaceRegionInset,
        surfaceHeaderRadius,
        'relative grid shrink-0 gap-1 has-[>[data-slot=drawer-close]]:pe-10',
        className,
      )}
    >
      {children}
      {separator ? <Separator className="absolute inset-x-0 bottom-0 w-auto" /> : null}
    </header>
  );
}

function DrawerBody({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="drawer-body"
      className={cn(
        surfaceRegionInset,
        surfaceBodyPadding,
        'scroll-fade min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]',
        className,
      )}
    />
  );
}

function DrawerFooter({
  separator = true,
  className,
  children,
  ...props
}: ComponentProps<'footer'> & { separator?: boolean }) {
  return (
    <footer
      {...props}
      data-slot="drawer-footer"
      className={cn(
        'relative',
        surfaceRegionInset,
        surfaceFooterRadius,
        'flex shrink-0 flex-wrap items-center justify-end gap-2',
        className,
      )}
    >
      {separator ? <Separator className="absolute inset-x-0 top-0 w-auto" /> : null}
      {children}
    </footer>
  );
}

type DrawerTriggerProps = ComponentProps<typeof SDKDrawerTrigger> &
  Pick<ButtonProps, 'size' | 'variant'>;

function DrawerTrigger({
  size,
  variant = 'secondary',
  className,
  children,
  ...props
}: DrawerTriggerProps) {
  const contextSize = useContext(DrawerSizeContext);
  const triggerSize = size ?? contextSize;

  return (
    <SDKDrawerTrigger
      {...props}
      data-size={triggerSize}
      data-variant={variant}
      className={partClass(buttonVariants({ size: triggerSize, variant }), className)}
    >
      {children}
    </SDKDrawerTrigger>
  );
}

type DrawerCloseProps = ComponentProps<typeof SDKDrawerClose> &
  Pick<ButtonProps, 'size' | 'variant'>;

function DrawerClose({
  size,
  variant,
  className,
  children,
  'aria-label': label,
  ...props
}: DrawerCloseProps) {
  const contextSize = useContext(DrawerSizeContext);
  const isCornerClose = children == null && props.render === undefined;
  const resolvedVariant = variant ?? (isCornerClose ? 'ghost' : 'secondary');
  const resolvedSize = size ?? (isCornerClose ? 'icon-xs' : contextSize);

  return (
    <SDKDrawerClose
      {...props}
      aria-label={label ?? (isCornerClose ? 'Close drawer' : undefined)}
      data-size={resolvedSize}
      data-variant={resolvedVariant}
      className={partClass(
        cn(
          buttonVariants({ size: resolvedSize, variant: resolvedVariant }),
          isCornerClose &&
            'absolute end-2.5 top-2.5 z-10 text-muted-foreground hover:text-foreground',
        ),
        className,
      )}
    >
      {children ?? (props.render ? undefined : closeIcon)}
    </SDKDrawerClose>
  );
}

function DrawerBackdrop({ className, ...props }: ComponentProps<typeof SDKDrawerBackdrop>) {
  return (
    <SDKDrawerBackdrop
      {...props}
      className={partClass('bg-foreground/30 dark:bg-background/60', className)}
    />
  );
}

function DrawerTitle({ className, ...props }: ComponentProps<typeof SDKDrawerTitle>) {
  return (
    <SDKDrawerTitle
      {...props}
      className={partClass(
        'm-0 text-base font-semibold leading-tight tracking-tight text-popover-foreground',
        className,
      )}
    />
  );
}

function DrawerDescription({ className, ...props }: ComponentProps<typeof SDKDrawerDescription>) {
  return (
    <SDKDrawerDescription
      {...props}
      className={partClass('m-0 text-sm leading-relaxed text-muted-foreground', className)}
    />
  );
}

function DrawerHandle({ className, ...props }: ComponentProps<typeof SDKDrawerHandle>) {
  return (
    <SDKDrawerHandle
      {...props}
      className={partClass(
        `mx-auto my-1.5 grid h-7 w-12 shrink-0 cursor-grab touch-manipulation place-items-center rounded-md before:h-1 before:w-8 before:rounded-full before:bg-muted-foreground/40 before:content-[""] active:cursor-grabbing ${focusRing}`,
        'group-data-[side=left]/drawer-content:absolute group-data-[side=left]/drawer-content:end-1 group-data-[side=left]/drawer-content:top-1/2 group-data-[side=left]/drawer-content:my-0 group-data-[side=left]/drawer-content:h-12 group-data-[side=left]/drawer-content:w-5 group-data-[side=left]/drawer-content:-translate-y-1/2 group-data-[side=left]/drawer-content:before:h-8 group-data-[side=left]/drawer-content:before:w-1',
        'group-data-[side=right]/drawer-content:absolute group-data-[side=right]/drawer-content:start-1 group-data-[side=right]/drawer-content:top-1/2 group-data-[side=right]/drawer-content:my-0 group-data-[side=right]/drawer-content:h-12 group-data-[side=right]/drawer-content:w-5 group-data-[side=right]/drawer-content:-translate-y-1/2 group-data-[side=right]/drawer-content:before:h-8 group-data-[side=right]/drawer-content:before:w-1',
        className,
      )}
    />
  );
}

function DrawerShortcut({ className, ...props }: ComponentProps<typeof SDKDrawerShortcut>) {
  return (
    <SDKDrawerShortcut
      {...props}
      data-slot="drawer-shortcut"
      className={partClass(
        compactControlMinHeights.sm,
        'ms-auto inline-flex min-w-6 items-center justify-center rounded-lg border border-border/60 bg-muted/60 px-1.5 font-sans text-xs text-muted-foreground',
        className,
      )}
    />
  );
}

export { createDrawerController, DrawerOutlet, sheetPhysics } from '@ui-sdk/react/drawer';
export {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerClose,
  type DrawerCloseProps,
  DrawerContent,
  type DrawerContentProps,
  DrawerDescription,
  DrawerFooter,
  DrawerHandle,
  DrawerHeader,
  type DrawerProps,
  DrawerShortcut,
  DrawerTitle,
  DrawerTrigger,
  type DrawerTriggerProps,
};

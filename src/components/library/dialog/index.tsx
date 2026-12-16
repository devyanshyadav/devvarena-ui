'use client';

import type { DialogOptions } from '@ui-sdk/core/dialog';
import {
  Dialog as SDKDialog,
  DialogBackdrop as SDKDialogBackdrop,
  DialogClose as SDKDialogClose,
  DialogContent as SDKDialogContent,
  DialogDescription as SDKDialogDescription,
  DialogTitle as SDKDialogTitle,
  DialogTrigger as SDKDialogTrigger,
} from '@ui-sdk/react/dialog';
import { cva } from 'class-variance-authority';
import { X } from 'lucide-react';
import { type ComponentProps, createContext, type ReactNode, useContext, useMemo } from 'react';
import { Button, type ButtonProps, buttonVariants } from '@/components/library/button';
import { Separator } from '@/components/library/separator';
import {
  partClass,
  type StandardControlSize,
  surfaceBodyPadding,
  surfaceFooterRadius,
  surfaceHeaderRadius,
  surfacePadding,
  surfaceRegionInset,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

type DialogSize = StandardControlSize | 'fullscreen';
type DialogAnimation =
  'scale' | 'slide-up' | 'slide-down' | 'zoom' | 'perspective' | 'fade' | 'none';

type DialogConfig = {
  fullscreen: boolean;
  animation: DialogAnimation;
};

const DialogConfigContext = createContext<DialogConfig>({
  fullscreen: false,
  animation: 'scale',
});

const dialogPopupVariants = cva(
  'group/dialog not-prose relative isolate flex w-full max-w-lg flex-col rounded-lg border border-border bg-background text-foreground shadow-sm outline-none origin-center data-starting-style:will-change-[opacity,transform,filter] data-ending-style:will-change-[opacity,transform,filter] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:rounded-t-[inherit] before:bg-linear-to-r before:from-transparent before:via-white/25 before:to-transparent dark:before:via-white/12',
  {
    variants: {
      fullscreen: {
        true: 'max-w-none w-screen h-[100dvh] rounded-none border-0 p-1 md:p-2 [--surface-padding:1.3rem] md:[--surface-padding:2rem] before:hidden',
        false: '',
      },
      animation: {
        scale:
          'transition-[opacity,translate,scale,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:duration-200 data-ending-style:ease-[cubic-bezier(0.4,0,1,1)] data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:translate-y-1.5 motion-safe:data-starting-style:scale-[0.96] motion-safe:data-starting-style:blur-[2px] motion-safe:data-ending-style:translate-y-1 motion-safe:data-ending-style:scale-[0.97] motion-safe:data-ending-style:blur-[2px] motion-reduce:transition-none',
        'slide-up':
          'transition-[opacity,translate,scale] duration-320 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:duration-200 data-ending-style:ease-[cubic-bezier(0.4,0,1,1)] data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:translate-y-8 motion-safe:data-starting-style:scale-[0.98] motion-safe:data-ending-style:translate-y-6 motion-safe:data-ending-style:scale-[0.98] motion-reduce:transition-none',
        'slide-down':
          'transition-[opacity,translate,scale] duration-320 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:duration-200 data-ending-style:ease-[cubic-bezier(0.4,0,1,1)] data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:-translate-y-8 motion-safe:data-starting-style:scale-[0.98] motion-safe:data-ending-style:-translate-y-6 motion-safe:data-ending-style:scale-[0.98] motion-reduce:transition-none',
        zoom: 'transition-[opacity,scale,filter] duration-320 ease-[cubic-bezier(0.16,1,0.3,1)] data-ending-style:duration-200 data-ending-style:ease-[cubic-bezier(0.4,0,1,1)] data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:scale-[0.88] motion-safe:data-starting-style:blur-[5px] motion-safe:data-ending-style:scale-[0.94] motion-safe:data-ending-style:blur-[3px] motion-reduce:transition-none',
        perspective:
          'transition-[opacity,transform,filter] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:duration-200 data-ending-style:ease-[cubic-bezier(0.4,0,1,1)] motion-safe:[transform:perspective(1200px)_rotateX(0deg)_translate3d(0,0,0)_scale(1)] data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:[transform:perspective(1200px)_rotateX(8deg)_translate3d(0,20px,0)_scale(0.95)] motion-safe:data-starting-style:blur-[2px] motion-safe:data-ending-style:[transform:perspective(1200px)_rotateX(4deg)_translate3d(0,12px,0)_scale(0.97)] motion-safe:data-ending-style:blur-[2px] motion-reduce:transition-none',
        fade: 'transition-[opacity,filter] duration-280 ease-out data-ending-style:duration-200 data-ending-style:ease-in data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:blur-[4px] motion-safe:data-ending-style:blur-[3px] motion-reduce:transition-none',
        none: 'transition-none motion-reduce:transition-none',
      },
    },
    defaultVariants: {
      fullscreen: false,
      animation: 'scale',
    },
  },
);

type DialogProps = DialogOptions & {
  children?: ReactNode;
  fullscreen?: boolean;
  animation?: DialogAnimation;
};

function Dialog({
  fullscreen = false,
  animation = 'scale',
  presentation = 'dialog',
  ...props
}: DialogProps) {
  const config = useMemo(() => ({ fullscreen, animation }), [fullscreen, animation]);
  return (
    <DialogConfigContext value={config}>
      <SDKDialog {...props} presentation={presentation} />
    </DialogConfigContext>
  );
}

function DialogBackdrop({ className, ...props }: ComponentProps<typeof SDKDialogBackdrop>) {
  const { animation } = useContext(DialogConfigContext);
  return (
    <SDKDialogBackdrop
      {...props}
      className={partClass(
        cn(
          'fixed inset-0 bg-black/60 backdrop-blur-xs',
          animation !== 'none' &&
            'transition-opacity duration-300 ease-out data-ending-style:duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none',
        ),
        className,
      )}
    />
  );
}

type DialogContentProps<Payload = unknown> = ComponentProps<typeof SDKDialogContent<Payload>> & {
  fullscreen?: boolean;
  animation?: DialogAnimation;
  showClose?: boolean;
  closeLabel?: string;
};

function DialogContent<Payload = unknown>({
  showClose = true,
  closeLabel = 'Close dialog',
  fullscreen,
  animation,
  className,
  children,
  ...props
}: DialogContentProps<Payload>) {
  const config = useContext(DialogConfigContext);
  const effectiveFullscreen = fullscreen ?? config.fullscreen;
  const effectiveAnimation = animation ?? config.animation;
  return (
    <SDKDialogContent
      {...props}
      data-show-close={showClose ? '' : undefined}
      data-fullscreen={effectiveFullscreen ? '' : undefined}
      data-animation={effectiveAnimation}
      className={(state) =>
        cn(
          surfacePadding,
          dialogPopupVariants({
            fullscreen: effectiveFullscreen,
            animation: state.presentation === 'sheet' ? 'none' : effectiveAnimation,
          }),
          '[--sheet-backdrop:rgb(0_0_0/0.6)]',
          'data-[presentation=dialog]:fixed data-[presentation=dialog]:inset-0 data-[presentation=dialog]:m-auto data-[presentation=dialog]:overflow-y-auto',
          state.modal === true &&
            'data-[presentation=dialog]:backdrop:bg-black/60 data-[presentation=dialog]:backdrop:backdrop-blur-xs',
          !effectiveFullscreen &&
            'data-[presentation=dialog]:h-fit data-[presentation=dialog]:w-[calc(100%-2rem)] data-[presentation=dialog]:max-h-[calc(var(--visual-viewport-height,100dvh)-2rem)]',
          'data-[presentation=sheet]:w-full data-[presentation=sheet]:max-w-none data-[presentation=sheet]:max-h-[85dvh] data-[presentation=sheet]:overflow-y-auto data-[presentation=sheet]:overscroll-contain data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:border-x-0 data-[presentation=sheet]:border-b-0 data-[presentation=sheet]:pb-[max(0.25rem,env(safe-area-inset-bottom))]',
          typeof className === 'function' ? className(state) : className,
        )
      }
    >
      {(state) => (
        <>
          {typeof children === 'function' ? children(state) : children}
          {showClose && (
            <DialogClose
              aria-label={closeLabel}
              className="absolute end-2.5 top-2.5 z-10 text-muted-foreground hover:text-foreground"
            />
          )}
        </>
      )}
    </SDKDialogContent>
  );
}

function DialogHeader({
  separator = false,
  className,
  children,
  ...props
}: ComponentProps<'header'> & { separator?: boolean }) {
  return (
    <header
      {...props}
      data-slot="dialog-header"
      className={cn(
        '[&.sticky]:top-0',
        surfaceHeaderRadius,
        surfaceRegionInset,
        'relative flex shrink-0 flex-col group-data-[show-close]/dialog:pe-10',
        className,
      )}
    >
      {children}
      {separator && <Separator className="absolute inset-x-0 bottom-0 w-auto" />}
    </header>
  );
}

function DialogTitle({ className, ...props }: ComponentProps<typeof SDKDialogTitle>) {
  return (
    <SDKDialogTitle
      {...props}
      data-slot="dialog-title"
      className={partClass(
        'm-0 text-xl font-semibold leading-[1.25] tracking-tight text-foreground text-balance',
        className,
      )}
    />
  );
}

function DialogDescription({ className, ...props }: ComponentProps<typeof SDKDialogDescription>) {
  return (
    <SDKDialogDescription
      {...props}
      data-slot="dialog-description"
      className={partClass('m-0 mt-1 text-sm leading-relaxed text-muted-foreground', className)}
    />
  );
}

function DialogBody({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="dialog-body"
      className={cn(
        surfaceRegionInset,
        'scroll-fade min-w-0 min-h-0 flex-1 overflow-y-auto overscroll-contain text-sm text-foreground [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]',
        surfaceBodyPadding,
        className,
      )}
    />
  );
}

function DialogFooter({
  separator = true,
  className,
  children,
  ...props
}: ComponentProps<'footer'> & { separator?: boolean }) {
  return (
    <footer
      {...props}
      data-slot="dialog-footer"
      className={cn(
        'relative [&.sticky]:bottom-0',
        surfaceFooterRadius,
        surfaceRegionInset,
        'flex shrink-0 flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end',
        className,
      )}
    >
      {separator && <Separator className="absolute inset-x-0 top-0 w-auto" />}
      {children}
    </footer>
  );
}

type DialogTriggerProps = ComponentProps<typeof SDKDialogTrigger> & {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
};

function DialogTrigger({
  variant = 'secondary',
  size = 'md',
  className,
  ...props
}: DialogTriggerProps) {
  return (
    <SDKDialogTrigger
      {...props}
      data-size={size}
      data-variant={variant}
      className={partClass(buttonVariants({ variant, size }), className)}
    />
  );
}

type DialogCloseProps = ComponentProps<typeof SDKDialogClose> & {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
};

const closeIcon = <X aria-hidden="true" />;

function DialogClose({
  children,
  variant,
  size,
  className,
  'aria-label': label,
  ...props
}: DialogCloseProps) {
  const iconOnly = children == null && props.render == null;
  const resolvedVariant = variant ?? (iconOnly ? 'ghost' : 'secondary');
  const resolvedSize = size ?? (iconOnly ? 'icon-xs' : 'md');
  return (
    <SDKDialogClose
      {...props}
      data-size={resolvedSize}
      data-variant={resolvedVariant}
      aria-label={label ?? (iconOnly ? 'Close dialog' : undefined)}
      className={partClass(
        buttonVariants({ variant: resolvedVariant, size: resolvedSize }),
        className,
      )}
    >
      {iconOnly ? closeIcon : children}
    </SDKDialogClose>
  );
}

type DialogActionProps = ButtonProps;

function DialogAction({ variant = 'primary', ...props }: DialogActionProps) {
  return <Button variant={variant} {...props} />;
}

export type { DialogContentState, DialogController } from '@ui-sdk/react/dialog';
export { createDialogController, DialogShortcut } from '@ui-sdk/react/dialog';

export {
  Dialog,
  DialogAction,
  type DialogAnimation,
  DialogBackdrop,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  type DialogSize,
  DialogTitle,
  DialogTrigger,
};

'use client';

import {
  AlertDialog,
  AlertDialogShortcut,
  confirm,
  createAlertDialogController,
  createConfirm,
  AlertDialogBackdrop as SDKAlertDialogBackdrop,
  AlertDialogClose as SDKAlertDialogClose,
  AlertDialogContent as SDKAlertDialogContent,
  AlertDialogDescription as SDKAlertDialogDescription,
  AlertDialogTitle as SDKAlertDialogTitle,
  AlertDialogTrigger as SDKAlertDialogTrigger,
} from '@ui-sdk/react/alert-dialog';
import { cva } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import type { ComponentProps } from 'react';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import { DialogBody, DialogFooter, DialogHeader } from '@/components/library/dialog';
import { type StandardControlSize, surfacePadding } from '@/lib/surface-inset';
import { partClass } from '@/lib/utils';

const contentStyles = cva(
  'fixed inset-0 m-auto isolate flex h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] flex-col rounded-lg border border-border bg-background text-foreground shadow-sm outline-none transition-[opacity,scale,filter] duration-200 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:scale-95 motion-safe:data-ending-style:scale-[0.98] motion-safe:data-starting-style:blur-xs motion-safe:data-ending-style:blur-xs motion-reduce:transition-none',
  {
    variants: {
      size: {
        xs: 'max-w-xs [--surface-padding:1.3rem]',
        sm: 'max-w-sm [--surface-padding:1.35rem]',
        md: 'max-w-md',
        lg: 'max-w-lg [--surface-padding:1.75rem]',
      },
    },
  },
);

type TriggerAppearance = Pick<ButtonProps, 'size' | 'variant'>;

function AlertDialogTrigger({
  variant = 'secondary',
  size = 'md',
  className,
  ...props
}: ComponentProps<typeof SDKAlertDialogTrigger> & TriggerAppearance) {
  return (
    <SDKAlertDialogTrigger
      {...props}
      data-size={size}
      data-variant={variant}
      className={partClass(buttonVariants({ variant, size }), className)}
    />
  );
}

function AlertDialogBackdrop({
  className,
  ...props
}: ComponentProps<typeof SDKAlertDialogBackdrop>) {
  return (
    <SDKAlertDialogBackdrop
      {...props}
      className={partClass(
        'fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none',
        className,
      )}
    />
  );
}

function AlertDialogContent<Payload = unknown>({
  size = 'md',
  className,
  ...props
}: ComponentProps<typeof SDKAlertDialogContent<Payload>> & { size?: StandardControlSize }) {
  return (
    <SDKAlertDialogContent<Payload>
      {...props}
      data-size={size}
      className={partClass(surfacePadding, contentStyles({ size }), className)}
    />
  );
}

function AlertDialogTitle({ className, ...props }: ComponentProps<typeof SDKAlertDialogTitle>) {
  return (
    <SDKAlertDialogTitle
      {...props}
      className={partClass('m-0 text-lg font-semibold text-balance', className)}
    />
  );
}

function AlertDialogDescription({
  className,
  ...props
}: ComponentProps<typeof SDKAlertDialogDescription>) {
  return (
    <SDKAlertDialogDescription
      {...props}
      className={partClass('m-0 mt-1 text-sm leading-relaxed text-muted-foreground', className)}
    />
  );
}

const actionSpinner = (
  <Loader2
    aria-hidden="true"
    className="hidden animate-spin in-data-pending:inline-block motion-reduce:animate-none"
  />
);

function AlertDialogClose({
  variant = 'secondary',
  size = 'md',
  className,
  action,
  children,
  ...props
}: ComponentProps<typeof SDKAlertDialogClose> & TriggerAppearance) {
  return (
    <SDKAlertDialogClose
      {...props}
      action={action}
      data-size={size}
      data-variant={variant}
      className={partClass(buttonVariants({ variant, size }), className)}
    >
      {(state) => (
        <>
          {action && actionSpinner}
          {typeof children === 'function' ? children(state) : children}
        </>
      )}
    </SDKAlertDialogClose>
  );
}

export type { AlertDialogController, AlertDialogOptions } from '@ui-sdk/react/alert-dialog';
export {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogShortcut,
  AlertDialogTitle,
  AlertDialogTrigger,
  confirm,
  createAlertDialogController,
  createConfirm,
  DialogBody as AlertDialogBody,
  DialogFooter as AlertDialogFooter,
  DialogHeader as AlertDialogHeader,
};

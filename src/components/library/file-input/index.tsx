'use client';

import {
  createFileInputController,
  formatFileSize,
  FileInput as SDKFileInput,
  FileInputDropzone as SDKFileInputDropzone,
  FileInputItem as SDKFileInputItem,
  FileInputItemRemove as SDKFileInputItemRemove,
  FileInputList as SDKFileInputList,
  FileInputTrigger as SDKFileInputTrigger,
} from '@ui-sdk/react/file-input';
import { X } from 'lucide-react';
import type { ComponentProps } from 'react';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import {
  concentricRadius,
  controlTextSizes,
  focusRing,
  partClass,
  surfaceRegionInset,
} from '@/lib/devvarena-ui';

type FileInputProps = ComponentProps<typeof SDKFileInput>;

function FileInput({ className, ...props }: FileInputProps) {
  return (
    <SDKFileInput
      {...props}
      className={partClass(`relative grid w-full min-w-0 gap-3 ${controlTextSizes.md}`, className)}
    />
  );
}

type FileInputTriggerProps = ComponentProps<typeof SDKFileInputTrigger> & {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
};

function FileInputTrigger({
  variant = 'secondary',
  size = 'md',
  className,
  ...props
}: FileInputTriggerProps) {
  return (
    <SDKFileInputTrigger
      {...props}
      data-variant={variant}
      data-size={size}
      className={partClass(buttonVariants({ variant, size }), className)}
    />
  );
}

function FileInputDropzone({ className, ...props }: ComponentProps<typeof SDKFileInputDropzone>) {
  return (
    <SDKFileInputDropzone
      {...props}
      className={partClass(
        `group/dropzone relative flex w-full min-w-0 flex-col items-center justify-center gap-2 overflow-hidden rounded-lg border border-dashed border-border bg-muted/25 px-6 py-8 text-center transition-[background-color,border-color,box-shadow] duration-200 hover:border-ring/50 hover:bg-muted/40 has-[[data-slot=file-input-trigger]]:before:pointer-events-none has-[[data-slot=file-input-trigger]]:before:absolute has-[[data-slot=file-input-trigger]]:before:inset-0 has-[[data-slot=file-input-trigger]]:before:-translate-x-full has-[[data-slot=file-input-trigger]]:before:bg-[linear-gradient(110deg,transparent_25%,rgb(255_255_255/0.05)_50%,transparent_100%)] has-[[data-slot=file-input-trigger]]:before:transition-transform has-[[data-slot=file-input-trigger]]:before:duration-700 has-[[data-slot=file-input-trigger]]:before:ease-out has-[[data-slot=file-input-trigger]]:hover:before:translate-x-full data-drag-accept:border-primary data-drag-accept:bg-accent data-drag-reject:border-destructive data-drag-reject:bg-destructive/10 data-dragging:border-primary data-dragging:bg-primary/5 data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:before:hidden ${focusRing}`,
        className,
      )}
    />
  );
}

function FileInputList({ className, ...props }: ComponentProps<typeof SDKFileInputList>) {
  return (
    <SDKFileInputList
      {...props}
      className={partClass('grid min-w-0 gap-2 empty:hidden', className)}
    />
  );
}

function FileInputItem({ className, ...props }: ComponentProps<typeof SDKFileInputItem>) {
  return (
    <SDKFileInputItem
      {...props}
      className={partClass(
        `group/file-item flex min-w-0 h-fit items-center gap-3 ${concentricRadius} border border-border bg-card ${surfaceRegionInset} text-sm text-card-foreground shadow-xs transition-[background-color,opacity,scale,filter] duration-200 ease-out starting:opacity-0 starting:scale-95 starting:blur-[2px] hover:bg-accent/40 motion-reduce:transition-none`,
        className,
      )}
    />
  );
}

const removeIcon = <X aria-hidden="true" />;

type FileInputItemRemoveProps = ComponentProps<typeof SDKFileInputItemRemove> & {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
};

function FileInputItemRemove({
  variant,
  size,
  children,
  className,
  'aria-label': label,
  ...props
}: FileInputItemRemoveProps) {
  const iconOnly = children == null && props.render == null;
  const resolvedVariant = variant ?? (iconOnly ? 'ghost' : 'secondary');
  const resolvedSize = size ?? (iconOnly ? 'icon-xs' : 'xs');
  return (
    <SDKFileInputItemRemove
      {...props}
      aria-label={label ?? (iconOnly ? 'Remove file' : undefined)}
      data-variant={resolvedVariant}
      data-size={resolvedSize}
      className={partClass(
        buttonVariants({ variant: resolvedVariant, size: resolvedSize }),
        'ms-auto shrink-0 text-muted-foreground hover:text-foreground',
        className,
      )}
    >
      {children ?? removeIcon}
    </SDKFileInputItemRemove>
  );
}

export type {
  FileInputController,
  FileInputDropzoneState,
  FileInputItemState,
  FileInputOptions,
  FileInputState,
  FileRejectionReason,
} from '@ui-sdk/react/file-input';
export {
  createFileInputController,
  FileInput,
  FileInputDropzone,
  FileInputItem,
  FileInputItemRemove,
  type FileInputItemRemoveProps,
  FileInputList,
  type FileInputProps,
  FileInputTrigger,
  type FileInputTriggerProps,
  formatFileSize,
};

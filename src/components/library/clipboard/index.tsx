'use client';

import { createParts, mergeProps } from '@ui-sdk/react/primitive';
import { Check, Copy, Loader2, TriangleAlert } from 'lucide-react';
import type { ComponentProps, ComponentType, ReactNode } from 'react';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import { ValueTransition } from '@/hooks/use-value-transition';
import { partClass } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';
import { type CopyStatus, clipboard } from './clipboard';

const ClipboardParts = createParts(clipboard, {
  root: 'div',
  trigger: 'button',
  icon: 'svg',
  label: 'span',
  status: 'span',
});
type ClipboardProps = Omit<ComponentProps<typeof ClipboardParts.Root>, 'children'> & {
  children?: ReactNode | ((state: { status: CopyStatus }) => ReactNode);
};
function Clipboard({ className, children, ...props }: ClipboardProps) {
  return (
    <ClipboardParts.Root
      {...props}
      className={partClass('inline-flex min-w-0 items-center gap-2', className)}
    >
      {(state) => (
        <>
          {typeof children === 'function' ? children(state) : children}
          <ClipboardParts.Status className="sr-only">
            {({ status }) =>
              status === 'copied'
                ? 'Copied to clipboard.'
                : status === 'error'
                  ? 'Could not copy. Try again.'
                  : ''
            }
          </ClipboardParts.Status>
        </>
      )}
    </ClipboardParts.Root>
  );
}

type ClipboardTriggerProps = ComponentProps<typeof ClipboardParts.Trigger> & {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
  loading?: boolean;
};

const spinner = <Loader2 aria-hidden="true" className="animate-spin motion-reduce:animate-none" />;

function ClipboardTrigger({
  variant = 'secondary',
  size = 'md',
  loading = false,
  disabled,
  children,
  className,
  ...props
}: ClipboardTriggerProps) {
  return (
    <ClipboardParts.Trigger
      {...props}
      disabled={disabled || loading}
      data-size={size}
      data-variant={variant}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      className={partClass(buttonVariants({ variant, size }), className)}
    >
      {(state) => (
        <>
          {(loading || state.status === 'pending') && spinner}
          {typeof children === 'function' ? children(state) : children}
        </>
      )}
    </ClipboardParts.Trigger>
  );
}

type ClipboardIconProps = ComponentProps<'svg'> & {
  idleIcon?: ComponentType<ComponentProps<'svg'>>;
  copiedIcon?: ComponentType<ComponentProps<'svg'>>;
  errorIcon?: ComponentType<ComponentProps<'svg'>>;
};

function ClipboardIcon({
  idleIcon = Copy,
  copiedIcon = Check,
  errorIcon = TriangleAlert,
  className,
  ...props
}: ClipboardIconProps) {
  return (
    <ClipboardParts.Icon
      render={(elementProps, { status }) => {
        const Icon = status === 'copied' ? copiedIcon : status === 'error' ? errorIcon : idleIcon;
        return (
          <Icon
            key={status}
            {...mergeProps(elementProps, props)}
            aria-hidden="true"
            data-slot="clipboard-icon"
            className={cn(
              'shrink-0 transition-[opacity,scale] duration-200 ease-out starting:scale-75 starting:opacity-0 in-data-pending:hidden in-data-loading:hidden motion-reduce:transition-none',
              className,
            )}
          />
        );
      }}
    />
  );
}
function ClipboardLabel({
  idle = 'Copy',
  pending = 'Copying…',
  copied = 'Copied',
  error = 'Retry copy',
  className,
  ...props
}: Omit<ComponentProps<'span'>, 'children'> & {
  idle?: string;
  pending?: string;
  copied?: string;
  error?: string;
}) {
  return (
    <ClipboardParts.Label {...props} className={className}>
      {({ status }) => (
        <ValueTransition
          value={
            status === 'copied'
              ? copied
              : status === 'error'
                ? error
                : status === 'pending'
                  ? pending
                  : idle
          }
        />
      )}
    </ClipboardParts.Label>
  );
}

export {
  Clipboard,
  ClipboardIcon,
  type ClipboardIconProps,
  ClipboardLabel,
  type ClipboardProps,
  ClipboardTrigger,
  type ClipboardTriggerProps,
};

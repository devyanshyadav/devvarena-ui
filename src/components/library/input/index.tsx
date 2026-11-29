'use client';

import {
  createInputController,
  type InputController,
  type InputState,
  type InputValueChangeReason,
  Input as SDKInput,
  InputClear as SDKInputClear,
  InputGroup as SDKInputGroup,
} from '@ui-sdk/react/input';
import { cva, type VariantProps } from 'class-variance-authority';
import { X } from 'lucide-react';
import { type ComponentProps, type ReactNode, useId } from 'react';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import {
  controlHeights,
  focusRing,
  getTextFieldIconPadding,
  partClass,
  type StandardControlSize,
  textFieldLayout,
  textFieldSurfaces,
  textFieldUnderlineMotion,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const inputVariants = cva(
  `w-full min-w-0 rounded-lg border py-2 shadow-sm transition-[border-color,background-color,box-shadow,filter] duration-200 ${focusRing} disabled:cursor-not-allowed disabled:opacity-50 read-only:cursor-default motion-reduce:transition-none`,
  {
    variants: {
      variant: {
        ...textFieldSurfaces,
        underline: `${textFieldSurfaces.underline} ${textFieldUnderlineMotion}`,
      },
      size: {
        xs: `${controlHeights.xs} px-2 text-xs`,
        sm: `${controlHeights.sm} px-2.5 text-xs`,
        md: `${controlHeights.md} px-3 text-sm`,
        lg: `${controlHeights.lg} px-4 text-base`,
      },
    },
    defaultVariants: { variant: 'filled', size: 'md' },
  },
);

type InputSize = StandardControlSize;

type NativeInputProps = Omit<ComponentProps<typeof SDKInput>, 'children' | 'size'>;
type InputProps = NativeInputProps &
  VariantProps<typeof inputVariants> & {
    /** Native input size attribute, in characters. */
    htmlSize?: number;

    icon?: ReactNode;
    iconPosition?: 'start' | 'end';
    /** Per-grapheme delay in milliseconds; total staggering is capped at 300ms. */

    description?: ReactNode;
    /** Native props/ref for the outer layout; className/ref target the input itself. */
    containerProps?: Omit<ComponentProps<'div'>, 'children'>;
  };

function InputDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p {...props} data-slot="input-description" className={cn('m-0 mt-1', className)} />;
}

/** Chrome wrapper for icons, floating labels, and underline affordances. */
function InputControlShell({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="input-control" className={className} {...props} />;
}

/** One native input contract; label position comes from CSS, including autofilled values. */
function Input({
  variant = 'filled',
  size = 'md',
  htmlSize,
  icon,
  iconPosition = 'start',
  description,
  containerProps,
  id,
  type = 'text',
  placeholder,
  className,
  'aria-describedby': describedBy,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = `${inputId}-description`;
  const hasDescription = description !== undefined && description !== null && description !== false;
  const invalid = Boolean(props['aria-invalid']) && props['aria-invalid'] !== 'false';
  const underline = variant === 'underline';
  const resolvedSize: InputSize = size ?? 'md';
  const paddingForIcon = icon ? getTextFieldIconPadding(iconPosition, underline) : undefined;
  return (
    <div
      {...containerProps}
      data-slot="input-container"
      data-disabled={props.disabled ? '' : undefined}
      data-invalid={invalid || undefined}
      className={cn('w-full min-w-0', containerProps?.className)}
    >
      <InputControlShell
        data-variant={variant}
        data-size={resolvedSize}
        data-invalid={invalid || undefined}
        className={'group/input relative'}
      >
        <SDKInput
          {...props}
          data-icon-position={icon ? iconPosition : undefined}
          data-variant={variant}
          id={id}
          type={type}
          size={htmlSize}
          placeholder={placeholder ?? ' '}
          aria-describedby={
            [describedBy, hasDescription ? descriptionId : undefined].filter(Boolean).join(' ') ||
            undefined
          }
          className={(state) =>
            cn(
              inputVariants({ variant, size: resolvedSize }),
              paddingForIcon,
              typeof className === 'function' ? className(state) : className,
            )
          }
        />
        {icon && (
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute top-1/2 inline-flex -translate-y-1/2 items-center justify-center text-muted-foreground transition-colors duration-200 group-has-[input:focus]/input:text-primary group-data-invalid/input:text-destructive motion-reduce:transition-none [&>svg]:size-full',
              textFieldLayout.icon,
              iconPosition === 'start'
                ? underline
                  ? 'start-0'
                  : textFieldLayout.iconStart
                : underline
                  ? 'end-0'
                  : textFieldLayout.iconEnd,
              props.disabled && 'opacity-50',
            )}
          >
            {icon}
          </span>
        )}
      </InputControlShell>
      {hasDescription && (
        <InputDescription
          id={descriptionId}
          className={cn(
            'mt-1 text-xs leading-relaxed',
            invalid ? 'text-destructive' : 'text-muted-foreground',
          )}
        >
          {description}
        </InputDescription>
      )}
    </div>
  );
}

function InputGroup({ className, ...props }: ComponentProps<typeof SDKInputGroup>) {
  return (
    <SDKInputGroup
      {...props}
      data-slot="input-group"
      className={(state) =>
        cn(
          'group/control relative flex min-w-0 items-center gap-2 [&>[data-slot=input]]:min-w-0 [&>[data-slot=input]]:flex-1',
          typeof className === 'function' ? className(state) : className,
        )
      }
    />
  );
}

type InputClearProps = ComponentProps<typeof SDKInputClear> & {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
};

function InputClear({
  children,
  variant = 'ghost',
  size = 'icon-sm',
  className,
  ...props
}: InputClearProps) {
  return (
    <SDKInputClear
      aria-label="Clear input"
      {...props}
      className={partClass(buttonVariants({ variant, size }), className)}
    >
      {children ?? <X aria-hidden="true" />}
    </SDKInputClear>
  );
}

export {
  createInputController,
  Input,
  InputClear,
  type InputController,
  InputControlShell,
  InputDescription,
  InputGroup,
  type InputProps,
  type InputSize,
  type InputState,
  type InputValueChangeReason,
  inputVariants,
};

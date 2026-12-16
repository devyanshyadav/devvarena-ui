'use client';

import {
  createInputController,
  type InputController,
  type InputState,
  type InputValueChangeReason,
  Input as SDKInput,
  InputClear as SDKInputClear,
} from '@ui-sdk/react/input';
import { cva, type VariantProps } from 'class-variance-authority';
import { X } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import {
  controlHeights,
  controlTextSizes,
  focusRing,
  partClass,
  type StandardControlSize,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const textFieldSurfaces = {
  filled: 'border-input bg-card text-card-foreground',
  outline: 'border-input bg-transparent text-foreground dark:bg-transparent',
  ghost: 'border-transparent bg-muted text-foreground shadow-none',
  underline:
    'rounded-none border-0 border-b-2 border-transparent! bg-transparent bg-origin-border bg-bottom bg-no-repeat px-0 text-foreground shadow-none [--underline-color:var(--primary)] [background-image:linear-gradient(var(--underline-color),var(--underline-color)),linear-gradient(var(--input),var(--input))] [background-size:0%_2px,100%_2px] focus:[background-size:100%_2px,100%_2px] focus-within:[background-size:100%_2px,100%_2px] focus-visible:border-ring data-[variant=underline]:ring-0! aria-invalid:[--underline-color:var(--destructive)] data-invalid:[--underline-color:var(--destructive)] transition-[border-color,background-color,box-shadow,filter,background-size] duration-200 motion-reduce:transition-none dark:bg-transparent',
} as const;

const inputVariants = cva(
  `w-full min-w-0 rounded-lg border py-2 shadow-sm transition-[border-color,background-color,box-shadow,filter] duration-200 ${focusRing} data-[icon-position=start]:ps-9 data-[icon-position=end]:pe-9 disabled:cursor-not-allowed disabled:opacity-50 read-only:cursor-default motion-reduce:transition-none`,
  {
    variants: {
      variant: textFieldSurfaces,
      size: {
        xs: `${controlHeights.xs} px-2 ${controlTextSizes.xs}`,
        sm: `${controlHeights.sm} px-2.5 ${controlTextSizes.sm}`,
        md: `${controlHeights.md} px-3 ${controlTextSizes.md}`,
        lg: `${controlHeights.lg} px-4 ${controlTextSizes.lg}`,
      },
    },
    defaultVariants: { variant: 'filled', size: 'md' },
  },
);

type InputSize = StandardControlSize;

type NativeInputProps = Omit<ComponentProps<typeof SDKInput>, 'children' | 'size'>;
type InputProps = NativeInputProps &
  VariantProps<typeof inputVariants> & {
    icon?: ReactNode;
    iconPosition?: 'start' | 'end';
  };

/** Chrome wrapper for icons, floating labels, and underline affordances. */
function InputControlShell({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="input-control" className={className} {...props} />;
}

/** One native input contract; label position comes from CSS, including autofilled values. */
function Input({
  variant = 'filled',
  size = 'md',
  icon,
  iconPosition = 'start',
  id,
  type = 'text',
  placeholder,
  className,
  ...props
}: InputProps) {
  const invalid = Boolean(props['aria-invalid']) && props['aria-invalid'] !== 'false';
  const resolvedSize: InputSize = size ?? 'md';
  return (
    <InputControlShell
      data-variant={variant}
      data-size={resolvedSize}
      data-invalid={invalid || undefined}
      className="group/input relative w-full min-w-0"
    >
      <SDKInput
        {...props}
        data-icon-position={icon ? iconPosition : undefined}
        data-variant={variant}
        id={id}
        type={type}
        placeholder={placeholder ?? ' '}
        className={(state) =>
          cn(
            inputVariants({ variant, size: resolvedSize }),
            typeof className === 'function' ? className(state) : className,
          )
        }
      />
      {icon && (
        <span
          aria-hidden="true"
          data-icon-position={iconPosition}
          className={cn(
            'pointer-events-none absolute top-1/2 inline-flex size-4 -translate-y-1/2 items-center justify-center text-muted-foreground transition-colors duration-200 data-[icon-position=start]:start-3 data-[icon-position=end]:end-3 group-has-[input:focus]/input:text-primary group-data-invalid/input:text-destructive motion-reduce:transition-none [&>svg]:size-full',
            props.disabled && 'opacity-50',
          )}
        >
          {icon}
        </span>
      )}
    </InputControlShell>
  );
}

type InputClearProps = ComponentProps<typeof SDKInputClear> & {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
};

function InputClear({
  children,
  variant,
  size,
  className,
  'aria-label': label,
  ...props
}: InputClearProps) {
  const iconOnly = children == null && props.render == null;
  const resolvedVariant = variant ?? (iconOnly ? 'ghost' : 'secondary');
  const resolvedSize = size ?? (iconOnly ? 'icon-sm' : 'sm');
  return (
    <SDKInputClear
      aria-label={label ?? (iconOnly ? 'Clear input' : undefined)}
      {...props}
      data-size={resolvedSize}
      data-variant={resolvedVariant}
      className={partClass(
        buttonVariants({ variant: resolvedVariant, size: resolvedSize }),
        className,
      )}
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
  type InputProps,
  type InputSize,
  type InputState,
  type InputValueChangeReason,
  inputVariants,
  textFieldSurfaces,
};

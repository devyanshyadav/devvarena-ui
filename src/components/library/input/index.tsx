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
import { controlHeights, focusRing, type StandardControlSize } from '@/lib/surface-inset';
import {
  clampWaveDelay,
  getTextFieldIconPadding,
  textFieldLabelSegmenter,
  textFieldSizeConfig,
  textFieldSurfaces,
  textFieldUnderlineMotion,
} from '@/lib/text-field-styles';
import { cn, partClass } from '@/lib/utils';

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
    label?: string;
    labelVariant?: 'standard' | 'floating' | 'wave';
    icon?: ReactNode;
    iconPosition?: 'start' | 'end';
    /** Per-grapheme delay in milliseconds; total staggering is capped at 300ms. */
    waveDelay?: number;
    description?: ReactNode;
    /** Native props/ref for the outer layout; className/ref target the input itself. */
    containerProps?: Omit<ComponentProps<'div'>, 'children'>;
  };

const animatedLabelTypes = new Set(['text', 'email', 'password', 'search', 'tel', 'url', 'number']);
const labelActive =
  'has-[input:focus]:[--field-label-scale:0.85] has-[input:not(:placeholder-shown)]:[--field-label-scale:0.85]';
const labelPatch =
  'group-has-[input:focus]/input:bg-[linear-gradient(to_bottom,transparent_20%,var(--background)_40%,var(--background)_65%,transparent_85%)] group-has-[input:not(:placeholder-shown)]/input:bg-[linear-gradient(to_bottom,transparent_20%,var(--background)_40%,var(--background)_65%,transparent_85%)]';
const labelMotion =
  'inline-block origin-left scale-[var(--field-label-scale,1)] transition-[scale,color] duration-200 ease-out group-has-[input:focus]/input:text-primary group-data-invalid/input:text-destructive motion-reduce:transition-none rtl:origin-right';

function InputLabel({ className, ...props }: ComponentProps<'label'>) {
  // biome-ignore lint/a11y/noLabelWithoutControl: htmlFor and label children are supplied by callers via props.
  return <label {...props} data-slot="input-label" className={className} />;
}

function InputDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p {...props} data-slot="input-description" className={cn('m-0 mt-1', className)} />;
}

/** Chrome wrapper for icons, floating labels, and underline affordances. */
function InputControlShell({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="input-control" className={className} {...props} />;
}

/** One native input contract; label position comes from CSS, including autofilled values. */
function Input({
  label,
  labelVariant = 'standard',
  variant = 'filled',
  size = 'md',
  htmlSize,
  icon,
  iconPosition = 'start',
  waveDelay = 24,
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
  const animated = Boolean(label) && labelVariant !== 'standard' && animatedLabelTypes.has(type);
  const hasDescription = description !== undefined && description !== null && description !== false;
  const invalid = Boolean(props['aria-invalid']) && props['aria-invalid'] !== 'false';
  const graphemes =
    animated && labelVariant === 'wave' && label
      ? Array.from(textFieldLabelSegmenter.segment(label), (part) => ({
          text: part.segment,
          offset: part.index,
        }))
      : [];
  const delay = clampWaveDelay(waveDelay, graphemes.length);
  const underline = variant === 'underline';
  const resolvedSize: InputSize = size ?? 'md';
  const tokens = textFieldSizeConfig[resolvedSize];
  const paddingForIcon = icon
    ? getTextFieldIconPadding(resolvedSize, iconPosition, underline)
    : undefined;
  return (
    <div
      {...containerProps}
      data-slot="input-container"
      data-disabled={props.disabled ? '' : undefined}
      data-invalid={invalid || undefined}
      className={cn('w-full min-w-0', animated && 'pt-2', containerProps?.className)}
    >
      {label && !animated && (
        <InputLabel
          htmlFor={inputId}
          className={cn(
            'mb-2 block font-medium leading-5',
            tokens.label,
            invalid && 'text-destructive',
            props.disabled && 'opacity-50',
          )}
        >
          {label}
        </InputLabel>
      )}
      <InputControlShell
        data-variant={variant}
        data-size={resolvedSize}
        data-invalid={invalid || undefined}
        className={cn('group/input relative', animated && labelActive)}
      >
        <SDKInput
          {...props}
          id={id ?? (label ? inputId : undefined)}
          type={type}
          size={htmlSize}
          placeholder={animated ? ' ' : placeholder}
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
        {animated && label && (
          <InputLabel
            htmlFor={inputId}
            className={cn(
              'pointer-events-none absolute top-1/2 -translate-y-1/2 leading-5 text-muted-foreground transition-[top] duration-200 ease-out group-has-[input:focus]/input:top-0 group-has-[input:not(:placeholder-shown)]/input:top-0 motion-reduce:transition-none',
              'max-w-[calc(100%-1.5rem)]',
              tokens.floatingText,
              icon && iconPosition === 'start'
                ? underline
                  ? tokens.floatingUnderlineIcon
                  : tokens.floatingWithIcon
                : underline
                  ? '-start-1'
                  : tokens.floatingStart,
              icon && 'max-w-[calc(100%-3.25rem)]',
              props.disabled && 'opacity-50',
            )}
          >
            <span className="sr-only">{label}</span>
            <span
              aria-hidden="true"
              className="-my-6 block overflow-hidden text-ellipsis whitespace-pre px-1 py-6"
            >
              {labelVariant === 'wave' ? (
                graphemes.map(({ text, offset }, index) => (
                  <span
                    key={`${label}-${offset}`}
                    className={cn(labelMotion, labelPatch)}
                    style={{ transitionDelay: `${index * delay}ms` }}
                  >
                    {text}
                  </span>
                ))
              ) : (
                <span className={cn(labelMotion, labelPatch)}>{label}</span>
              )}
            </span>
          </InputLabel>
        )}
        {icon && (
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute top-1/2 inline-flex -translate-y-1/2 items-center justify-center text-muted-foreground transition-colors duration-200 group-has-[input:focus]/input:text-primary group-data-invalid/input:text-destructive motion-reduce:transition-none [&>svg]:size-full',
              tokens.icon,
              iconPosition === 'start'
                ? underline
                  ? 'start-0'
                  : tokens.iconStart
                : underline
                  ? 'end-0'
                  : tokens.iconEnd,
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
  InputLabel,
  type InputProps,
  type InputSize,
  type InputState,
  type InputValueChangeReason,
  inputVariants,
};

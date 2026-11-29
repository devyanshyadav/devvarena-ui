'use client';

import { Textarea as SDKTextarea } from '@ui-sdk/react/textarea';
import { cva, type VariantProps } from 'class-variance-authority';
import { type ComponentProps, type ReactNode, useId } from 'react';
import {
  controlMinHeights,
  controlTextSizes,
  focusRing,
  getTextFieldIconPadding,
  partClass,
  type StandardControlSize,
  textFieldLayout,
  textFieldSurfaces,
  textFieldUnderlineMotion,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const textareaVariants = cva(
  `block w-full min-w-0 rounded-lg border py-2 shadow-sm [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent] transition-[border-color,background-color,box-shadow,filter] duration-200 ${focusRing} disabled:cursor-not-allowed disabled:opacity-50 read-only:cursor-default motion-reduce:transition-none`,
  {
    variants: {
      variant: {
        ...textFieldSurfaces,
        underline: `${textFieldSurfaces.underline} ${textFieldUnderlineMotion}`,
      },
      size: {
        xs: `${controlMinHeights.xs} px-2 ${controlTextSizes.xs}`,
        sm: `${controlMinHeights.sm} px-2.5 ${controlTextSizes.sm}`,
        md: `${controlMinHeights.md} px-3 ${controlTextSizes.md}`,
        lg: `${controlMinHeights.lg} px-4 ${controlTextSizes.lg}`,
      },
    },
    defaultVariants: { variant: 'filled', size: 'md' },
  },
);

type TextareaSize = StandardControlSize;

type NativeTextareaProps = ComponentProps<typeof SDKTextarea>;
type TextareaProps = NativeTextareaProps &
  VariantProps<typeof textareaVariants> & {
    icon?: ReactNode;
    iconPosition?: 'start' | 'end';
    /** Per-grapheme delay in milliseconds; total staggering is capped at 300ms. */

    description?: ReactNode;
    /** Native props/ref for the outer layout; className/ref target the textarea itself. */
    containerProps?: Omit<ComponentProps<'div'>, 'children'>;
  };

function TextareaDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p {...props} data-slot="textarea-description" className={cn('m-0 mt-1', className)} />;
}

/** Chrome wrapper for icons, floating labels, and underline affordances. */
function TextareaControlShell({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="textarea-control" className={className} {...props} />;
}

/** One native textarea contract; label position comes from CSS, including autofilled values. */
function Textarea({
  variant = 'filled',
  size = 'md',
  rows = 3,
  autoResize,
  icon,
  iconPosition = 'start',
  description,
  containerProps,
  id,
  placeholder,
  className,
  'aria-describedby': describedBy,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const descriptionId = `${textareaId}-description`;
  const hasDescription = description !== undefined && description !== null && description !== false;
  const invalid = Boolean(props['aria-invalid']) && props['aria-invalid'] !== 'false';
  const underline = variant === 'underline';
  const resolvedSize: TextareaSize = size ?? 'md';
  const paddingForIcon = icon ? getTextFieldIconPadding(iconPosition, underline) : undefined;
  return (
    <div
      {...containerProps}
      data-slot="textarea-container"
      data-size={resolvedSize}
      data-variant={variant}
      data-disabled={props.disabled ? '' : undefined}
      data-invalid={invalid || undefined}
      className={cn('w-full min-w-0', containerProps?.className)}
    >
      <TextareaControlShell
        data-variant={variant}
        data-size={resolvedSize}
        data-invalid={invalid || undefined}
        className={'group/field relative'}
      >
        <SDKTextarea
          {...props}
          data-icon-position={icon ? iconPosition : undefined}
          id={id}
          data-size={resolvedSize}
          data-variant={variant}
          rows={rows}
          autoResize={autoResize}
          placeholder={placeholder ?? ' '}
          aria-describedby={
            [describedBy, hasDescription ? descriptionId : undefined].filter(Boolean).join(' ') ||
            undefined
          }
          className={partClass(
            textareaVariants({ variant, size: resolvedSize }),
            autoResize ? 'resize-none' : 'resize-y',
            paddingForIcon,
            className,
          )}
        />
        {icon && (
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute top-2.5 inline-flex items-center justify-center text-muted-foreground transition-colors duration-200 group-has-[textarea:focus]/field:text-primary group-data-invalid/field:text-destructive motion-reduce:transition-none [&>svg]:size-full',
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
      </TextareaControlShell>
      {hasDescription && (
        <TextareaDescription
          id={descriptionId}
          className={cn(
            'mt-1 text-xs leading-relaxed',
            invalid ? 'text-destructive' : 'text-muted-foreground',
          )}
        >
          {description}
        </TextareaDescription>
      )}
    </div>
  );
}

export type { InputController, TextareaState, TextareaSubmitDetails } from '@ui-sdk/react/textarea';
export { createInputController } from '@ui-sdk/react/textarea';
export { Textarea, type TextareaProps, type TextareaSize, textareaVariants };

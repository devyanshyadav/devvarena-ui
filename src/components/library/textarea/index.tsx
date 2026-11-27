'use client';

import { Textarea as SDKTextarea } from '@ui-sdk/react/textarea';
import { cva, type VariantProps } from 'class-variance-authority';
import { type ComponentProps, type ReactNode, useId, useMemo } from 'react';
import {
  controlMinHeights,
  controlTextSizes,
  focusRing,
  type StandardControlSize,
} from '@/lib/surface-inset';
import {
  clampWaveDelay,
  getTextFieldIconPadding,
  textFieldLabelSegmenter,
  textFieldSizeConfig,
  textFieldSurfaces,
  textFieldUnderlineMotion,
} from '@/lib/text-field-styles';
import { cn, partClass } from '@/lib/utils';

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
    label?: string;
    labelVariant?: 'standard' | 'floating' | 'wave';
    icon?: ReactNode;
    iconPosition?: 'start' | 'end';
    /** Per-grapheme delay in milliseconds; total staggering is capped at 300ms. */
    waveDelay?: number;
    description?: ReactNode;
    /** Native props/ref for the outer layout; className/ref target the textarea itself. */
    containerProps?: Omit<ComponentProps<'div'>, 'children'>;
  };

const labelActive =
  'has-[textarea:focus]:[--field-label-scale:0.85] has-[textarea:not(:placeholder-shown)]:[--field-label-scale:0.85]';
const labelMotion =
  'inline-block origin-left scale-[var(--field-label-scale,1)] backdrop-blur-xs transition-[scale,color] duration-200 ease-out group-has-[textarea:focus]/field:text-primary group-data-invalid/field:text-destructive motion-reduce:transition-none rtl:origin-right';
const waveMotion =
  'inline-block origin-left scale-[var(--field-label-scale,1)] backdrop-blur-xs transition-[translate,scale,color] duration-200 ease-out group-has-[textarea:focus]/field:-translate-y-4 group-has-[textarea:focus]/field:text-primary group-has-[textarea:not(:placeholder-shown)]/field:-translate-y-4 group-data-invalid/field:text-destructive motion-reduce:transition-none rtl:origin-right';

function TextareaLabel({ className, ...props }: ComponentProps<'label'>) {
  // biome-ignore lint/a11y/noLabelWithoutControl: htmlFor and label children are supplied by callers via props.
  return <label {...props} data-slot="textarea-label" className={className} />;
}

function TextareaDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p {...props} data-slot="textarea-description" className={cn('m-0 mt-1', className)} />;
}

/** Chrome wrapper for icons, floating labels, and underline affordances. */
function TextareaControlShell({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="textarea-control" className={className} {...props} />;
}

/** One native textarea contract; label position comes from CSS, including autofilled values. */
function Textarea({
  label,
  labelVariant = 'standard',
  variant = 'filled',
  size = 'md',
  rows = 3,
  autoResize,
  icon,
  iconPosition = 'start',
  waveDelay = 24,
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
  const animated = Boolean(label) && labelVariant !== 'standard';
  const hasDescription = description !== undefined && description !== null && description !== false;
  const invalid = Boolean(props['aria-invalid']) && props['aria-invalid'] !== 'false';
  const graphemes = useMemo(
    () =>
      labelVariant === 'wave' && label ? Array.from(textFieldLabelSegmenter.segment(label)) : [],
    [label, labelVariant],
  );
  const delay = clampWaveDelay(waveDelay, graphemes.length);
  const underline = variant === 'underline';
  const resolvedSize: TextareaSize = size ?? 'md';
  const tokens = textFieldSizeConfig[resolvedSize];
  const paddingForIcon = icon
    ? getTextFieldIconPadding(resolvedSize, iconPosition, underline)
    : undefined;
  return (
    <div
      {...containerProps}
      data-slot="textarea-container"
      data-size={resolvedSize}
      data-variant={variant}
      data-disabled={props.disabled ? '' : undefined}
      data-invalid={invalid || undefined}
      className={cn('w-full min-w-0', animated && 'pt-2', containerProps?.className)}
    >
      {label && !animated && (
        <TextareaLabel
          htmlFor={textareaId}
          className={cn(
            'mb-2 block font-medium leading-5',
            tokens.label,
            invalid && 'text-destructive',
            props.disabled && 'opacity-50',
          )}
        >
          {label}
        </TextareaLabel>
      )}
      <TextareaControlShell
        data-variant={variant}
        data-size={resolvedSize}
        data-invalid={invalid || undefined}
        className={cn('group/field relative', animated && labelActive)}
      >
        <SDKTextarea
          {...props}
          id={id ?? (label ? textareaId : undefined)}
          data-size={resolvedSize}
          data-variant={variant}
          rows={rows}
          autoResize={autoResize}
          placeholder={animated ? ' ' : placeholder}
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
        {animated && label && (
          <TextareaLabel
            htmlFor={textareaId}
            className={cn(
              'pointer-events-none absolute top-2 leading-5 text-muted-foreground motion-reduce:transition-none',
              labelVariant === 'floating' &&
                'transition-[top] duration-200 ease-out group-has-[textarea:focus]/field:top-0 group-has-[textarea:focus]/field:-translate-y-1/2 group-has-[textarea:not(:placeholder-shown)]/field:top-0 group-has-[textarea:not(:placeholder-shown)]/field:-translate-y-1/2',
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
                graphemes.map(({ segment, index: offset }, index) => (
                  <span
                    key={`${label}-${offset}`}
                    className={waveMotion}
                    style={{ transitionDelay: `${index * delay}ms` }}
                  >
                    {segment === ' ' ? '\u00A0' : segment}
                  </span>
                ))
              ) : (
                <span className={labelMotion}>{label}</span>
              )}
            </span>
          </TextareaLabel>
        )}
        {icon && (
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute top-2.5 inline-flex items-center justify-center text-muted-foreground transition-colors duration-200 group-has-[textarea:focus]/field:text-primary group-data-invalid/field:text-destructive motion-reduce:transition-none [&>svg]:size-full',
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

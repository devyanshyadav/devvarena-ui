'use client';

import type { Token as SDKToken, TokenCodec, TokenInputOptions } from '@ui-sdk/core/token-input';
import {
  createTokenInputController,
  defaultCodec,
  fromText,
  TokenInput as SDKTokenInput,
  TokenInputEditor as SDKTokenInputEditor,
  TokenInputToken as SDKTokenInputToken,
  TokenInputTokenRemove as SDKTokenInputTokenRemove,
  toLabel,
  toText,
} from '@ui-sdk/react/token-input';
import { cva, type VariantProps } from 'class-variance-authority';
import { X } from 'lucide-react';
import { type ComponentProps, createContext, type ReactNode, useContext } from 'react';
import { type BadgeProps, badgeVariants } from '@/components/library/badge';
import { EditorLabelLayout, type EditorLabelProps } from '@/components/library/label/editor-label';
import {
  controlMinHeights,
  controlTextSizes,
  focusRing,
  partClass,
  type StandardControlSize,
  textFieldSurfaces,
  textFieldUnderlineMotion,
} from '@/lib/devvarena-ui';

type Token = SDKToken & { icon?: ReactNode };
type TokenInputValue = (string | Token)[];

const tokenInputEditorVariants = cva(
  `block h-auto w-full min-w-0 whitespace-pre-wrap wrap-anywhere rounded-lg border shadow-sm transition-[border-color,background-color,box-shadow,filter] duration-200 ${focusRing} data-empty:before:pointer-events-none data-empty:before:text-muted-foreground data-empty:before:content-[attr(aria-placeholder)] motion-reduce:transition-none`,
  {
    variants: {
      size: {
        xs: `${controlMinHeights.xs} px-2 py-1 ${controlTextSizes.xs}`,
        sm: `${controlMinHeights.sm} px-2.5 py-1.5 ${controlTextSizes.sm}`,
        md: `${controlMinHeights.md} px-3 py-2 ${controlTextSizes.md}`,
        lg: `${controlMinHeights.lg} px-4 py-2.5 ${controlTextSizes.lg}`,
      },
    },
    defaultVariants: { size: 'md' },
  },
);

const TokenInputSizeContext = createContext<StandardControlSize>('md');

type TokenInputProps = Omit<
  ComponentProps<typeof SDKTokenInput>,
  'value' | 'defaultValue' | 'renderToken'
> & {
  size?: StandardControlSize;
  value?: TokenInputValue;
  defaultValue?: TokenInputValue;
  renderToken?: (token: Token) => ReactNode;
  getTokenIcon?: (token: Token) => ReactNode;
};

function TokenInput({
  size = 'md',
  getTokenIcon,
  renderToken = (token) => (
    <TokenInputToken icon={token.icon ?? getTokenIcon?.(token)}>
      {token.label}
      <TokenInputTokenRemove />
    </TokenInputToken>
  ),
  ...props
}: TokenInputProps) {
  return (
    <TokenInputSizeContext value={size}>
      <SDKTokenInput {...props} renderToken={renderToken} />
    </TokenInputSizeContext>
  );
}

type TokenInputEditorProps = ComponentProps<typeof SDKTokenInputEditor> &
  VariantProps<typeof tokenInputEditorVariants> &
  EditorLabelProps & {
    variant?: keyof typeof textFieldSurfaces;
    size?: StandardControlSize;
  };

function TokenInputEditor({
  variant = 'filled',
  size,
  className,
  id,
  label,
  labelVariant,
  waveDelay,
  placeholder,
  ...props
}: TokenInputEditorProps) {
  const contextSize = useContext(TokenInputSizeContext);
  const resolvedSize = size ?? contextSize;

  const editor = (controlId?: string, animated = false) => (
    <SDKTokenInputEditor
      {...props}
      id={controlId}
      placeholder={placeholder}
      data-variant={variant}
      data-size={resolvedSize}
      className={partClass(
        tokenInputEditorVariants({ size: resolvedSize }),
        textFieldSurfaces[variant],
        variant === 'underline' && textFieldUnderlineMotion,
        animated && 'not-focus:data-empty:before:opacity-0',
        className,
      )}
    />
  );
  return label ? (
    <EditorLabelLayout
      id={id}
      label={label}
      labelVariant={labelVariant}
      waveDelay={waveDelay}
      underline={variant === 'underline'}
    >
      {editor}
    </EditorLabelLayout>
  ) : (
    editor(id)
  );
}

type TokenInputTokenProps = ComponentProps<typeof SDKTokenInputToken> &
  Pick<BadgeProps, 'variant' | 'status'> & {
    icon?: ReactNode;
  };

function TokenInputToken({
  variant = 'solid',
  status = 'neutral',
  className,
  children,
  icon,
  ...props
}: TokenInputTokenProps) {
  const size = useContext(TokenInputSizeContext);

  return (
    <SDKTokenInputToken
      {...props}
      data-variant={variant}
      data-status={status}
      data-size={size}
      className={partClass(
        badgeVariants({ status, variant, size }),
        'group/token-chip relative m-px overflow-visible align-baseline [@media(hover:none)]:pe-5 data-pending:opacity-60 data-unresolved:border-destructive/50 motion-safe:animate-in motion-safe:fade-in motion-safe:blur-in-[3px] motion-safe:zoom-in-95 motion-safe:duration-180 motion-safe:ease-out',
        className,
      )}
    >
      {icon == null
        ? children
        : (state) => (
            <>
              <span
                aria-hidden="true"
                className="inline-flex size-[1em] shrink-0 items-center justify-center [&>svg]:size-full"
              >
                {icon}
              </span>
              {typeof children === 'function' ? children(state) : children}
            </>
          )}
    </SDKTokenInputToken>
  );
}

function TokenInputTokenRemove({
  className,
  children,
  'aria-label': ariaLabel,
  ...props
}: ComponentProps<typeof SDKTokenInputTokenRemove>) {
  return (
    <SDKTokenInputTokenRemove
      {...props}
      aria-label={ariaLabel ?? (children == null ? 'Remove token' : undefined)}
      className={partClass(
        `pointer-events-none active:scale-90 absolute inset-e-0.5 z-10 inline-grid size-4 cursor-pointer place-items-center rounded-sm border border-border bg-background text-foreground opacity-0 transition-opacity duration-150 group-hover/token-chip:pointer-events-auto group-hover/token-chip:opacity-100 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100 focus-visible:pointer-events-auto focus-visible:opacity-100 data-disabled:hidden data-readonly:hidden motion-reduce:transition-none ${focusRing}`,
        className,
      )}
    >
      {children ?? <X aria-hidden="true" className="size-2.5" />}
    </SDKTokenInputTokenRemove>
  );
}

export {
  createTokenInputController,
  defaultCodec,
  fromText,
  type Token,
  type TokenCodec,
  TokenInput,
  TokenInputEditor,
  type TokenInputEditorProps,
  type TokenInputOptions,
  type TokenInputProps,
  TokenInputToken,
  TokenInputTokenRemove,
  type TokenInputValue,
  toLabel,
  toText,
};

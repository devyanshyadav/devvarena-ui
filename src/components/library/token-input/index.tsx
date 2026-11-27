'use client';

import type { Token as SDKToken, TokenCodec, TokenInputOptions } from '@ui-sdk/core/token-input';
import { mergeProps } from '@ui-sdk/react/primitive';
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
import {
  TriggerMenuContent as SDKTriggerMenuContent,
  TriggerMenuEmpty as SDKTriggerMenuEmpty,
  TriggerMenuGroup as SDKTriggerMenuGroup,
  TriggerMenuGroupLabel as SDKTriggerMenuGroupLabel,
  TriggerMenuHint as SDKTriggerMenuHint,
  TriggerMenuItem as SDKTriggerMenuItem,
  TriggerMenuList as SDKTriggerMenuList,
  TriggerMenuSeparator as SDKTriggerMenuSeparator,
  TriggerMenuStatus as SDKTriggerMenuStatus,
  TriggerMenu,
  type TriggerMenuDataItem,
  TriggerMenuItemIcon,
} from '@ui-sdk/react/trigger-menu';
import { cva, type VariantProps } from 'class-variance-authority';
import { X } from 'lucide-react';
import { type ComponentProps, createContext, type ReactNode, useContext } from 'react';
import { type BadgeProps, badgeVariants } from '@/components/library/badge';
import { Separator } from '@/components/library/separator';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  concentricRadius,
  controlMinHeights,
  controlTextSizes,
  focusRing,
  type StandardControlSize,
  slidingHighlight,
} from '@/lib/surface-inset';
import { textFieldSurfaces, textFieldUnderlineMotion } from '@/lib/text-field-styles';
import { cn, partClass } from '@/lib/utils';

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
  VariantProps<typeof tokenInputEditorVariants> & {
    variant?: keyof typeof textFieldSurfaces;
    size?: StandardControlSize;
  };

function TokenInputEditor({
  variant = 'filled',
  size,
  className,
  ...props
}: TokenInputEditorProps) {
  const contextSize = useContext(TokenInputSizeContext);
  const resolvedSize = size ?? contextSize;

  return (
    <SDKTokenInputEditor
      {...props}
      data-variant={variant}
      data-size={resolvedSize}
      className={partClass(
        tokenInputEditorVariants({ size: resolvedSize }),
        textFieldSurfaces[variant],
        variant === 'underline' && textFieldUnderlineMotion,
        className,
      )}
    />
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

function TriggerMenuContent({
  children,
  className,
  ref,
  ...props
}: ComponentProps<typeof SDKTriggerMenuContent>) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: '[data-slot="trigger-menu-item"]:not([data-disabled])',
    activeAttribute: 'data-highlighted',
  });
  const contentRef = mergeProps({ ref: containerRef }, { ref }).ref;

  return (
    <SDKTriggerMenuContent
      {...props}
      ref={contentRef}
      className={partClass(
        'relative isolate z-50 min-w-44 origin-(--transform-origin) overflow-y-auto overscroll-contain rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-sm [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent] transition-[opacity,scale,filter] duration-200 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:scale-95 motion-safe:data-starting-style:blur-[3px] motion-safe:data-ending-style:scale-[0.98] motion-safe:data-ending-style:blur-[3px] motion-reduce:transition-none [&_[data-slot=trigger-menu-item]]:relative [&_[data-slot=trigger-menu-item]]:z-10',
        className,
      )}
    >
      {(state) => (
        <>
          <span
            aria-hidden="true"
            data-slot="token-input-suggestion-highlight"
            className={slidingHighlight}
            style={highlightStyle}
          />
          {typeof children === 'function' ? children(state) : children}
        </>
      )}
    </SDKTriggerMenuContent>
  );
}

function TriggerMenuList({ className, ...props }: ComponentProps<typeof SDKTriggerMenuList>) {
  return (
    <SDKTriggerMenuList
      {...props}
      className={partClass(
        'scroll-fade grid max-h-60 min-w-0 gap-1 overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]',
        className,
      )}
    />
  );
}

function TriggerMenuEmpty({ className, ...props }: ComponentProps<typeof SDKTriggerMenuEmpty>) {
  return (
    <SDKTriggerMenuEmpty
      {...props}
      className={partClass('px-3 py-2 text-center text-sm text-muted-foreground', className)}
    />
  );
}

function TriggerMenuGroup({ className, ...props }: ComponentProps<typeof SDKTriggerMenuGroup>) {
  return <SDKTriggerMenuGroup {...props} className={partClass('grid gap-1', className)} />;
}

function TriggerMenuGroupLabel({
  className,
  ...props
}: ComponentProps<typeof SDKTriggerMenuGroupLabel>) {
  return (
    <SDKTriggerMenuGroupLabel
      {...props}
      className={partClass('px-2 py-1 text-sm font-medium text-muted-foreground', className)}
    />
  );
}

function TriggerMenuHint({ className, ...props }: ComponentProps<typeof SDKTriggerMenuHint>) {
  return (
    <SDKTriggerMenuHint
      {...props}
      className={partClass('pointer-events-none text-muted-foreground', className)}
    />
  );
}

function TriggerMenuSeparator({
  className,
  ...props
}: ComponentProps<typeof SDKTriggerMenuSeparator>) {
  return (
    <SDKTriggerMenuSeparator {...props} render={<Separator className={cn('my-1', className)} />} />
  );
}

function TriggerMenuStatus({ className, ...props }: ComponentProps<typeof SDKTriggerMenuStatus>) {
  return <SDKTriggerMenuStatus {...props} className={cn('sr-only', className)} />;
}

type TriggerMenuItemProps<T = string> = ComponentProps<typeof SDKTriggerMenuItem<T>> & {
  icon?: ReactNode;
};

function TriggerMenuItem<T = string>({
  children,
  icon,
  className,
  ...props
}: TriggerMenuItemProps<T>) {
  return (
    <SDKTriggerMenuItem<T>
      {...props}
      className={partClass(
        `flex cursor-pointer touch-manipulation items-center gap-2 ${concentricRadius} px-2 py-1.5 ${controlTextSizes.md} [@media(pointer:coarse)]:min-h-11 data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:cursor-default data-disabled:opacity-50`,
        className,
      )}
    >
      {(state) => (
        <>
          {icon != null && (
            <TriggerMenuItemIcon className="size-4 shrink-0 [&>svg]:size-full">
              {icon}
            </TriggerMenuItemIcon>
          )}
          {typeof children === 'function' ? children(state) : (children ?? props.label)}
        </>
      )}
    </SDKTriggerMenuItem>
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
  TriggerMenu,
  TriggerMenuContent,
  type TriggerMenuDataItem,
  TriggerMenuEmpty,
  TriggerMenuGroup,
  TriggerMenuGroupLabel,
  TriggerMenuHint,
  TriggerMenuItem,
  TriggerMenuItemIcon,
  TriggerMenuList,
  TriggerMenuSeparator,
  TriggerMenuStatus,
  toLabel,
  toText,
};

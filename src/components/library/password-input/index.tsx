'use client';

import {
  createPasswordInputController,
  type InputValueChangeReason,
  type PasswordInputController,
  type PasswordInputOptions,
  type PasswordInputPrimitive,
  type PasswordInputState,
  type PasswordInputVisibleChangeReason,
  PasswordInput as SDKPasswordInput,
  PasswordInputControl as SDKPasswordInputControl,
  PasswordInputToggle as SDKPasswordInputToggle,
} from '@ui-sdk/react/password-input';
import { cva, type VariantProps } from 'class-variance-authority';
import { Eye, EyeOff } from 'lucide-react';
import { type ComponentProps, createContext, useContext, useState } from 'react';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import { textFieldSurfaces } from '@/components/library/input';
import { ValueTransition } from '@/hooks/use-value-transition';
import {
  concentricRadius,
  controlHeights,
  controlTextSizes,
  focusRing,
  partClass,
  type StandardControlSize,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const passwordInputVariants = cva(
  `group/password-input relative flex w-full min-w-0 items-center gap-1 rounded-lg border shadow-sm transition-[border-color,background-color,box-shadow,filter] duration-200 ${focusRing} focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/15 has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:focus-within:ring-destructive/15 data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none`,
  {
    variants: {
      variant: textFieldSurfaces,
      size: {
        xs: `${controlHeights.xs} ps-2 pe-1 ${controlTextSizes.xs}`,
        sm: `${controlHeights.sm} ps-2.5 pe-1 ${controlTextSizes.sm}`,
        md: `${controlHeights.md} ps-3 pe-1.5 ${controlTextSizes.md}`,
        lg: `${controlHeights.lg} ps-4 pe-1.5 ${controlTextSizes.lg}`,
      },
    },
    defaultVariants: { variant: 'filled', size: 'md' },
  },
);

type PasswordInputVariant = NonNullable<VariantProps<typeof passwordInputVariants>['variant']>;
type PasswordInputSize = StandardControlSize;

interface PasswordInputTransitionContextValue {
  text: string;
  visible: boolean;
  animating: boolean;
  setAnimating: (value: boolean) => void;
}

const PasswordInputSizeContext = createContext<PasswordInputSize>('md');
const PasswordInputTransitionContext = createContext<PasswordInputTransitionContextValue>({
  text: '',
  visible: false,
  animating: false,
  setAnimating: () => {},
});

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type PasswordInputProps = ComponentProps<typeof SDKPasswordInput> & {
  variant?: PasswordInputVariant;
  size?: PasswordInputSize;
};

/** Root password field container coordinating visibility, Caps Lock state, and form attributes. */
function PasswordInput({
  variant = 'filled',
  size = 'md',
  className,
  children,
  onValueChange,
  onVisibleChange,
  ...props
}: PasswordInputProps) {
  const [uncontrolledText, setUncontrolledText] = useState(() =>
    String(props.value ?? props.defaultValue ?? ''),
  );
  const [uncontrolledVisible, setUncontrolledVisible] = useState(() =>
    Boolean(props.visible ?? props.defaultVisible),
  );
  const [animating, setAnimating] = useState(false);

  const text = props.value !== undefined ? String(props.value) : uncontrolledText;
  const visible = props.visible !== undefined ? props.visible : uncontrolledVisible;

  return (
    <PasswordInputSizeContext value={size}>
      <PasswordInputTransitionContext value={{ text, visible, animating, setAnimating }}>
        <SDKPasswordInput
          {...props}
          onValueChange={(nextValue, details) => {
            onValueChange?.(nextValue, details);
            if (details.canceled) return;
            setAnimating(false);
            if (props.value === undefined) setUncontrolledText(nextValue);
          }}
          onVisibleChange={(nextVisible, details) => {
            onVisibleChange?.(nextVisible, details);
            if (details.canceled) return;
            setAnimating(text.length > 0 && !prefersReducedMotion());
            if (props.visible === undefined) setUncontrolledVisible(nextVisible);
          }}
          data-variant={variant}
          data-size={size}
          className={partClass(passwordInputVariants({ variant, size }), className)}
        >
          {children ?? (
            <>
              <PasswordInputControl />
              <PasswordInputToggle />
            </>
          )}
        </SDKPasswordInput>
      </PasswordInputTransitionContext>
    </PasswordInputSizeContext>
  );
}

/** Native password `<input>` whose type follows the root's visibility state. */
function PasswordInputControl({
  className,
  onPointerDown,
  ...props
}: ComponentProps<typeof SDKPasswordInputControl>) {
  const { text, visible, animating, setAnimating } = useContext(PasswordInputTransitionContext);
  const displayValue = visible ? text : '•'.repeat(text.length);

  return (
    <div className="relative flex h-full min-w-0 flex-1 items-center">
      <SDKPasswordInputControl
        {...props}
        onPointerDown={(event) => {
          onPointerDown?.(event);
          if (animating) setAnimating(false);
        }}
        className={partClass(
          'h-full w-full min-w-0 bg-transparent py-1 text-inherit outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed read-only:cursor-default',
          animating &&
            'text-transparent caret-transparent selection:bg-transparent selection:text-transparent',
          className,
        )}
      />
      <ValueTransition
        aria-hidden="true"
        value={displayValue}
        enabled={animating}
        direction={visible ? 'up' : 'down'}
        stagger={18}
        onTransitionEnd={(event) => {
          if (!animating || event.propertyName !== 'translate') return;
          const isNumeric = /\d/.test(displayValue) && !/[a-zA-Z]/.test(displayValue);
          const track = event.currentTarget.lastElementChild;
          const lastChar = isNumeric ? track?.firstElementChild : track?.lastElementChild;
          if (!lastChar || lastChar.contains(event.target as Node)) setAnimating(false);
        }}
        className={cn(
          'pointer-events-none absolute inset-0 flex items-center overflow-hidden',
          !animating && 'hidden',
        )}
      />
    </div>
  );
}

type PasswordInputToggleProps = ComponentProps<typeof SDKPasswordInputToggle> & {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
};

const toggleIconSizes: Record<PasswordInputSize, ButtonProps['size']> = {
  xs: 'icon-xs',
  sm: 'icon-xs',
  md: 'icon-sm',
  lg: 'icon-sm',
};

const iconMotion =
  'absolute inset-0 transition-[opacity,scale] duration-200 ease-out motion-reduce:transition-none';

const renderDefaultToggleIcon = ({ visible }: PasswordInputState) => (
  <>
    <span aria-hidden="true" className="relative inline-flex size-4">
      <Eye className={cn(iconMotion, visible ? 'scale-75 opacity-0' : 'opacity-100')} />
      <EyeOff className={cn(iconMotion, visible ? 'opacity-100' : 'scale-75 opacity-0')} />
    </span>
    <span className="sr-only">{visible ? 'Hide password' : 'Show password'}</span>
  </>
);

/** Toggle button that shows or hides the password text. */
function PasswordInputToggle({
  variant,
  size,
  children,
  className,
  ...props
}: PasswordInputToggleProps) {
  const fieldSize = useContext(PasswordInputSizeContext);
  const iconOnly = children == null && props.render == null;
  const resolvedVariant = variant ?? (iconOnly ? 'ghost' : 'secondary');
  const resolvedSize = size ?? (iconOnly ? toggleIconSizes[fieldSize] : 'xs');

  return (
    <SDKPasswordInputToggle
      {...props}
      data-variant={resolvedVariant}
      data-size={resolvedSize}
      className={partClass(
        buttonVariants({ variant: resolvedVariant, size: resolvedSize }),
        concentricRadius,
        'shrink-0 text-muted-foreground hover:text-foreground',
        className,
      )}
    >
      {children ?? renderDefaultToggleIcon}
    </SDKPasswordInputToggle>
  );
}

export {
  createPasswordInputController,
  type InputValueChangeReason,
  PasswordInput,
  PasswordInputControl,
  type PasswordInputController,
  type PasswordInputOptions,
  type PasswordInputPrimitive,
  type PasswordInputProps,
  type PasswordInputSize,
  type PasswordInputState,
  PasswordInputToggle,
  type PasswordInputToggleProps,
  type PasswordInputVariant,
  type PasswordInputVisibleChangeReason,
  passwordInputVariants,
};

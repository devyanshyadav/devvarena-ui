'use client';

import type { OTPInputController, OTPInputOptions, OTPInputPattern } from '@ui-sdk/core/otp-input';
import {
  createOTPInputController,
  OTPInput as SDKOTPInput,
  OTPInputGroup as SDKOTPInputGroup,
  OTPInputSeparator as SDKOTPInputSeparator,
  OTPInputSlot as SDKOTPInputSlot,
} from '@ui-sdk/react/otp-input';
import { mergeProps } from '@ui-sdk/react/primitive';
import { type ComponentProps, createContext, useContext, useMemo } from 'react';
import { buttonSurfaces } from '@/components/library/button';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import { ValueTransition } from '@/hooks/use-value-transition';
import {
  controlHeights,
  controlTextSizes,
  focusRing,
  partClass,
  type StandardControlSize,
  slidingHighlight,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

type OTPInputSize = StandardControlSize;

const OTPSizeContext = createContext<OTPInputSize>('md');

type OTPInputProps = ComponentProps<typeof SDKOTPInput> & {
  size?: OTPInputSize;
  success?: boolean;
};

function OTPInput({
  size = 'md',
  success = false,
  className,
  children,
  ref,
  ...props
}: OTPInputProps) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: '[data-slot="otp-input-slot"]:not([data-disabled])',
    activeAttribute: 'data-active',
    disabled: props.disabled || props.readOnly,
  });
  const rootRef = useMemo(
    () => (ref ? mergeProps({ ref: containerRef }, { ref }).ref : containerRef),
    [containerRef, ref],
  );

  return (
    <OTPSizeContext value={size}>
      <SDKOTPInput
        {...props}
        ref={rootRef}
        data-size={size}
        data-success={success || undefined}
        className={partClass(
          cn(
            'group/otp group/control relative isolate inline-flex max-w-full touch-manipulation items-center gap-2 [--concentric-inset:0px] data-disabled:opacity-50 motion-safe:has-[input[aria-invalid=true]]:animate-[otp-wobble_280ms_ease-out]',
            controlTextSizes[size],
          ),
          className,
        )}
      >
        {(state) => (
          <>
            <style href="otp-feedback" precedence="components">
              {
                '@keyframes otp-wobble{0%,100%{translate:0}20%,60%{translate:-4px}40%,80%{translate:4px}}'
              }
            </style>
            <span
              aria-hidden="true"
              data-slot="otp-input-highlight"
              className={cn(slidingHighlight, 'z-10')}
              style={highlightStyle}
            />
            {typeof children === 'function' ? children(state) : children}
          </>
        )}
      </SDKOTPInput>
    </OTPSizeContext>
  );
}

function OTPInputGroup({ className, ...props }: ComponentProps<typeof SDKOTPInputGroup>) {
  return <SDKOTPInputGroup {...props} className={partClass('flex min-w-0 gap-1', className)} />;
}

type OTPInputSlotProps = ComponentProps<typeof SDKOTPInputSlot> & {
  animated?: boolean;
};

function OTPInputSlot({ animated = true, className, children, ...props }: OTPInputSlotProps) {
  const size = useContext(OTPSizeContext);
  return (
    <SDKOTPInputSlot
      {...props}
      data-size={size}
      className={partClass(
        cn(
          'relative grid aspect-square min-w-0 place-items-center rounded-lg border font-medium tabular-nums transition-[border-color,box-shadow,filter] data-readonly:cursor-default group-data-success/otp:border-[var(--status-success,var(--color-emerald-500))] group-data-success/otp:data-active:ring-[color-mix(in_oklab,var(--status-success,var(--color-emerald-500))_25%,transparent)] data-fake-caret:after:pointer-events-none data-fake-caret:after:absolute data-fake-caret:after:h-1/2 data-fake-caret:after:w-px data-fake-caret:after:bg-current motion-safe:data-fake-caret:after:animate-pulse motion-reduce:transition-none',
          buttonSurfaces.secondary,
          controlHeights[size],
          focusRing,
        ),
        className,
      )}
    >
      {children ?? (({ char }) => <ValueTransition value={char ?? ''} enabled={animated} />)}
    </SDKOTPInputSlot>
  );
}

function OTPInputSeparator({
  children = '–',
  className,
  ...props
}: ComponentProps<typeof SDKOTPInputSeparator>) {
  return (
    <SDKOTPInputSeparator
      aria-hidden="true"
      {...props}
      className={partClass('shrink-0 text-muted-foreground', className)}
    >
      {children}
    </SDKOTPInputSeparator>
  );
}

export {
  createOTPInputController,
  OTPInput,
  type OTPInputController,
  OTPInputGroup,
  type OTPInputOptions,
  type OTPInputPattern,
  OTPInputSeparator,
  type OTPInputSize,
  OTPInputSlot,
};

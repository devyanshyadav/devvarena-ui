'use client';

import type {
  NumberInputButtonState,
  NumberInputChangeOptions,
  NumberInputController,
  NumberInputOptions,
  NumberInputState,
  NumberInputValueChangeReason,
} from '@ui-sdk/core/number-input';
import {
  createNumberInputController,
  NumberInput as SDKNumberInput,
  NumberInputControl as SDKNumberInputControl,
  NumberInputDecrement as SDKNumberInputDecrement,
  NumberInputGroup as SDKNumberInputGroup,
  NumberInputIncrement as SDKNumberInputIncrement,
  NumberInputScrubArea as SDKNumberInputScrubArea,
  NumberInputScrubAreaCursor as SDKNumberInputScrubAreaCursor,
} from '@ui-sdk/react/number-input';
import { mergeProps } from '@ui-sdk/react/primitive';
import {
  type ComponentProps,
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Separator } from '@/components/library/separator';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  controlHeights,
  controlTextSizes,
  focusRing,
  partClass,
  type StandardControlSize,
  slidingHighlight,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

type NumberInputProps = ComponentProps<typeof SDKNumberInput> & {
  size?: StandardControlSize;
  animated?: boolean;
};

/* Rolling digits: the real <input> keeps editing/a11y (its text is made
 * transparent); an aria-hidden layer mirrors it. Only digits that changed
 * remount, and Tailwind `starting:` transitions animate them (CSS only). */

const rollReasons = new Set(['step-key', 'increment-press', 'decrement-press', 'wheel', 'scrub']);
const CONTROL = '[data-slot="number-input-control"]';

type Roll = { text: string; prev: string; dir: 1 | -1 | 0 };

const NumberInputContext = createContext<{ roll: Roll | null; size: StandardControlSize }>({
  roll: null,
  size: 'md',
});

function NumberInput({
  animated = true,
  size = 'md',
  className,
  onValueChange,
  onInput,
  ref,
  ...props
}: NumberInputProps) {
  const root = useRef<HTMLDivElement | null>(null);
  const last = useRef<number | null>(props.value ?? props.defaultValue ?? null);
  const dir = useRef<Roll['dir']>(0);
  const [roll, setRoll] = useState<Roll>({ text: '', prev: '', dir: 0 });

  const attachRoot = useMemo(() => (ref ? mergeProps({ ref: root }, { ref }).ref : root), [ref]);

  // Mirror the input's displayed text so locale/formatting is respected.
  const sync = useCallback(() => {
    const text = root.current?.querySelector<HTMLInputElement>(CONTROL)?.value ?? '';
    setRoll((r) => (r.text === text ? r : { text, prev: r.text, dir: dir.current }));
    dir.current = 0;
  }, []);

  useLayoutEffect(() => {
    void props.value;
    if (animated) sync();
  }, [animated, props.value, sync]); // initial + externally controlled values

  const contextValue = useMemo(
    () => ({ roll: animated ? roll : null, size }),
    [animated, roll, size],
  );

  return (
    <NumberInputContext value={contextValue}>
      <SDKNumberInput
        {...props}
        ref={attachRoot}
        onInput={(event) => {
          onInput?.(event);
          if (animated) sync();
        }}
        onValueChange={(value, details) => {
          onValueChange?.(value, details);
          if (details.canceled) return;
          if (
            animated &&
            value !== null &&
            last.current !== null &&
            value !== last.current &&
            rollReasons.has(details.reason)
          ) {
            dir.current = value > last.current ? 1 : -1;
          }
          last.current = value;
          if (animated) requestAnimationFrame(sync); // the input has updated by next frame
        }}
        data-size={size}
        className={partClass(
          cn('group/control grid min-w-0 gap-2', controlTextSizes[size]),
          className,
        )}
      />
    </NumberInputContext>
  );
}

const charClass = 'relative inline-block whitespace-pre leading-normal';
const motion =
  'transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';

function RollingText({ text, prev, dir }: Roll) {
  const chars = [...text];
  const old = [...prev];
  const shift = old.length - chars.length; // align digits from the right

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden tabular-nums [mask-image:linear-gradient(to_bottom,transparent,#000_28%,#000_72%,transparent)]"
    >
      {chars.map((ch, i) => {
        const before = old[i + shift];
        const key = `${chars.length - i}-${ch}`;
        return dir && before !== undefined && before !== ch ? (
          <span key={key} className={cn(charClass, dir > 0 ? '[--d:1]' : '[--d:-1]')}>
            <span
              className={cn(
                'inline-block starting:translate-y-[calc(var(--d)*100%)] starting:opacity-0',
                motion,
              )}
            >
              {ch}
            </span>
            <span
              className={cn(
                'absolute inset-0 translate-y-[calc(var(--d)*-100%)] opacity-0 starting:translate-y-0 starting:opacity-100 motion-reduce:hidden',
                motion,
              )}
            >
              {before}
            </span>
          </span>
        ) : (
          <span key={key} className={charClass}>
            {ch}
          </span>
        );
      })}
    </span>
  );
}

const buttonPositions = {
  split: '',
  end: '[&>[data-slot=number-input-field]]:order-[-2] [&>[data-step-separator=decrement]]:-order-1 [&>[data-slot=number-input-decrement]]:rounded-none',
  bottom:
    'grid grid-cols-[1fr_auto_1fr] [&>[data-slot=number-input-field]]:col-span-full [&>[data-slot=number-input-field]]:row-start-1 [&>[data-slot=number-input-field]]:min-h-10 [&>[data-slot=number-input-field]]:border-b [&>[data-slot=number-input-field]]:border-border [&>[data-slot=number-input-decrement]]:col-start-1 [&>[data-slot=number-input-decrement]]:row-start-2 [&>[data-slot=number-input-decrement]]:aspect-auto [&>[data-slot=number-input-decrement]]:min-h-9 [&>[data-slot=number-input-decrement]]:w-full [&>[data-slot=number-input-decrement]]:rounded-none [&>[data-slot=number-input-decrement]]:rounded-es-[inherit] [&>[data-step-separator=decrement]]:col-start-2 [&>[data-step-separator=decrement]]:row-start-2 [&>[data-step-separator=increment]]:hidden [&>[data-slot=number-input-increment]]:col-start-3 [&>[data-slot=number-input-increment]]:row-start-2 [&>[data-slot=number-input-increment]]:aspect-auto [&>[data-slot=number-input-increment]]:min-h-9 [&>[data-slot=number-input-increment]]:w-full [&>[data-slot=number-input-increment]]:rounded-none [&>[data-slot=number-input-increment]]:rounded-ee-[inherit]',
} as const;

type NumberInputGroupProps = ComponentProps<typeof SDKNumberInputGroup> & {
  buttonPosition?: keyof typeof buttonPositions;
};

function NumberInputGroup({
  buttonPosition = 'split',
  className,
  children,
  ref,
  ...props
}: NumberInputGroupProps) {
  const { size } = useContext(NumberInputContext);
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector:
      '[data-slot=number-input-decrement]:not(:disabled):not([aria-disabled=true]),[data-slot=number-input-increment]:not(:disabled):not([aria-disabled=true])',
  });
  const groupRef = useMemo(
    () => (ref ? mergeProps({ ref: containerRef }, { ref }).ref : containerRef),
    [containerRef, ref],
  );

  return (
    <SDKNumberInputGroup
      {...props}
      ref={groupRef}
      data-size={size}
      data-button-position={buttonPosition}
      className={partClass(
        cn(
          'relative isolate flex min-w-0 items-stretch overflow-hidden rounded-lg border border-input bg-popover text-foreground shadow-sm transition-[border-color,box-shadow] data-disabled:opacity-50 motion-reduce:transition-none dark:bg-popover',
          buttonPosition !== 'bottom' && controlHeights[size],
          focusRing,
          buttonPositions[buttonPosition],
        ),
        className,
      )}
    >
      {(state) => (
        <>
          <span
            aria-hidden="true"
            data-slot="number-input-highlight"
            className={cn(
              slidingHighlight,
              '[clip-path:inset(2px_round_max(0px,calc(var(--radius-lg,0.5rem)-2px)))]',
            )}
            style={highlightStyle}
          />
          {typeof children === 'function' ? children(state) : children}
        </>
      )}
    </SDKNumberInputGroup>
  );
}

function NumberInputControl({ className, ...props }: ComponentProps<typeof SDKNumberInputControl>) {
  const { roll } = useContext(NumberInputContext);
  const mirrored = roll !== null && roll.text !== '';

  return (
    <span data-slot="number-input-field" className="relative flex min-w-0 flex-1">
      <SDKNumberInputControl
        {...props}
        className={partClass(
          cn(
            'w-full min-w-0 flex-1 rounded-[inherit] bg-transparent px-2.5 text-center tabular-nums outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed',
            mirrored && 'text-transparent caret-foreground selection:bg-primary/25',
          ),
          className,
        )}
      />
      {mirrored && <RollingText {...roll} />}
    </span>
  );
}

const stepButtonClass = cn(
  'grid aspect-square h-full shrink-0 cursor-pointer touch-manipulation place-items-center bg-clip-padding text-base leading-none transition-[background-color,box-shadow,filter] focus-visible:ring-inset disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 motion-reduce:transition-none',
  focusRing,
);

const defaultDecrementIcon = <span aria-hidden="true">−</span>;
const defaultIncrementIcon = <span aria-hidden="true">+</span>;

function NumberInputDecrement({
  className,
  children = defaultDecrementIcon,
  ...props
}: ComponentProps<typeof SDKNumberInputDecrement>) {
  const hasRender = props.render !== undefined;
  return (
    <>
      <SDKNumberInputDecrement
        aria-label="Decrease"
        {...props}
        className={partClass(
          hasRender ? '' : cn(stepButtonClass, 'rounded-s-[inherit]'),
          className,
        )}
      >
        {children}
      </SDKNumberInputDecrement>
      {!hasRender && <Separator orientation="vertical" data-step-separator="decrement" />}
    </>
  );
}

function NumberInputIncrement({
  className,
  children = defaultIncrementIcon,
  ...props
}: ComponentProps<typeof SDKNumberInputIncrement>) {
  const hasRender = props.render !== undefined;
  return (
    <>
      {!hasRender && <Separator orientation="vertical" data-step-separator="increment" />}
      <SDKNumberInputIncrement
        aria-label="Increase"
        {...props}
        className={partClass(
          hasRender ? '' : cn(stepButtonClass, 'rounded-e-[inherit]'),
          className,
        )}
      >
        {children}
      </SDKNumberInputIncrement>
    </>
  );
}

function NumberInputScrubArea({
  className,
  orientation = 'horizontal',
  ...props
}: ComponentProps<typeof SDKNumberInputScrubArea>) {
  return (
    <SDKNumberInputScrubArea
      {...props}
      orientation={orientation}
      className={partClass(
        cn(
          'w-fit select-none data-disabled:cursor-not-allowed data-readonly:cursor-default',
          orientation === 'vertical' ? 'cursor-ns-resize' : 'cursor-ew-resize',
        ),
        className,
      )}
    />
  );
}

function NumberInputScrubAreaCursor({
  className,
  children = '↔',
  ...props
}: ComponentProps<typeof SDKNumberInputScrubAreaCursor>) {
  return (
    <SDKNumberInputScrubAreaCursor
      aria-hidden="true"
      {...props}
      className={partClass(
        'pointer-events-none z-50 inline-grid size-6 place-items-center rounded-full border border-border bg-background text-sm text-foreground shadow-sm',
        className,
      )}
    >
      {children}
    </SDKNumberInputScrubAreaCursor>
  );
}

export {
  createNumberInputController,
  NumberInput,
  type NumberInputButtonState,
  type NumberInputChangeOptions,
  NumberInputControl,
  type NumberInputController,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  type NumberInputOptions,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
  type NumberInputState,
  type NumberInputValueChangeReason,
};

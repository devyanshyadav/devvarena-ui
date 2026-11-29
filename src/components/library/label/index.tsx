'use client';

import { Label as SDKLabel } from '@ui-sdk/react/label';
import { Children, type ComponentProps, type ReactNode, useCallback } from 'react';
import { controlTextSizes, type StandardControlSize } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

type LabelVariant = 'standard' | 'floating' | 'wave';
type LabelProps = ComponentProps<typeof SDKLabel> & {
  variant?: LabelVariant;
  size?: StandardControlSize;
  /** Per-character stagger in ms for the `wave` variant (clamped to 0–80). */
  waveDelay?: number;
};

/* -------------------------------------------------------------------------- */
/* Resting position: measure where the control's text starts                   */
/* -------------------------------------------------------------------------- */

const EDITABLE = 'input,textarea,select,[contenteditable]:not([contenteditable=false])';
const px = (value: string) => Number.parseFloat(value) || 0;

/**
 * The label's parent is the field box (the bordered element holding icon +
 * control). Writes `--label-x` / `--label-y`: the offset from the floated spot
 * to where the control's text starts (RTL aware). One ResizeObserver keeps it
 * in sync; everything else is CSS.
 */
function track(label: HTMLElement, id?: string) {
  const box = label.parentElement;
  const root = (id && document.getElementById(id)) || box;
  const field = root?.matches(EDITABLE) ? root : root?.querySelector<HTMLElement>(EDITABLE);

  if (!box || !field) {
    label.dataset.ready = '';
    return;
  }

  const wasStatic = getComputedStyle(box).position === 'static';
  if (wasStatic) box.style.position = 'relative';

  const own = getComputedStyle(label);
  const labelInset = px(own.insetInlineStart) + px(own.paddingInlineStart);
  const multiline = field.matches('textarea,[contenteditable]');

  const measure = () => {
    const b = box.getBoundingClientRect();
    const f = field.getBoundingClientRect();
    const boxStyle = getComputedStyle(box);
    const fieldStyle = getComputedStyle(field);
    const rtl = boxStyle.direction === 'rtl';

    const inline =
      (rtl ? b.right - f.right : f.left - b.left) -
      px(boxStyle.borderInlineStartWidth) +
      px(fieldStyle.paddingInlineStart) -
      labelInset;
    const block =
      f.top -
      b.top -
      px(boxStyle.borderBlockStartWidth) +
      (multiline ? px(fieldStyle.paddingBlockStart) : (f.height - label.offsetHeight) / 2);

    label.style.setProperty('--label-x', `${rtl ? -inline : inline}px`);
    label.style.setProperty('--label-y', `${block}px`);
  };

  measure();
  void label.offsetWidth; // apply the first position while transitions are still off
  label.dataset.ready = '';

  const observer = new ResizeObserver(measure);
  observer.observe(box);
  observer.observe(field);

  return () => {
    observer.disconnect();
    delete label.dataset.ready;
    if (wasStatic) box.style.position = '';
  };
}

/* -------------------------------------------------------------------------- */
/* Styling: one switch (`--on`) drives every animated value                    */
/* -------------------------------------------------------------------------- */

const animatedClass = cn(
  'pointer-events-none absolute start-2 top-0 z-10 isolate max-w-[calc(100%-1rem)] px-1 text-muted-foreground *:pointer-events-auto',
  // `--on` is 1 while the field is focused or filled; everything below derives from it
  '[--on:0] [:is(:focus-within,:has(:is(input,textarea)[placeholder]:not(:placeholder-shown),[data-slot=token-input-editor]:not([data-empty])))>&]:[--on:1]',
  '[--label-scale:calc(1_-_0.15*var(--on))] [--label-tx:calc(var(--label-x,0px)*(1_-_var(--on)))] [--label-ty:calc(var(--label-y,0.5rem)*(1_-_var(--on))_-_50%*var(--on))]',
  // backdrop: moves AND scales with the text, so it never outgrows it
  'before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:origin-left rtl:before:origin-right before:[translate:var(--label-tx)_var(--label-ty)] before:scale-[var(--label-scale)] before:bg-linear-to-b before:from-background before:via-background before:via-50% before:to-transparent before:opacity-[var(--on)] before:backdrop-blur-xs before:transition-[translate,scale,opacity] before:[transition-duration:200ms,200ms,100ms] before:[transition-delay:0ms,0ms,calc(140ms*var(--on))] before:ease-out motion-reduce:before:transition-none',
  // hide the placeholder while the label rests on top of it
  '[&~:is(input,textarea):not(:focus)]:placeholder:text-transparent [&~*_:is(input,textarea):not(:focus)]:placeholder:text-transparent',
  '[&~[data-slot=token-input-editor][data-empty]:not(:focus)]:before:opacity-0 [&~*_[data-slot=token-input-editor][data-empty]:not(:focus)]:before:opacity-0',
  // invisible, with transitions off, until the first measurement lands
  'data-tracking:not-data-ready:opacity-0 data-tracking:not-data-ready:*:transition-none data-tracking:not-data-ready:before:transition-none',
);

function labelVariantClass(variant?: LabelVariant, size: StandardControlSize = 'md') {
  return cn(
    controlTextSizes[size],
    'font-medium',
    (variant === 'floating' || variant === 'wave') && animatedClass,
  );
}

const labelMotion =
  'inline-block origin-left transition-[translate,scale,color] duration-200 ease-out [translate:var(--label-tx,0px)_var(--label-ty,0px)] scale-[var(--label-scale,1)] motion-reduce:transition-none rtl:origin-right';

const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

function LabelText({
  children,
  variant,
  waveDelay = 20,
}: {
  children: ReactNode;
  variant?: LabelVariant;
  waveDelay?: number;
}) {
  if (variant !== 'floating' && variant !== 'wave') return <>{children}</>;

  const nodes = Children.toArray(children);
  const isText =
    nodes.length > 0 && nodes.every((n) => typeof n === 'string' || typeof n === 'number');
  if (variant === 'floating' || !isText) return <span className={labelMotion}>{children}</span>;

  const text = nodes.join('');
  const segments = Array.from(segmenter.segment(text), (s) => s.segment);
  // at most 80ms per character and 300ms for the whole label
  const step = Math.max(0, Math.min(waveDelay || 0, 80, 300 / Math.max(1, segments.length - 1)));

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="whitespace-pre">
        {segments.map((segment, i) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: static text, positional keys are stable
            key={i}
            className={labelMotion}
            style={{ transitionDelay: `${i * step}ms` }}
          >
            {segment === ' ' ? '\u00a0' : segment}
          </span>
        ))}
      </span>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Component                                                                   */
/* -------------------------------------------------------------------------- */

function Label({
  className,
  variant = 'standard',
  size = 'md',
  waveDelay,
  children,
  htmlFor,
  ref,
  ...props
}: LabelProps) {
  const animated = variant !== 'standard';

  // A ref callback replaces useEffect: it runs at commit, before paint, and its
  // cleanup runs on unmount or when its inputs change. The caller's ref is forwarded.
  const setRef = useCallback(
    (node: HTMLLabelElement) => {
      const stop = animated ? track(node, htmlFor) : undefined;
      let undo: undefined | (() => void);
      if (typeof ref === 'function') undo = ref(node) ?? undefined;
      else if (ref) ref.current = node;
      return () => {
        stop?.();
        if (typeof undo === 'function') undo();
        else if (typeof ref === 'function') ref(null);
        else if (ref) ref.current = null;
      };
    },
    [ref, animated, htmlFor],
  );

  return (
    <SDKLabel
      {...props}
      ref={setRef}
      htmlFor={htmlFor}
      data-label-variant={variant}
      data-size={size}
      data-tracking={animated ? '' : undefined}
      className={(state) =>
        cn(
          'peer-disabled:cursor-not-allowed',
          labelVariantClass(variant, size),
          typeof className === 'function' ? className(state) : className,
        )
      }
    >
      {(state) => (
        <LabelText variant={variant} waveDelay={waveDelay}>
          {typeof children === 'function' ? children(state) : children}
        </LabelText>
      )}
    </SDKLabel>
  );
}

export { Label, type LabelProps, LabelText, type LabelVariant, labelVariantClass };

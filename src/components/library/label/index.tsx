'use client';

import { Label as SDKLabel } from '@ui-sdk/react/label';
import {
  Children,
  type ComponentProps,
  type ReactNode,
  useCallback,
  useImperativeHandle,
  useRef,
} from 'react';
import { controlTextSizes, type StandardControlSize } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

type LabelVariant = 'standard' | 'floating' | 'wave';
type LabelProps = ComponentProps<typeof SDKLabel> & {
  variant?: LabelVariant;
  size?: StandardControlSize;
  /** Per-character stagger in ms for the `wave` variant (clamped to 0–80). */
  waveDelay?: number;
};

const EDITABLE = 'input,textarea,select,[contenteditable]:not([contenteditable=false])';
const px = (value: string) => Number.parseFloat(value) || 0;

/**
 * Measures where the control's text starts inside the field box (the label's
 * parent) and writes it to `--label-x` / `--label-y`. Everything else is CSS.
 * `data-measuring` turns transitions off, so a new measurement snaps into place
 * and only focus / value changes ever animate.
 */
function track(label: HTMLElement, id?: string) {
  const box = label.parentElement;
  const find = () => {
    const root = (id && document.getElementById(id)) || box;
    return root?.matches(EDITABLE) ? root : root?.querySelector<HTMLElement>(EDITABLE);
  };
  let field = find();

  if (!box || !field) {
    delete label.dataset.measuring;
    return;
  }

  const wasStatic = getComputedStyle(box).position === 'static';
  if (wasStatic) box.style.position = 'relative';

  const own = getComputedStyle(label);
  const labelInset = px(own.insetInlineStart) + px(own.paddingInlineStart);
  const observer = new ResizeObserver(() => measure());
  const measure = () => {
    // editors can be replaced (e.g. when emptied): follow the current control
    if (!field?.isConnected) {
      if (field) observer.unobserve(field);
      field = find();
      if (field) observer.observe(field);
    }
    if (!field) return;
    const f = field.getBoundingClientRect();
    if (!f.width && !f.height) return; // hidden: keep the last position

    const b = box.getBoundingClientRect();
    const boxStyle = getComputedStyle(box);
    const fieldStyle = getComputedStyle(field);
    const rtl = boxStyle.direction === 'rtl';
    const multiline = field.matches('textarea,[contenteditable]');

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

    const x = `${rtl ? -inline : inline}px`;
    const y = `${block}px`;

    if (
      label.style.getPropertyValue('--label-x') !== x ||
      label.style.getPropertyValue('--label-y') !== y
    ) {
      label.dataset.measuring = '';
      label.style.setProperty('--label-x', x);
      label.style.setProperty('--label-y', y);
      void label.offsetWidth; // apply while transitions are off
    }
    delete label.dataset.measuring;
  };

  observer.observe(box);
  observer.observe(field);
  measure();

  return () => {
    observer.disconnect();
    if (wasStatic) box.style.position = '';
  };
}

/** `--on` is 1 while the field is focused or filled; every animated value derives from it. */
const animatedClass = cn(
  'pointer-events-none absolute start-2 top-0 z-10 isolate max-w-[calc(100%-1rem)] px-1 text-muted-foreground *:pointer-events-auto',
  '[--on:0] [:is(:focus-within,:has(input[value]:not([value=""]),:is(input,textarea)[placeholder]:not(:placeholder-shown),[data-slot=token-input-editor]:not([data-empty])))>&]:[--on:1]',
  '[--label-scale:calc(1_-_0.15*var(--on))] [--label-tx:calc(var(--label-x,0px)*(1_-_var(--on)))] [--label-ty:calc(var(--label-y,0.5rem)*(1_-_var(--on))_-_50%*var(--on))]',
  // backdrop: moves and scales with the text
  'before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:origin-left rtl:before:origin-right before:[translate:var(--label-tx)_var(--label-ty)] before:scale-[var(--label-scale)] before:bg-linear-to-b before:from-background before:via-background before:via-50% before:to-transparent before:opacity-[var(--on)] before:backdrop-blur-xs before:transition-[translate,scale,opacity] before:[transition-duration:200ms,200ms,100ms] before:[transition-delay:0ms,0ms,calc(140ms*var(--on))] before:ease-out motion-reduce:before:transition-none',
  // keep the placeholder from showing through the resting label
  '[&~:is(input,textarea):not(:focus)]:placeholder:text-transparent [&~*_:is(input,textarea):not(:focus)]:placeholder:text-transparent',
  '[&~[data-slot=token-input-editor][data-empty]:not(:focus)]:before:opacity-0 [&~*_[data-slot=token-input-editor][data-empty]:not(:focus)]:before:opacity-0',
  // measuring: hidden until first measured, and no transitions
  'data-measuring:opacity-0 data-measuring:before:transition-none [&[data-measuring]_*]:transition-none',
);

function labelVariantClass(variant?: LabelVariant, size: StandardControlSize = 'md') {
  return cn(
    controlTextSizes[size],
    'font-medium',
    variant && variant !== 'standard' && animatedClass,
  );
}

const motionClass =
  'inline-block origin-left rtl:origin-right transition-[translate,scale,color] duration-200 ease-out motion-reduce:transition-none [translate:var(--label-tx,0px)_var(--label-ty,0px)] scale-[var(--label-scale,1)]';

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
  if (!variant || variant === 'standard') return <>{children}</>;

  const nodes = Children.toArray(children);
  const isText =
    nodes.length > 0 && nodes.every((n) => typeof n === 'string' || typeof n === 'number');
  if (variant === 'floating' || !isText) return <span className={motionClass}>{children}</span>;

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
            className={motionClass}
            style={{ transitionDelay: `${i * step}ms` }}
          >
            {segment === ' ' ? '\u00a0' : segment}
          </span>
        ))}
      </span>
    </>
  );
}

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
  const node = useRef<HTMLLabelElement | null>(null);

  // Forwarded separately so an inline `ref={(el) => ...}` never re-runs `attach`.
  useImperativeHandle(ref, () => node.current as HTMLLabelElement, []);

  // Ref callback instead of useEffect: runs at commit, before paint, with cleanup.
  const attach = useCallback(
    (el: HTMLLabelElement) => {
      node.current = el;
      const stop = animated ? track(el, htmlFor) : undefined;
      return () => {
        stop?.();
        node.current = null;
      };
    },
    [animated, htmlFor],
  );

  return (
    <SDKLabel
      {...props}
      ref={attach}
      htmlFor={htmlFor}
      data-label-variant={variant}
      data-size={size}
      data-measuring={animated ? '' : undefined}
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

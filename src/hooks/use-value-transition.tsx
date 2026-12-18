'use client';

import { type ComponentProps, useState } from 'react';
import { cn } from '@/lib/utils';

export type UseValueTransitionOptions = {
  /** Whether characters animate when the value changes. Defaults to `true`. */
  enabled?: boolean;
  /** Roll in the initial value when the display mounts. */
  animateOnMount?: boolean;
  /** Roll direction. `auto` rolls up when a number grows (or for text), down when it shrinks. */
  direction?: 'auto' | 'up' | 'down';
  /** Delay in ms between consecutive changed characters. Defaults to `28`. */
  stagger?: number;
  /**
   * Animation granularity:
   * - `auto` (default): per-character for numeric values, whole-string for text.
   * - `char`: always animate per-character.
   * - `whole`: always animate the entire value as one unit.
   */
  mode?: 'auto' | 'char' | 'whole';
};

export type TransitionChar = {
  key: string;
  char: string;
  /** The character being replaced. Only set when this character should roll. */
  prev?: string;
  /** Transition delay in ms. */
  delay: number;
};

const MAX_DELAY = 140;

const hasDigit = (text: string) => /\d/.test(text);
const isNumeric = (text: string) => hasDigit(text) && !/[a-zA-Z]/.test(text);
const toNumber = (text: string) => Number.parseFloat(text.replace(/[^\d.-]/g, ''));

/**
 * Diffs `value` against its previous value and returns per-character data, so
 * only the characters that actually changed roll, one after another.
 *
 * - Numbers align from the right (the ones digit stays the ones digit),
 *   text aligns from the left.
 * - Pure derivation from state, with no effects or DOM reads, so it works for
 *   any value: numbers, formatted numbers, labels, statuses.
 */
export function useValueTransition(
  value: string | number | null | undefined,
  {
    enabled = true,
    animateOnMount = false,
    direction = 'auto',
    stagger = 28,
    mode = 'auto',
  }: UseValueTransitionOptions = {},
) {
  const text = value == null ? '' : String(value);
  const [state, setState] = useState({ text, prev: animateOnMount ? '' : text });
  if (state.text !== text) setState({ text, prev: state.text });

  const numeric = isNumeric(state.text);
  const perChar = mode === 'char' || (mode === 'auto' && numeric);

  const dir: 1 | -1 =
    direction === 'up'
      ? 1
      : direction === 'down'
        ? -1
        : numeric && hasDigit(state.prev) && toNumber(state.text) < toNumber(state.prev)
          ? -1
          : 1;

  if (!perChar) {
    const changed = enabled && state.prev !== state.text;
    const chars: TransitionChar[] = state.text
      ? [
          {
            key: `whole-${state.text}`,
            char: state.text,
            prev: changed ? state.prev : undefined,
            delay: 0,
          },
        ]
      : [];
    return { text: state.text, chars, dir };
  }

  const next = [...state.text];
  const old = [...state.prev];
  const offset = numeric ? old.length - next.length : 0;
  const fromEmpty = state.prev === '' && state.text !== '';

  // Stagger starts at the least significant end: ones digit first for numbers.
  let rank = 0;
  const chars: TransitionChar[] = new Array(next.length);
  for (let step = 0; step < next.length; step++) {
    const i = numeric ? next.length - 1 - step : step;
    const char = next[i];
    const prevChar = old[i + offset];
    const shouldRoll = enabled && (fromEmpty || (prevChar !== undefined && prevChar !== char));
    chars[i] = {
      // Keyed by position + char: a changed character remounts (replaying the
      // animation, even on rapid changes) while untouched ones stay mounted.
      key: `${numeric ? next.length - i : i}-${char}`,
      char,
      prev: shouldRoll ? (prevChar ?? '') : undefined,
      delay: shouldRoll ? Math.min(rank++ * stagger, MAX_DELAY) : 0,
    };
  }

  return { text: state.text, chars, dir };
}

const motion =
  'transition-[translate,opacity,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:starting:translate-y-0 motion-reduce:starting:opacity-100 motion-reduce:starting:blur-none';

export type ValueTransitionProps = Omit<ComponentProps<'span'>, 'children'> &
  UseValueTransitionOptions & {
    value: string | number | null | undefined;
    /** Whether to apply a subtle blur during the transition. Defaults to `true`. */
    blur?: boolean;
  };

/**
 * Drop-in display for any value: `<ValueTransition value={count} />`.
 * Inherits font, size and color from its parent.
 */
export function ValueTransition({
  value,
  enabled,
  animateOnMount,
  direction,
  stagger,
  mode,
  blur = true,
  className,
  ...props
}: ValueTransitionProps) {
  const { text, chars, dir } = useValueTransition(value, {
    enabled,
    animateOnMount,
    direction,
    stagger,
    mode,
  });

  return (
    <span
      {...props}
      className={cn(
        'inline-flex overflow-hidden tabular-nums [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_88%,transparent)]',
        className,
      )}
    >
      <span className="sr-only"> {text} </span>
      <span aria-hidden="true" className="inline-flex">
        {chars.map(({ key, char, prev, delay }) => (
          <span
            key={key}
            className={cn(
              'relative inline-block whitespace-pre leading-normal',
              dir > 0 ? '[--d:1]' : '[--d:-1]',
            )}
          >
            {prev === undefined ? (
              char
            ) : (
              <>
                <span
                  style={{ transitionDelay: `${delay}ms` }}
                  className={cn(
                    'inline-block starting:translate-y-[calc(var(--d)*100%)] starting:opacity-0',
                    blur && 'starting:blur-[2px]',
                    motion,
                  )}
                >
                  {char}
                </span>
                <span
                  aria-hidden="true"
                  style={{ transitionDelay: `${delay}ms` }}
                  className={cn(
                    'absolute inset-0 translate-y-[calc(var(--d)*-100%)] opacity-0 starting:translate-y-0 starting:opacity-100 motion-reduce:hidden',
                    blur && 'blur-[2px] starting:blur-none',
                    motion,
                  )}
                >
                  {prev}
                </span>
              </>
            )}
          </span>
        ))}
      </span>
    </span>
  );
}

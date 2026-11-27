import type { StandardControlSize } from '@/lib/surface-inset';

export const textFieldSurfaces = {
  filled: 'border-input bg-card text-card-foreground',
  outline: 'border-input bg-transparent text-foreground dark:bg-transparent',
  ghost: 'border-transparent bg-muted text-foreground shadow-none',
  underline:
    'rounded-none border-0 border-b-2 border-input bg-transparent px-0 text-foreground shadow-none focus-visible:border-ring focus-visible:ring-0 aria-invalid:ring-0 data-invalid:ring-0 dark:bg-transparent',
} as const;

export const textFieldUnderlineMotion =
  'border-transparent! bg-origin-border bg-bottom bg-no-repeat [--underline-color:var(--primary)] [background-image:linear-gradient(var(--underline-color),var(--underline-color)),linear-gradient(var(--input),var(--input))] [background-size:0%_2px,100%_2px] focus:[background-size:100%_2px,100%_2px] aria-invalid:[--underline-color:var(--destructive)] data-invalid:[--underline-color:var(--destructive)] transition-[border-color,background-color,box-shadow,filter,background-size] duration-200 motion-reduce:transition-none';

export const textFieldSizeConfig = {
  xs: {
    icon: 'size-3.5',
    iconStart: 'start-2',
    iconEnd: 'end-2',
    padStart: 'ps-8',
    padEnd: 'pe-8',
    underlinePadStart: 'ps-6',
    underlinePadEnd: 'pe-6',
    label: 'text-xs',
    floatingText: 'text-[0.6875rem]',
    floatingStart: 'start-1.5',
    floatingWithIcon: 'start-7',
    floatingUnderlineIcon: 'start-5',
  },
  sm: {
    icon: 'size-4',
    iconStart: 'start-2.5',
    iconEnd: 'end-2.5',
    padStart: 'ps-9',
    padEnd: 'pe-9',
    underlinePadStart: 'ps-7',
    underlinePadEnd: 'pe-7',
    label: 'text-xs',
    floatingText: 'text-xs',
    floatingStart: 'start-2',
    floatingWithIcon: 'start-8',
    floatingUnderlineIcon: 'start-6',
  },
  md: {
    icon: 'size-4',
    iconStart: 'start-3',
    iconEnd: 'end-3',
    padStart: 'ps-10',
    padEnd: 'pe-10',
    underlinePadStart: 'ps-7',
    underlinePadEnd: 'pe-7',
    label: 'text-sm',
    floatingText: 'text-sm',
    floatingStart: 'start-2.5',
    floatingWithIcon: 'start-9',
    floatingUnderlineIcon: 'start-6',
  },
  lg: {
    icon: 'size-5',
    iconStart: 'start-4',
    iconEnd: 'end-4',
    padStart: 'ps-12',
    padEnd: 'pe-12',
    underlinePadStart: 'ps-8',
    underlinePadEnd: 'pe-8',
    label: 'text-base',
    floatingText: 'text-base',
    floatingStart: 'start-3.5',
    floatingWithIcon: 'start-11',
    floatingUnderlineIcon: 'start-7',
  },
} as const satisfies Record<StandardControlSize, Record<string, string>>;

export const textFieldLabelSegmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

/** Clamps per-grapheme wave delay (ms) so total staggering stays within 300ms. */
export function clampWaveDelay(waveDelay: number, count: number): number {
  return Math.max(
    0,
    Math.min(Number.isFinite(waveDelay) ? waveDelay : 24, 80, 300 / Math.max(1, count - 1)),
  );
}

/** Shared scale/color transition for floating labels inside a `group/field` wrapper. */
export const textFieldLabelMotion =
  'inline-block origin-left backdrop-blur-xs transition-[scale,color] duration-200 ease-out group-has-[input:focus]/field:scale-85 group-has-[input:not(:placeholder-shown)]/field:scale-85 rtl:origin-right motion-reduce:transition-none';

/** Resolves start/end padding for a text field when a leading or trailing icon is present. */
export function getTextFieldIconPadding(
  size: StandardControlSize,
  iconPosition: 'start' | 'end',
  underline: boolean,
): string {
  const tokens = textFieldSizeConfig[size];
  if (iconPosition === 'start') {
    return underline ? tokens.underlinePadStart : tokens.padStart;
  }
  return underline ? tokens.underlinePadEnd : tokens.padEnd;
}

/** Shared per-grapheme ripple transition for wave labels inside a `group/field` wrapper. */
export const textFieldWaveMotion =
  'inline-block origin-left backdrop-blur-xs transition-[translate,scale,color] duration-200 ease-out group-has-[input:focus]/field:-translate-y-5 group-has-[input:focus]/field:scale-85 group-has-[input:focus]/field:text-primary group-has-[input:not(:placeholder-shown)]/field:-translate-y-5 group-has-[input:not(:placeholder-shown)]/field:scale-85 group-has-[input[aria-invalid=true]]/field:text-destructive rtl:origin-right motion-reduce:transition-none';

import { cn } from '@/lib/utils';

type ClassValue = string | false | null | undefined;
type PartClassValue<State> = ClassValue | ((state: State) => ClassValue);

/** Composes static class names and UI-SDK state class functions into a single `className` prop. */
export function partClass<State>(...parts: PartClassValue<State>[]) {
  if (parts.some((part) => typeof part === 'function')) {
    return (state: State) =>
      cn(...parts.map((part) => (typeof part === 'function' ? part(state) : part)));
  }
  return cn(...(parts as ClassValue[]));
}

export const surfacePadding = 'p-1 [--surface-padding:1.5rem] [--concentric-inset:0.25rem]';

/** Standard surface padding scale (`1.3rem / 1.35rem / 1.5rem / 1.75rem`) paired with `StandardControlSize`. */
export const surfacePaddings = {
  xs: '[--surface-padding:1.3rem]',
  sm: '[--surface-padding:1.35rem]',
  md: '[--surface-padding:1.5rem]',
  lg: '[--surface-padding:1.75rem]',
} as const satisfies Record<StandardControlSize, string>;

export const surfaceRegionInset = 'p-[calc(var(--surface-padding,1rem)-0.5rem)]';

export const surfaceHeaderRadius = 'rounded-t-[max(0px,calc(var(--radius-lg,0.5rem)-0.25rem))]';

export const surfaceFooterRadius = 'rounded-b-[max(0px,calc(var(--radius-lg,0.5rem)-0.25rem))]';

/** Concentric inner radius (`outer - inset`); set `[--concentric-inset:0.125rem]` on `p-0.5` rails (defaults to `0.25rem` for `p-1`). */
export const concentricRadius =
  'rounded-[max(0px,calc(var(--radius-lg,0.5rem)-var(--concentric-inset,0.25rem)))]';

export const surfaceBodyPadding =
  'py-[max(0px,calc(var(--surface-padding,1rem)-1rem))] has-[>[data-slot=list]:not([data-variant=plain])]:p-0 has-[>[data-slot=list-items-container]]:p-0';

export type StandardControlSize = 'xs' | 'sm' | 'md' | 'lg';

export const iconSizes = {
  xs: 'icon-xs',
  sm: 'icon-sm',
  md: 'icon-md',
  lg: 'icon-lg',
} as const satisfies Record<StandardControlSize, 'icon-xs' | 'icon-sm' | 'icon-md' | 'icon-lg'>;

/** Standard control heights (`28px / 32px / 40px / 48px`) for buttons, inputs, selects, tabs, and sliders. */
export const controlHeights = {
  xs: 'h-7',
  sm: 'h-8',
  md: 'h-10',
  lg: 'h-12',
} as const satisfies Record<StandardControlSize, string>;

/** Standard minimum control heights (`28px / 32px / 40px / 48px`) for expandable controls and menu items. */
export const controlMinHeights = {
  xs: 'min-h-7',
  sm: 'min-h-8',
  md: 'min-h-10',
  lg: 'min-h-12',
} as const satisfies Record<StandardControlSize, string>;

/** Standard control text sizes (`xs / xs / sm / base`) paired with `StandardControlSize`. */
export const controlTextSizes = {
  xs: 'text-xs',
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
} as const satisfies Record<StandardControlSize, string>;

/** Compact control heights; shared with compact minimum heights. */
export const compactControlHeights = {
  xs: 'h-[1.1rem]',
  sm: 'h-[1.2rem]',
  md: 'h-[1.3rem]',
  lg: 'h-[1.4rem]',
} as const satisfies Record<StandardControlSize, string>;

/** Compact minimum heights for expandable badges and tooltips. */
export const compactControlMinHeights = {
  xs: 'min-h-[1.1rem]',
  sm: 'min-h-[1.2rem]',
  md: 'min-h-[1.3rem]',
  lg: 'min-h-[1.4rem]',
} as const satisfies Record<StandardControlSize, string>;

/** Shared track heights for Meter and Progress (`4px / 6px / 8px / 12px`). */
export const trackHeights = {
  xs: 'h-2',
  sm: 'h-2.5',
  md: 'h-3',
  lg: 'h-3.5',
} as const satisfies Record<StandardControlSize, string>;

export const focusRing =
  'touch-manipulation outline-none focus-visible:border-ring/30 transition-ring focus-visible:ring-3 focus-visible:ring-ring/15 focus-visible:brightness-[0.97] dark:focus-visible:brightness-[1.15] has-[:focus-visible]:border-ring/30 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/15 has-[:focus-visible]:brightness-[0.97] dark:has-[:focus-visible]:brightness-[1.15] data-active:border-ring/30 data-active:ring-3 data-active:ring-ring/15 data-active:brightness-[0.97] dark:data-active:brightness-[1.15] data-open:border-ring/30 data-open:ring-3 data-open:ring-ring/15 data-open:brightness-[0.97] dark:data-open:brightness-[1.15] data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/25 data-invalid:border-destructive data-invalid:ring-3 data-invalid:ring-destructive/25 has-[[data-invalid]]:border-destructive has-[[data-invalid]]:ring-3 has-[[data-invalid]]:ring-destructive/25 group-aria-invalid/control:border-destructive group-aria-invalid/control:ring-3 group-aria-invalid/control:ring-destructive/25 group-data-invalid/control:border-destructive group-data-invalid/control:ring-3 group-data-invalid/control:ring-destructive/25 group-has-[input[aria-invalid=true]]/control:border-destructive group-has-[input[aria-invalid=true]]/control:ring-3 group-has-[input[aria-invalid=true]]/control:ring-destructive/25 hover:brightness-[0.97] dark:hover:brightness-[1.15]';

/** Shared sliding highlight indicator base (pointer-safe, concentric inner radius inside rounded-lg containers, 200ms transition). */
export const slidingHighlight =
  'pointer-events-none -z-10 border border-transparent bg-clip-padding rounded-[max(0px,calc(var(--radius-lg,0.5rem)-var(--concentric-inset,0.25rem)))] bg-primary/10 [clip-path:inset(0px_round_max(0px,calc(var(--radius-lg,0.5rem)-var(--concentric-inset,0.25rem))))] transition-[transform,width,height,opacity] duration-200 ease-out motion-reduce:transition-none';

export const textFieldSurfaces = {
  filled: 'border-input bg-card text-card-foreground',
  outline: 'border-input bg-transparent text-foreground dark:bg-transparent',
  ghost: 'border-transparent bg-muted text-foreground shadow-none',
  underline:
    'rounded-none border-0 border-b-2 border-input bg-transparent px-0 text-foreground shadow-none focus-visible:border-ring focus-visible:ring-0 aria-invalid:ring-0 data-invalid:ring-0 dark:bg-transparent',
} as const;

export const textFieldUnderlineMotion =
  'border-transparent! bg-origin-border bg-bottom bg-no-repeat [--underline-color:var(--primary)] [background-image:linear-gradient(var(--underline-color),var(--underline-color)),linear-gradient(var(--input),var(--input))] [background-size:0%_2px,100%_2px] focus:[background-size:100%_2px,100%_2px] aria-invalid:[--underline-color:var(--destructive)] data-invalid:[--underline-color:var(--destructive)] transition-[border-color,background-color,box-shadow,filter,background-size] duration-200 motion-reduce:transition-none';

/** Generic balanced icon & floating-label layout tokens shared across all text-field sizes. */
export const textFieldLayout = {
  icon: 'size-4',
  iconStart: 'start-3',
  iconEnd: 'end-3',
  padStart: 'ps-9',
  padEnd: 'pe-9',
  underlinePadStart: 'ps-7',
  underlinePadEnd: 'pe-7',
  floatingStart: 'start-2.5',
  floatingWithIcon: 'start-8',
  floatingUnderlineIcon: 'start-6',
} as const;

/** Resolves start/end padding for a text field when a leading or trailing icon is present. */
export function getTextFieldIconPadding(iconPosition: 'start' | 'end', underline: boolean): string {
  if (iconPosition === 'start') {
    return underline ? textFieldLayout.underlinePadStart : textFieldLayout.padStart;
  }
  return underline ? textFieldLayout.underlinePadEnd : textFieldLayout.padEnd;
}

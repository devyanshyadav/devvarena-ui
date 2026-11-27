'use client';

import {
  AutocompleteList,
  Autocomplete as SDKAutocomplete,
  AutocompleteArrow as SDKAutocompleteArrow,
  AutocompleteClear as SDKAutocompleteClear,
  AutocompleteContent as SDKAutocompleteContent,
  AutocompleteInput as SDKAutocompleteInput,
  AutocompleteLabel as SDKAutocompleteLabel,
  AutocompleteSeparator as SDKAutocompleteSeparator,
  AutocompleteTrigger as SDKAutocompleteTrigger,
} from '@ui-sdk/react/autocomplete';
import { mergeProps } from '@ui-sdk/react/primitive';
import { ChevronDown, X } from 'lucide-react';
import { type ComponentProps, useMemo } from 'react';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import { inputVariants } from '@/components/library/input';
import { Separator } from '@/components/library/separator';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import { type StandardControlSize, slidingHighlight } from '@/lib/surface-inset';
import {
  clampWaveDelay,
  textFieldLabelMotion,
  textFieldLabelSegmenter,
  type textFieldSurfaces,
  textFieldWaveMotion,
} from '@/lib/text-field-styles';
import { cn, partClass } from '@/lib/utils';

type AutocompleteProps = ComponentProps<typeof SDKAutocomplete>;

function Autocomplete({ presentation = 'auto', ...props }: AutocompleteProps) {
  return <SDKAutocomplete {...props} presentation={presentation} />;
}

const toggleIcon = (
  <ChevronDown
    aria-hidden="true"
    className="transition-transform in-data-open:rotate-180 motion-reduce:transition-none"
  />
);
const clearIcon = <X aria-hidden="true" />;

type AutocompleteInputProps = Omit<ComponentProps<typeof SDKAutocompleteInput>, 'size'> & {
  size?: StandardControlSize;
  htmlSize?: number;
  variant?: keyof typeof textFieldSurfaces;
};

function AutocompleteInput({
  size = 'md',
  variant = 'filled',
  htmlSize,
  placeholder,
  className,
  ...props
}: AutocompleteInputProps) {
  return (
    <SDKAutocompleteInput
      {...props}
      size={htmlSize}
      placeholder={placeholder || ' '}
      data-size={size}
      data-variant={variant}
      className={partClass(inputVariants({ size, variant }), className)}
    />
  );
}

type AutocompleteLabelProps = ComponentProps<typeof SDKAutocompleteLabel> & {
  labelVariant?: 'standard' | 'floating' | 'wave';
  waveDelay?: number;
};

function AutocompleteLabel({
  labelVariant = 'standard',
  waveDelay = 24,
  children,
  className,
  ...props
}: AutocompleteLabelProps) {
  const floating = labelVariant === 'floating';
  const wave = labelVariant === 'wave';
  const animated = floating || wave;
  const segments =
    wave && typeof children === 'string' ? [...textFieldLabelSegmenter.segment(children)] : [];
  const delay = clampWaveDelay(waveDelay, segments.length);

  return (
    <SDKAutocompleteLabel
      {...props}
      data-label-variant={labelVariant}
      className={partClass(
        'text-sm font-medium data-disabled:opacity-50',
        animated
          ? cn(
              'pointer-events-none absolute start-2 top-[calc(50%+0.25rem)] z-10 max-w-[calc(100%-4rem)] -translate-y-1/2 px-1 leading-5 text-muted-foreground motion-reduce:transition-none',
              floating &&
                'truncate transition-[top,color] duration-200 ease-out group-has-[input:focus]/field:top-2 group-has-[input:focus]/field:text-primary group-has-[input:not(:placeholder-shown)]/field:top-2 group-has-[input[aria-invalid=true]]/field:text-destructive',
            )
          : 'mb-2 block',
        className,
      )}
    >
      {(state) => {
        const label = typeof children === 'function' ? children(state) : children;
        if (!animated) return label;
        if (!segments.length) {
          return <span className={textFieldLabelMotion}>{label}</span>;
        }
        return (
          <>
            <span className="sr-only">{label}</span>
            <span aria-hidden="true" className="inline-flex whitespace-pre">
              {segments.map(({ index, segment }, position) => (
                <span
                  key={index}
                  className={textFieldWaveMotion}
                  style={{ transitionDelay: `${position * delay}ms` }}
                >
                  {segment === ' ' ? '\u00A0' : segment}
                </span>
              ))}
            </span>
          </>
        );
      }}
    </SDKAutocompleteLabel>
  );
}

function AutocompleteInputGroup({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="autocomplete-input-group"
      className={cn(
        'group/field relative grid min-w-0 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-1',
        '[&>[data-slot=autocomplete-input]]:col-span-full [&>[data-slot=autocomplete-input]]:row-start-1',
        '[&>[data-slot=autocomplete-clear]]:col-start-2 [&>[data-slot=autocomplete-trigger]]:col-start-3',
        '[&>:is([data-slot=autocomplete-clear],[data-slot=autocomplete-trigger])]:relative [&>:is([data-slot=autocomplete-clear],[data-slot=autocomplete-trigger])]:row-start-1',
        '[&>:is([data-slot=autocomplete-clear],[data-slot=autocomplete-trigger]):last-child]:me-1.5',
        '[&:has(>:is([data-slot=autocomplete-clear],[data-slot=autocomplete-trigger]):not([hidden]))>[data-slot=autocomplete-input]]:pe-10',
        '[&:has(>[data-slot=autocomplete-clear]:not([hidden])):has(>[data-slot=autocomplete-trigger]:not([hidden]))>[data-slot=autocomplete-input]]:pe-18',
        '[&:not(:has(>[data-slot=autocomplete-input]))]:hidden',
        'has-[>[data-label-variant=floating]]:pt-2 has-[>[data-label-variant=wave]]:pt-2',
        '[&:has(>[data-label-variant]:not([data-label-variant=standard]))>input]:placeholder:text-transparent',
        '[&:has(>[data-label-variant=standard])>[data-label-variant=standard]]:col-span-full [&:has(>[data-label-variant=standard])>[data-label-variant=standard]]:row-start-1',
        '[&:has(>[data-label-variant=standard])>:is([data-slot=autocomplete-input],[data-slot=autocomplete-clear],[data-slot=autocomplete-trigger])]:row-start-2',
        className,
      )}
    />
  );
}

type AutocompleteTriggerProps = ComponentProps<typeof SDKAutocompleteTrigger> & {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
};

function AutocompleteTrigger({
  children,
  variant = 'ghost',
  size = 'icon-xs',
  className,
  'aria-label': label = 'Toggle suggestions',
  ...props
}: AutocompleteTriggerProps) {
  return (
    <SDKAutocompleteTrigger
      {...props}
      aria-label={label}
      data-size={size}
      data-variant={variant}
      className={partClass(buttonVariants({ variant, size }), className)}
    >
      {children ?? toggleIcon}
    </SDKAutocompleteTrigger>
  );
}

type AutocompleteClearProps = ComponentProps<typeof SDKAutocompleteClear> & {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
};

function AutocompleteClear({
  children,
  variant = 'ghost',
  size = 'icon-xs',
  className,
  'aria-label': label = 'Clear text',
  ...props
}: AutocompleteClearProps) {
  return (
    <SDKAutocompleteClear
      {...props}
      aria-label={label}
      data-size={size}
      data-variant={variant}
      className={partClass(buttonVariants({ variant, size }), className)}
    >
      {children ?? clearIcon}
    </SDKAutocompleteClear>
  );
}

function AutocompleteContent({
  sideOffset = 4,
  className,
  children,
  ref,
  ...props
}: ComponentProps<typeof SDKAutocompleteContent>) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: suggestionSelector,
    activeAttribute: 'data-highlighted',
  });
  const contentRef = useMemo(
    () => (ref ? mergeProps({ ref: containerRef }, { ref }).ref : containerRef),
    [containerRef, ref],
  );

  return (
    <SDKAutocompleteContent
      {...props}
      ref={contentRef}
      sideOffset={sideOffset}
      className={partClass(
        'not-prose isolate m-0 flex overflow-hidden max-h-[min(18rem,var(--available-height,18rem))] w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) flex-col rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-sm outline-none',
        'data-[presentation=sheet]:h-[min(24rem,85dvh)] data-[presentation=sheet]:max-h-[85dvh] data-[presentation=sheet]:w-full data-[presentation=sheet]:max-w-none data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:border-x-0 data-[presentation=sheet]:border-b-0 data-[presentation=sheet]:pb-[max(0.25rem,env(safe-area-inset-bottom))] [--sheet-backdrop:rgb(0_0_0/0.4)]',
        'data-[presentation=popover]:transition-[opacity,scale,filter] data-[presentation=popover]:duration-200 data-[presentation=popover]:ease-out data-[presentation=popover]:data-starting-style:opacity-0 data-[presentation=popover]:data-ending-style:opacity-0 motion-safe:data-[presentation=popover]:data-starting-style:scale-95 motion-safe:data-[presentation=popover]:data-starting-style:blur-[3px] motion-safe:data-[presentation=popover]:data-ending-style:scale-[0.98] motion-safe:data-[presentation=popover]:data-ending-style:blur-[3px] motion-reduce:data-[presentation=popover]:transition-none',
        '[&_[data-slot=autocomplete-empty]:empty]:hidden [&_[data-slot=autocomplete-empty]]:px-3 [&_[data-slot=autocomplete-empty]]:py-2 [&_[data-slot=autocomplete-empty]]:text-sm [&_[data-slot=autocomplete-empty]]:text-muted-foreground [&_[data-slot=autocomplete-status]:empty]:hidden [&_[data-slot=autocomplete-status]]:px-3 [&_[data-slot=autocomplete-status]]:text-xs [&_[data-slot=autocomplete-status]]:text-muted-foreground',
        '[&_[data-slot=autocomplete-list]]:scroll-fade [&_[data-slot=autocomplete-list]]:min-h-0 [&_[data-slot=autocomplete-list]]:overflow-y-auto [&_[data-slot=autocomplete-list]]:overscroll-contain [&_[data-slot=autocomplete-list]]:[scrollbar-width:thin] [&_[data-slot=autocomplete-list]]:[scrollbar-color:var(--border)_transparent]',
        '[&_[data-slot=autocomplete-item]]:flex [&_[data-slot=autocomplete-item]]:min-h-10 [&_[data-slot=autocomplete-item]]:cursor-default [&_[data-slot=autocomplete-item]]:items-center [&_[data-slot=autocomplete-item]]:gap-2 [&_[data-slot=autocomplete-item]]:rounded-[max(0px,calc(var(--radius-lg,0.5rem)-var(--concentric-inset,0.25rem)))] [&_[data-slot=autocomplete-item]]:px-3 [&_[data-slot=autocomplete-item]]:py-2 [&_[data-slot=autocomplete-item]]:text-sm [&_[data-slot=autocomplete-item]]:[overflow-wrap:anywhere]',
        '[&_[data-slot=autocomplete-item][data-highlighted]]:text-accent-foreground [&_[data-slot=autocomplete-item][data-disabled]]:opacity-50',
        '[&_[data-slot=autocomplete-group-label]]:px-3 [&_[data-slot=autocomplete-group-label]]:py-2 [&_[data-slot=autocomplete-group-label]]:text-xs [&_[data-slot=autocomplete-group-label]]:font-medium [&_[data-slot=autocomplete-group-label]]:text-muted-foreground',
        '[&_[data-slot=autocomplete-item-icon]]:size-4 [&_[data-slot=autocomplete-item-icon]]:shrink-0 [&_[data-slot=autocomplete-item-icon]>svg]:size-full [&_[data-slot=autocomplete-item-icon]]:text-muted-foreground',
        '[&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-inherit',
        className,
      )}
    >
      {typeof children === 'function' ? (
        (state) => (
          <>
            <span aria-hidden="true" className={slidingHighlight} style={highlightStyle} />
            {children(state)}
          </>
        )
      ) : (
        <>
          <span aria-hidden="true" className={slidingHighlight} style={highlightStyle} />
          {children ?? <AutocompleteList />}
        </>
      )}
    </SDKAutocompleteContent>
  );
}

const suggestionSelector =
  '[data-slot="autocomplete-item"]:not([data-disabled]):not([aria-disabled="true"])';

function AutocompleteArrow({ className, ...props }: ComponentProps<typeof SDKAutocompleteArrow>) {
  return (
    <SDKAutocompleteArrow
      {...props}
      className={partClass(
        'size-2 rotate-45 border-border bg-popover data-[side=bottom]:-top-1 data-[side=bottom]:border-s data-[side=bottom]:border-t data-[side=top]:-bottom-1 data-[side=top]:border-e data-[side=top]:border-b data-[side=left]:-right-1 data-[side=left]:border-e data-[side=left]:border-t data-[side=right]:-left-1 data-[side=right]:border-s data-[side=right]:border-b',
        className,
      )}
    />
  );
}

const separatorSurface = <Separator decorative={false} className="my-1" />;

function AutocompleteSeparator(props: ComponentProps<typeof SDKAutocompleteSeparator>) {
  return <SDKAutocompleteSeparator render={separatorSurface} {...props} />;
}

export type {
  AutocompleteController,
  AutocompleteOpenChangeReason,
  AutocompleteOptions,
  AutocompleteSubmitDetails,
  AutocompleteValueChangeReason,
  ListData,
  SearchFilter,
} from '@ui-sdk/react/autocomplete';
export {
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteItem,
  AutocompleteItemIcon,
  AutocompleteItems,
  AutocompleteItemText,
  AutocompleteStatus,
  createAutocompleteController,
} from '@ui-sdk/react/autocomplete';

export {
  Autocomplete,
  AutocompleteArrow,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteInputGroup,
  type AutocompleteInputProps,
  AutocompleteLabel,
  type AutocompleteLabelProps,
  AutocompleteList,
  type AutocompleteProps,
  AutocompleteSeparator,
  AutocompleteTrigger,
};
